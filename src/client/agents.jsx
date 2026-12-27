import React, { useEffect, useMemo, useRef } from 'react'
import { AgentMiniTrace, TrackIcon } from './track-view.jsx'
import { useSessionList } from './use-projection.js'
import { collectAgents, overviewWheelDelta, teamSummary } from './agents-model.js'

function initialsOf(agent) {
  if (agent?.isRoot) return '主'
  const source = String(agent?.shortName || agent?.alias || agent?.displayName || 'A').trim()
  return Array.from(source).slice(0, 2).join('').toUpperCase()
}

function miniSubtitle(agent) {
  if (agent.isRoot) return agent.title || '根会话'
  const short = agent.shortName || agent.displayName
  if (agent.displayName && agent.displayName !== short) return agent.displayName
  if (agent.alias && agent.alias !== short) return agent.alias
  return agent.modeLabel
}

function statusText(agent) {
  if (agent.running) return '运行中'
  if (agent.hasError) return '有失败'
  if (agent.stats.total > 0) return '空闲'
  return '等待'
}

/**
 * Aggregate the root Agent and every local subagent from the Client's shared
 * session list. The individual mini traces retain the sessions they display;
 * this hook only requests their projections and polls while anything runs.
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

/**
 * Compact Agent switcher shown under the top bar of the focused views.
 * Team overview lives in the top-level view switch, never as an Agent chip.
 */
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
        {list.map((agent) => (
          <button
            key={agent.id}
            type="button"
            className={`trk-agent-chip ${active === agent.id ? 'is-active' : ''} ${agent.running ? 'is-running' : ''}`}
            style={{ '--agent-color': agent.color }}
            aria-pressed={active === agent.id}
            title={`${agent.shortName || agent.displayName}${agent.shortName && agent.shortName !== agent.displayName ? ` · ${agent.displayName}` : ''} · ${agent.modeLabel}${agent.alias && agent.alias !== agent.displayName && agent.alias !== agent.shortName ? ` · ${agent.alias}` : ''}`}
            onClick={() => onSelect(agent.id)}
          >
            <span className="trk-agent-dot" />
            <span className="trk-agent-chip-name">{agent.shortName || agent.displayName}</span>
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

function AgentMiniWindow({ agent, sessions, autoFollow, onEnableFollow, onFocus }) {
  const stats = agent.stats
  const handleClick = (event) => {
    const target = event.target
    if (target && typeof target.closest === 'function' && target.closest('button, a, input, select, textarea')) return
    onFocus(agent.id)
  }
  return (
    <article
      className={`trk-agent-window ${agent.running ? 'is-running' : ''} ${agent.hasError ? 'is-error' : ''}`}
      style={{ '--agent-color': agent.color }}
      aria-label={`${agent.displayName} 的实时小窗`}
      onClick={handleClick}
    >
      <header className="trk-mini-head">
        <span className="trk-agent-avatar">{initialsOf(agent)}</span>
        <span className="trk-mini-head-copy">
          <span className="trk-mini-name" title={agent.displayName}>{agent.shortName || agent.displayName}</span>
          <span className="trk-mini-sub">
            {miniSubtitle(agent)}
          </span>
        </span>
        <span className={`trk-agent-status is-${agent.status}`}>
          <span className="trk-agent-status-dot" />
          {statusText(agent)}
        </span>
      </header>

      <AgentMiniTrace
        sessions={sessions}
        sessionId={agent.id}
        isRoot={agent.isRoot}
        hasSnapshot={agent.hasSnapshot}
        autoFollow={autoFollow}
        onEnableFollow={onEnableFollow}
      />

      <footer className="trk-mini-foot">
        <span className="trk-mini-stats">
          <span><b>{stats.total}</b> 操作</span>
          <span><b>{stats.files}</b> 文件</span>
          <span><b>{stats.commands}</b> 命令</span>
          {stats.running > 0 && <span className="is-running"><b>{stats.running}</b> 运行</span>}
        </span>
        <button
          type="button"
          className="trk-mini-focus"
          title={`专注 ${agent.displayName}`}
          aria-label={`专注 ${agent.displayName}`}
          onClick={() => onFocus(agent.id)}
        >
          专注
          <TrackIcon name="chevron" size={11} />
        </button>
      </footer>
    </article>
  )
}

/**
 * A mini trace has its own scrollbar. Once that scroller is at an edge, the
 * wheel should continue through the overview page so the Agent rows below
 * stay reachable (native scroll chaining is unreliable inside nested
 * overflow-hidden Trace stages, so forward the leftover delta explicitly).
 */
function forwardOverviewWheel(event) {
  if (event.ctrlKey || event.deltaY === 0) return
  const outer = event.currentTarget
  const target = event.target
  const scroller = target && typeof target.closest === 'function'
    ? target.closest('.trk-scroll, .trk-prose-wrap')
    : null
  if (!scroller || scroller === outer || !outer.contains(scroller)) return
  const delta = overviewWheelDelta(scroller, outer, event)
  if (delta) outer.scrollTop += delta
}

/**
 * The team-wide overview. It keeps one small live Trace window per Agent,
 * each following that Agent's own operations; selecting a window opens the
 * focused workspace for that Agent.
 */
export function AgentOverview({
  sessions,
  agents,
  viewSwitch = null,
  autoFollow,
  onToggleAutoFollow,
  active,
  onSelectAgent,
}) {
  const list = Array.isArray(agents) ? agents : []
  const team = useMemo(() => teamSummary(list), [list])
  const enableFollow = () => {
    if (!autoFollow) onToggleAutoFollow?.()
  }
  const focusAgent = (id) => onSelectAgent(id)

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
        {viewSwitch}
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

      <AgentSwitcher agents={list} active={active} onSelect={focusAgent} />

      <div className="trk-overview-scroll" onWheel={forwardOverviewWheel}>
        <section className="trk-overview-hero">
          <div className="trk-overview-hero-copy">
            <span className="trk-overview-eyebrow">
              <span className="trk-overview-signal" />
              TEAM WORKSPACE
            </span>
            <h2>每个 Agent，一个实时小窗。</h2>
            <p>小窗各自跟随对应 Agent 的 trace：文件、命令、工具调用和推理同步滚动。点击任意小窗或「专注」，进入该 Agent 的完整工作现场。</p>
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
          <h3>Agent 实时小窗</h3>
          <span>各自跟随对应 trace · {list.length} 个 Agent</span>
        </div>
        {list.length === 0 ? (
          <div className="trk-overview-empty">
            <span className="trk-overview-empty-icon"><TrackIcon name="history" size={22} /></span>
            <b>还没有可显示的 Agent</b>
            <span>当会话创建子 Agent 或开始执行操作后，它们的小窗会出现在这里。</span>
          </div>
        ) : (
          <section className="trk-mini-grid" aria-label="Agent 实时小窗">
            {list.map((agent) => (
              <AgentMiniWindow
                key={agent.id}
                agent={agent}
                sessions={sessions}
                autoFollow={autoFollow}
                onEnableFollow={enableFollow}
                onFocus={focusAgent}
              />
            ))}
          </section>
        )}
      </div>
    </div>
  )
}
