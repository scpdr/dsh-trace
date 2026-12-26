import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  compactDiffRows,
  countChangeBlocks,
  countFileRows,
  createTrackStore,
  deriveLiveStage,
  pickDurableStage,
  previewRowsForFile,
  revealRowsByBudget,
  rowTextLength,
} from './track-model.js'

const EMPTY = []
const MAX_VISIBLE_ROWS = 420
const LIVE_WINDOW = 140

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
  quill: (
    <>
      <path d="M20.5 3.5c-6.6.6-11.4 4.4-13 10.6L6 18l3.8-1.7c6.2-1.8 9.9-6.4 10.7-12.8Z" />
      <path d="M4 20 14.5 9.5M9 14.5h5" />
    </>
  ),
}

function TrackIcon({ name, size = 14, strokeWidth = 1.7, className }) {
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
      // A short tail is revealed at a human, readable pace; a large backlog
      // accelerates so a big write never lags far behind the model.
      const rate = remaining > 1200 ? 520 + remaining * 0.45 : 120 + remaining * 0.7
      const step = Math.max(1, Math.min(36, Math.round((rate * dt) / 1000)))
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
  // Durable edits can cover a whole file. Once the stream is over, keep only
  // three context lines around each change so the red/green part is obvious.
  if (!isStreaming && file.previewMode === 'edit') rows = compactDiffRows(rows, 3)
  const stats = countFileRows(rows)
  return { rows, ...stats, total: rows.length }
}

function CodeRows({ rows, lang, showOldGutter, isStreaming }) {
  return (
    <div className={`trk-lines ${showOldGutter ? 'has-old-gutter' : 'has-single-gutter'}`}>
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

function FileStage({ stage, isStreaming, autoFollow }) {
  const files = Array.isArray(stage.files) ? stage.files : EMPTY
  const latestFileKey = files.length > 0 ? files[files.length - 1]?.key ?? null : null
  // A multi-file patch starts on the last file it reached, and follows the
  // newest tab automatically while the model keeps writing. Selecting a tab
  // manually is respected until another file starts streaming.
  const [selectedKey, setSelectedKey] = useState(() => files[files.length - 1]?.key ?? null)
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

  const shown = useMemo(() => {
    if (typedRows.length <= MAX_VISIBLE_ROWS) return { rows: typedRows, hiddenTop: 0, hiddenBottom: 0 }
    if (isStreaming) {
      return { rows: typedRows.slice(-MAX_VISIBLE_ROWS), hiddenTop: typedRows.length - MAX_VISIBLE_ROWS, hiddenBottom: 0 }
    }
    return { rows: typedRows.slice(0, MAX_VISIBLE_ROWS), hiddenTop: 0, hiddenBottom: typedRows.length - MAX_VISIBLE_ROWS }
  }, [typedRows, isStreaming])
  const diffMap = useMemo(() => {
    const segments = []
    for (const row of shown.rows) {
      if (row.type !== 'add' && row.type !== 'del') continue
      const previous = segments[segments.length - 1]
      if (previous?.type === row.type) previous.count++
      else segments.push({ type: row.type, count: 1 })
    }
    return segments
  }, [shown.rows])

  const lang = useMemo(() => languageForPath(file?.path), [file?.path])
  const showOldGutter = file?.previewMode !== 'write'

  const scrollRef = useRef(null)
  const atBottomRef = useRef(true)
  const [atBottom, setAtBottom] = useState(true)

  const lastRow = shown.rows[shown.rows.length - 1]
  const activeLine = lastRow && lastRow.type !== 'hunk' && lastRow.type !== 'skip'
    ? lastRow.newNo ?? lastRow.oldNo ?? null
    : null
  const followSignal = `${file?.key ?? ''}:${allRows.length}:${lastRow?.text?.length ?? 0}:${lastRow?.type ?? ''}:${lastRow?.trailing ? 't' : ''}`

  useEffect(() => {
    const el = scrollRef.current
    atBottomRef.current = true
    setAtBottom(true)
    if (!el) return
    el.scrollTop = autoFollow ? el.scrollHeight : 0
  }, [file?.key])

  useEffect(() => {
    if (!autoFollow || !atBottomRef.current) return undefined
    const el = scrollRef.current
    if (!el) return undefined
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight
    })
    return () => window.cancelAnimationFrame(raf)
  }, [autoFollow, followSignal])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 36
    atBottomRef.current = near
    setAtBottom(near)
  }

  const goToBottom = () => {
    const el = scrollRef.current
    if (!el) return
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

      <div className="trk-code-wrap">
        {isStreaming && <div className="trk-progress" aria-hidden="true"><span /></div>}
        {diffMap.length > 0 && (
          <div className="trk-diffmap" aria-hidden="true">
            {diffMap.map((segment, index) => (
              <i key={`${segment.type}:${index}`} className={`is-${segment.type}`} style={{ flexGrow: segment.count }} />
            ))}
          </div>
        )}
        <div className="trk-scroll" ref={scrollRef} onScroll={onScroll} tabIndex={0} aria-label={`${baseName(file.path)} 代码`}>
          {shown.hiddenTop > 0 && (
            <div className="trk-omitted">上方省略 {shown.hiddenTop} 行 · 正在跟随最新生成内容</div>
          )}
          {shown.rows.length > 0 ? (
            <CodeRows rows={shown.rows} lang={lang} showOldGutter={showOldGutter} isStreaming={isStreaming} />
          ) : (
            <div className="trk-wait">
              <div className="trk-wait-lines" aria-hidden="true"><i /><i /><i /></div>
              <span>等待第一个字符…</span>
              <span className="trk-caret trk-caret--standalone" aria-hidden="true" />
            </div>
          )}
          {shown.hiddenBottom > 0 && (
            <div className="trk-omitted">下方还有 {shown.hiddenBottom} 行 · 完成后切回时间线查看完整差异</div>
          )}
        </div>
        {!atBottom && autoFollow && (
          <button type="button" className="trk-jump" onClick={goToBottom} title="跳回最新生成位置">
            <TrackIcon name="arrowDown" size={12} />
            回到生成位置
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
  const draft = useTypewriterText(stage.command || stage.text || '', true, stage.stageKey || tool)
  return (
    <section className="trk-stage trk-tool-stage" aria-label="实时工具调用">
      <div className="trk-tabs">
        <div className="trk-tab is-active is-static">
          <span className="trk-fglyph trk-fglyph--terminal"><TrackIcon name="terminal" size={12} /></span>
          <span className="trk-tab-name">{tool}</span>
          <span className="trk-tab-live" aria-hidden="true" />
        </div>
      </div>
      <div className="trk-meta">
        <div className="trk-breadcrumbs"><span className="trk-crumb">tool call</span><span className="trk-crumb-sep">›</span><span className="trk-crumb is-file">{tool}</span></div>
        <span className="trk-meta-spacer" />
        <span className="trk-sync is-live"><span className="trk-sync-dot" />生成参数中</span>
      </div>
      <div className="trk-tool-body">
        <div className="trk-tool-orb" aria-hidden="true">
          <span className="trk-orb-ring" />
          <TrackIcon name={stage.command ? 'terminal' : 'spark'} size={22} strokeWidth={1.5} />
        </div>
        <div className="trk-kicker">LIVE TOOL CALL</div>
        <h2 className="trk-tool-title">{stage.title || '正在生成工具调用'}</h2>
        <div className="trk-tool-name-pill">{tool}</div>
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
        <div className="trk-tool-hint"><span className="spinner" /> 参数流式生成中，调用完成后会在这里展开结果</div>
      </div>
    </section>
  )
}

function ConsoleStage({ stage, autoFollow }) {
  const op = stage.op
  const running = op?.status === 'running'
  const output = typeof op?.output === 'string' ? op.output : ''
  const scrollRef = useRef(null)
  const atBottomRef = useRef(true)
  const [atBottom, setAtBottom] = useState(true)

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
  }, [autoFollow, output.length, running, op?.id])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 36
    atBottomRef.current = near
    setAtBottom(near)
  }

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
        <div className="trk-console-card">
          <div className="trk-console-prompt">
            <span className="trk-prompt">❯</span>
            {op?.cwd && <span className="trk-cwd">{op.cwd}</span>}
            <span className="trk-cmd-text">{op?.command || '等待命令…'}</span>
            {running && <span className="trk-caret" aria-hidden="true" />}
          </div>
          {output ? (
            <pre className="trk-console-output">
              {output}
              {running && <span className="trk-caret trk-caret--after" aria-hidden="true" />}
            </pre>
          ) : running ? (
            <div className="trk-console-wait">
              <span className="spinner" />
              <span>{op?.command ? '进程运行中，等待输出…' : '正在生成命令参数…'}</span>
              <span className="trk-dots" aria-hidden="true"><i /><i /><i /></span>
            </div>
          ) : (
            <div className="trk-console-empty">{op?.status === 'error' ? '进程以错误状态结束，没有输出。' : '命令执行完成，没有输出。'}</div>
          )}
        </div>
      </div>
      {!atBottom && autoFollow && (
        <button type="button" className="trk-jump trk-jump--console" onClick={() => {
          atBottomRef.current = true
          setAtBottom(true)
          scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
        }}>
          <TrackIcon name="arrowDown" size={12} /> 跳到最新输出
        </button>
      )}
      <div className="trk-editor-foot">
        <span className="trk-tool-label"><TrackIcon name="terminal" size={12} />{running ? '进程正在运行' : '命令记录'}</span>
        <span className="trk-tool-chip">{op?.name || 'terminal'}</span>
        <span className="trk-foot-spacer" />
        {typeof op?.durationMs === 'number' && <span className="trk-stat trk-stat--lines">{formatDuration(op.durationMs)}</span>}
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
}) {
  const { store, version, connected } = useLiveTrack(sessions, sessionId)
  const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : EMPTY
  const runningCount = operations.filter((op) => op.status === 'running').length
  const [dockOpen, setDockOpen] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  const liveStage = useMemo(() => deriveLiveStage(store.getAttempts()), [store, version])
  const durableStage = useMemo(() => pickDurableStage(operations), [operations])
  const stage = liveStage.kind !== 'none' ? liveStage : durableStage
  const live = liveStage.kind !== 'none'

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
      <span className={`live-badge ${isBusy ? 'is-live' : ''}`}>
        <span className="live-dot" />
        {isBusy ? 'LIVE' : live ? 'STREAM' : 'IDLE'}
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
    <div className="root trk-root" data-ops-root="">
      {topbar}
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
              />
            ) : stage.kind === 'tool' ? (
              <DraftToolStage key={stage.stageKey} stage={stage} />
            ) : stage.kind === 'console' ? (
              <ConsoleStage key={stage.stageKey} stage={stage} autoFollow={autoFollow} />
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
            <span>{isBusy || live ? '实时同步中' : connected ? '会话已连接' : '正在连接会话'}</span>
            <span className="status-sep">·</span>
            <span>{operations.length} 项操作</span>
            {stage.kind === 'file' && <><span className="status-sep">·</span><span className="trk-status-lang">{stage.files.length} 个文件</span></>}
            {Number.isFinite(elapsed) && <><span className="status-sep">·</span><span>{formatDuration(elapsed)}</span></>}
            <span className="statusbar-spacer" />
            <span className="statusbar-mono">{stage.kind === 'file' ? 'LIVE EDITOR' : 'TRACE'}</span>
          </footer>
        </>
      )}
    </div>
  )
}
