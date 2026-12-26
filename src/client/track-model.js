/**
 * Trace — live code stream model.
 *
 * The durable operation projection only learns about a tool call after the
 * model has finished producing its arguments. This module fills that gap. It
 * consumes the client's transient `assistant/live-chunk` events and turns raw,
 * still-incomplete tool arguments into a readable draft of the file that is
 * being written or edited right now.
 *
 * Everything in this file is plain JavaScript without DOM or React imports so
 * it can be exercised under `node --test`.
 */

const WRITE_TOOLS = new Set(['write', 'write_file', 'create', 'create_file'])
const EDIT_TOOLS = new Set(['edit', 'edit_file', 'str_replace', 'str_replace_editor', 'notebook_edit'])
const MULTI_EDIT_TOOLS = new Set(['multi_edit', 'multiedit'])
const PATCH_TOOLS = new Set(['apply_patch', 'patch'])
const COMMAND_TOOLS = new Set(['bash', 'shell', 'pwsh', 'powershell', 'cmd', 'terminal', 'run_command', 'execute'])

export const MAX_TRACK_ATTEMPTS = 8

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function firstString(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value !== '') return value
    if (typeof value === 'number') return String(value)
  }
  return ''
}

/** Names may arrive namespaced (`mcp__server__write`, `functions.edit`). */
export function normalizeToolName(raw) {
  const name = typeof raw === 'string' ? raw : ''
  const parts = name.split(/__|[.:/]/).filter(Boolean)
  return (parts.at(-1) ?? name).toLowerCase()
}

/**
 * Parse a JSON prefix without requiring it to be valid yet.
 *
 * `{"content":"const a = 1;\nconst b` yields `{content: "const a = 1;\nconst b"}`.
 * Already-complete fields stay available while later ones are still streaming.
 * A trailing incomplete escape is discarded rather than shown as garbage.
 *
 * @param {string} input
 * @returns {{ value: any, complete: boolean }}
 */
export function parseLooseJson(input) {
  const source = typeof input === 'string' ? input : ''
  let index = 0
  let incomplete = false

  const isSpace = (ch) => ch === ' ' || ch === '\n' || ch === '\r' || ch === '\t'
  const skipSpace = () => {
    while (index < source.length && isSpace(source[index])) index++
  }

  const readString = () => {
    // `index` points at the opening quote.
    index++
    let out = ''
    let closed = false
    while (index < source.length) {
      const ch = source[index++]
      if (ch === '"') {
        closed = true
        break
      }
      if (ch !== '\\') {
        out += ch
        continue
      }
      if (index >= source.length) {
        incomplete = true
        break
      }
      const esc = source[index++]
      if (esc === 'n') out += '\n'
      else if (esc === 'r') out += '\r'
      else if (esc === 't') out += '\t'
      else if (esc === 'b') out += '\b'
      else if (esc === 'f') out += '\f'
      else if (esc === 'u') {
        let hex = ''
        while (hex.length < 4 && index < source.length) {
          const next = source[index]
          if (!/[0-9a-fA-F]/.test(next)) break
          hex += next
          index++
        }
        // A dangling \u escape at the tail of the stream is not content yet.
        if (hex.length < 4) {
          incomplete = true
          return out
        }
        out += String.fromCharCode(parseInt(hex, 16))
      } else if (esc === '\n') {
        // Tool arguments occasionally contain a literal newline after a
        // backslash while streaming. Treat it as a line continuation.
      } else {
        out += esc
      }
    }
    if (!closed) incomplete = true
    return out
  }

  const readNumber = () => {
    const start = index
    while (index < source.length && /[0-9eE+\-.]/.test(source[index])) index++
    const text = source.slice(start, index)
    if (index >= source.length) incomplete = true
    const number = Number(text)
    return Number.isFinite(number) ? number : undefined
  }

  const readLiteral = (word, value) => {
    const rest = source.slice(index)
    if (word.startsWith(rest)) {
      index = source.length
      incomplete = true
      return undefined
    }
    if (rest.startsWith(word)) {
      index += word.length
      return value
    }
    return undefined
  }

  let readValue

  const readArray = () => {
    // `index` is already past '['.
    const array = []
    while (true) {
      skipSpace()
      if (index >= source.length) {
        incomplete = true
        return array
      }
      if (source[index] === ']') {
        index++
        return array
      }
      if (source[index] === ',') {
        index++
        continue
      }
      const before = index
      const value = readValue()
      if (value !== undefined) array.push(value)
      if (index === before) {
        // Unrecognised input: stop rather than spin over it.
        incomplete = true
        return array
      }
      skipSpace()
      if (index >= source.length) {
        incomplete = true
        return array
      }
      if (source[index] === ',') {
        index++
        continue
      }
      if (source[index] === ']') {
        index++
        return array
      }
      // A truncated nested value (normally an unterminated string) leaves us
      // at EOF; anything else means the prefix is not parseable yet.
      incomplete = true
      return array
    }
  }

  const readObject = () => {
    // `index` is already past '{'.
    const object = {}
    while (true) {
      skipSpace()
      if (index >= source.length) {
        incomplete = true
        return object
      }
      if (source[index] === '}') {
        index++
        return object
      }
      if (source[index] === ',') {
        index++
        continue
      }
      if (source[index] !== '"') {
        incomplete = true
        return object
      }
      const key = readString()
      if (incomplete) return object
      skipSpace()
      if (source[index] !== ':') {
        incomplete = true
        return object
      }
      index++
      const before = index
      const value = readValue()
      if (value !== undefined) object[key] = value
      if (index === before && index >= source.length) {
        incomplete = true
        return object
      }
      skipSpace()
      if (index >= source.length) {
        incomplete = true
        return object
      }
      if (source[index] === ',') {
        index++
        continue
      }
      if (source[index] === '}') {
        index++
        return object
      }
      incomplete = true
      return object
    }
  }

  readValue = () => {
    skipSpace()
    if (index >= source.length) {
      incomplete = true
      return undefined
    }
    const ch = source[index]
    if (ch === '{') {
      index++
      return readObject()
    }
    if (ch === '[') {
      index++
      return readArray()
    }
    if (ch === '"') return readString()
    if (ch === 't') return readLiteral('true', true)
    if (ch === 'f') return readLiteral('false', false)
    if (ch === 'n') return readLiteral('null', null)
    if (ch === '-' || (ch >= '0' && ch <= '9')) return readNumber()
    return undefined
  }

  let value
  if (source.trim() === '') {
    return { value: undefined, complete: false }
  }
  value = readValue()
  skipSpace()
  const complete = !incomplete && index >= source.length
  return { value, complete }
}

function textPreviewLines(text) {
  const normalized = String(text ?? '').replace(/\r\n?/g, '\n')
  if (normalized === '') return []
  const lines = normalized.split('\n')
  if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop()
  return lines
}

function draftStats(text, added = null, removed = 0) {
  return {
    added: added === null ? textPreviewLines(text).length : added,
    removed,
    chars: typeof text === 'string' ? text.length : 0,
  }
}

/** Split a Codex-style `apply_patch` document, tolerating a partial tail. */
export function parseLivePatch(text) {
  const files = []
  let current = null
  const source = typeof text === 'string' ? text : ''
  for (const line of source.split(/\r?\n/)) {
    const header = line.match(/^\*\*\* (Add|Update|Delete) File:\s*(.*)$/)
    if (header) {
      current = {
        path: header[2].trim(),
        status: header[1] === 'Add' ? 'added' : header[1] === 'Delete' ? 'deleted' : 'modified',
        hunks: [],
      }
      files.push(current)
      continue
    }
    const move = line.match(/^\*\*\* Move to:\s*(.*)$/)
    if (move && current) {
      current.moveTo = move[1].trim()
      continue
    }
    if (!current || line.startsWith('*** ')) continue
    const info = line.match(/^@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)(?:,\d+)?\s+@@/)
    if (info) {
      current.hunks.push({
        header: line,
        oldStart: Number(info[1]),
        newStart: Number(info[2]),
        lines: [],
      })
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
      hunk.lines.push({
        type: line[0] === '+' ? 'add' : line[0] === '-' ? 'del' : 'ctx',
        text: line.slice(1),
      })
    }
  }
  return files
}

function makeFileFromText(path, kind, oldText, newText, key) {
  const safeOld = typeof oldText === 'string' ? oldText : ''
  const safeNew = typeof newText === 'string' ? newText : ''
  return {
    key: String(key),
    path,
    kind,
    previewMode: kind === 'write' ? 'write' : 'edit',
    oldText: safeOld,
    newText: safeNew,
    hunks: null,
    status: kind === 'write' ? 'generating' : 'editing',
    moveTo: '',
  }
}

function summarizeWrite(normalized, args, complete, identity) {
  const path = firstString(args.file_path, args.path, args.filename, args.file)
  const content = firstString(args.content, args.file_text, args.text, args.contents)
  return {
    kind: 'write',
    name: normalized,
    path,
    command: '',
    complete: Boolean(complete),
    files: [makeFileFromText(path, 'write', '', content, `${identity}:0`)],
    title: '正在写入文件',
    summary: content,
  }
}

function summarizeEdit(normalized, args, complete, identity) {
  const path = firstString(args.file_path, args.path, args.filename, args.file, args.notebook_path)
  const items = MULTI_EDIT_TOOLS.has(normalized) && Array.isArray(args.edits)
    ? args.edits.filter(isObject)
    : [args]
  const files = items.map((item, index) => {
    const oldText = firstString(item.old_string, item.old_str, item.oldText, item.old_text)
    const hasNew = ['new_string', 'new_str', 'newText', 'new_text'].some((key) => Object.prototype.hasOwnProperty.call(item, key))
    // While the model is still streaming the old side, keep showing the
    // original lines as context instead of a block of red deletions.
    const newText = hasNew ? firstString(item.new_string, item.new_str, item.newText, item.new_text) : oldText
    return makeFileFromText(path, 'edit', oldText, newText, `${identity}:${index}`)
  })
  return {
    kind: 'edit',
    name: normalized,
    path,
    command: '',
    complete: Boolean(complete),
    files,
    title: '正在修改代码',
    summary: files.map((file) => file.newText).join('\n'),
  }
}

function summarizePatch(normalized, args, complete, identity) {
  const text = firstString(args.patch, args.input, args.diff, args.content)
  const parsed = parseLivePatch(text)
  const files = parsed.map((file, index) => ({
    key: `${identity}:p${index}`,
    path: file.path,
    kind: 'patch',
    previewMode: 'patch',
    oldText: null,
    newText: null,
    hunks: file.hunks,
    status: file.status,
    moveTo: file.moveTo ?? '',
  }))
  return {
    kind: 'patch',
    name: normalized,
    path: files[0]?.path ?? '',
    command: '',
    complete: Boolean(complete),
    files,
    title: files.length > 1 ? `正在生成 ${files.length} 个文件的补丁` : '正在生成补丁',
    summary: text,
  }
}

/**
 * Turn a (possibly partial) tool call into a display-oriented draft.
 *
 * @param {{ name?: string, args?: string, complete?: boolean, identity?: string }} call
 * @returns {{
 *   kind: 'write'|'edit'|'patch'|'command'|'other',
 *   name: string,
 *   path: string,
 *   command: string,
 *   complete: boolean,
 *   title: string,
 *   files: Array<object>,
 *   summary: string,
 * }}
 */
export function summarizeToolCall(call) {
  const rawName = firstString(call?.name)
  const normalized = normalizeToolName(rawName)
  const parsed = parseLooseJson(typeof call?.args === 'string' ? call.args : call?.args && typeof call.args === 'object' ? JSON.stringify(call.args) : '')
  const args = isObject(parsed.value) ? parsed.value : {}
  const complete = call?.complete === true && parsed.complete
  const identity = firstString(call?.identity, normalized || 'tool')

  if (PATCH_TOOLS.has(normalized)) return summarizePatch(normalized, args, complete, identity)
  if (WRITE_TOOLS.has(normalized)) return summarizeWrite(normalized, args, complete, identity)
  if (EDIT_TOOLS.has(normalized) || MULTI_EDIT_TOOLS.has(normalized)) return summarizeEdit(normalized, args, complete, identity)
  if (COMMAND_TOOLS.has(normalized)) {
    const command = firstString(args.command, args.cmd, args.script, args.code)
    return {
      kind: 'command',
      name: normalized,
      path: '',
      command,
      complete,
      files: [],
      title: '正在生成命令',
      summary: command,
    }
  }
  const description = firstString(args.description, args.explanation, args.summary, args.query, args.url)
  return {
    kind: 'other',
    name: normalized || 'tool',
    path: firstString(args.file_path, args.path, args.filename, args.file),
    command: firstString(args.command, args.cmd),
    complete,
    files: [],
    title: normalized ? `正在调用 ${normalized}` : '正在生成工具调用',
    summary: description,
  }
}

function invalidateBlock(block) {
  block._summary = null
  block._summaryArgs = null
  block._summaryComplete = null
}

function ensureAttempt(store, event, data) {
  const key = data.attemptId ?? 'current'
  let attempt = store._getAttempt(key)
  if (!attempt) {
    attempt = {
      id: key,
      turn: typeof data.turn === 'number' ? data.turn : null,
      step: typeof data.step === 'number' ? data.step : null,
      startedAt: typeof event.time === 'number' ? event.time : Date.now(),
      updatedAt: typeof event.time === 'number' ? event.time : Date.now(),
      blocks: new Map(),
      blockOrder: [],
      finishReason: null,
    }
    store._putAttempt(attempt)
  }
  if (typeof data.turn === 'number') attempt.turn = data.turn
  if (typeof data.step === 'number') attempt.step = data.step
  if (typeof event.time === 'number' && event.time > attempt.updatedAt) attempt.updatedAt = event.time
  return attempt
}

function ensureBlock(attempt, index, kind) {
  let block = attempt.blocks.get(index)
  if (!block) {
    block = {
      index,
      kind: kind || 'text',
      text: '',
      reasoning: '',
      toolId: '',
      name: '',
      args: '',
      block: null,
      closed: false,
      updatedAt: 0,
      _summary: null,
      _summaryArgs: null,
      _summaryComplete: null,
    }
    attempt.blocks.set(index, block)
    attempt.blockOrder.push(index)
  } else if (kind && block.kind === 'text' && !block.text && !block.block) {
    block.kind = kind
  }
  return block
}

function applyLiveChunk(store, event) {
  if (!event || event.type !== 'assistant/live-chunk') return false
  const data = isObject(event.data) ? event.data : {}
  const chunk = isObject(data.chunk) ? data.chunk : null
  if (!chunk) return false
  const attempt = ensureAttempt(store, event, data)
  const time = typeof event.time === 'number' ? event.time : Date.now()
  const index = typeof chunk.index === 'number' ? chunk.index : 0
  let changed = false

  if (chunk.type === 'text-delta' || chunk.type === 'reasoning-delta') {
    const block = ensureBlock(attempt, index, chunk.type === 'text-delta' ? 'text' : 'reasoning')
    if (block.block) return changed
    if (chunk.type === 'text-delta') block.text += typeof chunk.text === 'string' ? chunk.text : ''
    else block.reasoning += typeof chunk.text === 'string' ? chunk.text : ''
    block.updatedAt = time
    changed = true
  } else if (chunk.type === 'tool-call-delta') {
    const block = ensureBlock(attempt, index, 'tool-call')
    if (block.block) return changed
    if (typeof chunk.id === 'string') block.toolId = chunk.id
    if (typeof chunk.name === 'string' && chunk.name !== '') block.name = chunk.name
    block.args += typeof chunk.argumentsDelta === 'string' ? chunk.argumentsDelta : ''
    block.updatedAt = time
    invalidateBlock(block)
    changed = true
  } else if (chunk.type === 'block-start') {
    const block = ensureBlock(attempt, index, chunk.blockType || 'text')
    block.updatedAt = time
    changed = true
  } else if (chunk.type === 'block-end') {
    const terminal = isObject(chunk.block) ? chunk.block : null
    const kind = terminal?.type === 'tool-call' ? 'tool-call' : terminal?.type === 'reasoning' ? 'reasoning' : terminal?.type === 'text' ? 'text' : undefined
    const block = ensureBlock(attempt, index, kind)
    if (block.block || !terminal) return changed
    block.block = terminal
    block.closed = true
    block.updatedAt = time
    if (terminal.type === 'tool-call') {
      block.toolId = typeof terminal.id === 'string' ? terminal.id : block.toolId
      block.name = typeof terminal.name === 'string' ? terminal.name : block.name
      block.args = typeof terminal.arguments === 'string' ? terminal.arguments : block.args
    } else if (terminal.type === 'text') {
      block.text = typeof terminal.text === 'string' ? terminal.text : block.text
    } else if (terminal.type === 'reasoning') {
      block.reasoning = typeof terminal.text === 'string' ? terminal.text : block.reasoning
    }
    invalidateBlock(block)
    changed = true
  } else if (chunk.type === 'finish') {
    attempt.finishReason = chunk.reason ?? 'finished'
    attempt.updatedAt = time
    changed = true
  }
  if (changed) store._touch()
  return changed
}

/**
 * A small observable state holder for the transient feed. It only understands
 * the client's event-window shape and never emits into the session.
 */
export function createTrackStore() {
  let attempts = []
  let running = false
  let lastRevision = null
  let version = 0
  let touchedAt = 0

  const store = {
    _getAttempt(id) {
      return attempts.find((attempt) => attempt.id === id)
    },
    _putAttempt(attempt) {
      attempts.push(attempt)
      if (attempts.length > MAX_TRACK_ATTEMPTS) attempts = attempts.slice(-MAX_TRACK_ATTEMPTS)
      touchedAt = Math.max(touchedAt, attempt.updatedAt || Date.now())
    },
    _touch() {
      version++
      let latest = 0
      for (const attempt of attempts) latest = Math.max(latest, attempt.updatedAt || 0)
      touchedAt = latest
    },
    getAttempts() {
      return attempts
    },
    getVersion() {
      return version
    },
    isRunning() {
      return running
    },
    getTouchedAt() {
      return touchedAt
    },
    setRunning(next) {
      const value = Boolean(next)
      if (running === value) return false
      running = value
      version++
      return true
    },
    reset() {
      attempts = []
      lastRevision = null
      touchedAt = 0
      version++
    },
    /** Ingest the full event window (initial load, reconnect, or a missed delta). */
    replaceFromEntries(entries) {
      attempts = []
      lastRevision = null
      if (Array.isArray(entries)) {
        for (const entry of entries) applyEntry(store, entry)
      }
      version++
    },
    /**
     * Apply the latest event-window snapshot. Incremental changes are O(1) for
     * transient chunks; a revision gap safely falls back to the full window.
     */
    ingestWindow(window) {
      if (!isObject(window)) return false
      const revision = window.revision
      if (revision === lastRevision) return false
      if (lastRevision === null || revision !== lastRevision + 1 || !isObject(window.change)) {
        const before = attempts
        attempts = []
        if (Array.isArray(window.entries)) {
          for (const entry of window.entries) applyEntry(store, entry)
        }
        lastRevision = revision ?? null
        version++
        return true
      }
      const change = window.change
      lastRevision = revision
      let changed = false
      if (change.kind === 'replace') {
        const before = attempts
        attempts = []
        if (Array.isArray(change.entries)) {
          for (const entry of change.entries) changed = applyEntry(store, entry) || changed
        }
        if (attempts.length !== before.length || changed) changed = true
      } else if (change.kind === 'append') {
        if (Array.isArray(change.entries)) {
          for (const entry of change.entries) changed = applyEntry(store, entry) || changed
        }
      } else if (change.kind === 'settle-assistant') {
        const next = attempts.filter((attempt) => attempt.id !== change.attemptId)
        if (next.length !== attempts.length) {
          attempts = next
          changed = true
        }
      }
      if (changed) version++
      return changed
    },
  }

  return store
}

function applyEntry(store, entry) {
  if (!isObject(entry) || !isObject(entry.event)) return false
  if (entry.type === 'transient' || entry.event.type === 'assistant/live-chunk') {
    return applyLiveChunk(store, entry.event)
  }
  return false
}

function summaryForBlock(block) {
  const identity = `${block.toolId || 'tool'}:${block.index}`
  if (block._summary && block._summaryArgs === block.args && block._summaryComplete === Boolean(block.closed)) {
    return block._summary
  }
  const summary = summarizeToolCall({
    name: block.name,
    args: block.args,
    complete: Boolean(block.closed),
    identity,
  })
  block._summary = summary
  block._summaryArgs = block.args
  block._summaryComplete = Boolean(block.closed)
  return summary
}

function blocksOf(attempt) {
  return attempt.blockOrder.map((index) => attempt.blocks.get(index)).filter(Boolean)
}

/**
 * Pick the live stage to display from the in-flight attempts.
 *
 * Preference order: a file being written/edited/patched, then a command being
 * generated, then assistant prose, then an idle thinking placeholder.
 */
export function deriveLiveStage(attempts) {
  const list = Array.isArray(attempts) ? attempts.filter(isObject) : []
  if (list.length === 0) return { kind: 'none', files: [], text: '', title: '等待操作' }

  // The newest attempt with file operations wins; if the newest attempt is a
  // plain text follow-up, show that instead of leaving an older file stuck on
  // screen forever.
  for (let index = list.length - 1; index >= 0; index--) {
    const attempt = list[index]
    const blocks = blocksOf(attempt)
    const toolEntries = blocks
      .filter((block) => block.kind === 'tool-call' || block.block?.type === 'tool-call')
      .map((block) => ({ block, summary: summaryForBlock(block) }))
    const fileEntries = toolEntries.filter((entry) => entry.summary.files.length > 0)
    if (fileEntries.length > 0) {
      const latest = fileEntries[fileEntries.length - 1]
      const files = fileEntries.flatMap((entry) => entry.summary.files).map((file) => ({
        ...file,
        blockKey: latest.block.index,
      }))
      return {
        kind: 'file',
        attemptId: attempt.id,
        turn: attempt.turn,
        step: attempt.step,
        title: latest.summary.title,
        toolName: latest.summary.name,
        stageKey: `live:${attempt.id}:${latest.block.index}`,
        files,
        text: '',
        updatedAt: attempt.updatedAt,
        startedAt: attempt.startedAt,
        thinking: '',
      }
    }
    if (toolEntries.length > 0) {
      const latest = toolEntries[toolEntries.length - 1]
      return {
        kind: 'tool',
        attemptId: attempt.id,
        turn: attempt.turn,
        step: attempt.step,
        title: latest.summary.title,
        toolName: latest.summary.name,
        stageKey: `live:${attempt.id}:${latest.block.index}:tool`,
        files: [],
        text: latest.summary.command || latest.summary.summary,
        command: latest.summary.command,
        updatedAt: attempt.updatedAt,
        startedAt: attempt.startedAt,
        thinking: '',
      }
    }
    for (let blockIndex = blocks.length - 1; blockIndex >= 0; blockIndex--) {
      const block = blocks[blockIndex]
      if (block.kind === 'reasoning' && (block.reasoning || block.block?.text)) {
        return {
          kind: 'prose',
          attemptId: attempt.id,
          turn: attempt.turn,
          step: attempt.step,
          title: '正在思考',
          toolName: '',
          stageKey: `live:${attempt.id}:${block.index}:reasoning`,
          files: [],
          text: block.block?.text ?? block.reasoning,
          command: '',
          updatedAt: block.updatedAt || attempt.updatedAt,
          startedAt: attempt.startedAt,
          thinking: true,
        }
      }
      if (block.kind === 'text' && (block.text || block.block?.text)) {
        return {
          kind: 'prose',
          attemptId: attempt.id,
          turn: attempt.turn,
          step: attempt.step,
          title: '正在回复',
          toolName: '',
          stageKey: `live:${attempt.id}:${block.index}:text`,
          files: [],
          text: block.block?.text ?? block.text,
          command: '',
          updatedAt: block.updatedAt || attempt.updatedAt,
          startedAt: attempt.startedAt,
          thinking: false,
        }
      }
    }
    return {
      kind: 'thinking',
      attemptId: attempt.id,
      turn: attempt.turn,
      step: attempt.step,
      title: '正在准备下一步',
      toolName: '',
      stageKey: `live:${attempt.id}:thinking`,
      files: [],
      text: '',
      command: '',
      updatedAt: attempt.updatedAt,
      startedAt: attempt.startedAt,
      thinking: true,
    }
  }
  return { kind: 'none', files: [], text: '', title: '等待操作' }
}

function durableFileFromDiff(diff, index, op) {
  const rawStatus = typeof diff.status === 'string' ? diff.status.toLowerCase() : ''
  const path = firstString(diff.path, diff.file, diff.filename, op?.path)
  const hasHunks = Array.isArray(diff.hunks) && diff.hunks.length > 0
  const hasText = typeof diff.oldText === 'string' || typeof diff.newText === 'string'
  let status = 'modified'
  if (rawStatus === 'added' || rawStatus === 'add' || rawStatus === 'created' || rawStatus === 'create') status = 'added'
  else if (rawStatus === 'deleted' || rawStatus === 'delete' || rawStatus === 'removed') status = 'deleted'
  else if (typeof diff.oldText !== 'string' && typeof diff.newText === 'string') status = 'added'
  else if (typeof diff.newText !== 'string' && typeof diff.oldText === 'string') status = 'deleted'
  const previewMode = hasHunks ? 'patch' : status === 'added' && typeof diff.oldText !== 'string' ? 'write' : 'edit'
  return {
    key: `${op?.id ?? 'op'}:${index}`,
    path,
    kind: 'durable',
    previewMode,
    oldText: typeof diff.oldText === 'string' ? diff.oldText : '',
    newText: typeof diff.newText === 'string' ? diff.newText : '',
    hunks: hasHunks ? diff.hunks : null,
    status,
    moveTo: typeof diff.moveTo === 'string' ? diff.moveTo : '',
    hasText,
  }
}

/** Extract code-bearing files from a durable operation (result diffs win over draft preview). */
export function durableFilesFor(op) {
  if (!isObject(op)) return []
  const diffs = Array.isArray(op.diffs) && op.diffs.length > 0
    ? op.diffs
    : Array.isArray(op.draftDiffs) ? op.draftDiffs : []
  return diffs
    .filter((diff) => isObject(diff) && (firstString(diff.path, diff.file, diff.filename) !== '' || diff.hunks))
    .map((diff, index) => durableFileFromDiff(diff, index, op))
}

/**
 * Stage for the most recent durable operation. A file tool keeps its editor,
 * a terminal call keeps its console, and every other tool keeps its operation
 * card. Older file edits must not jump back on screen just because the newest
 * operation was a command.
 */
export function pickDurableStage(operations) {
  const list = Array.isArray(operations) ? operations : []
  const op = list[list.length - 1] ?? null
  if (op) {
    const files = durableFilesFor(op)
    if (files.length > 0) {
      return {
        kind: 'file',
        op,
        files,
        stageKey: `durable:${op.id}`,
      }
    }
    if (op.category === 'terminal') {
      return { kind: 'console', op, files: [], stageKey: `durable:${op.id}` }
    }
    return {
      kind: 'operation',
      op,
      files: [],
      stageKey: `durable:${op.id}`,
    }
  }
  return { kind: 'none', op: null, files: [], stageKey: 'durable:none' }
}

/**
 * Decide which stage stays visible while the model is thinking or writing a
 * prose reply between tool calls.
 *
 * Live file/tool drafts are immediate and always win. Live prose, however, is
 * not a new "page": if there is a durable stage from the last operation, that
 * editor or console must stay exactly where it is until the next tool starts.
 * Only when no operation exists yet do we show the thinking/prose placeholder.
 *
 * @param {object|null} liveStage    result of deriveLiveStage
 * @param {object|null} durableStage result of pickDurableStage
 */
export function selectTrackStage(liveStage, durableStage) {
  const live = isObject(liveStage) ? liveStage : { kind: 'none' }
  const durable = isObject(durableStage) ? durableStage : { kind: 'none' }
  const hasLiveWork = live.kind === 'file' || live.kind === 'tool' || live.kind === 'console' || live.kind === 'operation'
  if (hasLiveWork) {
    return {
      stage: live,
      live: true,
      waitingForModel: false,
      activity: 'LIVE',
    }
  }
  if (durable.kind !== 'none') {
    const waiting = live.kind !== 'none'
    return {
      stage: durable,
      live: waiting,
      waitingForModel: waiting,
      activity: waiting ? (live.kind === 'prose' && !live.thinking ? 'STREAM' : 'THINKING') : 'IDLE',
    }
  }
  return {
    stage: live,
    live: live.kind !== 'none',
    waitingForModel: false,
    activity: live.kind === 'thinking' ? 'THINKING' : live.kind === 'prose' ? 'STREAM' : 'IDLE',
  }
}

function splitPreviewLines(text) {
  return textPreviewLines(text)
}

/**
 * Line-based diff rows for durable edits and live edit drafts. Mirrors the
 * timeline's LCS viewer but lives here so the code stage can render rows with
 * JetBrains-style old/new gutters without importing React code.
 */
export function computeLineDiffRows(oldText, newText) {
  const a = splitPreviewLines(oldText ?? '')
  const b = splitPreviewLines(newText ?? '')
  let start = 0
  while (start < a.length && start < b.length && a[start] === b[start]) start++
  let endA = a.length
  let endB = b.length
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--
    endB--
  }
  const rows = []
  let oldNo = 1
  let newNo = 1
  for (let i = 0; i < start; i++) rows.push({ type: 'ctx', oldNo: oldNo++, newNo: newNo++, text: a[i] })
  const aMid = a.slice(start, endA)
  const bMid = b.slice(start, endB)
  if (aMid.length * bMid.length <= 250000) {
    const dp = Array.from({ length: aMid.length + 1 }, () => new Uint32Array(bMid.length + 1))
    for (let i = aMid.length - 1; i >= 0; i--) {
      for (let j = bMid.length - 1; j >= 0; j--) {
        dp[i][j] = aMid[i] === bMid[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1])
      }
    }
    let i = 0
    let j = 0
    while (i < aMid.length && j < bMid.length) {
      if (aMid[i] === bMid[j]) {
        rows.push({ type: 'ctx', oldNo: oldNo++, newNo: newNo++, text: aMid[i] })
        i++
        j++
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        rows.push({ type: 'del', oldNo: oldNo++, newNo: null, text: aMid[i++] })
      } else {
        rows.push({ type: 'add', oldNo: null, newNo: newNo++, text: bMid[j++] })
      }
    }
    while (i < aMid.length) rows.push({ type: 'del', oldNo: oldNo++, newNo: null, text: aMid[i++] })
    while (j < bMid.length) rows.push({ type: 'add', oldNo: null, newNo: newNo++, text: bMid[j++] })
  } else {
    for (const line of aMid) rows.push({ type: 'del', oldNo: oldNo++, newNo: null, text: line })
    for (const line of bMid) rows.push({ type: 'add', oldNo: null, newNo: newNo++, text: line })
  }
  for (let i = endA; i < a.length; i++) rows.push({ type: 'ctx', oldNo: oldNo++, newNo: newNo++, text: a[i] })
  return rows
}

/** Convert either text or hunks from a file draft into renderable rows. */
export function previewRowsForFile(file) {
  if (!isObject(file)) return []
  if (file.previewMode === 'patch' && Array.isArray(file.hunks)) {
    const rows = []
    for (const hunk of file.hunks) {
      rows.push({ type: 'hunk', text: hunk.header || '@@' })
      let oldNo = Number.isFinite(hunk.oldStart) ? hunk.oldStart : 1
      let newNo = Number.isFinite(hunk.newStart) ? hunk.newStart : 1
      for (const line of hunk.lines ?? []) {
        const kind = line.type === 'add' ? 'add' : line.type === 'del' ? 'del' : 'ctx'
        rows.push({
          type: kind,
          oldNo: kind === 'add' ? null : oldNo++,
          newNo: kind === 'del' ? null : newNo++,
          text: typeof line.text === 'string' ? line.text : '',
        })
      }
    }
    return rows
  }
  if (file.previewMode === 'write') {
    const lines = splitPreviewLines(file.newText ?? '')
    if (lines.length === 0) return []
    return lines.map((text, index) => ({ type: 'add', oldNo: null, newNo: index + 1, text }))
  }
  return computeLineDiffRows(file.oldText ?? '', file.newText ?? '')
}

/** Count added/deleted/text lines in a draft for stage statistics. */
export function countFileRows(rows) {
  let added = 0
  let removed = 0
  let code = 0
  for (const row of rows) {
    if (!row || row.type === 'hunk' || row.type === 'skip') continue
    code++
    if (row.type === 'add') added++
    else if (row.type === 'del') removed++
  }
  return { added, removed, code }
}

/**
 * Collapse long unchanged runs in a line diff while keeping a little context
 * on both sides of every change. This is what turns a full-file edit into a
 * reviewable hunk view inside the narrow right sidebar.
 */
export function compactDiffRows(rows, context = 3) {
  if (!Array.isArray(rows) || rows.length === 0) return []
  const keep = Math.max(0, Math.floor(Number.isFinite(context) ? context : 3))
  const hasChange = rows.some((row) => row && (row.type === 'add' || row.type === 'del'))
  if (!hasChange) return rows.slice()
  const out = []
  let i = 0
  while (i < rows.length) {
    const row = rows[i]
    if (!row || row.type !== 'ctx') {
      if (row) out.push(row)
      i++
      continue
    }
    let j = i
    while (j < rows.length && rows[j]?.type === 'ctx') j++
    const run = rows.slice(i, j)
    const before = i > 0
    const after = j < rows.length
    const head = before ? keep : 0
    const tail = after ? keep : 0
    if (run.length <= head + tail + 1) {
      out.push(...run)
    } else {
      if (head > 0) out.push(...run.slice(0, head))
      out.push({ type: 'skip', count: run.length - head - tail, text: '' })
      if (tail > 0) out.push(...run.slice(-tail))
    }
    i = j
  }
  return out
}

/** Number of contiguous add/delete groups, used for "N changes" summaries. */
export function countChangeBlocks(rows) {
  if (!Array.isArray(rows)) return 0
  let blocks = 0
  let inBlock = false
  for (const row of rows) {
    if (row?.type === 'add' || row?.type === 'del') {
      if (!inBlock) blocks++
      inBlock = true
    } else if (row?.type !== 'hunk' && row?.type !== 'skip') {
      inBlock = false
    }
  }
  return blocks
}

/** Total characters carried by renderable rows (used by the typing reveal). */
export function rowTextLength(rows) {
  if (!Array.isArray(rows)) return 0
  let total = 0
  for (const row of rows) {
    if (row?.type === 'skip') continue
    if (typeof row?.text === 'string') total += row.text.length
  }
  return total
}

/**
 * Return only the part of `rows` that fits in a character budget. The boundary
 * row is sliced so a stream can be revealed character by character without
 * waiting for a whole line. Empty rows sitting exactly on the boundary are kept
 * so a freshly inserted blank line can still receive the insertion caret.
 */
export function revealRowsByBudget(rows, budget) {
  if (!Array.isArray(rows)) return []
  let remaining = Number.isFinite(budget) ? Math.max(0, Math.floor(budget)) : 0
  const out = []
  for (const row of rows) {
    if (!row || typeof row !== 'object') continue
    if (row.type === 'skip') {
      out.push(row)
      continue
    }
    const text = typeof row.text === 'string' ? row.text : ''
    if (text.length === 0) {
      out.push(row)
      continue
    }
    if (remaining <= 0) break
    if (text.length <= remaining) {
      out.push(row)
      remaining -= text.length
      continue
    }
    out.push({ ...row, text: text.slice(0, remaining), typing: true })
    break
  }
  return out
}
