import assert from 'node:assert/strict'
import test from 'node:test'

import {
  compactDiffRows,
  countChangeBlocks,
  computeLineDiffRows,
  countFileRows,
  createTrackStore,
  deriveLiveStage,
  durableFilesFor,
  normalizeToolName,
  parseLivePatch,
  parseLooseJson,
  pickDurableStage,
  previewRowsForFile,
  revealRowsByBudget,
  rowTextLength,
  selectTrackStage,
  summarizeToolCall,
} from '../src/client/track-model.js'

const liveEntry = (attemptId, chunk, seq = 1) => ({
  type: 'transient',
  event: {
    type: 'assistant/live-chunk',
    seq,
    time: 1_700_000_000_000 + seq,
    data: { attemptId, turn: 1, step: 1, chunk },
  },
})

function delta(name, args) {
  return [
    liveEntry('a1', { type: 'block-start', index: 0, blockType: 'tool-call' }),
    liveEntry('a1', { type: 'tool-call-delta', index: 0, id: 'call-1', name, argumentsDelta: args }, 2),
  ]
}

test('loose JSON keeps completed fields while strings stream', () => {
  let parsed = parseLooseJson('{"file_path":"src/app.js","content":"line1\\nline2')
  assert.equal(parsed.complete, false)
  assert.equal(parsed.value.file_path, 'src/app.js')
  assert.equal(parsed.value.content, 'line1\nline2')

  parsed = parseLooseJson('{"content":"a\\u0042 and \\u00')
  assert.equal(parsed.value.content, 'aB and ')

  parsed = parseLooseJson('{"content":"safe \\"quote\\" and \\\\ slash')
  assert.equal(parsed.value.content, 'safe "quote" and \\ slash')

  parsed = parseLooseJson('{"arr":[1,2,{"x":"y"}],"flag":true,"n":-3.5')
  assert.equal(parsed.complete, false)
  assert.deepEqual(parsed.value.arr, [1, 2, { x: 'y' }])
  assert.equal(parsed.value.flag, true)
  assert.equal(parsed.value.n, -3.5)

  assert.equal(parseLooseJson('{"ok":true}').complete, true)
  assert.equal(parseLooseJson('').complete, false)
})

test('normalizes namespaced tool names', () => {
  assert.equal(normalizeToolName('mcp__filesystem__write_file'), 'write_file')
  assert.equal(normalizeToolName('functions.edit'), 'edit')
  assert.equal(normalizeToolName('apply_patch'), 'apply_patch')
})

test('a partial write call already yields a growing file and line stats', () => {
  const first = summarizeToolCall({
    name: 'write',
    args: '{"file_path":"src/app.js","content":"const a = 1;\\nconst b',
    complete: false,
    identity: 'c1:0',
  })
  assert.equal(first.kind, 'write')
  assert.equal(first.files.length, 1)
  assert.equal(first.files[0].path, 'src/app.js')
  assert.equal(first.files[0].newText, 'const a = 1;\nconst b')
  assert.equal(first.complete, false)
  assert.equal(previewRowsForFile(first.files[0]).length, 2)
  assert.deepEqual(countFileRows(previewRowsForFile(first.files[0])), { added: 2, removed: 0, code: 2 })

  const done = summarizeToolCall({
    name: 'write',
    args: '{"file_path":"src/app.js","content":"const a = 1;\\nconst b = 2;\\n"}',
    complete: true,
    identity: 'c1:0',
  })
  assert.equal(done.complete, true)
  assert.equal(done.files[0].newText, 'const a = 1;\nconst b = 2;\n')
  assert.equal(previewRowsForFile(done.files[0]).length, 2)
})

test('edit calls render a diff and keep context before new_string starts', () => {
  const pending = summarizeToolCall({
    name: 'edit',
    args: '{"file_path":"src/a.js","old_string":"const a = 1;\\nconst b = 2;"',
    identity: 'c2:0',
  })
  assert.equal(pending.files[0].oldText, 'const a = 1;\nconst b = 2;')
  assert.equal(pending.files[0].newText, pending.files[0].oldText)
  assert.deepEqual(countFileRows(previewRowsForFile(pending.files[0])), { added: 0, removed: 0, code: 2 })

  const growing = summarizeToolCall({
    name: 'edit',
    args: '{"file_path":"src/a.js","old_string":"const a = 1;\\nconst b = 2;","new_string":"const a = 1;\\nconst b = 3;\\nconst c = 4;"}',
    complete: false,
    identity: 'c2:0',
  })
  const rows = previewRowsForFile(growing.files[0])
  assert.ok(rows.some((row) => row.type === 'del' && row.text === 'const b = 2;'))
  assert.ok(rows.some((row) => row.type === 'add' && row.text === 'const b = 3;'))
  assert.ok(rows.some((row) => row.type === 'add' && row.text === 'const c = 4;'))
  assert.deepEqual(countFileRows(rows), { added: 2, removed: 1, code: 4 })
})

test('apply_patch streams multiple files and partial hunks', () => {
  const patch = [
    '*** Begin Patch',
    '*** Add File: src/new.js',
    '+export const one = 1',
    '+export const two = 2',
    '*** Update File: src/old.js',
    '*** Move to: src/renamed.js',
    '@@ -1,2 +1,2 @@',
    '-const value = 1',
    '+const value = 2',
    '*** End Patch',
  ].join('\n')
  const args = JSON.stringify({ patch })
  const summary = summarizeToolCall({ name: 'apply_patch', args: args.slice(0, -12), complete: false, identity: 'c3:0' })
  assert.equal(summary.kind, 'patch')
  assert.equal(summary.files.length, 2)
  assert.equal(summary.files[0].path, 'src/new.js')
  assert.equal(summary.files[0].status, 'added')
  assert.equal(summary.files[1].moveTo, 'src/renamed.js')
  const rows = previewRowsForFile(summary.files[1])
  assert.ok(rows.some((row) => row.type === 'del' && row.text === 'const value = 1'))
  assert.ok(rows.some((row) => row.type === 'add' && row.text === 'const value = 2'))
  assert.deepEqual(countFileRows(rows), { added: 1, removed: 1, code: 2 })

  const parsed = parseLivePatch('*** Add File: src/tail.txt\n+tail is still arriving')
  assert.equal(parsed[0].path, 'src/tail.txt')
  assert.equal(parsed[0].hunks[0].lines[0].text, 'tail is still arriving')
})

test('command and unknown tool drafts remain visible while arguments stream', () => {
  const command = summarizeToolCall({ name: 'pwsh', args: '{"command":"npm run build', identity: 'c4:0' })
  assert.equal(command.kind, 'command')
  assert.equal(command.title, '正在生成命令')
  assert.equal(command.command, 'npm run build')

  const other = summarizeToolCall({ name: 'web_search', args: '{"query":"DeepSeek', identity: 'c4:1' })
  assert.equal(other.kind, 'other')
  assert.equal(other.title, '正在调用 web_search')
  assert.equal(other.summary, 'DeepSeek')
})

test('track store ingests live chunks, builds a stage, and retires on settlement', () => {
  const store = createTrackStore()
  store.ingestWindow({ revision: 0, change: { kind: 'replace', entries: [] }, entries: [] })
  assert.equal(deriveLiveStage(store.getAttempts()).kind, 'none')

  let revision = 0
  const append = (entry) => {
    revision++
    store.ingestWindow({ revision, change: { kind: 'append', entries: [entry] }, entries: [] })
  }
  append(liveEntry('a1', { type: 'block-start', index: 0, blockType: 'tool-call' }, 1))
  assert.equal(deriveLiveStage(store.getAttempts()).kind, 'tool')
  assert.equal(deriveLiveStage(store.getAttempts()).title, '正在生成工具调用')

  append(liveEntry('a1', { type: 'tool-call-delta', index: 0, id: 'call-1', name: 'write', argumentsDelta: '{"file_path":"src/app.js","content":"const a = 1;' }, 2))
  append(liveEntry('a1', { type: 'tool-call-delta', index: 0, id: 'call-1', argumentsDelta: '\\nconst b = 2;\\n"}' }, 3))
  let stage = deriveLiveStage(store.getAttempts())
  assert.equal(stage.kind, 'file')
  assert.equal(stage.toolName, 'write')
  assert.equal(stage.files.length, 1)
  assert.equal(stage.files[0].path, 'src/app.js')
  assert.equal(stage.files[0].newText, 'const a = 1;\nconst b = 2;\n')

  append(liveEntry('a1', { type: 'block-end', index: 0, block: {
    type: 'tool-call', id: 'call-1', name: 'write', arguments: '{"file_path":"src/app.js","content":"const a = 1;\\nconst b = 2;\\n"}',
  } }, 4))
  stage = deriveLiveStage(store.getAttempts())
  assert.equal(stage.files[0].newText, 'const a = 1;\nconst b = 2;\n')
  assert.equal(store.getAttempts()[0].blocks.get(0).closed, true)

  revision++
  store.ingestWindow({
    revision,
    change: { kind: 'settle-assistant', attemptId: 'a1', entry: { type: 'event', event: { type: 'assistant/message' } } },
    entries: [],
  })
  assert.equal(store.getAttempts().length, 0)
  assert.equal(deriveLiveStage(store.getAttempts()).kind, 'none')
  assert.equal(store.ingestWindow({ revision, change: { kind: 'settle-assistant', attemptId: 'a1' }, entries: [] }), false, 'same revision is ignored')
})

test('track store falls back to a full window after a revision gap or replace', () => {
  const store = createTrackStore()
  store.ingestWindow({ revision: 1, change: { kind: 'replace', entries: [] }, entries: [] })
  store.ingestWindow({ revision: 2, change: { kind: 'append', entries: [
    liveEntry('a1', { type: 'text-delta', index: 0, text: 'Hel' }, 1),
  ] }, entries: [] })
  assert.equal(deriveLiveStage(store.getAttempts()).text, 'Hel')

  // Simulate a reconnect: the next seen revision is far ahead and carries a
  // full window rather than just the delta.
  store.ingestWindow({ revision: 9, change: { kind: 'append', entries: [] }, entries: [
    liveEntry('a2', { type: 'tool-call-delta', index: 0, id: 'c2', name: 'write', argumentsDelta: '{"path":"a.txt","content":"new"}' }, 7),
  ] })
  const stage = deriveLiveStage(store.getAttempts())
  assert.equal(stage.attemptId, 'a2')
  assert.equal(stage.files[0].newText, 'new')
  assert.equal(store.getAttempts().length, 1)

  store.ingestWindow({ revision: 10, change: { kind: 'replace', entries: [] }, entries: [] })
  assert.equal(store.getAttempts().length, 0)
})

test('live stage prefers file drafts, then tool calls, then prose and thinking', () => {
  const store = createTrackStore()
  store.replaceFromEntries([
    liveEntry('a1', { type: 'tool-call-delta', index: 0, id: 'c1', name: 'pwsh', argumentsDelta: '{"command":"dir' }, 1),
  ])
  let stage = deriveLiveStage(store.getAttempts())
  assert.equal(stage.kind, 'tool')
  assert.equal(stage.command, 'dir')
  assert.equal(stage.title, '正在生成命令')

  store.reset()
  store.replaceFromEntries([
    liveEntry('a2', { type: 'reasoning-delta', index: 0, text: 'I should inspect ' }, 1),
    liveEntry('a2', { type: 'text-delta', index: 1, text: 'Reading...' }, 2),
  ])
  stage = deriveLiveStage(store.getAttempts())
  assert.equal(stage.kind, 'prose')
  assert.equal(stage.title, '正在回复')
  assert.equal(stage.text, 'Reading...')

  store.reset()
  store.replaceFromEntries([liveEntry('a3', { type: 'block-start', index: 2, blockType: 'tool-call' }, 1)])
  stage = deriveLiveStage(store.getAttempts())
  assert.equal(stage.kind, 'tool')
  assert.equal(stage.title, '正在生成工具调用')

  store.reset()
  stage = deriveLiveStage(store.getAttempts())
  assert.equal(stage.kind, 'none')
  const store2 = createTrackStore()
  store2.ingestWindow({ revision: 0, change: { kind: 'replace', entries: [] }, entries: [] })
  store2.ingestWindow({ revision: 1, change: { kind: 'append', entries: [
    liveEntry('a4', { type: 'finish', reason: 'stop' }, 3),
  ] }, entries: [] })
  assert.equal(deriveLiveStage(store2.getAttempts()).kind, 'thinking')
})

test('durable files come from result diffs or parsed drafts, with hunks supported', () => {
  const op = {
    id: 'call:1', category: 'file', status: 'success', path: 'src/a.js',
    diffs: [{ path: 'src/a.js', oldText: 'const a = 1', newText: 'const a = 2', status: 'modified' }],
    draftDiffs: [{ path: 'ignored.js', oldText: null, newText: 'old draft', status: 'added' }],
  }
  const files = durableFilesFor(op)
  assert.equal(files.length, 1)
  assert.equal(files[0].path, 'src/a.js')
  assert.equal(files[0].previewMode, 'edit')
  assert.deepEqual(previewRowsForFile(files[0]).map((row) => row.type), ['del', 'add'])

  const patchOp = {
    id: 'call:2', category: 'file', status: 'success',
    diffs: [], draftDiffs: [{ path: 'src/b.js', status: 'modified', hunks: [{
      header: '@@ -1 +1 @@', oldStart: 1, newStart: 1, lines: [{ type: 'del', text: 'a' }, { type: 'add', text: 'b' }],
    }] }],
  }
  assert.equal(durableFilesFor(patchOp)[0].previewMode, 'patch')
  assert.deepEqual(countFileRows(previewRowsForFile(durableFilesFor(patchOp)[0])), { added: 1, removed: 1, code: 2 })

  const stage = pickDurableStage([
    { id: 'call:t', category: 'terminal', status: 'running', command: 'echo hi' },
    op,
  ])
  assert.equal(stage.kind, 'file')
  assert.equal(stage.op.id, 'call:1')

  const commandStage = pickDurableStage([{ id: 'call:t', category: 'terminal', status: 'running', command: 'echo hi', diffs: [] }])
  assert.equal(commandStage.kind, 'console')
  assert.equal(commandStage.op.id, 'call:t')
  assert.equal(pickDurableStage([]).kind, 'none')
})

test('selectTrackStage keeps the durable page while the model is thinking', () => {
  const fileOp = {
    id: 'call:file', category: 'file', status: 'success',
    diffs: [{ path: 'src/README.md', status: 'modified', hunks: [{
      header: '@@ -1 +1 @@', oldStart: 1, newStart: 1,
      lines: [{ type: 'del', text: '# old' }, { type: 'add', text: '# new' }],
    }] }],
  }
  const consoleOp = { id: 'call:cmd', category: 'terminal', status: 'running', command: 'npm test', diffs: [] }
  const durableFile = pickDurableStage([consoleOp, fileOp])
  assert.equal(durableFile.kind, 'file')

  // Thinking/prose between two tool calls must not replace the last page.
  const thinking = selectTrackStage({ kind: 'thinking', text: 'Let me check…' }, durableFile)
  assert.equal(thinking.stage.kind, 'file')
  assert.equal(thinking.stage.op.id, 'call:file')
  assert.equal(thinking.waitingForModel, true)
  assert.equal(thinking.activity, 'THINKING')

  const prose = selectTrackStage({ kind: 'prose', thinking: false, text: 'Done.' }, durableFile)
  assert.equal(prose.stage.kind, 'file')
  assert.equal(prose.waitingForModel, true)
  assert.equal(prose.activity, 'STREAM')

  // A new live tool is immediate and always wins over the durable stage.
  const liveTool = selectTrackStage({ kind: 'tool', name: 'read_file', title: '读取文件' }, durableFile)
  assert.equal(liveTool.stage.kind, 'tool')
  assert.equal(liveTool.live, true)
  assert.equal(liveTool.waitingForModel, false)
  assert.equal(liveTool.activity, 'LIVE')

  const liveFile = selectTrackStage({ kind: 'file', path: 'README.md', text: '…' }, durableFile)
  assert.equal(liveFile.stage.kind, 'file')
  assert.equal(liveFile.stage.path, 'README.md')
  assert.equal(liveFile.live, true)

  // With no prior operation, the thinking placeholder is still shown.
  const emptyDurable = pickDurableStage([])
  const onlyThinking = selectTrackStage({ kind: 'thinking', text: '…' }, emptyDurable)
  assert.equal(onlyThinking.stage.kind, 'thinking')
  assert.equal(onlyThinking.waitingForModel, false)
  assert.equal(onlyThinking.activity, 'THINKING')

  const onlyProse = selectTrackStage({ kind: 'prose', thinking: false, text: 'Hello' }, emptyDurable)
  assert.equal(onlyProse.stage.kind, 'prose')
  assert.equal(onlyProse.activity, 'STREAM')

  const durableConsole = pickDurableStage([consoleOp])
  const idle = selectTrackStage({ kind: 'none' }, durableConsole)
  assert.equal(idle.stage.kind, 'console')
  assert.equal(idle.stage.op.id, 'call:cmd')
  assert.equal(idle.waitingForModel, false)
  assert.equal(idle.activity, 'IDLE')
})

test('line diff handles full replacement fallback and context', () => {
  const rows = computeLineDiffRows('a\nb\nc', 'a\nB\nc\nd')
  assert.deepEqual(rows.map((row) => row.type), ['ctx', 'del', 'add', 'ctx', 'add'])
  assert.equal(rows[2].newNo, 2)
  assert.equal(rows[4].newNo, 4)
})

test('character-budget reveal slices the boundary row and keeps blank rows', () => {
  const rows = [
    { type: 'hunk', text: '@@ -1 +1 @@' },
    { type: 'add', newNo: 1, text: 'const answer = 42' },
    { type: 'add', newNo: 2, text: '' },
    { type: 'add', newNo: 3, text: 'console.log(answer)' },
  ]
  assert.equal(rowTextLength(rows), 11 + 17 + 19)
  assert.deepEqual(revealRowsByBudget(rows, 0), [])
  assert.deepEqual(revealRowsByBudget(rows, 5), [{ type: 'hunk', text: '@@ -1', typing: true }])
  const halfway = revealRowsByBudget(rows, 32)
  assert.equal(halfway.at(-1).text, 'cons')
  assert.equal(halfway.at(-1).typing, true)
  assert.equal(halfway.at(-2).newNo, 2, 'the empty trailing line still gets its caret')
  assert.equal(revealRowsByBudget(rows, 47).length, rows.length)
  assert.deepEqual(revealRowsByBudget(null, 10), [])
})

test('compactDiffRows keeps three context lines around changes and folds the rest', () => {
  const rows = [
    ...Array.from({ length: 10 }, (_, i) => ({ type: 'ctx', oldNo: i + 1, newNo: i + 1, text: `before ${i}` })),
    { type: 'del', oldNo: 11, newNo: null, text: 'old' },
    { type: 'add', oldNo: null, newNo: 11, text: 'new' },
    ...Array.from({ length: 12 }, (_, i) => ({ type: 'ctx', oldNo: 12 + i, newNo: 12 + i, text: `after ${i}` })),
  ]
  const compact = compactDiffRows(rows, 3)
  assert.deepEqual(compact.map((row) => row.type), [
    'skip', 'ctx', 'ctx', 'ctx', 'del', 'add', 'ctx', 'ctx', 'ctx', 'skip',
  ])
  assert.equal(compact[0].count, 7)
  assert.equal(compact.at(-1).count, 9)
  assert.equal(compact.filter((row) => row.type === 'ctx').length, 6)
  assert.equal(countChangeBlocks(compact), 1)
  assert.equal(countFileRows(compact).added, 1)
  assert.equal(countFileRows(compact).removed, 1)
})

test('compactDiffRows leaves an unchanged file alone and change blocks count separately', () => {
  const unchanged = [
    { type: 'ctx', oldNo: 1, newNo: 1, text: 'a' },
    { type: 'ctx', oldNo: 2, newNo: 2, text: 'b' },
  ]
  const copy = compactDiffRows(unchanged)
  assert.deepEqual(copy, unchanged)
  assert.notEqual(copy, unchanged)
  assert.equal(countChangeBlocks(unchanged), 0)
  assert.equal(countChangeBlocks([
    { type: 'del', text: 'old' },
    { type: 'add', text: 'new' },
    { type: 'ctx', text: 'same' },
    { type: 'add', text: 'another' },
  ]), 2)
})

test('skip rows do not consume typing budget', () => {
  const rows = [
    { type: 'skip', count: 20, text: '' },
    { type: 'add', newNo: 1, text: 'abc' },
    { type: 'skip', count: 4, text: '' },
  ]
  assert.equal(rowTextLength(rows), 3)
  assert.deepEqual(revealRowsByBudget(rows, 2), [
    { type: 'skip', count: 20, text: '' },
    { type: 'add', newNo: 1, text: 'ab', typing: true },
  ])
})
