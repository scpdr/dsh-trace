/**
 * Agent Ops — host half.
 *
 * Registers one additive session projection (`agentOperations`) derived from
 * the durable session event log. The browser half subscribes to its wire view
 * and renders the live operation timeline in a right-sidebar tab.
 *
 * Nothing here writes to the session log, patches existing services, or
 * changes what the agent can do.
 */
import { z } from 'zod'

export const name = 'dsh-agent-ops'
export const inject = ['sessionProjections']

export const PROJECTION_KEY = 'agentOperations'

const MAX_OPERATIONS = 500
const MAX_TURNS = 250
const MAX_OUTPUT = 36000
const MAX_DIFF = 24000
const MAX_PROMPT = 4000

/** @typedef {'file'|'terminal'|'search'|'web'|'agent'|'other'} OperationCategory */

const CATEGORY_BY_NAME = new Map([
  ['read', 'file'],
  ['read_file', 'file'],
  ['write', 'file'],
  ['write_file', 'file'],
  ['edit', 'file'],
  ['edit_file', 'file'],
  ['multi_edit', 'file'],
  ['multiedit', 'file'],
  ['apply_patch', 'file'],
  ['patch', 'file'],
  ['delete', 'file'],
  ['move', 'file'],
  ['list', 'file'],
  ['ls', 'file'],
  ['glob', 'file'],
  ['grep', 'search'],
  ['search', 'search'],
  ['find', 'search'],
  ['web_search', 'web'],
  ['web_fetch', 'web'],
  ['fetch', 'web'],
  ['scrape', 'web'],
  ['bash', 'terminal'],
  ['shell', 'terminal'],
  ['pwsh', 'terminal'],
  ['powershell', 'terminal'],
  ['cmd', 'terminal'],
  ['terminal', 'terminal'],
  ['run_command', 'terminal'],
  ['execute', 'terminal'],
  ['job_output', 'terminal'],
  ['job_kill', 'terminal'],
  ['subagent', 'agent'],
  ['subagent_fork', 'agent'],
  ['workflow', 'agent'],
  ['send_message', 'agent'],
  ['team_task_create', 'agent'],
  ['team_task_get', 'agent'],
  ['team_task_list', 'agent'],
  ['team_task_update', 'agent'],
  ['todo_write', 'other'],
  ['present', 'other'],
  ['skill', 'other'],
])

const EDIT_NAMES = new Set([
  'write', 'write_file', 'edit', 'edit_file', 'multi_edit', 'multiedit',
  'apply_patch', 'patch', 'delete', 'move', 'create', 'create_file',
  'str_replace', 'str_replace_editor', 'notebook_edit',
])

const RUNNING_STATUSES = new Set(['running'])

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function firstString(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value.trim() !== '') return value
    if (typeof value === 'number') return String(value)
  }
  return ''
}

function parseArguments(raw) {
  if (isObject(raw)) return raw
  if (typeof raw !== 'string' || raw.trim() === '') return {}
  try {
    const parsed = JSON.parse(raw)
    return isObject(parsed) ? parsed : {}
  } catch {
    // Some runtimes stream partial JSON. Keep it visible instead of throwing.
    return { __raw: raw }
  }
}

function clip(text, max) {
  if (typeof text !== 'string') return { text: '', truncated: false }
  if (text.length <= max) return { text, truncated: false }
  const half = Math.floor(max / 2)
  return {
    text: `${text.slice(0, half)}\n\n… [${text.length - max} characters hidden by Agent Ops] …\n\n${text.slice(-half)}`,
    truncated: true,
  }
}

function contentText(content) {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content.map((part) => {
      if (typeof part === 'string') return part
      if (!isObject(part)) return ''
      return firstString(part.text, part.content, part.output)
    }).filter(Boolean).join('\n')
  }
  if (isObject(content)) return firstString(content.text, content.content, content.output)
  return ''
}

function normalizeName(raw) {
  const name = typeof raw === 'string' ? raw : ''
  // Tool names may arrive namespaced (`mcp__blender__look`, `functions.pwsh`).
  const parts = name.split(/__|[.:/]/).filter(Boolean)
  return (parts.at(-1) ?? name).toLowerCase()
}

function categoryFor(name) {
  return CATEGORY_BY_NAME.get(name) ?? 'other'
}

function stringifyMaybe(value) {
  if (typeof value === 'string') return value
  if (value === undefined || value === null) return ''
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

function pathsFromPatch(patch) {
  const paths = []
  for (const line of String(patch).split(/\r?\n/)) {
    const match = line.match(/^\*\*\* (?:Add|Update|Delete) File:\s*(.+)$/)
    if (match) paths.push(match[1].trim())
  }
  return paths
}

function hunkHeader(line) {
  const match = line.match(/^@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)(?:,\d+)?\s+@@/)
  return match ? { oldStart: Number(match[1]), newStart: Number(match[2]) } : null
}

/** Turn the Codex-style patch text the agent writes into viewable hunks. */
function parsePatch(text) {
  const files = []
  let current
  for (const line of String(text).split(/\r?\n/)) {
    const header = line.match(/^\*\*\* (Add|Update|Delete) File:\s*(.+)$/)
    if (header) {
      current = {
        path: header[2].trim(),
        status: header[1] === 'Add' ? 'added' : header[1] === 'Delete' ? 'deleted' : 'modified',
        draft: true,
        hunks: [],
      }
      files.push(current)
      continue
    }
    const move = line.match(/^\*\*\* Move to:\s*(.+)$/)
    if (move && current) {
      current.moveTo = move[1].trim()
      continue
    }
    if (!current) continue
    const info = hunkHeader(line)
    if (info) {
      current.hunks.push({ header: line, oldStart: info.oldStart, newStart: info.newStart, lines: [] })
      continue
    }
    if (/^[+\- ]/.test(line)) {
      if (current.hunks.length === 0) {
        current.hunks.push({
          header: '',
          oldStart: current.status === 'deleted' ? 1 : 0,
          newStart: current.status === 'added' ? 1 : 0,
          lines: [],
        })
      }
      const hunk = current.hunks.at(-1)
      hunk.lines.push({ type: line[0] === '+' ? 'add' : line[0] === '-' ? 'del' : 'ctx', text: line.slice(1) })
    }
  }
  return files
}

function normalizeMetaDiffs(meta) {
  if (!isObject(meta) || !Array.isArray(meta.diffs)) return []
  const diffs = []
  for (const item of meta.diffs) {
    if (!isObject(item)) continue
    const path = firstString(item.path, item.file, item.filename)
    if (path === '') continue
    const oldText = typeof item.oldText === 'string' ? item.oldText : null
    const newText = typeof item.newText === 'string' ? item.newText : null
    const status = firstString(item.status, item.type)
      || (oldText === null && typeof newText === 'string' ? 'added'
        : newText === null && typeof oldText === 'string' ? 'deleted' : 'modified')
    diffs.push({
      path,
      oldText: oldText === null ? null : clip(oldText, MAX_DIFF).text,
      newText: newText === null ? null : clip(newText, MAX_DIFF).text,
      status,
      draft: false,
    })
  }
  return diffs
}

function draftDiffs(name, args) {
  if (args.__raw) return []
  if (name === 'write' || name === 'write_file' || name === 'create' || name === 'create_file') {
    const path = firstString(args.file_path, args.path, args.filename, args.file)
    const content = args.content ?? args.file_text ?? args.text ?? args.contents
    if (path && typeof content === 'string') {
      return [{ path, oldText: null, newText: clip(content, MAX_DIFF).text, status: 'added', draft: true }]
    }
  }
  if (name === 'edit' || name === 'edit_file' || name === 'str_replace') {
    const path = firstString(args.file_path, args.path, args.filename, args.file)
    const oldText = args.old_string ?? args.old_str ?? args.oldText
    const newText = args.new_string ?? args.new_str ?? args.newText
    if (path && typeof oldText === 'string' && typeof newText === 'string') {
      return [{
        path,
        oldText: clip(oldText, MAX_DIFF).text,
        newText: clip(newText, MAX_DIFF).text,
        status: 'modified',
        draft: true,
      }]
    }
  }
  if (name === 'apply_patch' || name === 'patch') {
    const text = args.patch ?? args.input ?? args.diff ?? args.content
    if (typeof text === 'string') return parsePatch(text).map((file) => ({
      ...file,
      hunks: file.hunks.map((hunk) => ({
        ...hunk,
        lines: hunk.lines.slice(0, 400),
      })).slice(0, 80),
    }))
  }
  return []
}

function describeOperation(name, category, args) {
  const path = firstString(args.file_path, args.path, args.filename, args.file, args.notebook_path)
  const command = firstString(args.command, args.cmd, args.script, args.code)
  const query = firstString(args.query, args.queries, args.pattern, args.search)
  const url = firstString(args.url, args.urls)
  const description = firstString(args.description, args.explanation, args.summary)
  const cwd = firstString(args.cwd, args.workdir, args.working_directory)
  let paths = path ? [path] : []
  if (paths.length === 0) {
    const patch = args.patch ?? args.input ?? args.diff
    if (typeof patch === 'string') paths = pathsFromPatch(patch)
  }

  let title = name
  if (category === 'terminal') title = '运行命令'
  else if (category === 'file') {
    if (EDIT_NAMES.has(name)) title = name.includes('delete') ? '删除文件' : name.includes('write') || name.includes('create') ? '写入文件' : '修改文件'
    else if (name === 'glob') title = '查找文件'
    else if (name === 'ls' || name === 'list') title = '列出目录'
    else title = '读取文件'
  } else if (category === 'search') title = '搜索内容'
  else if (category === 'web') title = name === 'web_search' ? '网络搜索' : '获取网页'
  else if (category === 'agent') title = name.startsWith('team_task') ? '协作任务' : name === 'workflow' ? '编排工作流' : name === 'send_message' ? '发送消息' : '调度智能体'
  else if (name === 'todo_write') title = '更新任务清单'
  else if (name === 'present') title = '交付文件'
  else if (name === 'skill') title = '加载技能'
  else if (name === 'job_output') title = '读取后台任务'
  else if (name === 'job_kill') title = '停止后台任务'

  const target = firstString(
    command, path, query, url,
    args.taskId, args.job_id, args.agent, args.name,
    description,
  )
  return {
    title,
    target: clip(target.replace(/\s+/g, ' ').trim(), 300).text,
    description: clip(description, 500).text,
    command: clip(command, 4000).text,
    path,
    paths: paths.slice(0, 40),
    cwd: clip(cwd, 500).text,
    query: clip(typeof query === 'string' ? query : stringifyMaybe(query), 1000).text,
    url,
  }
}

function newTurn(turn, time, prompt) {
  return { turn, startTime: time, prompt: prompt ?? '' }
}

function withTurn(state, turn, time) {
  if (state.turns.some((item) => item.turn === turn)) return state.turns
  const next = [...state.turns, newTurn(turn, time)]
  return next.slice(-MAX_TURNS)
}

function createEmptyState() {
  return { operations: [], turns: [], nextId: 1, currentTurn: 0 }
}

function upsertOperation(operations, operation) {
  const index = operations.findIndex((item) => item.id === operation.id)
  if (index === -1) return [...operations, operation].slice(-MAX_OPERATIONS)
  const next = operations.slice()
  next[index] = { ...next[index], ...operation }
  return next
}

/**
 * Pure reducer. Exported for tests and for anyone who wants to reason about
 * the timeline without loading the UI.
 */
export function applySessionEvent(state, event) {
  if (!isObject(event) || typeof event.type !== 'string') return state
  const time = typeof event.time === 'number' ? event.time : Date.now()
  const data = isObject(event.data) ? event.data : {}

  if (event.type === 'turn/start') {
    const turn = typeof data.turn === 'number' ? data.turn : state.currentTurn + 1
    if (turn === state.currentTurn && state.turns.some((item) => item.turn === turn)) return state
    const turns = withTurn(state, turn, time)
    return turns === state.turns ? state : { ...state, currentTurn: turn, turns }
  }

  if (event.type === 'user/message') {
    const message = isObject(data.message) ? data.message : data
    const source = isObject(message.source) ? message.source : {}
    if (source.kind !== 'user') return state
    const prompt = clip(contentText(message.content), MAX_PROMPT).text
    if (prompt === '') return state
    const turn = typeof data.turn === 'number' ? data.turn : state.currentTurn
    let turns = withTurn(state, turn, time)
    turns = turns.map((item) => item.turn === turn && item.prompt === '' ? { ...item, prompt } : item)
    return { ...state, turns }
  }

  if (event.type === 'tool/call') {
    const callId = firstString(data.callId, data.id, data.toolCallId)
    const rawName = firstString(data.name, data.toolName, data.tool)
    if (rawName === '') return state
    const name = normalizeName(rawName)
    const category = categoryFor(name)
    const args = parseArguments(data.arguments ?? data.input ?? data.args)
    const desc = describeOperation(name, category, args)
    const turn = typeof data.turn === 'number' ? data.turn : state.currentTurn
    const id = callId !== '' ? `call:${callId}` : `local:${state.nextId}`
    const operation = {
      id,
      callId,
      turn,
      step: typeof data.step === 'number' ? data.step : null,
      name,
      rawName,
      category,
      kind: category,
      ...desc,
      status: 'running',
      startTime: time,
      endTime: null,
      durationMs: null,
      output: '',
      outputTruncated: false,
      error: '',
      diffs: [],
      draftDiffs: draftDiffs(name, args),
      isError: false,
    }
    const operations = upsertOperation(state.operations, operation)
    const turns = withTurn(state, turn, time)
    return {
      ...state,
      operations,
      turns,
      currentTurn: turn > state.currentTurn ? turn : state.currentTurn,
      nextId: callId !== '' ? state.nextId : state.nextId + 1,
    }
  }

  if (event.type === 'tool/result') {
    const message = isObject(data.message) ? data.message : {}
    const source = isObject(message.source) ? message.source : {}
    const callId = firstString(source.callId, data.callId, data.toolCallId, message.callId)
    const id = callId !== '' ? `call:${callId}` : null
    if (id === null) return state
    const existingIndex = state.operations.findIndex((item) => item.id === id)
    const existing = existingIndex === -1 ? null : state.operations[existingIndex]
    const meta = isObject(data.meta) ? data.meta : (isObject(message.meta) ? message.meta : {})
    const rawOutput = contentText(message.content) || contentText(data.content) || stringifyMaybe(data.output)
    const output = clip(rawOutput, MAX_OUTPUT)
    const errorText = (value) => {
      if (typeof value === 'string') return value
      if (!isObject(value)) return ''
      return firstString(value.reason, value.message, value.code, value.name)
    }
    const rawError = firstString(errorText(data.error), errorText(message.error))
    const isError = message.isError === true || data.isError === true || meta.isError === true || rawError !== ''
    const error = clip(rawError || (isError ? output : ''), 6000).text
    const resultDiffs = normalizeMetaDiffs(meta)
    const startedAt = existing?.startTime ?? time
    const result = {
      id,
      callId,
      name: existing?.name ?? normalizeName(firstString(message.name, meta.name, source.name, 'tool')),
      rawName: existing?.rawName ?? firstString(message.name, meta.name, source.name, 'tool'),
      category: existing?.category ?? categoryFor(normalizeName(firstString(message.name, meta.name, source.name, 'tool'))),
      kind: existing?.kind ?? existing?.category ?? 'other',
      title: existing?.title ?? '工具调用',
      target: existing?.target ?? '',
      description: existing?.description ?? '',
      command: existing?.command ?? '',
      path: existing?.path ?? '',
      paths: existing?.paths ?? [],
      cwd: existing?.cwd ?? '',
      query: existing?.query ?? '',
      url: existing?.url ?? '',
      turn: existing?.turn ?? state.currentTurn,
      step: existing?.step ?? null,
      status: isError ? 'error' : 'success',
      startTime: startedAt,
      endTime: time,
      durationMs: Math.max(0, time - startedAt),
      output: output.text,
      outputTruncated: output.truncated,
      error,
      diffs: resultDiffs.length > 0 ? resultDiffs : (existing?.diffs ?? []),
      draftDiffs: existing?.draftDiffs ?? [],
      isError,
    }
    return { ...state, operations: upsertOperation(state.operations, result) }
  }

  return state
}

const diffHunkSchema = z.object({
  header: z.string(),
  oldStart: z.number().int().nonnegative(),
  newStart: z.number().int().nonnegative(),
  lines: z.array(z.object({
    type: z.enum(['add', 'del', 'ctx']),
    text: z.string(),
  })),
})

const diffSchema = z.object({
  path: z.string(),
  oldText: z.string().nullable().optional(),
  newText: z.string().nullable().optional(),
  status: z.string().optional(),
  draft: z.boolean().optional(),
  moveTo: z.string().optional(),
  hunks: z.array(diffHunkSchema).optional(),
})

const operationSchema = z.object({
  id: z.string(),
  callId: z.string(),
  turn: z.number().int(),
  step: z.number().int().nullable(),
  name: z.string(),
  rawName: z.string(),
  category: z.enum(['file', 'terminal', 'search', 'web', 'agent', 'other']),
  kind: z.string(),
  title: z.string(),
  target: z.string(),
  description: z.string(),
  command: z.string(),
  path: z.string(),
  paths: z.array(z.string()),
  cwd: z.string(),
  query: z.string(),
  url: z.string(),
  status: z.enum(['running', 'success', 'error']),
  startTime: z.number(),
  endTime: z.number().nullable(),
  durationMs: z.number().nullable(),
  output: z.string(),
  outputTruncated: z.boolean(),
  error: z.string(),
  diffs: z.array(diffSchema),
  draftDiffs: z.array(diffSchema),
  isError: z.boolean(),
})

export const operationsStateSchema = z.object({
  operations: z.array(operationSchema),
  turns: z.array(z.object({
    turn: z.number().int(),
    startTime: z.number(),
    prompt: z.string(),
  })),
  nextId: z.number().int().positive(),
  currentTurn: z.number().int().nonnegative(),
})

export const agentOperationsProjection = {
  key: PROJECTION_KEY,
  stateVersion: 1,
  stateSchema: operationsStateSchema,
  init: () => createEmptyState(),
  apply: applySessionEvent,
  wire: {
    viewSchema: operationsStateSchema,
    view: (state) => state,
    // This projection is a large UI view, not a token-saving summary. Keep it
    // out of the summary set consumed by the model.
    summary: false,
  },
}

/** Cordis plugin entry point. Registration is tied to this fiber's lifetime. */
export async function apply(ctx) {
  await ctx.sessionProjections.register(agentOperationsProjection)
  ctx.logger.info('dsh-agent-ops: registered session projection %s', PROJECTION_KEY)
}

// Exposed for tests and for reuse by future host-side extensions.
export const internals = {
  createEmptyState,
  parseArguments,
  parsePatch,
  draftDiffs,
  normalizeMetaDiffs,
  clip,
  describeOperation,
  RUNNING_STATUSES,
}
