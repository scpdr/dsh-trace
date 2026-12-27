import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { STYLES } from './styles.js'
import { TRACK_STYLES } from './styles-track.js'
import {
  PREF_AUTO_FOLLOW,
  PREF_AUTO_OPEN,
  PREF_EVENT,
  PREF_MODE,
  readPref,
  writePref,
} from './prefs.js'
import { ModeSwitch, TrackView } from './track-view.jsx'
import { AgentOverview, AgentSwitcher, useAgentUniverse } from './agents.jsx'
import { normalizeAgentSelection } from './agents-model.js'
import { PROJECTION_KEY, useProjection } from './use-projection.js'

export const name = 'dsh-trace'
export const inject = ['slots', 'sessions']

const TAB_ID = 'dsh-trace:trace-operations'
const TAB_KIND = 'trace-operations'
const EMPTY = []
const MAX_RENDERED_DIFF_ROWS = 120
const MAX_EXPANDED_DIFF_ROWS = 600

const CATEGORY_ORDER = ['file', 'terminal', 'search', 'web', 'agent', 'other']
const CATEGORY_META = {
  file: { label: '文件', icon: 'file' },
  terminal: { label: '命令', icon: 'terminal' },
  search: { label: '检索', icon: 'search' },
  web: { label: '网络', icon: 'web' },
  agent: { label: '智能体', icon: 'agent' },
  other: { label: '其他', icon: 'other' },
}

const ICONS = {
  ops: (
    <>
      <path d="M3 12h4l2.2-6 4.2 12 2.4-6H21" />
    </>
  ),
  file: (
    <>
      <path d="M6 3.5h7L17.5 8v12.5H6z" />
      <path d="M13 3.5V8h4.5M9 12h5M9 15.5h5" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="m7 9 3 3-3 3M12.5 15H17" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  web: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.8 5.3 3.8 8.5s-1.4 6.2-3.8 8.5c-2.4-2.3-3.8-5.3-3.8-8.5S9.6 5.8 12 3.5Z" />
    </>
  ),
  agent: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 3.5v3.5M15 3.5v3.5M9 17v3.5M15 17v3.5M3.5 9H7M3.5 15H7M17 9h3.5M17 15h3.5" />
      <circle cx="12" cy="12" r="1.3" />
    </>
  ),
  other: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <path d="M16.75 14v5M14.25 16.5h5" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
      <path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 12a7 7 0 0 0-.1-1.2l1.7-1.3-1.9-3.3-2 .8a7 7 0 0 0-2.1-1.2L14.2 3h-4.4l-.4 2.8a7 7 0 0 0-2.1 1.2l-2-.8-1.9 3.3 1.7 1.3a7 7 0 0 0 0 2.4l-1.7 1.3 1.9 3.3 2-.8a7 7 0 0 0 2.1 1.2l.4 2.8h4.4l.4-2.8a7 7 0 0 0 2.1-1.2l2 .8 1.9-3.3-1.7-1.3c.06-.4.1-.8.1-1.2Z" />
    </>
  ),
  follow: <path d="M12 3v14M6.5 11.5 12 17l5.5-5.5M5 21h14" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4 2.8 20h18.4L12 4Z" />
      <path d="M12 9.5v4.8M12 17.2v.2" />
    </>
  ),
  arrowDown: <path d="M12 4v15M6 13l6 6 6-6" />,
  prompt: (
    <>
      <path d="M4 5.5h16v11H9l-4 3v-3H4z" />
      <path d="M8 9h8M8 12.5h5" />
    </>
  ),
  spark: (
    <path d="m12 3 1.6 4.7L18 9.3l-4.4 1.6L12 15.6l-1.6-4.7L6 9.3l4.4-1.6L12 3ZM19 15l.7 2.1 2.1.7-2.1.7L19 20.6l-.7-2.1-2.1-.7 2.1-.7L19 15Z" />
  ),
  sliders: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
}

function Icon({ name, size = 14, strokeWidth = 1.7, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name] ?? ICONS.other}
    </svg>
  )
}

function categoryOf(op) {
  return CATEGORY_META[op?.category] ? op.category : 'other'
}

function primaryTarget(op) {
  if (!op) return ''
  return (
    op.target
    || op.path
    || op.command
    || op.query
    || op.url
    || op.description
    || op.name
    || ''
  )
}

function shortId(id) {
  if (typeof id !== 'string') return ''
  return id.length > 16 ? `${id.slice(0, 8)}…${id.slice(-4)}` : id
}

function formatClock(timestamp) {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return '--:--:--'
  const d = new Date(timestamp)
  return [d.getHours(), d.getMinutes(), d.getSeconds()]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}

function formatDuration(ms) {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return '—'
  if (ms < 1000) return `${Math.round(ms)} ms`
  if (ms < 60000) return `${(ms / 1000).toFixed(ms < 10000 ? 1 : 0)} s`
  const totalSeconds = Math.floor(ms / 1000)
  return `${Math.floor(totalSeconds / 60)}m ${String(totalSeconds % 60).padStart(2, '0')}s`
}

function opDuration(op, now) {
  if (op.status === 'running') return Math.max(0, now - (op.startTime ?? now))
  return op.durationMs
}

function statusLabel(status) {
  if (status === 'running') return '执行中'
  if (status === 'error') return '失败'
  return '完成'
}

function opStatusMarkdown(op, now) {
  if (op.status === 'running') return `执行中 (${formatDuration(opDuration(op, now))})`
  if (op.status === 'error') return '失败'
  return `完成 (${formatDuration(op.durationMs)})`
}

function opSummaryMarkdown(op, now) {
  const lines = []
  lines.push(`### ${op.title} · ${op.rawName || op.name}`)
  lines.push(`- 状态：${opStatusMarkdown(op, now)}`)
  if (op.turn !== undefined) lines.push(`- 回合：${op.turn}`)
  if (op.target) lines.push(`- 目标：\`${String(op.target).replace(/`/g, "'").slice(0, 300)}\``)
  if (op.path) lines.push(`- 路径：\`${String(op.path).replace(/`/g, "'")}\``)
  if (op.command) {
    lines.push('- 命令：')
    lines.push('```shell')
    lines.push(op.command)
    lines.push('```')
  }
  if (op.output) {
    lines.push('- 输出：')
    lines.push('```text')
    lines.push(op.output.slice(0, 8000))
    lines.push('```')
  }
  if (op.error) {
    lines.push('- 错误：')
    lines.push('```text')
    lines.push(op.error.slice(0, 4000))
    lines.push('```')
  }
  return lines.join('\n')
}

function buildSessionSummary(state, sessionId, now) {
  const operations = Array.isArray(state?.operations) ? state.operations : []
  const turns = Array.isArray(state?.turns) ? state.turns : []
  const running = operations.filter((op) => op.status === 'running').length
  const errors = operations.filter((op) => op.status === 'error').length
  const done = operations.length - running - errors
  const lines = [
    '# Trace 操作摘要',
    '',
    `- 会话：\`${sessionId}\``,
    `- 生成时间：${new Date(now).toLocaleString('zh-CN', { hour12: false })}`,
    `- 共 ${operations.length} 项操作：完成 ${done} · 失败 ${errors} · 执行中 ${running}`,
    '',
  ]
  const turnIds = [...new Set(operations.map((op) => op.turn))].sort((a, b) => a - b)
  for (const turn of turnIds) {
    const items = operations.filter((op) => op.turn === turn)
    const meta = turns.find((item) => item.turn === turn)
    lines.push(`## 回合 ${turn}`)
    if (meta?.prompt) {
      lines.push('')
      lines.push(...meta.prompt.split('\n').map((line) => `> ${line}`))
    }
    lines.push('')
    for (const op of items) {
      const target = primaryTarget(op).replace(/\s+/g, ' ').trim()
      const clippedTarget = target.length > 160 ? `${target.slice(0, 157)}…` : target
      lines.push(
        `- [${opStatusMarkdown(op, now)}] **${op.title}** \`${op.rawName || op.name}\`${clippedTarget ? ` — \`${clippedTarget.replace(/`/g, "'")}\`` : ''}`,
      )
    }
    lines.push('')
  }
  return `${lines.join('\n').trim()}\n`
}

function CopyButton({ copyKey, text, label = '复制', copiedKey, onCopy, className = '', title }) {
  if (!text) return null
  const copied = copiedKey === copyKey
  return (
    <button
      type="button"
      className={`copy-btn ${copied ? 'is-copied' : ''} ${className}`.trim()}
      title={title ?? label}
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation()
        onCopy(copyKey, text)
      }}
    >
      <Icon name={copied ? 'check' : 'copy'} size={11} />
      <span>{copied ? '已复制' : label}</span>
    </button>
  )
}

function CodeBar({ label, children }) {
  return (
    <div className="codebar">
      <span>{label}</span>
      <span className="codebar-spacer" />
      {children}
    </div>
  )
}

function OutputBlock({ text, running, truncated, copyKey, copiedKey, onCopy }) {
  if (!text && running) {
    return (
      <div className="codeblock">
        <CodeBar label="RESULT" />
        <Waiting text="正在执行，等待输出…" />
      </div>
    )
  }
  if (!text) return null
  return (
    <div className="codeblock">
      <CodeBar label="RESULT">
        <CopyButton copyKey={copyKey} text={text} label="输出" copiedKey={copiedKey} onCopy={onCopy} />
      </CodeBar>
      <pre className={`output-pre ${running ? 'is-live' : ''}`}>{text}</pre>
      {truncated && <div className="trunc-note">输出过长，首尾已保留，中间部分已截断。</div>}
    </div>
  )
}

function Waiting({ text }) {
  return (
    <div className="waiting">
      <span className="spinner" aria-hidden="true" />
      <span>{text}</span>
      <span className="waiting-lines" aria-hidden="true"><i /><i /><i /></span>
    </div>
  )
}

function TerminalBlock({ op, running, copiedKey, onCopy }) {
  const hasCommand = Boolean(op.command)
  const hasOutput = Boolean(op.output)
  return (
    <div className="codeblock terminal-block">
      <CodeBar label="TERMINAL">
        <CopyButton copyKey={`output:${op.id}`} text={op.output} label="输出" copiedKey={copiedKey} onCopy={onCopy} />
      </CodeBar>
      {(hasCommand || running) && (
        <div className="terminal-command">
          <span className="terminal-prompt">❯</span>
          {op.cwd && <span className="terminal-cwd"> {op.cwd}</span>}
          {hasCommand && <span className="terminal-cmd-text"> {op.command}</span>}
          {!hasCommand && running && <span className="terminal-cwd"> 正在启动命令…</span>}
        </div>
      )}
      {hasOutput && (
        <pre className={`terminal-output ${running ? 'is-live' : ''}`}>
          {op.output}
          {running && <span className="cursor" aria-hidden="true" />}
        </pre>
      )}
      {!hasOutput && running && <Waiting text="进程运行中，等待输出…" />}
      {!hasOutput && !running && (
        <div className="terminal-empty">{op.status === 'error' ? '进程以错误状态结束，没有输出。' : '命令执行完成，没有输出。'}</div>
      )}
      {op.outputTruncated && <div className="trunc-note">输出过长，首尾已保留，中间部分已截断。</div>}
    </div>
  )
}

function splitLines(text) {
  if (typeof text !== 'string' || text === '') return []
  const lines = text.replace(/\r\n/g, '\n').split('\n')
  if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop()
  return lines
}

function computeLineDiff(oldText, newText) {
  const a = splitLines(oldText ?? '')
  const b = splitLines(newText ?? '')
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
    // Very large whole-file replacements: keep the view responsive with a
    // coarse remove-all/add-all block instead of an O(n*m) table.
    for (const line of aMid) rows.push({ type: 'del', oldNo: oldNo++, newNo: null, text: line })
    for (const line of bMid) rows.push({ type: 'add', oldNo: null, newNo: newNo++, text: line })
  }
  for (let i = endA; i < a.length; i++) rows.push({ type: 'ctx', oldNo: oldNo++, newNo: newNo++, text: a[i] })
  return rows
}

function buildDiffRows(diff) {
  if (Array.isArray(diff.hunks) && diff.hunks.length > 0) {
    const rows = []
    for (const hunk of diff.hunks) {
      rows.push({ type: 'hunk', text: hunk.header })
      let oldNo = hunk.oldStart ?? 1
      let newNo = hunk.newStart ?? 1
      for (const line of hunk.lines ?? []) {
        const kind = line.type === 'add' ? 'add' : line.type === 'del' ? 'del' : 'ctx'
        rows.push({
          type: kind,
          oldNo: kind === 'add' ? null : oldNo++,
          newNo: kind === 'del' ? null : newNo++,
          text: line.text ?? '',
        })
      }
    }
    return rows
  }
  if (typeof diff.oldText === 'string' || typeof diff.newText === 'string') {
    return computeLineDiff(diff.oldText ?? '', diff.newText ?? '')
  }
  return []
}

function collapseContext(rows, keep = 3) {
  const out = []
  let i = 0
  while (i < rows.length) {
    if (rows[i].type !== 'ctx') {
      out.push(rows[i])
      i++
      continue
    }
    let j = i
    while (j < rows.length && rows[j].type === 'ctx') j++
    const run = rows.slice(i, j)
    if (run.length > keep * 2 + 1) {
      out.push(...run.slice(0, keep))
      out.push({ type: 'skip', count: run.length - keep * 2 })
      out.push(...run.slice(-keep))
    } else {
      out.push(...run)
    }
    i = j
  }
  return out
}

function clipDiffLine(text) {
  const value = typeof text === 'string' ? text : ''
  return value.length > 1600 ? `${value.slice(0, 1600)} …` : value
}

function diffStatus(diff) {
  const status = typeof diff.status === 'string' ? diff.status.toLowerCase() : ''
  if (status === 'added' || status === 'add' || status === 'create' || status === 'created') return 'added'
  if (status === 'deleted' || status === 'delete' || status === 'removed') return 'deleted'
  if (status === 'modified' || status === 'update' || status === 'updated' || status === 'edit') return 'modified'
  if (typeof diff.oldText !== 'string' && typeof diff.newText === 'string') return 'added'
  if (typeof diff.newText !== 'string' && typeof diff.oldText === 'string') return 'deleted'
  return 'modified'
}

const DIFF_BADGES = {
  added: '新增',
  deleted: '删除',
  modified: '修改',
}

function DiffViewer({ diffs, draft, copiedKey, onCopy }) {
  const [showAll, setShowAll] = useState(() => new Set())
  const toggleFile = (index) => {
    setShowAll((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }
  return (
    <div className="diff-list">
      {diffs.map((diff, index) => {
        const status = diffStatus(diff)
        const rows = collapseContext(buildDiffRows(diff))
        const expanded = showAll.has(index)
        const limit = expanded ? MAX_EXPANDED_DIFF_ROWS : MAX_RENDERED_DIFF_ROWS
        const shown = rows.slice(0, limit)
        const hiddenCount = rows.length - shown.length
        const path = diff.moveTo ? `${diff.path} → ${diff.moveTo}` : diff.path
        return (
          <div className="diff" key={`${path}:${index}`}>
            <div className="diff-head">
              <Icon name="file" size={12} />
              <span className="diff-path" title={path}>{path}</span>
              <span className={`diff-badge diff-badge--${status}`}>{DIFF_BADGES[status] ?? status}</span>
              {draft && <span className="diff-badge diff-badge--draft">预演</span>}
            </div>
            {rows.length === 0 ? (
              <div className="diff-note">没有可显示的差异内容。</div>
            ) : (
              <div className="diff-body">
                {shown.map((row, rowIndex) => {
                  if (row.type === 'skip') {
                    return (
                      <div className="diff-skip" key={`skip:${rowIndex}`}>
                        ··· {row.count} 行未改动 ···
                      </div>
                    )
                  }
                  if (row.type === 'hunk') {
                    return <div className="diff-hunk" key={`hunk:${rowIndex}`}>{row.text}</div>
                  }
                  return (
                    <div className={`diff-row diff-row--${row.type}`} key={`row:${rowIndex}`}>
                      <span className="diff-gutter" aria-hidden="true">
                        <span className="diff-no">{row.oldNo ?? ''}</span>
                        <span className="diff-no">{row.newNo ?? ''}</span>
                        <span className="diff-sign">{row.type === 'add' ? '+' : row.type === 'del' ? '-' : ' '}</span>
                      </span>
                      <span className="diff-text">{clipDiffLine(row.text)}</span>
                    </div>
                  )
                })}
              </div>
            )}
            {hiddenCount > 0 && !expanded && (
              <button type="button" className="diff-more" onClick={() => toggleFile(index)}>
                展开其余 {hiddenCount} 行
              </button>
            )}
            {expanded && rows.length > MAX_EXPANDED_DIFF_ROWS && (
              <div className="diff-note">差异较大，仅显示前 {MAX_EXPANDED_DIFF_ROWS} 行。</div>
            )}
            {expanded && rows.length > MAX_RENDERED_DIFF_ROWS && rows.length <= MAX_EXPANDED_DIFF_ROWS && (
              <button type="button" className="diff-more" onClick={() => toggleFile(index)}>收起差异</button>
            )}
            <div className="diff-note">
              <Icon name={draft ? 'spark' : 'check'} size={11} />
              {draft
                ? '预演 · 根据调用参数还原，最终以工具结果为准'
                : '来自工具返回的变更'}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function OpCard({ op, open, onToggle, onCopy, copiedKey, now }) {
  const category = categoryOf(op)
  const status = op.status === 'running' || op.status === 'error' ? op.status : 'success'
  const duration = opDuration(op, now)
  const target = primaryTarget(op)
  const actualDiffs = Array.isArray(op.diffs) && op.diffs.length > 0 ? op.diffs : null
  const draftDiffs = !actualDiffs && Array.isArray(op.draftDiffs) && op.draftDiffs.length > 0 ? op.draftDiffs : null
  const diffs = actualDiffs ?? draftDiffs ?? []
  const isDraft = !actualDiffs && Boolean(draftDiffs)
  const showTerminal = category === 'terminal'
  const hasOutput = Boolean(op.output)
  const hasBody = open
  const meta = []
  if (op.step !== null && op.step !== undefined) meta.push(`STEP ${op.step}`)
  meta.push(formatClock(op.startTime))
  if (duration !== null && duration !== undefined) meta.push(status === 'running' ? `已运行 ${formatDuration(duration)}` : `耗时 ${formatDuration(duration)}`)
  if (op.cwd) meta.push(op.cwd)
  if (op.callId) meta.push(`ID ${shortId(op.callId)}`)

  return (
    <article
      className={`op op--${status} ${open ? 'is-open' : ''}`}
      data-op-key={op.id}
      data-cat={category}
    >
      <button
        type="button"
        className="op-head"
        aria-expanded={open}
        aria-label={`${open ? '折叠' : '展开'} ${op.title}`}
        onClick={onToggle}
      >
        <span className="op-icon"><Icon name={CATEGORY_META[category].icon} size={15} /></span>
        <span className="op-main">
          <span className="op-title-line">
            <span className="op-title">{op.title}</span>
            {op.rawName && op.rawName !== op.title && <span className="op-name">{op.rawName}</span>}
          </span>
          <span className="op-target" title={target}>{target || '—'}</span>
          <span className="op-sub">
            <span className="op-time">{formatClock(op.startTime)}</span>
            {duration !== null && duration !== undefined && <><span className="op-dot">·</span><span>{formatDuration(duration)}</span></>}
            {op.turn !== undefined && <><span className="op-dot">·</span><span>T{op.turn}</span></>}
          </span>
        </span>
        <span className="op-side">
          <span className={`op-status op-status--${status}`}>
            {status === 'running' && <span className="spinner" aria-hidden="true" />}
            {status === 'success' && <Icon name="check" size={11} />}
            {status === 'error' && <Icon name="x" size={11} />}
            <span className="status-text">{statusLabel(status)}</span>
          </span>
          <span className="op-chevron"><Icon name="chevron" size={14} /></span>
        </span>
      </button>
      {hasBody && (
        <div className="op-body">
          {op.description && op.description !== target && (
            <p className="op-description">{op.description}</p>
          )}
          {op.error && (
            <div className="error-banner" role="alert">
              <Icon name="alert" size={14} />
              <div className="error-text">{op.error}</div>
            </div>
          )}
          {showTerminal && (
            <TerminalBlock op={op} running={status === 'running'} copiedKey={copiedKey} onCopy={onCopy} />
          )}
          {!showTerminal && diffs.length > 0 && (
            <DiffViewer diffs={diffs} draft={isDraft} copiedKey={copiedKey} onCopy={onCopy} />
          )}
          {!showTerminal && (hasOutput || (status === 'running' && diffs.length === 0)) && (
            <OutputBlock
              text={op.output}
              running={status === 'running'}
              truncated={op.outputTruncated}
              copyKey={`output:${op.id}`}
              copiedKey={copiedKey}
              onCopy={onCopy}
            />
          )}
          {!showTerminal && status !== 'running' && !hasOutput && diffs.length === 0 && !op.error && (
            <div className="no-output">该工具没有返回可展示的输出。</div>
          )}
          {showTerminal && status === 'success' && !hasOutput && !op.error && (
            <div className="no-output">命令执行完成，没有标准输出。</div>
          )}
          {op.url && (
            <div className="url-row" title={op.url}>
              <Icon name="web" size={12} />
              <span>{op.url}</span>
            </div>
          )}
          <div className="meta-row">
            {op.step !== null && op.step !== undefined && (
              <span className="meta-pill"><Icon name="layers" size={10} />STEP {op.step}</span>
            )}
            <span className="meta-pill"><Icon name="clock" size={10} />{formatClock(op.startTime)}</span>
            {duration !== null && duration !== undefined && (
              <span className={`meta-pill ${status === 'running' ? 'meta-pill--live' : ''}`}>
                {status === 'running' ? `已运行 ${formatDuration(duration)}` : `耗时 ${formatDuration(duration)}`}
              </span>
            )}
            {op.cwd && (
              <span className="meta-pill meta-pill--path" title={op.cwd}>
                <Icon name="terminal" size={10} /><code>{op.cwd}</code>
              </span>
            )}
            {op.callId && (
              <span className="meta-pill meta-pill--id" title={op.callId}>
                <code>ID {shortId(op.callId)}</code>
              </span>
            )}
          </div>
          <div className="op-actions">
            {op.command && (
              <CopyButton copyKey={`command:${op.id}`} text={op.command} label="复制命令" copiedKey={copiedKey} onCopy={onCopy} className="action-btn" />
            )}
            {op.path && (
              <CopyButton copyKey={`path:${op.id}`} text={op.path} label="复制路径" copiedKey={copiedKey} onCopy={onCopy} className="action-btn" />
            )}
            {op.callId && (
              <CopyButton copyKey={`call:${op.id}`} text={op.callId} label="复制调用 ID" copiedKey={copiedKey} onCopy={onCopy} className="action-btn" />
            )}
            <CopyButton
              copyKey={`op:${op.id}`}
              text={opSummaryMarkdown(op, now)}
              label="复制此项"
              copiedKey={copiedKey}
              onCopy={onCopy}
              className="action-btn"
            />
          </div>
        </div>
      )}
    </article>
  )
}

function EmptyArt() {
  return (
    <svg className="empty-art" viewBox="0 0 260 150" role="img" aria-label="Trace 等待操作">
      <defs>
        <linearGradient id="opsArtAccent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--ops-accent)" />
          <stop offset="1" stopColor="var(--ops-agent)" />
        </linearGradient>
        <linearGradient id="opsArtFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--ops-accent)" stopOpacity="0.16" />
          <stop offset="1" stopColor="var(--ops-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="134" rx="86" ry="9" className="art-shadow" />
      <rect x="34" y="16" width="192" height="106" rx="12" className="art-window" />
      <path d="M34 28a12 12 0 0 1 12-12h168a12 12 0 0 1 12 12v12H34z" className="art-titlebar" />
      <circle cx="48" cy="28" r="3" className="art-dot art-dot--red" />
      <circle cx="59" cy="28" r="3" className="art-dot art-dot--warn" />
      <circle cx="70" cy="28" r="3" className="art-dot art-dot--ok" />
      <rect x="104" y="24" width="52" height="8" rx="4" className="art-tab" />
      <rect x="46" y="52" width="60" height="9" rx="4.5" className="art-bar" />
      <rect x="46" y="69" width="102" height="6" rx="3" className="art-bar art-bar--dim" />
      <rect x="46" y="82" width="82" height="6" rx="3" className="art-bar art-bar--dim" />
      <rect x="46" y="95" width="52" height="6" rx="3" className="art-bar art-bar--dim" />
      <path d="M168 54h22M168 54l6-5M168 54l6 5" className="art-arrow" />
      <rect x="178" y="66" width="36" height="24" rx="7" className="art-chip" />
      <path d="M185 78h5l3-7 5 14 3-7h4" className="art-pulse" stroke="url(#opsArtAccent)" />
      <rect x="46" y="108" width="164" height="1" className="art-rule" />
      <rect x="46" y="114" width="22" height="3" rx="1.5" className="art-bar art-bar--dim" />
      <rect x="74" y="114" width="14" height="3" rx="1.5" className="art-bar art-bar--dim" />
      <rect x="170" y="114" width="40" height="3" rx="1.5" className="art-bar art-bar--dim" />
      <rect x="184" y="8" width="42" height="20" rx="10" fill="url(#opsArtFade)" />
      <circle cx="199" cy="18" r="3" className="art-live-dot" />
      <rect x="206" y="15" width="14" height="6" rx="3" className="art-bar art-bar--accent" />
    </svg>
  )
}

function EmptyState({ noMatch, onReset, listening = true }) {
  if (noMatch) {
    return (
      <div className="empty empty--nomatch">
        <div className="empty-no-match-icon"><Icon name="search" size={24} /></div>
        <h2>没有匹配的操作</h2>
        <p>试试更换关键词，或清除当前的分类与状态筛选。</p>
        <button type="button" className="empty-action" onClick={onReset}>清除筛选</button>
      </div>
    )
  }
  return (
    <div className="empty">
      <EmptyArt />
      <h2>等待智能体开始操作</h2>
      <p>运行命令、写入文件或修改代码时，每一次操作都会实时出现在这里。</p>
      {listening && (
        <span className="empty-listening">
          <span className="listening-dots" aria-hidden="true"><i /><i /><i /></span>
          正在监听会话
        </span>
      )}
    </div>
  )
}

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      className="switch"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
    >
      <span className="switch-knob" aria-hidden="true" />
    </button>
  )
}

function ActivityStrip({ operations, onPick }) {
  const ticks = useMemo(() => {
    const visibleCount = Math.min(48, operations.length)
    const slotCount = Math.min(48, Math.max(24, operations.length))
    const idleCount = slotCount - visibleCount
    const visible = operations.slice(-visibleCount)
    const result = []
    for (let i = 0; i < idleCount; i++) {
      result.push({ key: `idle:${i}`, op: null, height: 10 + ((i * 7) % 10) })
    }
    for (let i = 0; i < visible.length; i++) {
      const op = visible[i]
      const base = 32 + ((i * 19 + 7) % 54)
      result.push({
        key: op.id,
        op,
        height: Math.min(100, base + (op.status === 'error' ? 8 : 0)),
      })
    }
    return result
  }, [operations])

  return (
    <div className="activity">
      <div className="activity-head">
        <span>活动节律</span>
        <span className="activity-legend">
          <i className="legend-dot legend-dot--ok" />完成
          <i className="legend-dot legend-dot--error" />失败
          <i className="legend-dot legend-dot--running" />执行中
        </span>
      </div>
      <div className="spark" aria-label="操作活动柱状图">
        {ticks.map(({ key, op, height }, index) => (
          op ? (
            <button
              type="button"
              key={key}
              className={`tick tick--${op.status} tick--cat-${categoryOf(op)}`}
              style={{ height: `${height}%`, animationDelay: `${(index % 7) * -0.13}s` }}
              title={`${op.title} · ${statusLabel(op.status)} · ${formatClock(op.startTime)}`}
              aria-label={`${op.title} ${statusLabel(op.status)}`}
              onClick={() => onPick(op)}
            />
          ) : (
            <span key={key} className="tick is-idle" style={{ height: `${height}%` }} />
          )
        ))}
      </div>
    </div>
  )
}

function LoadingView() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 5000)
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <div className="loading">
      <div className="loading-spinner"><span className="spinner spinner--large" /></div>
      <div className="loading-title">正在读取操作记录…</div>
      <div className="loading-sub">连接 Trace 会话投影</div>
      {slow && (
        <div className="loading-hint">
          还没有收到宿主插件的数据。请确认 <code>dsh-trace</code> 已安装并启用，然后重新打开此标签页。
        </div>
      )}
      <div className="loading-skeleton" aria-hidden="true">
        <span /><span /><span />
      </div>
    </div>
  )
}

function TimelineView({ snapshot, mode, onModeChange, autoFollow, onToggleAutoFollow, agentBar = null, viewSwitch = null }) {
  const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : EMPTY
  const turns = Array.isArray(snapshot?.turns) ? snapshot.turns : EMPTY

  const [autoOpen, setAutoOpen] = useState(() => readPref(PREF_AUTO_OPEN, true))
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [expanded, setExpanded] = useState(() => new Set())
  const [collapsedTurns, setCollapsedTurns] = useState(() => new Set())
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [copiedKey, setCopiedKey] = useState('')
  const [toast, setToast] = useState('')
  const [atBottom, setAtBottom] = useState(true)
  const [now, setNow] = useState(() => Date.now())

  const scrollRef = useRef(null)
  const searchRef = useRef(null)
  const autoSeenRef = useRef(null)
  const copiedTimerRef = useRef(null)
  const toastTimerRef = useRef(null)
  const atBottomRef = useRef(true)

  const hasRunning = operations.some((op) => op.status === 'running')
  const stats = useMemo(() => {
    let running = 0
    let success = 0
    let error = 0
    for (const op of operations) {
      if (op.status === 'running') running++
      else if (op.status === 'error') error++
      else success++
    }
    return { total: operations.length, running, success, error }
  }, [operations])

  const categoryCounts = useMemo(() => {
    const counts = { all: operations.length }
    for (const op of operations) {
      const c = categoryOf(op)
      counts[c] = (counts[c] ?? 0) + 1
    }
    return counts
  }, [operations])

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()
    return operations.filter((op) => {
      if (category !== 'all' && categoryOf(op) !== category) return false
      if (status !== 'all' && op.status !== status) return false
      if (!q) return true
      const haystack = [
        op.title,
        op.rawName,
        op.name,
        op.callId,
        op.target,
        op.path,
        ...(Array.isArray(op.paths) ? op.paths : []),
        op.query,
        op.url,
        op.command,
        op.description,
        typeof op.output === 'string' ? op.output.slice(0, 4000) : '',
      ].join('\n').toLowerCase()
      return haystack.includes(q)
    })
  }, [operations, category, status, deferredQuery])

  const groups = useMemo(() => {
    const map = new Map()
    for (const op of filtered) {
      const turn = typeof op.turn === 'number' ? op.turn : 0
      if (!map.has(turn)) map.set(turn, [])
      map.get(turn).push(op)
    }
    return [...map.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([turn, items]) => ({
        turn,
        items,
        meta: turns.find((item) => item.turn === turn),
      }))
  }, [filtered, turns])

  const activeFilterCount = (category !== 'all' ? 1 : 0) + (status !== 'all' ? 1 : 0) + (query.trim() ? 1 : 0)
  const lastOp = operations.length > 0 ? operations[operations.length - 1] : null
  const followSignal = `${operations.length}:${lastOp?.status ?? ''}:${lastOp?.output?.length ?? 0}:${lastOp?.endTime ?? 0}`

  useEffect(() => {
    const onPref = (event) => {
      if (event?.detail?.key === PREF_AUTO_OPEN) setAutoOpen(event.detail.value === true)
    }
    const onStorage = (event) => {
      if (event.key === PREF_AUTO_OPEN) setAutoOpen(event.newValue !== 'false')
    }
    window.addEventListener(PREF_EVENT, onPref)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(PREF_EVENT, onPref)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  useEffect(() => {
    if (!hasRunning) return undefined
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [hasRunning])

  useEffect(() => {
    if (!snapshot) return
    const seen = autoSeenRef.current
    if (seen === null) {
      autoSeenRef.current = new Set(operations.map((op) => op.id))
      const initialOpen = operations.filter((op) => op.status === 'running' || op.status === 'error').map((op) => op.id)
      if (initialOpen.length > 0) {
        setExpanded((prev) => {
          const next = new Set(prev)
          for (const id of initialOpen) next.add(id)
          return next
        })
      }
      return
    }
    setExpanded((prev) => {
      let changed = false
      const next = new Set(prev)
      for (const op of operations) {
        if (seen.has(op.id)) continue
        seen.add(op.id)
        if (op.status === 'running' || op.status === 'error') {
          next.add(op.id)
          changed = true
        }
      }
      return changed ? next : prev
    })
  }, [operations, snapshot])

  useEffect(() => {
    if (!autoFollow || !atBottomRef.current) return undefined
    const el = scrollRef.current
    if (!el) return undefined
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight
    })
    return () => window.cancelAnimationFrame(raf)
  }, [autoFollow, followSignal])

  useEffect(() => {
    const onKey = (event) => {
      const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target]
      const target = path[0] ?? event.target
      const tag = typeof target?.tagName === 'string' ? target.tagName.toLowerCase() : ''
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable === true
      if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        setSettingsOpen(false)
        searchRef.current?.focus()
        searchRef.current?.select?.()
      } else if (event.key === 'Escape') {
        if (settingsOpen) setSettingsOpen(false)
        else if (typing && query) setQuery('')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [settingsOpen, query])

  useEffect(() => () => {
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
  }, [])

  const showToast = useCallback((message) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(''), 1900)
  }, [])

  const fallbackCopy = (text) => {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.left = '-9999px'
      area.style.top = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      area.remove()
      return ok
    } catch {
      return false
    }
  }

  const copy = useCallback(async (key, text) => {
    if (!text) return
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok) ok = fallbackCopy(text)
    if (!ok) {
      showToast('复制失败，请手动选择文本')
      return
    }
    setCopiedKey(key)
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current)
    copiedTimerRef.current = window.setTimeout(() => setCopiedKey(''), 1700)
  }, [showToast])

  const toggleExpanded = useCallback((id) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const resetFilters = useCallback(() => {
    setQuery('')
    setCategory('all')
    setStatus('all')
  }, [])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 72
    atBottomRef.current = near
    setAtBottom(near)
  }

  const scrollToLatest = (smooth = true) => {
    const el = scrollRef.current
    if (!el) return
    atBottomRef.current = true
    setAtBottom(true)
    if (smooth) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    else el.scrollTop = el.scrollHeight
  }

  const pickFromActivity = (op) => {
    resetFilters()
    setExpanded((prev) => {
      const next = new Set(prev)
      next.add(op.id)
      return next
    })
    window.setTimeout(() => {
      const el = scrollRef.current
      if (!el) return
      const target = [...el.querySelectorAll('[data-op-key]')].find((node) => node.dataset.opKey === op.id)
      if (target) target.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }, 60)
  }

  const setAutoOpenPref = (next) => {
    setAutoOpen(next)
    writePref(PREF_AUTO_OPEN, next)
  }

  const copySessionSummary = () => {
    const markdown = buildSessionSummary(snapshot, sessionId, Date.now())
    copy('summary', markdown)
    setSettingsOpen(false)
    showToast('已复制 Markdown 摘要')
  }

  const collapseAll = () => {
    setExpanded(new Set())
    setSettingsOpen(false)
    showToast('已折叠全部操作')
  }

  const statusTiles = [
    { key: 'all', label: '操作', value: stats.total, icon: 'layers', className: 'stat--total' },
    { key: 'success', label: '完成', value: stats.success, icon: 'check', className: 'stat--success' },
    { key: 'error', label: '失败', value: stats.error, icon: 'x', className: 'stat--error' },
    { key: 'running', label: '进行中', value: stats.running, icon: 'ops', className: 'stat--running' },
  ]

  const totalDuration = useMemo(() => {
    let total = 0
    for (const op of operations) {
      if (typeof op.durationMs === 'number') total += op.durationMs
      else if (op.status === 'running') total += Math.max(0, now - op.startTime)
    }
    return total
  }, [operations, now])

  const overviewStatus = stats.running > 0
    ? `${stats.running} 项正在执行`
    : stats.total > 0
      ? '当前没有运行中的操作'
      : '等待智能体操作'

  return (
    <div className="root" data-ops-root="">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark"><Icon name="ops" size={16} strokeWidth={2.1} /></span>
          <span className="brand-copy">
            <span className="brand-name">Trace</span>
            <span className="brand-sub">{mode === 'track' ? '实时操作' : '操作时间线'}</span>
          </span>
        </div>
        {viewSwitch ?? <ModeSwitch mode={mode} onModeChange={onModeChange} />}
        <span className={`live-badge ${stats.running > 0 ? 'is-live' : ''}`}>
          <span className="live-dot" />
          {stats.running > 0 ? 'LIVE' : 'IDLE'}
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
          <Icon name="follow" size={15} />
        </button>
        <button
          type="button"
          className={`icon-btn ${settingsOpen ? 'is-active' : ''}`}
          title="显示设置"
          aria-label="打开显示设置"
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen((value) => !value)}
        >
          <Icon name="settings" size={15} />
        </button>
      </header>
      {agentBar}

      {!snapshot ? (
        <LoadingView />
      ) : (
        <>
          <div className="controlbar">
            <div className={`search ${query ? 'has-query' : ''}`}>
              <Icon name="search" size={13} />
              <input
                ref={searchRef}
                type="search"
                value={query}
                spellCheck="false"
                placeholder="搜索命令、文件、输出…"
                aria-label="搜索操作"
                onChange={(event) => setQuery(event.target.value)}
              />
              {query ? (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="清除搜索"
                  title="清除搜索"
                  onClick={() => { setQuery(''); searchRef.current?.focus() }}
                >
                  <Icon name="x" size={12} />
                </button>
              ) : (
                <kbd className="kbd" title="按 / 聚焦搜索">/</kbd>
              )}
            </div>
            <div className="chips" role="tablist" aria-label="按类别筛选">
              <button
                type="button"
                role="tab"
                aria-selected={category === 'all'}
                className={`chip ${category === 'all' ? 'is-active' : ''}`}
                onClick={() => setCategory('all')}
              >
                <span>全部</span><span className="chip-count">{categoryCounts.all ?? 0}</span>
              </button>
              {CATEGORY_ORDER.filter((key) => (categoryCounts[key] ?? 0) > 0 || key === category).map((key) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={category === key}
                  key={key}
                  className={`chip ${category === key ? 'is-active' : ''}`}
                  onClick={() => setCategory(key)}
                >
                  <i className={`chip-dot chip-dot--${key}`} />
                  <span>{CATEGORY_META[key].label}</span>
                  <span className="chip-count">{categoryCounts[key] ?? 0}</span>
                </button>
              ))}
              {activeFilterCount > 0 && (
                <button type="button" className="chip chip--reset" onClick={resetFilters} title="清除全部筛选">
                  <Icon name="x" size={11} /><span>清除</span>
                </button>
              )}
            </div>
          </div>

          <div className="scroll" ref={scrollRef} onScroll={onScroll}>
            <section className="overview" aria-label="操作总览">
              <div className="overview-top">
                <div>
                  <div className="eyebrow">SESSION ACTIVITY</div>
                  <div className={`overview-status ${stats.running > 0 ? 'is-running' : ''}`}>
                    <span className="overview-dot" />
                    <span>{overviewStatus}</span>
                  </div>
                </div>
                <div className="overview-total" title="全部操作累计耗时">
                  <span className="overview-total-label">累计耗时</span>
                  <span className="overview-total-value">{formatDuration(totalDuration)}</span>
                </div>
              </div>
              <div className="stat-grid">
                {statusTiles.map((tile) => (
                  <button
                    type="button"
                    key={tile.key}
                    className={`stat ${tile.className} ${status === tile.key ? 'is-active' : ''}`}
                    aria-pressed={status === tile.key}
                    title={tile.key === 'all' ? '显示全部状态' : `只看${tile.label}的操作`}
                    onClick={() => setStatus(status === tile.key ? 'all' : tile.key)}
                  >
                    <span className="stat-icon"><Icon name={tile.icon} size={13} /></span>
                    <span className="stat-copy">
                      <span className="stat-value">{tile.value}</span>
                      <span className="stat-label">{tile.label}</span>
                    </span>
                  </button>
                ))}
              </div>
              <ActivityStrip operations={operations} onPick={pickFromActivity} />
            </section>

            {operations.length === 0 ? (
              <EmptyState noMatch={false} onReset={resetFilters} listening={stats.running === 0} />
            ) : filtered.length === 0 ? (
              <EmptyState noMatch onReset={resetFilters} />
            ) : (
              <div className="turns">
                {groups.map(({ turn, items, meta }) => {
                  const collapsed = collapsedTurns.has(turn)
                  const errors = items.filter((op) => op.status === 'error').length
                  const running = items.filter((op) => op.status === 'running').length
                  return (
                    <section className={`turn ${collapsed ? 'is-collapsed' : ''}`} key={`turn:${turn}`}>
                      <button
                        type="button"
                        className="turn-head"
                        aria-expanded={!collapsed}
                        onClick={() => setCollapsedTurns((prev) => {
                          const next = new Set(prev)
                          if (next.has(turn)) next.delete(turn)
                          else next.add(turn)
                          return next
                        })}
                      >
                        <span className="turn-chevron"><Icon name="chevron" size={12} /></span>
                        <span className="turn-label">TURN {String(turn).padStart(2, '0')}</span>
                        <span className="turn-count">{items.length} 项操作</span>
                        <span className="turn-summary">
                          {running > 0 && <span className="turn-running"><span className="spinner" />{running}</span>}
                          {errors > 0 && <span className="turn-errors"><Icon name="alert" size={11} />{errors}</span>}
                        </span>
                      </button>
                      {!collapsed && (
                        <>
                          {meta?.prompt && (
                            <div className="turn-prompt" title={meta.prompt}>
                              <span className="prompt-mark"><Icon name="prompt" size={13} /></span>
                              <span className="prompt-text">{meta.prompt}</span>
                            </div>
                          )}
                          <div className="turn-ops">
                            {items.map((op) => (
                              <OpCard
                                key={op.id}
                                op={op}
                                open={expanded.has(op.id)}
                                onToggle={() => toggleExpanded(op.id)}
                                onCopy={copy}
                                copiedKey={copiedKey}
                                now={now}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </section>
                  )
                })}
              </div>
            )}
          </div>

          {operations.length > 0 && !atBottom && (
            <button type="button" className="jump" onClick={() => scrollToLatest(true)}>
              <Icon name="arrowDown" size={12} />
              跳到最新
            </button>
          )}

          <footer className="statusbar">
            <span className={`status-dot ${stats.running > 0 ? 'is-live' : ''}`} />
            <span>{stats.running > 0 ? '实时同步中' : '会话已连接'}</span>
            <span className="status-sep">·</span>
            <span>{operations.length} 项操作</span>
            <span className="statusbar-spacer" />
            <span className="statusbar-mono">TRACE</span>
          </footer>
        </>
      )}

      {settingsOpen && snapshot && (
        <>
          <button
            type="button"
            className="scrim"
            aria-label="关闭设置"
            onClick={() => setSettingsOpen(false)}
          />
          <div className="settings" role="dialog" aria-label="Trace 显示设置">
            <div className="settings-title">显示设置</div>
            <div className="setting-row">
              <div className="setting-copy">
                <span className="setting-label">自动打开面板</span>
                <span className="setting-desc">检测到操作时在右侧打开 Trace</span>
              </div>
              <Switch checked={autoOpen} onChange={() => setAutoOpenPref(!autoOpen)} label="自动打开面板" />
            </div>
            <div className="setting-row">
              <div className="setting-copy">
                <span className="setting-label">自动跟随最新操作</span>
                <span className="setting-desc">滚动到底部时跟随新事件与实时输出</span>
              </div>
              <Switch checked={autoFollow} onChange={onToggleAutoFollow} label="自动跟随最新操作" />
            </div>
            <div className="settings-actions">
              <button type="button" className="settings-action" onClick={copySessionSummary}>
                <Icon name="copy" size={13} />复制 Markdown 摘要
              </button>
              <button type="button" className="settings-action" onClick={collapseAll}>
                <Icon name="chevron" size={13} />折叠全部操作
              </button>
            </div>
            <div className="settings-foot">Trace 0.4.0 · 只读会话投影</div>
          </div>
        </>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}

function normalizeMode(value) {
  return value === 'timeline' ? 'timeline' : 'track'
}

/**
 * Owns the projection and the preferences shared by both workspace views.
 * The default "track" view streams generated code like an IDE editor; the
 * "timeline" view keeps the complete durable operation log one click away.
 */
function TraceView({ sessions, sessionId }) {
  const snapshot = useProjection(sessions, sessionId)
  const [selection, setSelection] = useState('auto')
  const [mode, setMode] = useState(() => normalizeMode(readPref(PREF_MODE, 'track')))
  const [autoFollow, setAutoFollow] = useState(() => readPref(PREF_AUTO_FOLLOW, true))

  useEffect(() => {
    const onPref = (event) => {
      if (event?.detail?.key === PREF_MODE) setMode(normalizeMode(event.detail.value))
      if (event?.detail?.key === PREF_AUTO_FOLLOW) setAutoFollow(event.detail.value === true)
    }
    const onStorage = (event) => {
      if (event.key === PREF_MODE) setMode(normalizeMode(event.newValue))
      if (event.key === PREF_AUTO_FOLLOW) setAutoFollow(event.newValue !== 'false')
    }
    window.addEventListener(PREF_EVENT, onPref)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(PREF_EVENT, onPref)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  // A child Agent is only retained while it is the focused view. Its own
  // projection is then refreshed by useAgentUniverse until the team goes idle.
  const requestedChildId = selection !== 'auto' && selection !== 'overview' && selection !== sessionId
    ? selection
    : null
  const selectedSnapshot = useProjection(sessions, requestedChildId, { retain: requestedChildId !== null })
  const { list, agents } = useAgentUniverse(sessions, sessionId, snapshot, requestedChildId, selectedSnapshot)
  const resolvedSelection = selection === 'auto'
    ? (agents.length > 1 ? 'overview' : sessionId)
    : selection
  const effective = normalizeAgentSelection(resolvedSelection, sessionId, agents)
  const focusedId = effective !== 'overview' && effective !== sessionId ? effective : null

  const onModeChange = useCallback((nextMode) => {
    const next = normalizeMode(nextMode)
    setMode(next)
    writePref(PREF_MODE, next)
    // Choosing a focused lens from the team overview opens the root Agent.
    setSelection((current) => (current === 'overview' || current === 'auto') ? sessionId : current)
  }, [sessionId])

  const onToggleAutoFollow = useCallback(() => {
    const next = !autoFollow
    setAutoFollow(next)
    writePref(PREF_AUTO_FOLLOW, next)
  }, [autoFollow])

  const onSelectAgent = useCallback((nextSelection) => {
    setSelection(nextSelection)
  }, [])

  const onOpenAgentFromOverview = useCallback((nextSelection) => {
    setSelection(nextSelection)
    if (mode !== 'track') {
      setMode('track')
      writePref(PREF_MODE, 'track')
    }
  }, [mode])

  const onShowOverview = useCallback(() => {
    setSelection('overview')
  }, [])

  const hasTeam = agents.length > 1
  const agentBar = agents.length > 1
    ? <AgentSwitcher agents={agents} active={effective} onSelect={onSelectAgent} />
    : null
  const viewSwitch = (
    <ModeSwitch
      mode={mode}
      onModeChange={onModeChange}
      showOverview={hasTeam}
      onOverview={onShowOverview}
    />
  )

  if (effective === 'overview') {
    return (
      <AgentOverview
        sessions={sessions}
        agents={agents}
        viewSwitch={(
          <ModeSwitch
            mode={mode}
            onModeChange={onModeChange}
            showOverview
            onOverview={onShowOverview}
            overviewActive
          />
        )}
        autoFollow={autoFollow}
        onToggleAutoFollow={onToggleAutoFollow}
        active={effective}
        onSelectAgent={onOpenAgentFromOverview}
      />
    )
  }

  const focusedSnapshot = effective === sessionId
    ? snapshot
    : (focusedId && focusedId === requestedChildId ? selectedSnapshot : null)

  if (mode === 'track') {
    return (
      <TrackView
        sessions={sessions}
        sessionId={effective}
        snapshot={focusedSnapshot}
        loadingNode={<LoadingView />}
        emptyState={<EmptyState noMatch={false} onReset={() => {}} listening />}
        mode={mode}
        onModeChange={onModeChange}
        autoFollow={autoFollow}
        onToggleAutoFollow={onToggleAutoFollow}
        agentBar={agentBar}
        viewSwitch={viewSwitch}
      />
    )
  }

  return (
    <TimelineView
      snapshot={focusedSnapshot}
      mode={mode}
      onModeChange={onModeChange}
      autoFollow={autoFollow}
      onToggleAutoFollow={onToggleAutoFollow}
      agentBar={agentBar}
      viewSwitch={viewSwitch}
    />
  )
}

function TraceTitle({ sessions, sessionId }) {
  const snapshot = useProjection(sessions, sessionId)
  const { agents } = useAgentUniverse(sessions, sessionId, snapshot, null, null, { refresh: false })
  const running = agents.reduce((sum, agent) => sum + (agent.stats.running || 0), 0)
  const hasTeam = agents.length > 1
  return (
    <span className="dsh-trace-title" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', minWidth: 0 }}>
      <span style={{
        width: '6px', height: '6px', borderRadius: '50%', flex: 'none',
        background: running > 0 ? '#e8a33d' : 'var(--dsw-alias-label-tertiary, #8c919b)',
        boxShadow: running > 0 ? '0 0 0 2px rgba(232,163,61,.18)' : 'none',
      }} />
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        Trace{running > 0 ? ` · ${running}` : hasTeam ? ` · ${agents.length}` : ''}
      </span>
    </span>
  )
}

function TracePanel(props) {
  const hostRef = useRef(null)
  const [mount, setMount] = useState(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
    let styleEl = shadow.querySelector('style[data-trace-style]')
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.setAttribute('data-trace-style', '')
      styleEl.textContent = STYLES + TRACK_STYLES
      shadow.appendChild(styleEl)
    }
    let mountEl = shadow.querySelector('[data-trace-mount]')
    if (!mountEl) {
      mountEl = document.createElement('div')
      mountEl.setAttribute('data-trace-mount', '')
      mountEl.style.height = '100%'
      mountEl.style.width = '100%'
      mountEl.style.display = 'flex'
      mountEl.style.minHeight = '0'
      mountEl.style.minWidth = '0'
      shadow.appendChild(mountEl)
    }
    setMount(mountEl)
    return () => setMount(null)
  }, [])

  return (
    <div
      ref={hostRef}
      className="dsh-trace-host"
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        minHeight: 0,
        minWidth: 0,
        flex: '1 1 auto',
        overflow: 'hidden',
      }}
    >
      {mount ? createPortal(<TraceView {...props} />, mount) : null}
    </div>
  )
}

function readAutoOpen() {
  return readPref(PREF_AUTO_OPEN, true)
}

/**
 * Look at the tail of the transient Assistant feed for a tool call in
 * progress. This lets the page open as soon as code or a command starts
 * streaming, before the durable operation projection catches up.
 */
function hasLiveToolCall(eventWindow) {
  const entries = eventWindow?.entries
  if (!Array.isArray(entries)) return false
  let inspected = 0
  for (let index = entries.length - 1; index >= 0 && inspected < 200; index--, inspected++) {
    const entry = entries[index]
    if (entry?.type !== 'transient' || entry.event?.type !== 'assistant/live-chunk') continue
    const chunk = entry.event?.data?.chunk
    if (!chunk) continue
    if (chunk.type === 'tool-call-delta') return true
    if (chunk.type === 'block-start' && chunk.blockType === 'tool-call') return true
    if (chunk.type === 'block-end' && chunk.block?.type === 'tool-call') return true
  }
  return false
}

/**
 * Client entry point. Waits for the right-sidebar services, contributes one
 * page type, and opens it once per session when the first operation arrives.
 */
export function apply(ctx) {
  ctx.inject(['sidebarRight', 'sidebarRightTabs'], (injected) => {
    const sidebarRight = injected.sidebarRight
    const tabs = injected.sidebarRightTabs
    const sessions = injected.sessions
    const slots = injected.slots

    injected.effect(() => {
      const disposers = []
      const add = (disposer) => {
        if (typeof disposer === 'function') disposers.push(disposer)
      }

      add(tabs.register({
        id: TAB_ID,
        kind: TAB_KIND,
        priority: 'extension',
        title: () => 'Trace',
        guide: [{
          id: 'trace-operations',
          order: 60,
          title: () => 'Trace',
          description: () => '实时查看命令、文件与代码操作',
        }],
      }))

      add(slots.inject('sidebar.right.pane.tab', () => slots.register({
        name: 'sidebar.right.pane.tab',
        key: TAB_ID,
        inject: (sessionId) => ({ sessionId, sessions }),
      }, TracePanel)))

      add(slots.inject('sidebar.right.pane.tab.title', () => slots.register({
        name: 'sidebar.right.pane.tab.title',
        key: TAB_ID,
        inject: (sessionId) => ({ sessionId, sessions }),
      }, TraceTitle)))

      let disposed = false
      let stopFace = null
      let stopEvents = null
      let retryTimer = null
      let currentSession
      const opened = new Set()

      const clearFace = () => {
        if (stopFace) {
          try { stopFace() } catch { /* ignore */ }
          stopFace = null
        }
        if (stopEvents) {
          try { stopEvents() } catch { /* ignore */ }
          stopEvents = null
        }
        if (retryTimer) {
          window.clearTimeout(retryTimer)
          retryTimer = null
        }
      }

      const openIfReady = (sessionId, face, source) => {
        if (disposed || !sessionId || opened.has(sessionId) || !readAutoOpen()) return
        const value = face.getSnapshot?.()
        const hasOperations = Boolean(value && Array.isArray(value.operations) && value.operations.length > 0)
        const hasLiveCall = Boolean(source?.getSnapshot && hasLiveToolCall(source.getSnapshot()))
        if (hasOperations || hasLiveCall) {
          opened.add(sessionId)
          if (sidebarRight.mounted.getSnapshot() === sessionId) {
            sidebarRight.openTab(TAB_KIND)
          }
        }
      }

      const attach = (sessionId) => {
        clearFace()
        currentSession = sessionId
        if (disposed || !sessionId) return
        const binding = sessions.binding(sessionId)
        if (!binding) {
          retryTimer = window.setTimeout(() => {
            if (!disposed && currentSession === sessionId) attach(sessionId)
          }, 450)
          return
        }
        const face = binding.session.projections.faceOf(PROJECTION_KEY)
        const source = binding.session.eventSource ?? null
        const sync = () => openIfReady(sessionId, face, source)
        stopFace = face.subscribe(sync)
        stopEvents = source?.subscribe ? source.subscribe(sync) : null
        sync()
      }

      const onMounted = () => attach(sidebarRight.mounted.getSnapshot())
      const unsubscribeMounted = sidebarRight.mounted.subscribe(onMounted)
      onMounted()

      const onPref = (event) => {
        if (event?.detail?.key !== PREF_AUTO_OPEN) return
        opened.clear()
        if (event.detail.value === true) attach(sidebarRight.mounted.getSnapshot())
      }
      window.addEventListener(PREF_EVENT, onPref)

      return () => {
        disposed = true
        currentSession = undefined
        try { unsubscribeMounted?.() } catch { /* ignore */ }
        window.removeEventListener(PREF_EVENT, onPref)
        clearFace()
        for (const disposer of disposers.reverse()) {
          try { disposer() } catch { /* registration cleanup is best-effort */ }
        }
      }
    }, 'dsh-trace: sidebar page and auto-open')
  })
}
