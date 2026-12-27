/**
 * Trace — multi-agent workspace model.
 *
 * The root Session's `subagentCatalog` projection and the Client session list
 * are enough to build a small, deterministic team roster. Everything here is
 * pure JavaScript (no DOM/React) so the aggregation can be tested under
 * `node --test`.
 */

export const AGENT_PALETTE = [
  '#4b8bf5', // cobalt
  '#c586f2', // violet
  '#f09a4a', // amber
  '#3cba9a', // jade
  '#e86f92', // rose
  '#48b4d4', // cyan
  '#d2b14a', // gold
  '#8d9cf4', // periwinkle
  '#ee7f68', // coral
  '#7bc96f', // green
]

const MODE_LABELS = {
  continuable: '可续聊',
  'one-shot': '一次性',
  unknown: '未知',
  external: '外部',
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function firstString(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value.trim() !== '') return value.trim()
    if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  }
  return ''
}

/** Accept a projection wire snapshot, a values object, or a raw catalog. */
export function subagentEntriesOf(source) {
  if (!isObject(source)) return []
  let raw = source.subagentCatalog
  if (raw == null && isObject(source.values)) raw = source.values.subagentCatalog
  if (raw == null && Array.isArray(source.entries)) raw = source.entries
  if (Array.isArray(raw)) return raw.filter(isObject)
  if (isObject(raw) && Array.isArray(raw.entries)) return raw.entries.filter(isObject)
  return []
}

export function agentColorAt(index) {
  const n = Number.isFinite(index) ? Math.max(0, Math.floor(index)) : 0
  return AGENT_PALETTE[n % AGENT_PALETTE.length]
}

export function agentModeLabel(mode) {
  return MODE_LABELS[mode] ?? MODE_LABELS.unknown
}

const AGENT_NAME_PROMPT = /^\s*You are\s+([A-Za-z0-9][A-Za-z0-9._-]{1,40})/i

/** Keep an old catalog's long task description usable as a compact chip label. */
function compactAgentLabel(label) {
  const clean = firstString(label).replace(/\s+/g, ' ')
  if (!clean) return ''
  const clause = clean.split(/\s+(?:via|with|and|for|using|from|\+|&|[—–|·])\s+/i)[0].trim() || clean
  const words = clause.split(' ')
  if (words.length <= 1) return clause
  let out = ''
  for (const word of words) {
    const next = out ? `${out} ${word}` : word
    if (out && next.length > 24) break
    out = next
  }
  return out || clause
}

/**
 * The label of a subagent is its task description, which is often a full
 * sentence. Prefer the short catalog name, recover a teammate role from the
 * old session title ("You are verifier-gitops, a teammate"), and only then
 * compact the description. The full displayName stays available for tooltips
 * and the focused workspace.
 */
export function agentShortName({ name, alias, displayName, isRoot } = {}) {
  if (isRoot) return '主 Agent'
  const direct = firstString(name)
  if (direct) return direct
  const hint = firstString(alias)
  const prompted = AGENT_NAME_PROMPT.exec(hint)
  if (prompted) return prompted[1]
  if (hint && hint.length <= 24) return hint
  return compactAgentLabel(displayName) || hint || '子 Agent'
}

/**
 * In the team overview a mini trace gets the wheel first. Only when that
 * scroller cannot consume the gesture in the requested direction do we hand
 * the leftover delta to the overview page. Keeping this as a small pure helper
 * makes the boundary logic testable without a browser.
 */
export function overviewWheelDelta(scroller, outer, event) {
  if (!scroller || !outer || !event || event.ctrlKey || !event.deltaY) return 0
  const atTop = scroller.scrollTop <= 0
  const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1
  if (!((event.deltaY > 0 && atBottom) || (event.deltaY < 0 && atTop))) return 0
  let delta = event.deltaY
  if (event.deltaMode === 1) delta *= 16
  else if (event.deltaMode === 2) delta *= outer.clientHeight
  return delta
}

export function operationTime(op) {
  if (!isObject(op)) return 0
  for (const key of ['endTime', 'finishedAt', 'updatedAt', 'startTime', 'startedAt', 'createdAt']) {
    const value = op[key]
    if (typeof value === 'number' && Number.isFinite(value)) return value
  }
  return 0
}

/** Small, allocation-light aggregation used on every agent card. */
export function summarizeOperations(operations) {
  const list = Array.isArray(operations) ? operations.filter(isObject) : []
  const categories = { file: 0, terminal: 0, search: 0, web: 0, agent: 0, other: 0 }
  let running = 0
  let success = 0
  let error = 0
  let lastAt = 0
  let latest = null
  for (const op of list) {
    const category = Object.prototype.hasOwnProperty.call(categories, op.category) ? op.category : 'other'
    categories[category]++
    if (op.status === 'running') running++
    else if (op.status === 'error') error++
    else success++
    const time = operationTime(op)
    if (time >= lastAt) {
      lastAt = time
      latest = op
    }
  }
  return {
    total: list.length,
    running,
    success,
    error,
    files: categories.file,
    commands: categories.terminal,
    categories,
    lastAt,
    latest,
    latestAt: latest ? operationTime(latest) : 0,
  }
}

/**
 * Build the team roster breadth-first from the root Session.
 *
 * @param {object} input
 * @param {string} input.rootId
 * @param {object|null} input.rootSnapshot  live root `agentOperations` projection
 * @param {object|null} input.list          `sessions.list.getSnapshot()` value
 * @param {string|null} [input.focusedId]   extra live projection owner
 * @param {object|null} [input.focusedSnapshot]
 */
export function collectAgents({ rootId, rootSnapshot, list, focusedId, focusedSnapshot } = {}) {
  if (typeof rootId !== 'string' || rootId === '') return []
  const byId = isObject(list?.byId) ? list.byId : {}
  const projections = isObject(list?.projectionsBySession) ? list.projectionsBySession : {}
  const agents = []
  const visited = new Set([rootId])
  const queue = [{ id: rootId, parentId: null, depth: 0, isRoot: true, entry: null }]

  const snapshotFor = (id) => {
    if (id === rootId && isObject(rootSnapshot) && Array.isArray(rootSnapshot.operations)) return rootSnapshot
    const values = projections[id]?.values
    if (isObject(values)) {
      // The Client session list stores projections in a keyed values map:
      // { agentOperations: { operations, ... }, subagentCatalog: [...] }.
      const projected = values.agentOperations
      if (isObject(projected) && Array.isArray(projected.operations)) return projected
      // Older fixtures and cached faces may still bundle operations at the top.
      if (Array.isArray(values.operations)) return values
    }
    if (focusedId && id === focusedId && isObject(focusedSnapshot)) return focusedSnapshot
    if (id === rootId && isObject(rootSnapshot)) return rootSnapshot
    return null
  }
  // `agentOperations` and `subagentCatalog` are separate projections. The
  // Client session list carries every cached projection, so the roster lives
  // in `projectionsBySession[id].values.subagentCatalog`; a projection face
  // (or a unit-test fixture) may instead bundle both keys in one snapshot.
  const catalogFor = (id, snapshot) => {
    const fromList = subagentEntriesOf(projections[id]?.values)
    return fromList.length > 0 ? fromList : subagentEntriesOf(snapshot)
  }

  while (queue.length > 0) {
    const node = queue.shift()
    const summary = isObject(byId[node.id]) ? byId[node.id] : null
    const snapshot = snapshotFor(node.id)
    const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : []
    const stats = summarizeOperations(operations)
    const entry = node.entry
    const isRoot = node.isRoot === true
    const activity = entry?.activity
    const running = summary?.running === true || stats.running > 0 || activity === 'running'
    const title = firstString(summary?.title, summary?.displayTitle)
    const label = firstString(entry?.label)
    const alias = firstString(entry?.name, title, isRoot ? '主 Agent' : '')
    const displayName = isRoot ? '主 Agent' : firstString(label, alias, '子 Agent')
    const shortName = agentShortName({ name: entry?.name, alias, displayName, isRoot })
    const mode = entry?.mode === 'external' ? 'external' : (MODE_LABELS[entry?.mode] ? entry.mode : 'unknown')

    agents.push({
      id: node.id,
      parentId: node.parentId,
      depth: node.depth,
      isRoot,
      displayName,
      shortName,
      label,
      alias,
      title,
      mode,
      modeLabel: isRoot ? '主 Agent' : agentModeLabel(mode),
      // Raw subagentCatalog entries carry no `activity`; running is derived
      // from the Session list and the live operations snapshot.
      activity: running ? 'running' : 'inactive',
      running,
      hasError: stats.error > 0 && !running,
      status: running ? 'running' : stats.error > 0 ? 'error' : operations.length > 0 ? 'idle' : 'empty',
      stats,
      operations,
      hasSnapshot: snapshot !== null,
      color: agentColorAt(agents.length),
      colorIndex: agents.length,
      sessionSummary: summary,
    })

    if (entry?.mode === 'external') continue
    const entries = catalogFor(node.id, snapshot)
    for (const child of entries) {
      if (!isObject(child)) continue
      if (child.mode === 'external') continue
      const childId = firstString(child.id)
      if (!childId || visited.has(childId)) continue
      visited.add(childId)
      queue.push({ id: childId, parentId: node.id, depth: node.depth + 1, isRoot: false, entry: child })
    }
  }

  // Two subagents can share a description; keep cards distinguishable without
  // mutating their catalog labels.
  const seen = new Map()
  const seenShort = new Map()
  for (const agent of agents) {
    const key = agent.displayName.toLowerCase()
    const count = (seen.get(key) ?? 0) + 1
    seen.set(key, count)
    if (count > 1) agent.displayName = `${agent.displayName} #${count}`

    const shortKey = agent.shortName.toLowerCase()
    const shortCount = (seenShort.get(shortKey) ?? 0) + 1
    seenShort.set(shortKey, shortCount)
    if (shortCount > 1) agent.shortName = `${agent.shortName} #${shortCount}`
  }
  return agents
}

/** Effective selection after validating against the current roster. */
export function normalizeAgentSelection(selection, rootId, agents) {
  const list = Array.isArray(agents) ? agents : []
  const multi = list.length > 1
  const has = (id) => list.some((agent) => agent.id === id)
  if (selection === 'overview') return multi ? 'overview' : rootId
  if (selection && selection !== 'auto' && has(selection)) return selection
  return multi ? 'overview' : rootId
}

export function teamSummary(agents) {
  const list = Array.isArray(agents) ? agents : []
  const total = { agents: list.length, runningAgents: 0, operations: 0, running: 0, success: 0, error: 0, files: 0, commands: 0 }
  for (const agent of list) {
    if (!isObject(agent)) continue
    const stats = isObject(agent.stats) ? agent.stats : summarizeOperations(agent.operations)
    if (agent.running) total.runningAgents++
    total.operations += stats.total
    total.running += stats.running
    total.success += stats.success
    total.error += stats.error
    total.files += stats.files
    total.commands += stats.commands
  }
  return total
}

/** Cross-agent activity feed, newest first. */
export function recentAgentOperations(agents, limit = 12) {
  const list = Array.isArray(agents) ? agents : []
  const rows = []
  for (const agent of list) {
    if (!isObject(agent) || !Array.isArray(agent.operations)) continue
    for (const op of agent.operations) {
      if (!isObject(op)) continue
      rows.push({ agent, op, time: operationTime(op) })
    }
  }
  rows.sort((a, b) => b.time - a.time)
  const max = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 12
  return rows.slice(0, max)
}
