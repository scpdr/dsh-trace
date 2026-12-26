import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ModeSwitch, TrackIcon } from './track-view.jsx'
import { useSessionList } from './use-projection.js'
import {
  collectAgents,
  operationTime,
  recentAgentOperations,
  teamSummary,
} from './agents-model.js'

const CATEGORY_LABEL = {
  file: '文件',
  terminal: '命令',
  search: '检索',
  web: '网络',
  agent: '智能体',
  other: '其他',
}

const CATEGORY_ICON = {
  file: 'file',
  terminal: 'terminal',
  search: 'search',
  web: 'web',
  agent: 'agent',
  other: 'other',
}

function categoryOf(op) {
  return Object.prototype.hasOwnProperty.call(CATEGORY_LABEL, op?.category) ? op.category : 'other'
}

function operationTarget(op) {
  if (!op) return ''
  return op.target || op.path || op.command || op.query || op.url || op.description || op.name || ''
}

function compactText(value, max = 110) {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim()
  if (text.length <= max) return text
  return `${text.slice(0, Math.max(1, max - 1))}…`
}

function initialsOf(agent) {
  if (agent?.isRoot) return '主'
  const source = String(agent?.alias || agent?.displayName || 'A').trim()
  return Array.from(source).slice(0, 2).join('').toUpperCase()
}

function relativeTime(timestamp, now) {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp) || timestamp <= 0) return '—'
  const diff = Math.max(0, now - timestamp)
  if (diff < 5_000) return '刚刚'
  if (diff < 60_000) return `${Math.floor(diff / 1000)} 秒前`
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`
  const date = new Date(timestamp)
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function statusText(agent) {
  if (agent.running) return '运行中'
  if (agent.hasError) return '有失败'
  if (agent.stats.total > 0) return '空闲'
  return '等待'
}

function statusIcon(status) {
  if (status === 'running') return 'spark'
  if (status === 'error') return 'alert'
  return 'check'
}

/**
 * Aggregate the root Agent and every local subagent from the Client's shared
 * session list. Children are retained by the focused view, not here; this hook
 * only requests their projections and polls while anything is running.
 */
export function useAgentUniverse(sessions, rootId, rootSnapshot, focusedId, focusedSnapshot, { refresh = true } = {}) {
  const list = useSessionList(sessions)
  const agents = useMemo(
    () => collectAgents({ rootId, rootSnapshot, list, focusedId, focusedSnapshot }),
    [rootId, rootSnapshot, list, focusedId, focusedSnapshot],
  )
  const agentsRef = useRef(agents)
  agentsRef.current = agents
  const idsKey = agents.map((agent) => agent.id).join('|')
  const runningKey = agents.map((agent) => (agent.running ? '1' : '0')).join('')
  const anyRunning = runningKey.includes('1')

  useEffect(() => {
    if (!refresh || !sessions?.refreshProjections) return undefined
    let disposed = false
    let inFlight = false
    const refreshAll = () => {
      if (disposed || inFlight) return
      const pending = []
      for (const agent of agentsRef.current) {
        try {
          pending.push(Promise.resolve(sessions.refreshProjections(agent.id)))
        } catch { /* one stale projection must not stop the others */ }
      }
      if (pending.length === 0) return
      inFlight = true
      Promise.allSettled(pending).finally(() => { inFlight = false })
    }
    refreshAll()
    if (!anyRunning) return () => { disposed = true }
    const timer = window.setInterval(refreshAll, 1100)
    return () => {
      disposed = true
      window.clearInterval(timer)
    }
  }, [sessions, idsKey, runningKey, anyRunning, refresh])

  return { list, agents }
}

/** Compact team switcher shown under the top bar of every Trace view. */
export function AgentSwitcher({ agents, active, onSelect }) {
  const list = Array.isArray(agents) ? agents : []
  if (list.length <= 1) return null
  return (
    <nav className="trk-agentbar" aria-label="Agent 切换">
      <span className="trk-agentbar-label">
        <TrackIcon name="agent" size={12} />
        <span>AGENTS</span>
        <span className="trk-agentbar-total">{list.length}</span>
      </span>
      <div className="trk-agentbar-chips">
        <button
          type="button"
          className={`trk-agent-chip trk-agent-chip-overview ${active === 'overview' ? 'is-active' : ''}`}
          aria-pressed={active === 'overview'}
          title="查看全部 Agent 的总览"
          onClick={() => onSelect('overview')}
        >
          <TrackIcon name="ops" size={12} />
          <span className="trk-agent-chip-name">总览</span>
        </button>
        {list.map((agent) => (
          <button
            key={agent.id}
            type="button"
            className={`trk-agent-chip ${active === agent.id ? 'is-active' : ''} ${agent.running ? 'is-running' : ''}`}
            style={{ '--agent-color': agent.color }}
            aria-pressed={active === agent.id}
            title={`${agent.displayName} · ${agent.modeLabel}${agent.alias && agent.alias !== agent.displayName ? ` · ${agent.alias}` : ''}`}
            onClick={() => onSelect(agent.id)}
          >
            <span className="trk-agent-dot" />
            <span className="trk-agent-chip-name">{agent.displayName}</span>
            {agent.running && <span className="trk-agent-chip-pulse" aria-hidden="true" />}
            <span className="trk-agent-chip-count">{agent.stats.total}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

function Metric({ label, value, sub, tone }) {
  return (
    <div className="trk-overview-metric" data-tone={tone}>
      <span className="trk-overview-metric-label">{label}</span>
      <span className="trk-overview-metric-value">{value}</span>
      <span className="trk-overview-metric-sub">{sub}</span>
    </div>
  )
}

function AgentCard({ agent, active, onFocus, now }) {
  const stats = agent.stats
  const latest = stats.latest
  const total = Math.max(1, stats.total)
  const categories = stats.categories
  return (
    <button
      type="button"
      className={`trk-agent-card ${active ? 'is-active' : ''} ${agent.running ? 'is-running' : ''}`}
      style={{ '--agent-color': agent.color }}
      aria-pressed={active}
      title={`专注 ${agent.displayName}`}
      onClick={() => onFocus(agent.id)}
    >
      <span className="trk-agent-card-head">
        <span className="trk-agent-avatar">{initialsOf(agent)}</span>
        <span className="trk-agent-card-title">
          <span className="trk-agent-card-name">{agent.displayName}</span>
          <span className="trk-agent-card-sub">
            {agent.isRoot ? (agent.title || '根会话') : (agent.alias && agent.alias !== agent.displayName ? agent.alias : agent.modeLabel)}
          </span>
        </span>
        <span className={`trk-agent-status is-${agent.status}`}>
          <span className="trk-agent-status-dot" />
          {statusText(agent)}
        </span>
      </span>

      <span className="trk-agent-card-stats">
        <span className="trk-agent-card-stat"><b>{stats.total}</b><i>操作</i></span>
        <span className="trk-agent-card-stat"><b>{stats.files}</b><i>文件</i></span>
        <span className="trk-agent-card-stat"><b>{stats.commands}</b><i>命令</i></span>
        <span className="trk-agent-card-stat"><b>{stats.running}</b><i>运行</i></span>
      </span>

      <span className="trk-agent-catbar" aria-hidden="true">
        {Object.entries(categories).filter(([, count]) => count > 0).map(([cat, count]) => (
          <span
            key={cat}
            className="trk-agent-catbar-seg"
            data-cat={cat}
            style={{ width: `${(count / total) * 100}%` }}
          />
        ))}
        {stats.total === 0 && <span className="trk-agent-catbar-empty" />}
      </span>

      <span className="trk-agent-card-latest">
        {latest ? (
          <>
            <span className="trk-agent-latest-icon" data-cat={categoryOf(latest)}>
              <TrackIcon name={CATEGORY_ICON[categoryOf(latest)]} size={12} />
            </span>
            <span className="trk-agent-latest-copy">
              <span className="trk-agent-latest-title">{compactText(latest.title || latest.name || '操作', 42)}</span>
              <span className="trk-agent-latest-target">{compactText(operationTarget(latest), 72)}</span>
            </span>
            <span className="trk-agent-latest-time">{relativeTime(stats.latestAt, now)}</span>
          </>
        ) : (
          <span className="trk-agent-card-empty">尚无操作 · 等待该 Agent 开始工作</span>
        )}
      </span>

      <span className="trk-agent-card-foot">
        <span>{agent.modeLabel}{agent.depth > 0 ? ` · 深度 ${agent.depth}` : ''}</span>
        <span className="trk-agent-focus">
          {active ? '正在查看' : '专注此 Agent'}
          <TrackIcon name="chevron" size={12} />
        </span>
      </span>
    </button>
  )
}

function ActivityRow({ agent, op, time, now, onFocus }) {
  const category = categoryOf(op)
  const target = operationTarget(op)
  return (
    <button
      type="button"
      className="trk-feed-row"
      data-cat={category}
      style={{ '--agent-color': agent.color }}
      title={`在 ${agent.displayName} 中查看`}
      onClick={() => onFocus(agent.id)}
    >
      <span className="trk-feed-agent">
        <span className="trk-feed-agent-dot" />
        <span className="trk-feed-agent-name">{compactText(agent.displayName, 22)}</span>
      </span>
      <span className={`trk-feed-status is-${op.status || 'success'}`}>
        <TrackIcon name={statusIcon(op.status)} size={11} />
      </span>
      <span className="trk-feed-main">
        <span className="trk-feed-title-line">
          <span className="trk-feed-title">{compactText(op.title || op.name || '操作', 58)}</span>
          <span className="trk-feed-cat" data-cat={category}>{CATEGORY_LABEL[category]}</span>
        </span>
        {target && <span className="trk-feed-target">{compactText(target, 120)}</span>}
      </span>
      <span className="trk-feed-time">{relativeTime(time, now)}</span>
    </button>
  )
}

/**
 * The team-wide overview. It shares the Trace top bar and the Agent switcher
 * with the single-Agent views, so moving between "all agents" and one focused
 * Agent never loses the current mode.
 */
export function AgentOverview({
  agents,
  mode,
  onModeChange,
  autoFollow,
  onToggleAutoFollow,
  active,
  onSelectAgent,
}) {
  const list = Array.isArray(agents) ? agents : []
  const team = useMemo(() => teamSummary(list), [list])
  const recent = useMemo(() => recentAgentOperations(list, 16), [list])
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!list.some((agent) => agent.running)) return undefined
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [list])

  return (
    <div className="root trk-root trk-overview" data-ops-root="">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark"><TrackIcon name="agent" size={16} strokeWidth={2.1} /></span>
          <span className="brand-copy">
            <span className="brand-name">Trace</span>
            <span className="brand-sub">Agent 总览</span>
          </span>
        </div>
        <ModeSwitch mode={mode} onModeChange={onModeChange} />
        <span className={`live-badge ${team.runningAgents > 0 ? 'is-live' : ''}`}>
          <span className="live-dot" />
          {team.runningAgents > 0 ? 'LIVE' : 'IDLE'}
        </span>
        <span className="topbar-spacer" />
        <button
          type="button"
          className={`icon-btn ${autoFollow ? 'is-active' : ''}`}
          title={autoFollow ? '自动跟随：开' : '自动跟随：关'}
          aria-label="切换自动跟随"
          aria-pressed={autoFollow}
          onClick={onToggleAutoFollow}
        >
          <TrackIcon name="follow" size={15} />
        </button>
      </header>

      <AgentSwitcher agents={list} active={active} onSelect={onSelectAgent} />

      <div className="trk-overview-scroll">
        <section className="trk-overview-hero">
          <div className="trk-overview-hero-copy">
            <span className="trk-overview-eyebrow">
              <span className="trk-overview-signal" />
              TEAM WORKSPACE
            </span>
            <h2>全部 Agent，一块屏幕。</h2>
            <p>总览每个 Agent 正在写的文件、运行的命令和最近动作。点击任意卡片，即可专注到单个 Agent 的工作现场。</p>
          </div>
          <div className="trk-overview-orb" aria-hidden="true">
            <span className="trk-overview-orbit trk-overview-orbit-a" />
            <span className="trk-overview-orbit trk-overview-orbit-b" />
            <span className="trk-overview-core"><TrackIcon name="agent" size={26} /></span>
            <span className="trk-overview-satellite trk-overview-satellite-a" />
            <span className="trk-overview-satellite trk-overview-satellite-b" />
            <span className="trk-overview-satellite trk-overview-satellite-c" />
          </div>
        </section>

        <section className="trk-overview-metrics" aria-label="团队统计">
          <Metric label="AGENTS" value={team.agents} sub={`${team.runningAgents} 个运行中`} tone="agent" />
          <Metric label="OPERATIONS" value={team.operations} sub={`${team.running} 个正在执行`} tone="file" />
          <Metric label="FILES" value={team.files} sub={`${team.commands} 次命令`} tone="terminal" />
          <Metric label="ATTENTION" value={team.error} sub={team.error > 0 ? '需要查看失败操作' : '没有失败操作'} tone={team.error > 0 ? 'error' : 'ok'} />
        </section>

        <div className="trk-overview-section-head">
          <h3>Agent 名册</h3>
          <span>点击卡片专注查看 · {list.length} 个成员</span>
        </div>
        <section className="trk-agent-grid">
          {list.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              active={active === agent.id}
              now={now}
              onFocus={onSelectAgent}
            />
          ))}
        </section>

        <div className="trk-overview-section-head">
          <h3>团队最近活动</h3>
          <span>跨 Agent 合并 · 最新 {recent.length} 条</span>
        </div>
        {recent.length === 0 ? (
          <div className="trk-overview-empty">
            <span className="trk-overview-empty-icon"><TrackIcon name="history" size={22} /></span>
            <b>还没有操作记录</b>
            <span>当任意 Agent 开始写入文件或运行命令时，活动会实时出现在这里。</span>
          </div>
        ) : (
          <section className="trk-activity-feed" aria-label="团队最近活动">
            {recent.map(({ agent, op, time }) => (
              <ActivityRow
                key={`${agent.id}:${op.id ?? `${op.turn ?? ''}:${op.callId ?? ''}:${time}`}`}
                agent={agent}
                op={op}
                time={time}
                now={now}
                onFocus={onSelectAgent}
              />
            ))}
          </section>
        )}
      </div>
    </div>
  )
}

export { operationTime }
