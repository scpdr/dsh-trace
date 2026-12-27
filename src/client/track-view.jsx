import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  countChangeBlocks,
  countFileRows,
  createTrackStore,
  deriveLiveStage,
  pickDurableStage,
  previewRowsForFile,
  revealRowsByBudget,
  rowTextLength,
  selectTrackStage,
} from './track-model.js'
import { useProjection } from './use-projection.js'

const EMPTY = []
const ICON_PATHS = {
  ops: <path d="M3 12h4l2.2-6 4.2 12 2.4-6H21" />,
  code: (
    <>
      <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4l-3 16" />
    </>
  ),
  history: (
    <>
      <path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.5" />
      <path d="M4 4v4.5h4.5M12 8v4.5l3 1.7" />
    </>
  ),
  follow: <path d="M12 3v14M6.5 11.5 12 17l5.5-5.5M5 21h14" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="m7 9 3 3-3 3M12.5 15H17" />
    </>
  ),
  file: (
    <>
      <path d="M6 3.5h7L17.5 8v12.5H6z" />
      <path d="M13 3.5V8h4.5M9 12h5M9 15.5h5" />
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
  alert: (
    <>
      <path d="M12 4 2.8 20h18.4L12 4Z" />
      <path d="M12 9.5v4.8M12 17.2v.2" />
    </>
  ),
  spark: (
    <path d="m12 3 1.6 4.7L18 9.3l-4.4 1.6L12 15.6l-1.6-4.7L6 9.3l4.4-1.6L12 3ZM19 15l.7 2.1 2.1.7-2.1.7L19 20.6l-.7-2.1-2.1-.7 2.1-.7L19 15Z" />
  ),
  arrowDown: <path d="M12 4v15M6 13l6 6 6-6" />,
  wrap: (
    <>
      <path d="M4 6h10a4 4 0 0 1 0 8H8" />
      <path d="m11 11-3 3 3 3M4 19h6" />
    </>
  ),
  diff: (
    <>
      <path d="M6 4v10M1 9h10M15 18h8M19 14v8" />
    </>
  ),
  quill: (
    <>
      <path d="M20.5 3.5c-6.6.6-11.4 4.4-13 10.6L6 18l3.8-1.7c6.2-1.8 9.9-6.4 10.7-12.8Z" />
      <path d="M4 20 14.5 9.5M9 14.5h5" />
    </>
  ),
}

export function TrackIcon({ name, size = 14, strokeWidth = 1.7, className }) {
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
    >
      {ICON_PATHS[name] ?? ICON_PATHS.ops}
    </svg>
  )
}

/** Compact segmented switch used in both Ops top bars. */
export function ModeSwitch({ mode, onModeChange }) {
  return (
    <div className="trk-mode" role="tablist" aria-label="Trace 视图">
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'track'}
        className={`trk-mode-btn ${mode === 'track' ? 'is-active' : ''}`}
        title="实时代码流"
        onClick={() => onModeChange('track')}
      >
        <TrackIcon name="code" size={12} />
        <span>实时</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'timeline'}
        className={`trk-mode-btn ${mode === 'timeline' ? 'is-active' : ''}`}
        title="完整操作时间线"
        onClick={() => onModeChange('timeline')}
      >
        <TrackIcon name="history" size={12} />
        <span>时间线</span>
      </button>
    </div>
  )
}

/* ── Language metadata and a small, dependency-free tokenizer ─────────── */

const LANGUAGES = {
  javascript: { id: 'javascript', label: 'JavaScript', short: 'JS', cls: 'js' },
  jsx: { id: 'jsx', label: 'JavaScript JSX', short: 'JSX', cls: 'jsx' },
  typescript: { id: 'typescript', label: 'TypeScript', short: 'TS', cls: 'ts' },
  tsx: { id: 'tsx', label: 'TypeScript JSX', short: 'TSX', cls: 'tsx' },
  json: { id: 'json', label: 'JSON', short: 'JSON', cls: 'json' },
  css: { id: 'css', label: 'CSS', short: 'CSS', cls: 'css' },
  html: { id: 'html', label: 'HTML', short: 'HTML', cls: 'html' },
  markdown: { id: 'markdown', label: 'Markdown', short: 'MD', cls: 'md' },
  python: { id: 'python', label: 'Python', short: 'PY', cls: 'py' },
  rust: { id: 'rust', label: 'Rust', short: 'RS', cls: 'rs' },
  go: { id: 'go', label: 'Go', short: 'GO', cls: 'go' },
  shell: { id: 'shell', label: 'Shell', short: 'SH', cls: 'sh' },
  powershell: { id: 'powershell', label: 'PowerShell', short: 'PS', cls: 'ps' },
  yaml: { id: 'yaml', label: 'YAML', short: 'YML', cls: 'yaml' },
  sql: { id: 'sql', label: 'SQL', short: 'SQL', cls: 'sql' },
  java: { id: 'java', label: 'Java', short: 'JAVA', cls: 'java' },
  c: { id: 'c', label: 'C / C++', short: 'C', cls: 'c' },
  plain: { id: 'plain', label: 'Plain Text', short: 'TXT', cls: 'text' },
}

const EXTENSIONS = {
  js: 'javascript', mjs: 'javascript', cjs: 'javascript', jsx: 'jsx',
  ts: 'typescript', mts: 'typescript', cts: 'typescript', tsx: 'tsx',
  json: 'json', jsonc: 'json', css: 'css', scss: 'css', less: 'css',
  html: 'html', htm: 'html', vue: 'html', svelte: 'html',
  md: 'markdown', mdx: 'markdown', markdown: 'markdown',
  py: 'python', pyw: 'python', rs: 'rust', go: 'go',
  sh: 'shell', bash: 'shell', zsh: 'shell', ps1: 'powershell', psm1: 'powershell',
  yml: 'yaml', yaml: 'yaml', toml: 'yaml', sql: 'sql', java: 'java', kt: 'java',
  c: 'c', h: 'c', cc: 'c', cpp: 'c', cxx: 'c', hpp: 'c', cs: 'c',
}

function languageForPath(path) {
  const parts = String(path ?? '').split(/[\\/]/)
  const base = (parts[parts.length - 1] || '').toLowerCase()
  if (base === 'dockerfile') return LANGUAGES.shell
  if (base === 'makefile') return LANGUAGES.shell
  const dot = base.lastIndexOf('.')
  const ext = dot >= 0 ? base.slice(dot + 1) : ''
  return LANGUAGES[EXTENSIONS[ext]] ?? LANGUAGES.plain
}

const KEYWORDS = {
  javascript: 'async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof undefined var void while with yield true false null',
  jsx: 'async await break case catch class const continue default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof undefined var void while with yield true false null',
  typescript: 'abstract any as asserts async await boolean break case catch class const constructor continue declare default delete do else enum export extends false finally for from function get if implements import in infer instanceof interface is keyof let namespace never new null number of private protected public readonly return satisfies set static string super switch symbol this throw true try type typeof undefined unknown var void while with yield',
  tsx: 'abstract any as asserts async await boolean break case catch class const constructor continue declare default delete do else enum export extends false finally for from function get if implements import in infer instanceof interface is keyof let namespace never new null number of private protected public readonly return satisfies set static string super switch symbol this throw true try type typeof undefined unknown var void while with yield',
  json: 'true false null',
  css: '',
  html: '',
  markdown: '',
  python: 'and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield match case',
  rust: 'as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while',
  go: 'break case chan const continue default defer else fallthrough false for func go goto if import interface map nil package range return select struct switch true type var',
  shell: 'if then elif else fi for in do done case esac while until function select time coproc export local readonly return exit echo printf cd source alias set unset test',
  powershell: 'if elseif else switch foreach for while do until break continue function param return throw try catch finally begin process end filter class enum using hidden static echo Write-Host Get-ChildItem Set-Location',
  yaml: 'true false null yes no on off',
  sql: 'select from where insert into values update set delete create table alter drop index join left right inner outer on group by order having limit offset union all as and or not null is in like between exists distinct case when then else end primary key foreign references default constraint',
  java: 'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while true false null var record sealed permits yield',
  c: 'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while bool true false nullptr class public private protected namespace template typename virtual override new delete using try catch throw std string',
  plain: '',
}

const SYMBOL_LANGUAGES = new Set(['javascript', 'jsx', 'typescript', 'tsx', 'json', 'css', 'html', 'rust', 'go', 'java', 'c'])
const HASH_COMMENT_LANGUAGES = new Set(['python', 'shell', 'powershell', 'yaml'])
const regexCache = new Map()

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function regexForLanguage(langId) {
  if (regexCache.has(langId)) return regexCache.get(langId)
  const parts = []
  if (SYMBOL_LANGUAGES.has(langId)) {
    parts.push('(?<comment>\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)')
  } else if (HASH_COMMENT_LANGUAGES.has(langId)) {
    parts.push('(?<comment>#[^\\n]*)')
  }
  if (langId !== 'css' && langId !== 'html') {
    parts.push('(?<string>"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\'|`(?:\\\\.|[^`\\\\])*`)')
  } else {
    parts.push('(?<string>"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')')
  }
  const keywords = (KEYWORDS[langId] || '').split(/\s+/).filter(Boolean).map(escapeRegExp)
  if (keywords.length > 0) parts.push(`(?<keyword>\\b(?:${keywords.join('|')})\\b)`)
  if (langId === 'css') {
    parts.push('(?<tag>#[0-9a-fA-F]{3,8}\\b|\\.[\\w-]+|@[\\w-]+|--[\\w-]+)')
    parts.push('(?<fn>[a-zA-Z-]+(?=\\s*:\\s))')
  } else if (langId !== 'markdown' && langId !== 'plain') {
    parts.push('(?<number>\\b(?:0x[0-9a-fA-F]+|\\d+(?:\\.\\d+)?)\\b)')
    if (langId === 'html' || langId === 'jsx' || langId === 'tsx' || langId === 'javascript' || langId === 'typescript') {
      parts.push('(?<tag><\\/?[A-Za-z][\\w.:-]*)')
    }
    if (langId !== 'html' && langId !== 'json') {
      parts.push('(?<fn>\\b[A-Za-z_$][\\w$]*(?=\\s*\\())')
    }
  }
  if (parts.length === 0) {
    regexCache.set(langId, null)
    return null
  }
  const re = new RegExp(parts.join('|'), `g${langId === 'sql' ? 'i' : ''}`)
  regexCache.set(langId, re)
  return re
}

function highlightLine(text, langId) {
  if (!text) return text
  if (langId === 'markdown' || langId === 'plain') return text
  const re = regexForLanguage(langId)
  if (!re) return text
  re.lastIndex = 0
  if (!re.test(text)) return text
  re.lastIndex = 0
  const out = []
  let last = 0
  let match
  let index = 0
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index))
    const kind = match.groups ? Object.keys(match.groups).find((key) => match.groups[key] !== undefined) : 'keyword'
    out.push(<span key={`tk${index++}`} className={`trk-tk trk-tk--${kind || 'keyword'}`}>{match[0]}</span>)
    last = match.index + match[0].length
    if (match[0].length === 0) re.lastIndex++
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

/* ── Live session feed ─────────────────────────────────────────────────── */

/**
 * Subscribe to the session's transient Assistant event source. Live tool
 * arguments arrive here before they become durable projected operations.
 */
export function useLiveTrack(sessions, sessionId) {
  const storeRef = useRef(null)
  if (storeRef.current === null) storeRef.current = createTrackStore()
  const [frame, setFrame] = useState({ version: 0, connected: false })

  useEffect(() => {
    const store = storeRef.current
    let cancelled = false
    let source = null
    let unsubscribe = null
    let raf = 0
    let poll = 0

    const publish = () => {
      if (cancelled) return
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        if (!cancelled) setFrame({ version: store.getVersion(), connected: Boolean(source) })
      })
    }

    const tick = () => {
      if (cancelled) return
      const nextSource = sessions?.binding?.(sessionId)?.session?.eventSource ?? null
      if (nextSource === source) return
      try { unsubscribe?.() } catch { /* binding may already be disposed */ }
      unsubscribe = null
      source = nextSource
      store.reset()
      if (source?.getSnapshot) {
        const read = () => {
          if (cancelled) return
          const win = source.getSnapshot?.()
          if (win && store.ingestWindow(win)) publish()
        }
        read()
        unsubscribe = source.subscribe?.(read) ?? null
      }
      publish()
    }

    tick()
    poll = window.setInterval(tick, 600)
    return () => {
      cancelled = true
      window.clearInterval(poll)
      if (raf) window.cancelAnimationFrame(raf)
      try { unsubscribe?.() } catch { /* ignore */ }
    }
  }, [sessions, sessionId])

  return { store: storeRef.current, version: frame.version, connected: frame.connected }
}

/* ── Smooth typewriter reveal ──────────────────────────────────────────── */

/**
 * Let newly arrived characters trail behind the network stream for a moment.
 * A steady human-ish pace is used for short deltas; larger backlogs catch up
 * faster so the view never falls far behind the model. Existing content is
 * shown immediately on mount (we only animate what just arrived).
 */
function useTypewriterCount(targetLength, active, resetKey) {
  const length = Number.isFinite(targetLength) ? Math.max(0, Math.floor(targetLength)) : 0
  const lengthRef = useRef(length)
  lengthRef.current = length
  const [reveal, setReveal] = useState(() => ({ key: resetKey, count: length }))
  const resetPending = reveal.key !== resetKey
  const count = resetPending ? length : Math.min(reveal.count, length)
  const countRef = useRef(count)
  countRef.current = count
  const frameRef = useRef(0)
  const keyRef = useRef(resetKey)
  keyRef.current = resetKey

  // Switching tabs/files starts at what is already there; only future chunks
  // are typed out. The guard also keeps an old animation frame from leaking
  // into the new key.
  useEffect(() => {
    if (reveal.key === resetKey) return
    const next = lengthRef.current
    countRef.current = next
    setReveal({ key: resetKey, count: next })
  }, [reveal.key, resetKey])

  useEffect(() => {
    if (!active) {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = 0
      }
      if (countRef.current !== lengthRef.current) {
        const next = lengthRef.current
        countRef.current = next
        setReveal((previous) => (previous.key === keyRef.current ? { ...previous, count: next } : previous))
      }
      return undefined
    }

    let last = 0
    const tick = (now) => {
      frameRef.current = 0
      const target = lengthRef.current
      let cursor = Math.min(countRef.current, target)
      const remaining = target - cursor
      if (remaining <= 0) return
      if (!last) last = now
      // Cap dt so returning from a background tab doesn't dump a huge jump.
      const dt = Math.min(48, Math.max(6, now - last))
      last = now
      // A short tail is revealed at a human, readable pace. A large file is
      // allowed to catch up quickly instead of letting the typewriter lag
      // minutes behind a single tool result (a 10k-line write must still feel
      // like the editor is following the model, not like it is stalled).
      const rate = remaining > 6000
        ? 30000 + (remaining - 6000) * 4
        : remaining > 1200
          ? 3000 + (remaining - 1200) * 2
          : 120 + remaining * 0.7
      const maxStep = remaining > 6000 ? 520 : remaining > 1200 ? 120 : 36
      const step = Math.max(1, Math.min(maxStep, Math.round((rate * dt) / 1000)))
      cursor = Math.min(target, cursor + step)
      countRef.current = cursor
      setReveal((previous) => (previous.key === keyRef.current ? { ...previous, count: cursor } : previous))
      if (cursor < target) frameRef.current = window.requestAnimationFrame(tick)
    }

    if (countRef.current < lengthRef.current) frameRef.current = window.requestAnimationFrame(tick)
    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = 0
      }
    }
  }, [active, length, resetKey])

  return active ? count : length
}

function useTypewriterText(target, active, resetKey = '') {
  const text = typeof target === 'string' ? target : ''
  const visible = useTypewriterCount(text.length, active, resetKey)
  return active ? text.slice(0, visible) : text
}

function useTypewriterRows(rows, active, resetKey = '') {
  const list = Array.isArray(rows) ? rows : EMPTY
  const total = useMemo(() => rowTextLength(list), [list])
  const visible = useTypewriterCount(total, active, resetKey)
  return useMemo(
    () => (!active || visible >= total ? list : revealRowsByBudget(list, visible)),
    [list, active, visible, total],
  )
}

/* ── Utilities ─────────────────────────────────────────────────────────── */

function formatDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '0s'
  const total = Math.round(ms / 1000)
  if (total < 60) return `${total}s`
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  if (minutes < 60) return `${minutes}m ${String(seconds).padStart(2, '0')}s`
  const hours = Math.floor(minutes / 60)
  return `${hours}h ${String(minutes % 60).padStart(2, '0')}m`
}

function formatClock(ms) {
  if (!Number.isFinite(ms)) return ''
  try {
    return new Date(ms).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
  } catch {
    return ''
  }
}

function baseName(path) {
  const parts = String(path ?? '').split(/[\\/]/)
  return parts[parts.length - 1] || path || '未命名文件'
}

function dirName(path) {
  const normalized = String(path ?? '').replace(/\\/g, '/')
  const at = normalized.lastIndexOf('/')
  return at >= 0 ? normalized.slice(0, at) : ''
}

function pathParts(path) {
  return String(path ?? '').split(/[\\/]/).filter((part) => part !== '')
}

function statusLabel(status) {
  if (status === 'running') return '执行中'
  if (status === 'error') return '失败'
  if (status === 'success') return '完成'
  return '已记录'
}

function opTarget(op) {
  if (!op) return ''
  if (op.path) return String(op.path)
  if (Array.isArray(op.paths) && op.paths.length > 0) return String(op.paths[0])
  return String(op.command || op.query || op.url || op.target || op.description || '')
}

function opIconName(op) {
  switch (op?.category) {
    case 'file': return 'file'
    case 'terminal': return 'terminal'
    case 'search': return 'search'
    case 'web': return 'web'
    case 'agent': return 'agent'
    default: return 'other'
  }
}

function toolVisual(toolName) {
  const tool = String(toolName || '').toLowerCase()
  if (/shell|bash|pwsh|powershell|exec|terminal|command|cmd|run/.test(tool)) {
    return { icon: 'terminal', tone: 'terminal', label: '终端命令', verb: '正在生成命令' }
  }
  if (/write|edit|patch|file|read|apply|replace/.test(tool)) {
    return { icon: 'file', tone: 'file', label: '文件操作', verb: '正在生成文件参数' }
  }
  if (/grep|search|glob|find|query|locate/.test(tool)) {
    return { icon: 'search', tone: 'search', label: '检索', verb: '正在生成检索参数' }
  }
  if (/web|fetch|scrape|browser|http|url/.test(tool)) {
    return { icon: 'web', tone: 'web', label: '网络请求', verb: '正在生成请求参数' }
  }
  if (/agent|task|team|subagent|delegate|send_message/.test(tool)) {
    return { icon: 'agent', tone: 'agent', label: '智能体协作', verb: '正在生成协作参数' }
  }
  return { icon: 'other', tone: 'other', label: '工具调用', verb: '正在生成工具参数' }
}

function fileGlyphClass(lang) {
  return `trk-fglyph trk-fglyph--${lang.cls}`
}

/* ── Code rows ─────────────────────────────────────────────────────────── */

function markdownRowClass(text) {
  if (/^#{1,6}\s/.test(text)) return 'trk-line--md-heading'
  if (/^\s*```/.test(text)) return 'trk-line--md-fence'
  if (/^\s*>/.test(text)) return 'trk-line--md-quote'
  if (/^\s*[-*+]\s/.test(text)) return 'trk-line--md-list'
  return ''
}

function displayRowsFor(file, isStreaming) {
  if (!file) return { rows: [], added: 0, removed: 0, total: 0 }
  let rows = previewRowsForFile(file)
  const last = rows[rows.length - 1]
  if (isStreaming && file.previewMode !== 'patch' && typeof file.newText === 'string' && file.newText.endsWith('\n')) {
    rows.push({
      type: file.previewMode === 'write' ? 'add' : 'ctx',
      oldNo: null,
      newNo: last?.newNo !== null && Number.isFinite(last?.newNo) ? last.newNo + 1 : rows.length + 1,
      text: '',
      trailing: true,
    })
  }
  if (isStreaming && rows.length > 0 && last?.type === 'del') {
    rows.push({ type: 'add', oldNo: null, newNo: rows.filter((row) => row.type !== 'del').length + 1, text: '', trailing: true })
  }
  const stats = countFileRows(rows)
  return { rows, ...stats, total: rows.length }
}

function CodeRows({ rows, lang, showOldGutter, isStreaming, wrap }) {
  return (
    <div className={`trk-lines ${showOldGutter ? 'has-old-gutter' : 'has-single-gutter'} ${wrap ? 'trk-lines--wrap' : 'trk-lines--nowrap'}`}>
      {rows.map((row, index) => {
        const key = `r${index}:${row.type}:${row.oldNo ?? ''}:${row.newNo ?? ''}`
        if (row.type === 'hunk') {
          return (
            <div className="trk-line trk-line--hunk" key={key}>
              <span className="trk-hunk-text">{row.text || '@@'}</span>
            </div>
          )
        }
        if (row.type === 'skip') {
          return (
            <div className="trk-line trk-line--skip" key={key}>
              <span className="trk-skip-label">
                <span className="trk-skip-dots" aria-hidden="true">···</span>
                {row.count} 行未改动
              </span>
            </div>
          )
        }
        const isFront = isStreaming && index === rows.length - 1 && row.type !== 'del'
        const isLive = isStreaming && (row.type === 'add' || row.type === 'del')
        const sign = row.type === 'add' ? '+' : row.type === 'del' ? '−' : ''
        const mdClass = lang.id === 'markdown' ? markdownRowClass(row.text) : ''
        return (
          <div
            className={`trk-line trk-line--${row.type} ${isFront ? 'is-front' : ''} ${isLive ? 'is-live' : ''} ${row.typing ? 'is-typing' : ''} ${row.trailing ? 'is-trailing' : ''} ${mdClass}`}
            key={key}
          >
            {showOldGutter && <span className="trk-ln trk-ln--old" aria-hidden="true">{row.oldNo ?? ''}</span>}
            <span className="trk-ln trk-ln--new" aria-hidden="true">{row.newNo ?? ''}</span>
            <span className={`trk-sign ${row.type === 'add' ? 'trk-sign--add' : row.type === 'del' ? 'trk-sign--del' : ''}`} aria-hidden="true">{sign}</span>
            <span className="trk-src">
              {highlightLine(row.text, lang.id)}
              {isFront && <span className="trk-caret" aria-hidden="true" />}
            </span>
          </div>
        )
      })}
    </div>
  )
}

/* ── File / editor stage ───────────────────────────────────────────────── */

function FileStage({ stage, isStreaming, autoFollow, onEnableFollow }) {
  const files = Array.isArray(stage.files) ? stage.files : EMPTY
  const latestFileKey = files.length > 0 ? files[files.length - 1]?.key ?? null : null
  // A multi-file patch starts on the last file it reached, and follows the
  // newest tab automatically while the model keeps writing. Selecting a tab
  // manually is respected until another file starts streaming.
  const [selectedKey, setSelectedKey] = useState(() => files[files.length - 1]?.key ?? null)
  const [wrap, setWrap] = useState(true)
  const [onlyChanges, setOnlyChanges] = useState(false)
  useEffect(() => {
    if (autoFollow && isStreaming && latestFileKey) setSelectedKey(latestFileKey)
  }, [autoFollow, isStreaming, latestFileKey])
  const file = files.find((candidate) => candidate.key === selectedKey) ?? files[0] ?? null

  const { rows: allRows, added, removed, code } = useMemo(
    () => displayRowsFor(file, isStreaming && Boolean(file)),
    [file, isStreaming],
  )
  // The raw stream can deliver dozens of characters in a single chunk. Reveal
  // them over a few frames so the editor reads like someone typing and the
  // caret travels down the line instead of teleporting to each new chunk.
  const typedRows = useTypewriterRows(allRows, isStreaming && Boolean(file), file?.key ?? '')
  const targetChars = useMemo(() => rowTextLength(allRows), [allRows])
  const typedCount = useMemo(() => Math.min(rowTextLength(typedRows), targetChars), [typedRows, targetChars])
  const changeBlocks = useMemo(() => countChangeBlocks(allRows), [allRows])

  // Never slice a large write down to a window: the editor must contain the
  // whole file so README/docs, long diffs and the scrollbar agree with each
  // other. "仅看改动" is an explicit, reversible filter rather than silent
  // context loss.
  const visibleRows = useMemo(() => {
    if (!onlyChanges) return typedRows
    return typedRows.filter((row) => row.type === 'add' || row.type === 'del' || row.type === 'hunk')
  }, [typedRows, onlyChanges])
  const diffMap = useMemo(() => {
    const segments = []
    for (const row of typedRows) {
      if (row.type !== 'add' && row.type !== 'del') continue
      const previous = segments[segments.length - 1]
      if (previous?.type === row.type) previous.count++
      else segments.push({ type: row.type, count: 1 })
    }
    return segments
  }, [typedRows])

  const lang = useMemo(() => languageForPath(file?.path), [file?.path])
  const showOldGutter = file?.previewMode !== 'write'

  const scrollRef = useRef(null)
  const atBottomRef = useRef(true)
  const [atBottom, setAtBottom] = useState(true)

  const lastRow = typedRows[typedRows.length - 1]
  const activeLine = lastRow && lastRow.type !== 'hunk' && lastRow.type !== 'skip'
    ? lastRow.newNo ?? lastRow.oldNo ?? null
    : null
  const followSignal = `${file?.key ?? ''}:${allRows.length}:${typedCount}:${lastRow?.text?.length ?? 0}:${lastRow?.type ?? ''}:${lastRow?.trailing ? 't' : ''}`

  const fileKeyRef = useRef(file?.key ?? null)
  useEffect(() => {
    const el = scrollRef.current
    const changed = fileKeyRef.current !== (file?.key ?? null)
    fileKeyRef.current = file?.key ?? null
    if (changed) {
      if (autoFollow) {
        atBottomRef.current = true
        setAtBottom(true)
        if (el) el.scrollTop = el.scrollHeight
      } else if (el) {
        el.scrollTop = 0
        const near = el.scrollHeight - el.clientHeight <= 4
        atBottomRef.current = near
        setAtBottom(near)
      } else {
        atBottomRef.current = true
        setAtBottom(true)
      }
      return
    }
    if (autoFollow) {
      atBottomRef.current = true
      setAtBottom(true)
      if (el) el.scrollTop = el.scrollHeight
    }
  }, [file?.key, autoFollow])

  useEffect(() => {
    if (!autoFollow || !atBottomRef.current) return undefined
    const el = scrollRef.current
    if (!el) return undefined
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight
    })
    return () => window.cancelAnimationFrame(raf)
  }, [autoFollow, followSignal, wrap, onlyChanges, selectedKey])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 36
    if (near !== atBottomRef.current) {
      atBottomRef.current = near
      setAtBottom(near)
    }
  }

  const goToBottom = () => {
    const el = scrollRef.current
    if (!el) return
    if (!autoFollow) onEnableFollow?.()
    atBottomRef.current = true
    setAtBottom(true)
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }

  let writing = null
  if (isStreaming && file) {
    if (file.previewMode === 'write') {
      writing = { title: '正在书写', sub: `绿色逐行写入 · ${typedCount} / ${targetChars} 字符`, tone: 'write' }
    } else if (file.previewMode === 'edit' && (added > 0 || removed > 0)) {
      writing = {
        title: '正在重写',
        sub: `−${removed} 行旧代码红色标出 · +${added} 行新代码绿色写入 · ${typedCount} / ${targetChars} 字符`,
        tone: 'rewrite',
      }
    } else if (file.previewMode === 'edit') {
      writing = { title: '正在读取原文', sub: '正在定位要替换的代码…', tone: 'read' }
    } else {
      writing = { title: '正在生成补丁', sub: `${typedCount} / ${targetChars} 字符`, tone: 'patch' }
    }
  }

  if (!file) {
    return (
      <section className="trk-stage trk-editor-stage">
        <div className="trk-wait trk-wait--full"><span className="spinner" /> 正在准备文件预览…</div>
      </section>
    )
  }

  const parts = pathParts(file.path)

  return (
    <section className="trk-stage trk-editor-stage" aria-label="实时代码预览">
      <div className="trk-tabs" role="tablist" aria-label="本次操作涉及的文件">
        {files.map((candidate) => {
          const candidateLang = languageForPath(candidate.path)
          const active = candidate.key === file.key
          return (
            <button
              type="button"
              role="tab"
              aria-selected={active}
              key={candidate.key}
              className={`trk-tab ${active ? 'is-active' : ''}`}
              title={candidate.path || '未命名文件'}
              onClick={() => setSelectedKey(candidate.key)}
            >
              <span className={fileGlyphClass(candidateLang)}>{candidateLang.short}</span>
              <span className="trk-tab-name">{baseName(candidate.path)}</span>
              {isStreaming && active && <span className="trk-tab-live" aria-hidden="true" />}
            </button>
          )
        })}
        {files.length > 1 && <span className="trk-tab-count">{files.length} 个文件</span>}
      </div>

      <div className="trk-meta">
        <div className="trk-breadcrumbs" title={file.path || ''}>
          {parts.length > 0 ? parts.map((part, index) => (
            <React.Fragment key={`${part}:${index}`}>
              {index > 0 && <span className="trk-crumb-sep">›</span>}
              <span className={`trk-crumb ${index === parts.length - 1 ? 'is-file' : ''}`}>{part}</span>
            </React.Fragment>
          )) : <span className="trk-crumb is-file">未命名文件</span>}
        </div>
        <span className="trk-meta-spacer" />
        <span className={`trk-sync ${isStreaming ? 'is-live' : ''}`}>
          <span className="trk-sync-dot" />
          {isStreaming ? '生成中' : statusLabel(stage.op?.status || 'success')}
        </span>
        <button
          type="button"
          className={`trk-view-toggle ${wrap ? 'is-active' : ''}`}
          aria-pressed={wrap}
          title={wrap ? '自动换行：开（长行完整显示）' : '自动换行：关（横向滚动查看长行）'}
          onClick={() => setWrap((value) => !value)}
        >
          <TrackIcon name="wrap" size={11} />
          <span>换行</span>
        </button>
        <button
          type="button"
          className={`trk-view-toggle ${onlyChanges ? 'is-active' : ''}`}
          aria-pressed={onlyChanges}
          title={onlyChanges ? '正在仅显示新增与删除的代码' : '仅显示新增与删除的代码，隐藏上下文'}
          onClick={() => setOnlyChanges((value) => !value)}
        >
          <TrackIcon name="diff" size={11} />
          <span>仅看改动</span>
        </button>
        <span className="trk-lang-badge">{lang.label}</span>
      </div>

      {writing && (
        <div className={`trk-writing trk-writing--${writing.tone}`} aria-label={`${writing.title}${Number.isFinite(activeLine) ? `，第 ${activeLine} 行` : ''}。${writing.sub}`}>
          <span className="trk-writing-icon" aria-hidden="true"><TrackIcon name="quill" size={14} /></span>
          <span className="trk-writing-copy">
            <span className="trk-writing-title">
              {writing.title}
              {Number.isFinite(activeLine) && <b>第 {activeLine} 行</b>}
            </span>
            <span className="trk-writing-sub">{writing.sub}</span>
          </span>
          <span className="trk-writing-meter" aria-hidden="true"><i /><i /><i /><i /></span>
        </div>
      )}

      <div className={`trk-code-wrap ${wrap ? 'is-wrapping' : 'is-nowrap'}`}>
        {isStreaming && <div className="trk-progress" aria-hidden="true"><span /></div>}
        {diffMap.length > 0 && (
          <div className="trk-diffmap" aria-hidden="true">
            {diffMap.map((segment, index) => (
              <i key={`${segment.type}:${index}`} className={`is-${segment.type}`} style={{ flexGrow: segment.count }} />
            ))}
          </div>
        )}
        <div className={`trk-scroll ${wrap ? 'is-wrapping' : 'is-nowrap'}`} ref={scrollRef} onScroll={onScroll} tabIndex={0} aria-label={`${baseName(file.path)} 代码`}>
          {visibleRows.length > 0 ? (
            <CodeRows rows={visibleRows} lang={lang} showOldGutter={showOldGutter} isStreaming={isStreaming} wrap={wrap} />
          ) : onlyChanges && typedRows.length > 0 ? (
            <div className="trk-wait">
              <div className="trk-wait-lines" aria-hidden="true"><i /><i /><i /></div>
              <span>还没有新增或删除的代码</span>
            </div>
          ) : (
            <div className="trk-wait">
              <div className="trk-wait-lines" aria-hidden="true"><i /><i /><i /></div>
              <span>等待第一个字符…</span>
              <span className="trk-caret trk-caret--standalone" aria-hidden="true" />
            </div>
          )}
        </div>
        {!atBottom && (
          <button type="button" className="trk-jump" onClick={goToBottom} title={autoFollow ? '跳回最新生成位置并继续跟随' : '跳回末尾并重新开启自动跟随'}>
            <TrackIcon name="arrowDown" size={12} />
            {autoFollow ? '回到生成位置' : '回到末尾并跟随'}
          </button>
        )}
      </div>

      <div className="trk-editor-foot">
        <span className="trk-tool-label">
          <TrackIcon name="spark" size={12} />
          {isStreaming
            ? (stage.title || '正在写入文件')
            : file.status === 'added' ? '文件已写入' : file.status === 'deleted' ? '文件已删除' : '文件已更新'}
        </span>
        <span className="trk-tool-chip">{stage.toolName || 'write'}</span>
        <span className="trk-foot-spacer" />
        {changeBlocks > 0 && <span className="trk-stat trk-stat--blocks">{changeBlocks} 处改动</span>}
        <span className="trk-stat trk-stat--add">+{added}</span>
        <span className="trk-stat trk-stat--del">−{removed}</span>
        <span className="trk-stat trk-stat--lines">{code} 行</span>
      </div>
    </section>
  )
}

/* ── Tool-call draft / terminal / generic operation stages ──────────────── */

function DraftToolStage({ stage }) {
  const tool = stage.toolName || 'tool'
  const visual = toolVisual(tool)
  const draft = useTypewriterText(stage.command || stage.text || '', true, stage.stageKey || tool)
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    const started = Date.now()
    const timer = window.setInterval(() => setElapsed(Date.now() - started), 250)
    return () => window.clearInterval(timer)
  }, [stage.stageKey])

  return (
    <section className={`trk-stage trk-tool-stage trk-tool-stage--${visual.tone}`} aria-label="实时工具调用">
      <div className="trk-tabs">
        <div className="trk-tab is-active is-static">
          <span className={`trk-fglyph trk-fglyph--${visual.tone}`}><TrackIcon name={visual.icon} size={12} /></span>
          <span className="trk-tab-name">{tool}</span>
          <span className="trk-tab-live" aria-hidden="true" />
        </div>
      </div>
      <div className="trk-meta">
        <div className="trk-breadcrumbs"><span className="trk-crumb">tool call</span><span className="trk-crumb-sep">›</span><span className="trk-crumb is-file">{tool}</span></div>
        <span className="trk-meta-spacer" />
        <span className="trk-sync is-live"><span className="trk-sync-dot" />生成参数中</span>
      </div>
      <div className={`trk-tool-body trk-tool-body--${visual.tone}`}>
        <div className="trk-tool-ambient" aria-hidden="true">
          <i /><i /><i /><i /><i /><i />
        </div>
        <div className="trk-tool-hero">
          <div className="trk-tool-orb" aria-hidden="true">
            <span className="trk-orb-ring trk-orb-ring--outer" />
            <span className="trk-orb-ring trk-orb-ring--inner" />
            <span className="trk-orb-sweep" />
            <span className="trk-orb-core"><TrackIcon name={visual.icon} size={26} strokeWidth={1.5} /></span>
            <span className="trk-orb-sat trk-orb-sat--a" />
            <span className="trk-orb-sat trk-orb-sat--b" />
            <span className="trk-orb-sat trk-orb-sat--c" />
          </div>
          <div className="trk-tool-hero-copy">
            <div className="trk-kicker"><span className="trk-kicker-dot" />LIVE TOOL CALL</div>
            <h2 className="trk-tool-title">{stage.title || visual.verb}</h2>
            <div className="trk-tool-pills">
              <span className="trk-tool-name-pill"><TrackIcon name={visual.icon} size={12} />{tool}</span>
              <span className="trk-tool-kind-pill">{visual.label}</span>
              <span className="trk-tool-clock"><span className="spinner spinner--small" />{formatDuration(elapsed)}</span>
            </div>
          </div>
        </div>

        <div className={`trk-tool-terminal trk-tool-terminal--${visual.tone}`}>
          <div className="trk-tool-terminal-head">
            <span className="trk-tool-terminal-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="trk-tool-terminal-title">{visual.label} · 参数流</span>
            <span className="trk-tool-terminal-live"><i />LIVE</span>
          </div>
          <div className="trk-tool-terminal-body">
            {stage.command ? (
              <div className="trk-draft-terminal">
                <span className="trk-prompt">❯</span>
                <code>{draft}</code>
                <span className="trk-caret" aria-hidden="true" />
              </div>
            ) : (
              <div className="trk-draft-args">
                {draft ? <code>{draft}</code> : <span className="trk-draft-placeholder">正在等待工具参数…</span>}
                <span className="trk-caret" aria-hidden="true" />
              </div>
            )}
          </div>
          <div className="trk-tool-terminal-foot">
            <span className="trk-tool-hint"><span className="spinner" /> 参数流式生成中，调用完成后会在这里展开结果</span>
            <span className="trk-tool-char-count">{draft.length} 字符</span>
          </div>
        </div>

        <div className="trk-tool-steps" aria-hidden="true">
          <span className="is-active"><i />生成参数</span>
          <span><i />调用工具</span>
          <span><i />展开结果</span>
        </div>
      </div>
    </section>
  )
}

function ConsoleStage({ stage, autoFollow, onEnableFollow }) {
  const op = stage.op
  const running = op?.status === 'running'
  const output = typeof op?.output === 'string' ? op.output : ''
  const shownCommand = useTypewriterText(op?.command || '', running, op?.id || '')
  const shownOutput = useTypewriterText(output, running, op?.id || '')
  const [now, setNow] = useState(() => Date.now())
  const scrollRef = useRef(null)
  const atBottomRef = useRef(true)
  const [atBottom, setAtBottom] = useState(true)

  useEffect(() => {
    if (!running) return undefined
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [running, op?.id])

  useEffect(() => {
    atBottomRef.current = true
    setAtBottom(true)
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [op?.id])

  useEffect(() => {
    if (!autoFollow || !atBottomRef.current) return undefined
    const el = scrollRef.current
    if (!el) return undefined
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight
    })
    return () => window.cancelAnimationFrame(raf)
  }, [autoFollow, shownOutput.length, running, op?.id])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 36
    if (near !== atBottomRef.current) {
      atBottomRef.current = near
      setAtBottom(near)
    }
  }

  const elapsedMs = typeof op?.durationMs === 'number'
    ? op.durationMs
    : running && Number.isFinite(op?.startTime)
      ? Math.max(0, now - op.startTime)
      : null

  return (
    <section className={`trk-stage trk-console-stage trk-console-stage--${op?.status || 'success'}`} aria-label="命令运行">
      <div className="trk-tabs">
        <div className="trk-tab is-active is-static">
          <span className="trk-fglyph trk-fglyph--terminal"><TrackIcon name="terminal" size={12} /></span>
          <span className="trk-tab-name">{op?.title || '终端'}</span>
          {running && <span className="trk-tab-live" aria-hidden="true" />}
        </div>
      </div>
      <div className="trk-meta">
        <div className="trk-breadcrumbs">
          <span className="trk-crumb">Run</span><span className="trk-crumb-sep">›</span>
          <span className="trk-crumb is-file">{op?.toolName || op?.rawName || 'shell'}</span>
        </div>
        <span className="trk-meta-spacer" />
        <span className={`trk-sync ${running ? 'is-live' : op?.status === 'error' ? 'is-error' : ''}`}>
          <span className="trk-sync-dot" />
          {running ? '正在运行' : op?.status === 'error' ? '执行失败' : '执行完成'}
        </span>
      </div>
      {running && <div className="trk-progress" aria-hidden="true"><span /></div>}
      <div className="trk-scroll trk-console-scroll" ref={scrollRef} onScroll={onScroll} tabIndex={0}>
        <div className={`trk-console-card ${running ? 'is-running' : 'is-settled'}`}>
          <div className="trk-console-chrome">
            <span className="trk-console-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="trk-console-chrome-title">{op?.cwd || 'shell session'}</span>
            <span className={`trk-console-state is-${running ? 'running' : op?.status === 'error' ? 'error' : 'done'}`}>
              <i />{running ? 'RUNNING' : op?.status === 'error' ? 'FAILED' : 'DONE'}
            </span>
          </div>
          <div className="trk-console-prompt">
            <span className="trk-prompt">❯</span>
            {op?.cwd && <span className="trk-cwd">{op.cwd}</span>}
            <span className="trk-cmd-text">{shownCommand || '等待命令…'}</span>
            {running && <span className="trk-caret" aria-hidden="true" />}
          </div>
          {shownOutput ? (
            <pre className="trk-console-output">
              {shownOutput}
              {running && <span className="trk-caret trk-caret--after" aria-hidden="true" />}
            </pre>
          ) : running ? (
            <div className="trk-console-wait">
              <div className="trk-console-skeleton" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="trk-console-wait-line">
                <span className="spinner" />
                <span>{op?.command ? '进程运行中，等待输出…' : '正在生成命令参数…'}</span>
                <span className="trk-dots" aria-hidden="true"><i /><i /><i /></span>
              </div>
            </div>
          ) : (
            <div className="trk-console-empty">{op?.status === 'error' ? '进程以错误状态结束，没有输出。' : '命令执行完成，没有输出。'}</div>
          )}
          {running && <div className="trk-console-scan" aria-hidden="true" />}
        </div>
      </div>
      {!atBottom && (
        <button type="button" className="trk-jump trk-jump--console" onClick={() => {
          if (!autoFollow) onEnableFollow?.()
          atBottomRef.current = true
          setAtBottom(true)
          scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
        }}>
          <TrackIcon name="arrowDown" size={12} /> {autoFollow ? '跳到最新输出' : '回到末尾并跟随'}
        </button>
      )}
      <div className="trk-editor-foot">
        <span className="trk-tool-label"><TrackIcon name="terminal" size={12} />{running ? '进程正在运行' : '命令记录'}</span>
        <span className="trk-tool-chip">{op?.name || 'terminal'}</span>
        <span className="trk-foot-spacer" />
        {running && <span className="trk-stat trk-stat--live"><span className="spinner spinner--tiny" />实时输出</span>}
        {Number.isFinite(elapsedMs) && <span className="trk-stat trk-stat--lines">{formatDuration(elapsedMs)}</span>}
        {op?.outputTruncated && <span className="trk-stat trk-stat--lines">输出已截断</span>}
      </div>
    </section>
  )
}

function OperationStage({ stage }) {
  const op = stage.op
  const text = typeof op?.output === 'string' ? op.output : ''
  const label = op?.title || '操作详情'
  const target = opTarget(op)
  const running = op?.status === 'running'
  return (
    <section className={`trk-stage trk-generic-stage trk-generic-stage--${op?.status || 'success'}`} aria-label="最近的操作">
      <div className="trk-tabs">
        <div className="trk-tab is-active is-static">
          <span className="trk-fglyph trk-fglyph--generic"><TrackIcon name={opIconName(op)} size={12} /></span>
          <span className="trk-tab-name">{label}</span>
          {running && <span className="trk-tab-live" aria-hidden="true" />}
        </div>
      </div>
      <div className="trk-meta">
        <div className="trk-breadcrumbs">
          <span className="trk-crumb">{op?.category || 'operation'}</span><span className="trk-crumb-sep">›</span>
          <span className="trk-crumb is-file">{op?.toolName || op?.rawName || 'tool'}</span>
        </div>
        <span className="trk-meta-spacer" />
        <span className={`trk-sync ${running ? 'is-live' : op?.status === 'error' ? 'is-error' : ''}`}>
          <span className="trk-sync-dot" />{statusLabel(op?.status)}
        </span>
      </div>
      {running && <div className="trk-progress" aria-hidden="true"><span /></div>}
      <div className="trk-generic-body">
        <div className="trk-generic-icon"><TrackIcon name={opIconName(op)} size={24} strokeWidth={1.5} /></div>
        <div className="trk-kicker">LATEST OPERATION</div>
        <h2 className="trk-tool-title">{label}</h2>
        {target && <div className="trk-generic-target" title={target}>{target}</div>}
        {op?.description && <p className="trk-generic-desc">{op.description}</p>}
        {text && (
          <div className="trk-generic-output">
            <div className="trk-generic-output-head">输出</div>
            <pre>{text.length > 5000 ? `${text.slice(0, 5000)}\n…` : text}</pre>
          </div>
        )}
        {running && !text && <div className="trk-tool-hint"><span className="spinner" /> 正在等待结果…</div>}
        {!running && !text && !target && !op?.description && <div className="trk-console-empty">这项操作没有可预览的详细内容。</div>}
      </div>
    </section>
  )
}

/* ── Prose / thinking stages ───────────────────────────────────────────── */

function ProseStage({ stage, autoFollow }) {
  const scrollRef = useRef(null)
  const textRef = useRef(null)
  const [atBottom, setAtBottom] = useState(true)
  const atBottomRef = useRef(true)
  const fullText = stage.text || ''
  const text = useTypewriterText(fullText, true, stage.stageKey || '')

  useEffect(() => {
    atBottomRef.current = true
    setAtBottom(true)
  }, [stage.stageKey])

  useEffect(() => {
    if (!autoFollow || !atBottomRef.current) return
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [autoFollow, text.length, stage.stageKey])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 36
    atBottomRef.current = near
    setAtBottom(near)
  }

  return (
    <section className={`trk-stage trk-prose-stage ${stage.thinking ? 'is-thinking' : ''}`} aria-label={stage.title || '实时文本'}>
      <div className="trk-tabs">
        <div className="trk-tab is-active is-static">
          <span className="trk-fglyph trk-fglyph--generic"><TrackIcon name={stage.thinking ? 'spark' : 'code'} size={12} /></span>
          <span className="trk-tab-name">{stage.thinking ? '推理过程' : '回复草稿'}</span>
          <span className="trk-tab-live" aria-hidden="true" />
        </div>
      </div>
      <div className="trk-meta">
        <div className="trk-breadcrumbs"><span className="trk-crumb">assistant</span><span className="trk-crumb-sep">›</span><span className="trk-crumb is-file">{stage.title}</span></div>
        <span className="trk-meta-spacer" />
        <span className="trk-sync is-live"><span className="trk-sync-dot" />实时流</span>
      </div>
      <div className="trk-prose-wrap" ref={scrollRef} onScroll={onScroll} tabIndex={0}>
        <div className="trk-prose-paper">
          <div className="trk-kicker">{stage.thinking ? 'REASONING STREAM' : 'ASSISTANT DRAFT'}</div>
          <div className="trk-prose-text" ref={textRef}>
            {text}
            <span className="trk-caret trk-caret--after" aria-hidden="true" />
          </div>
        </div>
      </div>
      {!atBottom && autoFollow && (
        <button type="button" className="trk-jump trk-jump--console" onClick={() => {
          atBottomRef.current = true
          setAtBottom(true)
          scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
        }}>
          <TrackIcon name="arrowDown" size={12} /> 回到最新内容
        </button>
      )}
    </section>
  )
}

function ThinkingStage({ stage }) {
  return (
    <section className="trk-stage trk-thinking-stage" aria-label="模型正在准备下一步">
      <div className="trk-tabs">
        <div className="trk-tab is-active is-static">
          <span className="trk-fglyph trk-fglyph--generic"><TrackIcon name="spark" size={12} /></span>
          <span className="trk-tab-name">准备中</span>
          <span className="trk-tab-live" aria-hidden="true" />
        </div>
      </div>
      <div className="trk-thinking-body">
        <div className="trk-thinking-pulse" aria-hidden="true"><span /><span /><span /></div>
        <h2 className="trk-tool-title">{stage.title || '正在准备下一步'}</h2>
        <p>推理完成后，文件改动与命令会立即在这里展开。</p>
        <div className="trk-skeleton" aria-hidden="true">
          <i style={{ width: '62%' }} /><i style={{ width: '88%' }} /><i style={{ width: '74%' }} /><i style={{ width: '42%' }} />
        </div>
      </div>
    </section>
  )
}

/* ── Per-Agent mini traces for the team overview ─────────────────────────── */

function miniStageInfo(stage, presentation) {
  const kind = stage?.kind
  if (kind === 'file') {
    const file = stage.files?.[stage.files.length - 1]
    const name = baseName(file?.path)
    if (stage.attemptId) {
      const verb = file?.previewMode === 'write' ? '正在书写' : file?.previewMode === 'edit' ? '正在重写' : '正在生成补丁'
      return { icon: 'file', tone: 'file', label: `${verb} · ${name}` }
    }
    return { icon: 'file', tone: 'file', label: `${stage.op?.status === 'error' ? '文件操作失败' : '文件'} · ${name}` }
  }
  if (kind === 'console') {
    const op = stage.op
    return {
      icon: 'terminal',
      tone: 'terminal',
      label: `${op?.status === 'running' ? '正在运行' : op?.status === 'error' ? '运行失败' : '命令'} · ${op?.title || '终端'}`,
    }
  }
  if (kind === 'tool') {
    const visual = toolVisual(stage.toolName)
    return { icon: visual.icon, tone: visual.tone, label: `${visual.verb} · ${stage.toolName || 'tool'}` }
  }
  if (kind === 'prose') {
    return {
      icon: stage.thinking ? 'spark' : 'quill',
      tone: 'agent',
      label: stage.thinking ? '推理中' : '回复中',
    }
  }
  if (kind === 'thinking') {
    return { icon: 'spark', tone: 'agent', label: stage.title || '准备下一步' }
  }
  if (kind === 'operation') {
    const op = stage.op
    return { icon: opIconName(op), tone: op?.category || 'other', label: `${statusLabel(op?.status)} · ${op?.title || '操作'}` }
  }
  if (presentation?.waitingForModel) {
    return { icon: 'spark', tone: 'agent', label: '等待模型下一步' }
  }
  return { icon: 'other', tone: 'other', label: '等待操作' }
}

function useMiniScroll(autoFollow, resetKey, followSignal) {
  const scrollRef = useRef(null)
  const atBottomRef = useRef(true)
  const [atBottom, setAtBottom] = useState(true)

  useEffect(() => {
    atBottomRef.current = true
    setAtBottom(true)
    const el = scrollRef.current
    if (el) el.scrollTop = 0
  }, [resetKey])

  useEffect(() => {
    if (!autoFollow || !atBottomRef.current) return undefined
    const el = scrollRef.current
    if (!el) return undefined
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight
    })
    return () => window.cancelAnimationFrame(raf)
  }, [autoFollow, resetKey, followSignal])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 24
    atBottomRef.current = near
    setAtBottom(near)
  }

  const jumpToBottom = () => {
    atBottomRef.current = true
    setAtBottom(true)
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }

  return { scrollRef, atBottom, onScroll, jumpToBottom }
}

function MiniJump({ autoFollow, onJump }) {
  return (
    <button type="button" className="trk-mini-jump" title={autoFollow ? '回到最新位置' : '回到末尾并重新开启自动跟随'} onClick={onJump}>
      <TrackIcon name="arrowDown" size={11} />
      {autoFollow ? '回到最新' : '回到末尾并跟随'}
    </button>
  )
}

function MiniEmpty({ hasSnapshot = true, waiting = false }) {
  return (
    <div className="trk-mini-empty">
      <span className="trk-mini-empty-orb"><TrackIcon name={waiting ? 'spark' : 'other'} size={15} /></span>
      <span>{waiting ? '等待模型下一步' : hasSnapshot ? '尚无操作 · 等待开始工作' : '正在连接该 Agent 的会话…'}</span>
    </div>
  )
}

function MiniFileStage({ stage, isStreaming, autoFollow, onEnableFollow }) {
  const files = Array.isArray(stage.files) ? stage.files : EMPTY
  const file = files[files.length - 1] ?? null
  const lang = useMemo(() => languageForPath(file?.path), [file?.path])
  const { rows, added, removed } = useMemo(
    () => displayRowsFor(file, isStreaming && Boolean(file)),
    [file, isStreaming],
  )
  const last = rows[rows.length - 1]
  const followSignal = last ? `${rows.length}:${last.type}:${last.text?.length ?? 0}:${last.trailing ? 't' : ''}` : '0'
  const { scrollRef, atBottom, onScroll, jumpToBottom } = useMiniScroll(autoFollow, file?.key ?? '', followSignal)

  if (!file) return <MiniEmpty />
  const jump = () => {
    if (!autoFollow) onEnableFollow?.()
    jumpToBottom()
  }

  return (
    <div className="trk-mini-file">
      <div className="trk-mini-file-head">
        <span className={fileGlyphClass(lang)}>{lang.short}</span>
        <span className="trk-mini-file-name" title={file.path || ''}>{baseName(file.path)}</span>
        {files.length > 1 && <span className="trk-mini-file-count">{files.length} 文件</span>}
        <span className="trk-mini-file-stat is-add">+{added}</span>
        <span className="trk-mini-file-stat is-del">−{removed}</span>
      </div>
      <div className="trk-mini-scroll trk-mini-code" ref={scrollRef} onScroll={onScroll}>
        <CodeRows rows={rows} lang={lang} showOldGutter={false} isStreaming={isStreaming} wrap />
      </div>
      {!atBottom && <MiniJump autoFollow={autoFollow} onJump={jump} />}
    </div>
  )
}

function MiniConsoleStage({ stage, isStreaming, autoFollow, onEnableFollow }) {
  const op = stage.op
  const running = isStreaming || op?.status === 'running'
  const output = typeof op?.output === 'string' ? op.output : ''
  const tail = output.length > 5000 ? output.slice(-5000) : output
  const followSignal = `${tail.length}:${tail.charCodeAt(tail.length - 1) || 0}`
  const { scrollRef, atBottom, onScroll, jumpToBottom } = useMiniScroll(autoFollow, op?.id || '', followSignal)
  const jump = () => {
    if (!autoFollow) onEnableFollow?.()
    jumpToBottom()
  }

  return (
    <div className={`trk-mini-console ${running ? 'is-running' : ''} ${op?.status === 'error' ? 'is-error' : ''}`}>
      <div className="trk-mini-scroll trk-mini-console-body" ref={scrollRef} onScroll={onScroll}>
        {op?.command && (
          <div className="trk-mini-console-cmd">
            <span className="trk-prompt">❯</span>
            <code>{op.command}</code>
          </div>
        )}
        {tail ? (
          <pre className="trk-mini-console-text">{tail}{running && <span className="trk-caret" aria-hidden="true" />}</pre>
        ) : running ? (
          <div className="trk-mini-wait"><span className="spinner spinner--small" />进程运行中，等待输出…</div>
        ) : (
          <div className="trk-mini-muted">无输出</div>
        )}
      </div>
      {!atBottom && <MiniJump autoFollow={autoFollow} onJump={jump} />}
    </div>
  )
}

function MiniToolStage({ stage }) {
  const tool = stage.toolName || 'tool'
  const visual = toolVisual(tool)
  const draft = String(stage.command || stage.text || '')
  const text = draft.length > 320 ? `${draft.slice(0, 320)}…` : draft
  return (
    <div className={`trk-mini-tool trk-mini-tool--${visual.tone}`}>
      <div className="trk-mini-orb" aria-hidden="true">
        <span className="trk-mini-orb-ring" />
        <span className="trk-mini-orb-core"><TrackIcon name={visual.icon} size={17} strokeWidth={1.5} /></span>
        <span className="trk-mini-orb-sat" />
      </div>
      <div className="trk-mini-tool-copy">
        <div className="trk-mini-tool-name"><TrackIcon name={visual.icon} size={11} />{tool}<span>{visual.label}</span></div>
        <div className="trk-mini-tool-draft">
          {stage.command ? (
            <><span className="trk-prompt">❯</span> <code>{text}</code></>
          ) : text ? (
            <code>{text}</code>
          ) : (
            <span className="trk-mini-muted">正在等待工具参数…</span>
          )}
          <span className="trk-caret" aria-hidden="true" />
        </div>
        <div className="trk-mini-tool-progress" aria-hidden="true"><span /></div>
      </div>
    </div>
  )
}

function MiniProseStage({ stage, autoFollow, onEnableFollow }) {
  const fullText = stage.text || ''
  const text = fullText.length > 4000 ? fullText.slice(-4000) : fullText
  const followSignal = `${text.length}:${text.charCodeAt(text.length - 1) || 0}`
  const { scrollRef, atBottom, onScroll, jumpToBottom } = useMiniScroll(autoFollow, stage.stageKey || '', followSignal)
  const jump = () => {
    if (!autoFollow) onEnableFollow?.()
    jumpToBottom()
  }
  return (
    <div className={`trk-mini-prose ${stage.thinking ? 'is-thinking' : ''}`}>
      <div className="trk-mini-scroll trk-mini-prose-body" ref={scrollRef} onScroll={onScroll}>
        {text ? (
          <p>{text}<span className="trk-caret trk-caret--after" aria-hidden="true" /></p>
        ) : (
          <span className="trk-mini-muted">{stage.thinking ? '正在推理…' : '正在组织回复…'}</span>
        )}
      </div>
      {!atBottom && <MiniJump autoFollow={autoFollow} onJump={jump} />}
    </div>
  )
}

function MiniThinkingStage({ stage }) {
  return (
    <div className="trk-mini-thinking">
      <div className="trk-mini-thinking-dots" aria-hidden="true"><span /><span /><span /></div>
      <span>{stage.title || '正在准备下一步'}</span>
    </div>
  )
}

function MiniOperationStage({ stage }) {
  const op = stage.op
  const target = opTarget(op)
  const output = typeof op?.output === 'string' ? op.output : ''
  const tail = output.length > 900 ? output.slice(-900) : output
  const running = op?.status === 'running'
  return (
    <div className="trk-mini-operation">
      <div className="trk-mini-op-main">
        <span className={`trk-mini-op-icon trk-mini-op-icon--${op?.category || 'other'}`}><TrackIcon name={opIconName(op)} size={14} /></span>
        <div className="trk-mini-op-copy">
          <span className="trk-mini-op-title">{op?.title || '操作'}</span>
          {target && <span className="trk-mini-op-target" title={target}>{target}</span>}
        </div>
      </div>
      {tail && <pre className="trk-mini-op-output">{tail}</pre>}
      {running && !tail && <div className="trk-mini-wait"><span className="spinner spinner--small" />正在等待结果…</div>}
    </div>
  )
}

function MiniStageBody({ stage, isStreaming, autoFollow, onEnableFollow, hasSnapshot, waiting }) {
  switch (stage.kind) {
    case 'file':
      return <MiniFileStage key={stage.stageKey} stage={stage} isStreaming={isStreaming} autoFollow={autoFollow} onEnableFollow={onEnableFollow} />
    case 'console':
      return <MiniConsoleStage key={stage.stageKey} stage={stage} isStreaming={isStreaming} autoFollow={autoFollow} onEnableFollow={onEnableFollow} />
    case 'tool':
      return <MiniToolStage key={stage.stageKey} stage={stage} />
    case 'prose':
      return <MiniProseStage key={stage.stageKey} stage={stage} autoFollow={autoFollow} onEnableFollow={onEnableFollow} />
    case 'thinking':
      return <MiniThinkingStage key={stage.stageKey} stage={stage} />
    case 'operation':
      return <MiniOperationStage key={stage.stageKey} stage={stage} />
    default:
      return <MiniEmpty hasSnapshot={hasSnapshot} waiting={waiting} />
  }
}

/**
 * A compact live trace for one Agent in the team overview. Each window has
 * its own event subscription and auto-follow scroll, independent of the
 * other windows and of the focused TrackView.
 */
export function AgentMiniTrace({
  sessions,
  sessionId,
  isRoot = false,
  hasSnapshot = true,
  autoFollow = true,
  onEnableFollow,
}) {
  const snapshot = useProjection(sessions, sessionId, { retain: !isRoot })
  const { store, version } = useLiveTrack(sessions, sessionId)
  const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : EMPTY
  const liveStage = useMemo(() => deriveLiveStage(store.getAttempts()), [store, version])
  const durableStage = useMemo(() => pickDurableStage(operations), [operations])
  const presentation = useMemo(() => selectTrackStage(liveStage, durableStage), [liveStage, durableStage])
  const stage = presentation.stage
  const info = miniStageInfo(stage, presentation)
  const isStreaming = Boolean(stage.attemptId) || stage.op?.status === 'running'
  const isError = stage.op?.status === 'error'
  const activity = isError ? 'ERROR' : presentation.activity
  const live = presentation.activity !== 'IDLE' || isStreaming

  return (
    <div className={`trk-mini-trace trk-mini-trace--${stage.kind}`} data-tone={info.tone} aria-label={info.label}>
      <div className="trk-mini-strip">
        <span className="trk-mini-kind">
          <TrackIcon name={info.icon} size={11} />
          <span>{info.label}</span>
        </span>
        <span className={`trk-mini-state ${live ? 'is-live' : ''} ${isError ? 'is-error' : ''}`}>
          <i aria-hidden="true" />
          {activity}
        </span>
      </div>
      <div className="trk-mini-viewport">
        <MiniStageBody
          stage={stage}
          isStreaming={isStreaming}
          autoFollow={autoFollow}
          onEnableFollow={onEnableFollow}
          hasSnapshot={hasSnapshot}
          waiting={presentation.waitingForModel}
        />
      </div>
    </div>
  )
}

/* ── Operations dock and root view ─────────────────────────────────────── */

function OperationsDock({ operations, dockOpen, onToggle, onShowTimeline, now }) {
  const recent = operations.slice(-8).reverse()
  const latest = operations[operations.length - 1]
  return (
    <section className={`trk-dock ${dockOpen ? 'is-open' : ''}`} aria-label="最近操作">
      <button
        type="button"
        className="trk-dock-head"
        aria-expanded={dockOpen}
        onClick={onToggle}
      >
        <span className="trk-dock-mark"><TrackIcon name="ops" size={13} /></span>
        <span className="trk-dock-title">执行轨迹</span>
        <span className="trk-dock-count">{operations.length}</span>
        {latest && (
          <span className={`trk-dock-latest trk-dock-latest--${latest.status || 'success'}`}>
            <i className={`trk-dot trk-dot--${latest.status || 'success'}`} />
            <span>{latest.title}</span>
          </span>
        )}
        <span className="trk-dock-spacer" />
        <span className="trk-dock-tip">最近操作</span>
        <span className="trk-dock-chevron"><TrackIcon name="chevron" size={12} /></span>
      </button>
      {dockOpen && (
        <div className="trk-dock-list" role="list">
          {recent.length === 0 && <div className="trk-dock-empty">还没有已记录的操作</div>}
          {recent.map((op) => {
            const target = opTarget(op)
            const elapsed = typeof op.durationMs === 'number'
              ? op.durationMs
              : op.status === 'running' && typeof op.startTime === 'number' ? now - op.startTime : null
            return (
              <button
                type="button"
                role="listitem"
                key={op.id}
                className={`trk-dock-row trk-dock-row--${op.status || 'success'}`}
                title={op.title}
                onClick={onShowTimeline}
              >
                <span className={`trk-dock-row-icon trk-dock-row-icon--${op.category || 'other'}`}>
                  <TrackIcon name={opIconName(op)} size={12} />
                </span>
                <span className="trk-dock-row-main">
                  <span className="trk-dock-row-title">{op.title}</span>
                  {target && <span className="trk-dock-row-target">{target}</span>}
                </span>
                <span className="trk-dock-row-meta">
                  <span className={`trk-dot trk-dot--${op.status || 'success'}`} />
                  <span>{statusLabel(op.status)}</span>
                  {Number.isFinite(elapsed) && <span className="trk-dock-row-time">{formatDuration(elapsed)}</span>}
                </span>
              </button>
            )
          })}
          <button type="button" className="trk-dock-all" onClick={onShowTimeline}>
            <TrackIcon name="history" size={12} /> 查看全部 {operations.length} 项操作
          </button>
        </div>
      )}
    </section>
  )
}

/**
 * Default live workspace view: a JetBrains-style editor that renders generated
 * file content and diffs while the operation timeline remains one click away.
 */
export function TrackView({
  sessions,
  sessionId,
  snapshot,
  loadingNode,
  emptyState,
  mode,
  onModeChange,
  autoFollow,
  onToggleAutoFollow,
  agentBar = null,
}) {
  const { store, version, connected } = useLiveTrack(sessions, sessionId)
  const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : EMPTY
  const runningCount = operations.filter((op) => op.status === 'running').length
  const [dockOpen, setDockOpen] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  const liveStage = useMemo(() => deriveLiveStage(store.getAttempts()), [store, version])
  const durableStage = useMemo(() => pickDurableStage(operations), [operations])
  const presentation = useMemo(() => selectTrackStage(liveStage, durableStage), [liveStage, durableStage])
  const stage = presentation.stage
  const live = liveStage.kind !== 'none'
  const waitingForModel = presentation.waitingForModel

  const isBusy = runningCount > 0 || (live && liveStage.kind !== 'prose' && liveStage.kind !== 'thinking')
  useEffect(() => {
    if (!isBusy && !(live && liveStage.kind === 'prose')) return undefined
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [isBusy, live, liveStage.kind])

  const stageStarted = stage.kind === 'file' && stage.attemptId
    ? stage.startedAt
    : stage.op?.startTime ?? (stage.attemptId ? stage.startedAt : null)
  const elapsed = Number.isFinite(stageStarted)
    ? (stage.op?.durationMs ?? Math.max(0, now - stageStarted))
    : null
  const stageCategory = stage.kind === 'file'
    ? 'file'
    : stage.kind === 'tool'
      ? toolVisual(stage.toolName).tone
      : stage.kind === 'console'
        ? 'terminal'
        : stage.op?.category || (stage.kind === 'prose' || stage.kind === 'thinking' ? 'agent' : 'other')
  const badge = isBusy ? 'LIVE' : presentation.activity

  const topbar = (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark"><TrackIcon name="ops" size={16} strokeWidth={2.1} /></span>
        <span className="brand-copy">
          <span className="brand-name">Trace</span>
          <span className="brand-sub">实时操作</span>
        </span>
      </div>
      <ModeSwitch mode={mode} onModeChange={onModeChange} />
      <span className={`live-badge ${isBusy || live ? 'is-live' : ''}`}>
        <span className="live-dot" />
        {badge}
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
  )

  return (
    <div className="root trk-root" data-ops-root="" data-cat={stageCategory}>
      {topbar}
      {agentBar}
      {!snapshot ? (
        <div className="trk-empty-wrap">{loadingNode}</div>
      ) : (
        <>
          <div className="trk-workspace">
            {stage.kind === 'file' ? (
              <FileStage
                key={stage.stageKey}
                stage={stage}
                isStreaming={Boolean(stage.attemptId) || stage.op?.status === 'running'}
                autoFollow={autoFollow}
                onEnableFollow={() => { if (!autoFollow) onToggleAutoFollow?.() }}
              />
            ) : stage.kind === 'tool' ? (
              <DraftToolStage key={stage.stageKey} stage={stage} />
            ) : stage.kind === 'console' ? (
              <ConsoleStage
                key={stage.stageKey}
                stage={stage}
                autoFollow={autoFollow}
                onEnableFollow={() => { if (!autoFollow) onToggleAutoFollow?.() }}
              />
            ) : stage.kind === 'operation' ? (
              <OperationStage key={stage.stageKey} stage={stage} />
            ) : stage.kind === 'prose' ? (
              <ProseStage key={stage.stageKey} stage={stage} autoFollow={autoFollow} />
            ) : stage.kind === 'thinking' ? (
              <ThinkingStage key={stage.stageKey} stage={stage} />
            ) : (
              <div className="trk-empty-wrap">{emptyState ?? (
                <div className="trk-wait trk-wait--full">等待智能体开始操作</div>
              )}</div>
            )}
          </div>

          <OperationsDock
            operations={operations}
            dockOpen={dockOpen}
            onToggle={() => setDockOpen((value) => !value)}
            onShowTimeline={() => onModeChange('timeline')}
            now={now}
          />

          <footer className="statusbar trk-statusbar">
            <span className={`status-dot ${isBusy || live ? 'is-live' : ''}`} />
            <span>{isBusy ? '实时同步中' : waitingForModel ? '等待模型下一步' : live ? '模型输出中' : connected ? '会话已连接' : '正在连接会话'}</span>
            <span className="status-sep">·</span>
            <span>{operations.length} 项操作</span>
            {stage.kind === 'file' && <><span className="status-sep">·</span><span className="trk-status-lang">{stage.files.length} 个文件</span></>}
            {Number.isFinite(elapsed) && <><span className="status-sep">·</span><span>{formatDuration(elapsed)}</span></>}
            <span className="statusbar-spacer" />
            <span className="statusbar-mono">{stage.kind === 'file' ? (isBusy || live ? 'LIVE EDITOR' : 'EDITOR') : waitingForModel ? 'HOLDING VIEW' : 'TRACE'}</span>
          </footer>
        </>
      )}
    </div>
  )
}
