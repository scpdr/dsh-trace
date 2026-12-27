import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  AGENT_PALETTE,
  agentColorAt,
  agentModeLabel,
  agentShortName,
  collectAgents,
  normalizeAgentSelection,
  operationTime,
  overviewWheelDelta,
  recentAgentOperations,
  subagentEntriesOf,
  summarizeOperations,
  teamSummary,
} from '../src/client/agents-model.js'

test('subagent catalog accepts wire snapshots, values objects and arrays', () => {
  const entries = [{ id: 'a', label: 'Alpha' }]
  assert.deepEqual(subagentEntriesOf({ subagentCatalog: entries }), entries)
  assert.deepEqual(subagentEntriesOf({ values: { subagentCatalog: { entries } } }), entries)
  assert.deepEqual(subagentEntriesOf({ subagentCatalog: { entries } }), entries)
  assert.deepEqual(subagentEntriesOf(entries), [])
  assert.deepEqual(subagentEntriesOf(null), [])
  assert.deepEqual(subagentEntriesOf({ subagentCatalog: [null, 'x', ...entries] }), entries)
})

test('overview wheel handoff only forwards at the mini trace boundary', () => {
  const outer = { clientHeight: 600, scrollTop: 0 }
  const scroller = { scrollTop: 934, clientHeight: 259, scrollHeight: 1193 }

  assert.equal(overviewWheelDelta(scroller, outer, { deltaY: 120, deltaMode: 0 }), 120)
  assert.equal(overviewWheelDelta(scroller, outer, { deltaY: 120, deltaMode: 1 }), 1920)
  assert.equal(overviewWheelDelta(scroller, outer, { deltaY: 1, deltaMode: 2 }), 600)
  assert.equal(overviewWheelDelta(scroller, outer, { deltaY: 120, deltaMode: 0, ctrlKey: true }), 0)

  // Moving away from the bottom means the mini trace still owns the gesture.
  scroller.scrollTop = 400
  assert.equal(overviewWheelDelta(scroller, outer, { deltaY: 120, deltaMode: 0 }), 0)
  assert.equal(overviewWheelDelta(scroller, outer, { deltaY: -120, deltaMode: 0 }), 0)

  // At the top, only an upward wheel continues through the overview page.
  scroller.scrollTop = 0
  assert.equal(overviewWheelDelta(scroller, outer, { deltaY: 120, deltaMode: 0 }), 0)
  assert.equal(overviewWheelDelta(scroller, outer, { deltaY: -120, deltaMode: 0 }), -120)
})

test('summarizeOperations counts categories, statuses and picks the newest operation', () => {
  const ops = [
    { id: 'old', category: 'file', status: 'success', startTime: 10 },
    { id: 'new', category: 'terminal', status: 'running', startTime: 30, endTime: 40 },
    { id: 'err', category: 'not-a-category', status: 'error', endTime: 20 },
  ]
  const stats = summarizeOperations(ops)
  assert.equal(stats.total, 3)
  assert.equal(stats.running, 1)
  assert.equal(stats.success, 1)
  assert.equal(stats.error, 1)
  assert.equal(stats.files, 1)
  assert.equal(stats.commands, 1)
  assert.deepEqual(stats.categories, { file: 1, terminal: 1, search: 0, web: 0, agent: 0, other: 1 })
  assert.equal(stats.latest.id, 'new')
  assert.equal(stats.latestAt, 40)
  assert.equal(stats.lastAt, 40)
  assert.equal(summarizeOperations(null).total, 0)
  assert.equal(operationTime({ finishedAt: 5 }), 5)
  assert.equal(operationTime(null), 0)
})

test('collectAgents builds a deterministic BFS roster and ignores external agents', () => {
  const rootSnapshot = {
    operations: [
      { id: 'r1', category: 'file', status: 'success', startTime: 100, endTime: 110 },
      { id: 'r2', category: 'terminal', status: 'running', startTime: 120 },
      { id: 'r3', category: 'weird', status: 'error', startTime: 90 },
    ],
    subagentCatalog: { entries: [
      { id: 'child-a', label: 'Researcher', mode: 'continuable', activity: 'inactive' },
      { id: 'child-b', label: 'Researcher', mode: 'one-shot', activity: 'running' },
      { id: 'external', label: 'Outside', mode: 'external', activity: 'running' },
      { id: 'root', label: 'Loop', mode: 'continuable' },
    ] },
  }
  const list = {
    byId: {
      root: { title: 'Main session', running: true },
      'child-a': { running: false },
      'child-b': { running: false },
    },
    projectionsBySession: {
      'child-a': { values: {
        agentOperations: { operations: [
          { id: 'a1', category: 'search', status: 'success', endTime: 200 },
          { id: 'a2', category: 'web', status: 'success', endTime: 210 },
        ] },
        subagentCatalog: [{ id: 'grand', label: 'Grand', mode: 'continuable', activity: 'inactive' }],
      } },
      'child-b': { values: { agentOperations: { operations: [
        { id: 'b1', category: 'terminal', status: 'running', endTime: 300 },
      ] } } },
      grand: { values: { agentOperations: { operations: [
        { id: 'g1', category: 'file', status: 'success', endTime: 150 },
      ] } } },
    },
  }
  const agents = collectAgents({ rootId: 'root', rootSnapshot, list })
  assert.deepEqual(agents.map((agent) => agent.id), ['root', 'child-a', 'child-b', 'grand'])
  assert.deepEqual(agents.map((agent) => agent.displayName), ['主 Agent', 'Researcher', 'Researcher #2', 'Grand'])
  assert.deepEqual(agents.map((agent) => agent.depth), [0, 1, 1, 2])
  assert.deepEqual(agents.map((agent) => agent.parentId), [null, 'root', 'root', 'child-a'])
  assert.equal(agents[0].alias, 'Main session')
  assert.deepEqual(agents.map((agent) => agent.shortName), ['主 Agent', 'Researcher', 'Researcher #2', 'Grand'])
  assert.equal(agents[0].isRoot, true)
  assert.equal(agents[0].modeLabel, '主 Agent')
  assert.equal(agents[1].modeLabel, '可续聊')
  assert.equal(agents[2].modeLabel, '一次性')
  assert.equal(agents[0].running, true)
  assert.equal(agents[2].running, true, 'a running operation makes the agent active')
  assert.equal(agents[2].status, 'running')
  assert.equal(agents[1].status, 'idle')
  assert.equal(agents[3].status, 'idle')
  assert.equal(agents[0].stats.total, 3)
  assert.equal(agents[0].stats.error, 1)
  assert.equal(agents[0].hasError, false, 'a running root is not marked failed')
  assert.equal(agents[1].hasSnapshot, true)
  assert.equal(agents[1].color, AGENT_PALETTE[1])
  assert.equal(agents[3].color, AGENT_PALETTE[3])
  assert.equal(agents.length, 4)
})

test('agent short names recover teammate roles and keep old catalog labels compact', () => {
  const rootSnapshot = {
    operations: [],
    subagentCatalog: [
      { id: 'named', name: 'modeler-furniture', label: 'Models 4 static school blocks via headless Blockbench MCP', mode: 'continuable' },
      { id: 'prompted', label: 'Git rollback test and independent build/asset QA', mode: 'continuable' },
      { id: 'compact', label: 'Isometric model preview renderer', mode: 'continuable' },
      { id: 'plain', label: 'Researcher', mode: 'continuable' },
    ],
  }
  const list = {
    byId: {
      root: { title: 'Main session' },
      named: { title: 'You are modeler-furniture, a teammate' },
      prompted: { title: 'You are verifier-gitops, a teammate' },
      compact: { title: 'Isometric model preview renderer' },
      plain: { title: 'Researcher' },
    },
    projectionsBySession: {},
  }
  const agents = collectAgents({ rootId: 'root', rootSnapshot, list })
  assert.deepEqual(agents.map((agent) => agent.shortName), [
    '主 Agent', 'modeler-furniture', 'verifier-gitops', 'Isometric model preview', 'Researcher',
  ])
  assert.equal(agents[1].displayName, 'Models 4 static school blocks via headless Blockbench MCP')
  assert.equal(agents[2].displayName, 'Git rollback test and independent build/asset QA')
  assert.equal(agentShortName({ name: 'direct', alias: 'You are alias, a teammate', displayName: 'Long label' }), 'direct')
  assert.equal(agentShortName({ alias: 'modeler-bell', displayName: 'Design bell animation timings' }), 'modeler-bell')
  assert.equal(agentShortName({ isRoot: true, displayName: 'Long root label' }), '主 Agent')
})

test('collectAgents uses a focused snapshot when no roster projection is cached', () => {
  const rootSnapshot = {
    operations: [],
    subagentCatalog: [{ id: 'child', label: 'Helper', mode: 'continuable', activity: 'running' }],
  }
  const list = { byId: { root: { running: false } }, projectionsBySession: {} }
  const focusedSnapshot = { operations: [
    { id: 'c1', category: 'file', status: 'success', startTime: 50, endTime: 60 },
  ] }
  const agents = collectAgents({
    rootId: 'root', rootSnapshot, list, focusedId: 'child', focusedSnapshot,
  })
  assert.equal(agents.length, 2)
  assert.equal(agents[1].id, 'child')
  assert.equal(agents[1].hasSnapshot, true)
  assert.equal(agents[1].stats.total, 1)
  assert.equal(agents[1].stats.latest.id, 'c1')
  assert.equal(agents[1].running, true)
  assert.equal(agents[1].activity, 'running')
  assert.deepEqual(collectAgents({ rootId: '', rootSnapshot, list }), [])
  assert.deepEqual(collectAgents(), [])
})

test('collectAgents reads the separate subagentCatalog projection from the session list', () => {
  // In the live Client, useProjection('agentOperations') returns only the
  // operations face. The catalog arrives through the session list instead.
  const rootSnapshot = { operations: [
    { id: 'r1', category: 'terminal', status: 'success', startTime: 1, endTime: 2 },
  ] }
  const list = {
    byId: { root: { running: true }, child: { running: false } },
    projectionsBySession: {
      root: { values: {
        agentOperations: { operations: rootSnapshot.operations },
        subagentCatalog: [{ id: 'child', label: 'Reviewer', mode: 'continuable', activity: 'running' }],
      } },
      child: { values: { agentOperations: { operations: [
        { id: 'c1', category: 'file', status: 'success', startTime: 3, endTime: 4 },
      ] } } },
    },
  }
  const agents = collectAgents({ rootId: 'root', rootSnapshot, list })
  assert.deepEqual(agents.map((agent) => agent.id), ['root', 'child'])
  assert.equal(agents[1].displayName, 'Reviewer')
  assert.equal(agents[1].parentId, 'root')
  assert.equal(agents[1].running, true, 'catalog activity keeps the child live')
  assert.equal(agents[1].stats.total, 1)
  assert.equal(agents[1].stats.latest.id, 'c1')
})

test('live keyed projection wins over a stale focused snapshot and old shapes still read', () => {
  const rootSnapshot = {
    operations: [],
    subagentCatalog: [{ id: 'child', label: 'Helper', mode: 'continuable', activity: 'running' }],
  }
  const list = {
    byId: { root: {}, child: {} },
    projectionsBySession: {
      child: { values: { agentOperations: { operations: [
        { id: 'fresh', category: 'file', status: 'success', startTime: 9, endTime: 10 },
      ] } } },
    },
  }
  const staleFocused = { operations: [
    { id: 'stale', category: 'terminal', status: 'success', startTime: 1, endTime: 2 },
  ] }
  const agents = collectAgents({
    rootId: 'root', rootSnapshot, list, focusedId: 'child', focusedSnapshot: staleFocused,
  })
  assert.equal(agents[1].stats.total, 1)
  assert.equal(agents[1].stats.latest.id, 'fresh')

  // Legacy values objects that bundle operations at the top still work.
  const legacy = collectAgents({
    rootId: 'root', rootSnapshot, list: {
      byId: { root: {}, child: {} },
      projectionsBySession: { child: { values: { operations: [
        { id: 'legacy', category: 'search', status: 'success', endTime: 4 },
      ] } } },
    },
  })
  assert.equal(legacy[1].stats.latest.id, 'legacy')
})

test('selection normalizes to overview for teams and to the root for a single agent', () => {
  const team = [{ id: 'root' }, { id: 'child' }]
  const solo = [{ id: 'root' }]
  assert.equal(normalizeAgentSelection('auto', 'root', team), 'overview')
  assert.equal(normalizeAgentSelection('auto', 'root', solo), 'root')
  assert.equal(normalizeAgentSelection('child', 'root', team), 'child')
  assert.equal(normalizeAgentSelection('overview', 'root', team), 'overview')
  assert.equal(normalizeAgentSelection('overview', 'root', solo), 'root')
  assert.equal(normalizeAgentSelection('gone', 'root', team), 'overview')
  assert.equal(normalizeAgentSelection(null, 'root', solo), 'root')
  assert.equal(agentColorAt(0), AGENT_PALETTE[0])
  assert.equal(agentColorAt(AGENT_PALETTE.length + 1), AGENT_PALETTE[1])
  assert.equal(agentColorAt(-2), AGENT_PALETTE[0])
  assert.equal(agentModeLabel('external'), '外部')
  assert.equal(agentModeLabel('something-else'), '未知')
})

test('a temporarily collapsed roster falls back without losing the chosen agent', () => {
  const team = [{ id: 'root' }, { id: 'child' }]
  const collapsed = [{ id: 'root' }]
  assert.equal(normalizeAgentSelection('child', 'root', collapsed), 'root')
  assert.equal(normalizeAgentSelection('child', 'root', team), 'child')
  assert.equal(normalizeAgentSelection('overview', 'root', collapsed), 'root')
  assert.equal(normalizeAgentSelection('overview', 'root', team), 'overview')
})

test('teamSummary and recentAgentOperations aggregate across agents', () => {
  const agents = [
    {
      id: 'root', running: true,
      operations: [
        { id: 'r1', category: 'file', status: 'success', endTime: 110 },
        { id: 'r2', category: 'terminal', status: 'running', startTime: 120 },
      ],
    },
    {
      id: 'child', running: false,
      operations: [
        { id: 'c1', category: 'terminal', status: 'error', endTime: 300 },
        { id: 'c2', category: 'search', status: 'success', endTime: 200 },
      ],
    },
  ]
  // Fill stats as collectAgents would, then prove teamSummary trusts them.
  for (const agent of agents) agent.stats = summarizeOperations(agent.operations)
  const total = teamSummary(agents)
  assert.deepEqual(total, {
    agents: 2, runningAgents: 1, operations: 4, running: 1, success: 2, error: 1, files: 1, commands: 2,
  })
  assert.equal(teamSummary(null).agents, 0)

  const recent = recentAgentOperations(agents, 3)
  assert.deepEqual(recent.map((row) => row.op.id), ['c1', 'c2', 'r2'])
  assert.equal(recent[0].agent.id, 'child')
  assert.equal(recent[0].time, 300)
  assert.equal(recentAgentOperations(agents, 0).length, 0)
  assert.equal(recentAgentOperations(agents).length, 4)
  assert.deepEqual(recentAgentOperations(null), [])
})

test('overview renders one live mini trace per Agent without a merged timeline', () => {
  const agentsSource = readFileSync(new URL('../src/client/agents.jsx', import.meta.url), 'utf8')
  assert.match(agentsSource, /list\.map\(\(agent\) => \(\s*<AgentMiniWindow/)
  assert.match(agentsSource, /className="trk-mini-grid"/)
  assert.match(agentsSource, /<AgentMiniTrace/)
  assert.match(agentsSource, /<span className="trk-agent-chip-name">\{agent\.shortName \|\| agent\.displayName\}<\/span>/)
  assert.match(agentsSource, /<span className="trk-mini-name" title=\{agent\.displayName\}>\{agent\.shortName \|\| agent\.displayName\}<\/span>/)
  assert.match(agentsSource, /function forwardOverviewWheel\(event\)/)
  assert.match(agentsSource, /target\.closest\('\.trk-scroll, \.trk-prose-wrap'\)/)
  assert.match(agentsSource, /outer\.scrollTop \+= delta/)
  assert.match(agentsSource, /<div className="trk-overview-scroll" onWheel=\{forwardOverviewWheel\}>/)
  assert.match(agentsSource, /viewSwitch = null/)
  assert.match(agentsSource, /\{viewSwitch\}/)
  assert.doesNotMatch(agentsSource, /recentAgentOperations|团队最近活动|trk-activity-feed/)
  assert.doesNotMatch(agentsSource, /ModeSwitch|AgentMiniTimeline|AgentMiniOperation/)

  const trackSource = readFileSync(new URL('../src/client/track-view.jsx', import.meta.url), 'utf8')
  assert.match(trackSource, /export function AgentMiniTrace/)
  assert.match(trackSource, /useProjection\(sessions, sessionId, \{ retain: !isRoot \}\)/)
  assert.match(trackSource, /useLiveTrack\(sessions, sessionId\)/)
  assert.match(trackSource, /usePrefersReducedMotion/)
  assert.match(trackSource, /prefersReducedMotion\(\) \? 'auto' : 'smooth'/)
  assert.match(trackSource, /export function TraceStage/)
  assert.match(trackSource, /<TraceStage[\s\S]*?stage=\{stage\}/)
  assert.match(trackSource, /showOverview = false/)
  assert.match(trackSource, /总览/)

  const indexSource = readFileSync(new URL('../src/client/index.jsx', import.meta.url), 'utf8')
  assert.match(indexSource, /onShowOverview/)
  assert.match(indexSource, /<AgentOverview[\s\S]*?viewSwitch=/)
  assert.match(indexSource, /<TrackView[\s\S]*?viewSwitch=\{viewSwitch\}/)

  const stylesSource = readFileSync(new URL('../src/client/styles-track.js', import.meta.url), 'utf8')
  assert.match(stylesSource, /\.trk-mini-grid/)
  assert.match(stylesSource, /@container \(max-width: 560px\)[\s\S]*\.trk-mini-grid \{ grid-template-columns: 1fr; \}/)
  assert.match(stylesSource, /\.trk-mini-viewport > \.trk-stage \{/)
  assert.match(stylesSource, /\.trk-agentbar \{[\s\S]*?flex-wrap: wrap;[\s\S]*?padding: 6px 10px;/)
  assert.match(stylesSource, /\.trk-agentbar-chips \{[\s\S]*?flex-wrap: wrap;/)
  assert.match(stylesSource, /\.trk-mini-viewport \.trk-scroll,\s*\.trk-mini-viewport \.trk-prose-wrap \{\s*overscroll-behavior: contain;/)
  assert.match(stylesSource, /prefers-reduced-motion: reduce[\s\S]*\.trk-root \*[\s\S]*animation: none !important;[\s\S]*transition: none !important;/)
})

test('tall operation bodies keep their icon and title reachable above the fold', () => {
  const stylesSource = readFileSync(new URL('../src/client/styles-track.js', import.meta.url), 'utf8')
  for (const selector of [
    String.raw`\.trk-tool-body`,
    String.raw`\.trk-generic-body`,
    String.raw`\.trk-thinking-body`,
    String.raw`\.trk-tool-stage \.trk-tool-body`,
  ]) {
    assert.match(
      stylesSource,
      new RegExp(String.raw`^${selector} \{[^}]*justify-content: flex-start;\s*justify-content: safe center;`, 'm'),
      `${selector} must use safe centering so tall content is not clipped above the scroll origin`,
    )
  }
  assert.match(
    stylesSource,
    /^\.trk-tool-body > \*,\n\.trk-generic-body > \*,\n\.trk-thinking-body > \* \{\n  flex-shrink: 0;\n\}/m,
    'scrollable stage children must keep their natural height so the body actually scrolls instead of squeezing the icon and output',
  )
  assert.match(
    stylesSource,
    /\.trk-mini-viewport \.trk-generic-output pre \{\n  max-height: none;\n  overflow: visible;\n\}/,
    'the mini generic stage should scroll as one page instead of trapping the wheel in a nested output scroller',
  )
})
