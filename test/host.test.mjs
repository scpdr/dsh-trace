import assert from 'node:assert/strict'
import test from 'node:test'

import {
  PROJECTION_KEY,
  agentOperationsProjection,
  apply,
  applySessionEvent,
  internals,
  operationsStateSchema,
} from '../src/index.js'

const fresh = () => internals.createEmptyState()
const at = (ms) => ({ time: 1_700_000_000_000 + ms })

function call(state, data, ms = 0) {
  return applySessionEvent(state, { type: 'tool/call', ...at(ms), data })
}

function result(state, data, ms = 100) {
  return applySessionEvent(state, { type: 'tool/result', ...at(ms), data })
}

test('projection definition is registered through sessionProjections', async () => {
  let registered
  const ctx = {
    sessionProjections: { register(definition) { registered = definition; return Promise.resolve() } },
    logger: { info() {} },
  }
  await apply(ctx)
  assert.equal(registered, agentOperationsProjection)
  assert.equal(registered.key, PROJECTION_KEY)
  assert.equal(registered.summary, undefined)
  assert.equal(registered.wire.summary, false)
  assert.deepEqual(registered.init(), fresh())
  assert.deepEqual(registered.wire.view(registered.init()), fresh())
})

test('a command becomes a running card and completes with output', () => {
  let state = fresh()
  state = applySessionEvent(state, { type: 'turn/start', ...at(0), data: { turn: 3 } })
  state = call(state, {
    callId: 'call-1', name: 'pwsh', turn: 3, step: 1,
    arguments: JSON.stringify({ command: 'echo hello', description: 'Say hello', cwd: 'C:\\work' }),
  }, 10)

  assert.equal(state.operations.length, 1)
  let op = state.operations[0]
  assert.equal(op.id, 'call:call-1')
  assert.equal(op.status, 'running')
  assert.equal(op.category, 'terminal')
  assert.equal(op.title, '运行命令')
  assert.equal(op.command, 'echo hello')
  assert.equal(op.target, 'echo hello')
  assert.equal(op.cwd, 'C:\\work')
  assert.equal(op.turn, 3)
  assert.equal(op.step, 1)
  assert.equal(op.startTime, 1_700_000_000_010)

  state = result(state, {
    turn: 3, step: 1,
    message: {
      source: { kind: 'tool', callId: 'call-1' },
      isError: false,
      content: [{ type: 'text', text: 'hello\n' }],
    },
  }, 460)

  op = state.operations[0]
  assert.equal(op.status, 'success')
  assert.equal(op.output, 'hello\n')
  assert.equal(op.durationMs, 450)
  assert.equal(op.endTime, 1_700_000_000_460)
  assert.equal(op.isError, false)
  assert.equal(state.operations.length, 1, 'result must update, not duplicate, the call')
  assert.equal(operationsStateSchema.safeParse(state).success, true)
})

test('user prompts are grouped with the turn; assistant messages are ignored', () => {
  let state = fresh()
  state = applySessionEvent(state, { type: 'turn/start', ...at(0), data: { turn: 1 } })
  state = applySessionEvent(state, {
    type: 'user/message', ...at(1),
    data: { message: { source: { kind: 'user' }, content: [{ type: 'text', text: 'Fix the sidebar' }] } },
  })
  state = applySessionEvent(state, {
    type: 'user/message', ...at(2),
    data: { message: { source: { kind: 'assistant' }, content: 'not a user prompt' } },
  })
  assert.equal(state.turns[0].prompt, 'Fix the sidebar')
  assert.equal(state.turns.length, 1)
})

test('failed tools surface the error object and message content', () => {
  let state = call(fresh(), { callId: 'e1', name: 'read', arguments: '{"file_path":"missing.txt"}' }, 0)
  state = result(state, {
    message: {
      source: { callId: 'e1' },
      isError: true,
      content: [{ type: 'text', text: 'ENOENT: missing.txt' }],
    },
    error: { name: 'ToolError', code: 'ENOENT', reason: 'file not found' },
  }, 20)
  const op = state.operations[0]
  assert.equal(op.status, 'error')
  assert.equal(op.isError, true)
  assert.equal(op.error, 'file not found')
  assert.equal(op.output, 'ENOENT: missing.txt')
  assert.equal(op.title, '读取文件')
})

test('an orphan result still produces a visible operation', () => {
  const state = result(fresh(), {
    message: { source: { callId: 'lost' }, content: 'late result', isError: false },
  }, 5)
  assert.equal(state.operations.length, 1)
  assert.equal(state.operations[0].id, 'call:lost')
  assert.equal(state.operations[0].status, 'success')
  assert.equal(state.operations[0].output, 'late result')
  assert.equal(operationsStateSchema.safeParse(state).success, true)
})

test('write arguments produce a draft diff; result diffs replace it in the UI data', () => {
  let state = call(fresh(), {
    callId: 'w1', name: 'write', arguments: JSON.stringify({ file_path: 'src/new.txt', content: 'one\ntwo\n' }),
  })
  let op = state.operations[0]
  assert.equal(op.title, '写入文件')
  assert.equal(op.path, 'src/new.txt')
  assert.deepEqual(op.draftDiffs, [{ path: 'src/new.txt', oldText: null, newText: 'one\ntwo\n', status: 'added', draft: true }])

  state = result(state, {
    message: { source: { callId: 'w1' }, content: 'Wrote 8 bytes' },
    meta: { diffs: [{ path: 'src/new.txt', oldText: null, newText: 'one\ntwo\n', status: 'added' }] },
  })
  op = state.operations[0]
  assert.equal(op.diffs.length, 1)
  assert.equal(op.diffs[0].draft, false)
  assert.equal(op.diffs[0].oldText, null)
  assert.equal(op.output, 'Wrote 8 bytes')
})

test('edit arguments produce old/new draft text', () => {
  const state = call(fresh(), {
    callId: 'e1', name: 'edit', arguments: JSON.stringify({ file_path: 'a.ts', old_string: 'old', new_string: 'new' }),
  })
  assert.equal(state.operations[0].title, '修改文件')
  assert.equal(state.operations[0].draftDiffs[0].oldText, 'old')
  assert.equal(state.operations[0].draftDiffs[0].newText, 'new')
  assert.equal(state.operations[0].draftDiffs[0].status, 'modified')
})

test('apply_patch parses hunks and multiple files', () => {
  const patch = [
    '*** Begin Patch',
    '*** Add File: hello.txt',
    '+hello',
    '+world',
    '*** Update File: src/app.js',
    '@@ -1,2 +1,2 @@',
    ' const a = 1',
    '-const b = 2',
    '+const b = 3',
    '*** Delete File: old.txt',
    '*** End Patch',
  ].join('\n')
  const state = call(fresh(), { callId: 'p1', name: 'apply_patch', arguments: JSON.stringify({ patch }) })
  const op = state.operations[0]
  assert.deepEqual(op.paths, ['hello.txt', 'src/app.js', 'old.txt'])
  assert.equal(op.draftDiffs.length, 3)
  assert.equal(op.draftDiffs[0].status, 'added')
  assert.deepEqual(op.draftDiffs[0].hunks[0].lines, [{ type: 'add', text: 'hello' }, { type: 'add', text: 'world' }])
  assert.equal(op.draftDiffs[1].hunks[0].oldStart, 1)
  assert.equal(op.draftDiffs[1].hunks[0].lines.length, 3)
  assert.equal(op.draftDiffs[2].status, 'deleted')
})

test('large output is clipped in the middle and marked truncated', () => {
  let state = call(fresh(), { callId: 'big', name: 'pwsh', arguments: '{"command":"big"}' })
  state = result(state, { message: { source: { callId: 'big' }, content: 'x'.repeat(40_000) } })
  const op = state.operations[0]
  assert.equal(op.outputTruncated, true)
  assert.ok(op.output.length < 40_000)
  assert.match(op.output, /characters hidden by Agent Ops/)
  assert.ok(op.output.startsWith('x'.repeat(100)))
  assert.ok(op.output.endsWith('x'.repeat(100)))
})

test('partial JSON arguments are still shown instead of dropped', () => {
  const state = call(fresh(), { callId: 'partial', name: 'pwsh', arguments: '{"command":"ec' })
  const op = state.operations[0]
  assert.equal(op.title, '运行命令')
  assert.equal(op.target, '')
  assert.equal(operationsStateSchema.safeParse(state).success, true)
})

test('unknown events and non-user messages return the same state reference', () => {
  const state = fresh()
  assert.equal(applySessionEvent(state, { type: 'assistant/message', data: {} }), state)
  assert.equal(applySessionEvent(state, { type: 'noise' }), state)
  assert.equal(applySessionEvent(state, null), state)
})

test('operation and turn lists stay bounded', () => {
  let state = fresh()
  for (let i = 0; i < 520; i++) state = call(state, { callId: `c${i}`, name: 'pwsh', arguments: '{"command":"x"}' }, i)
  assert.equal(state.operations.length, 500)
  assert.equal(state.operations[0].callId, 'c20')
  for (let i = 0; i < 260; i++) state = applySessionEvent(state, { type: 'turn/start', ...at(i), data: { turn: i + 1 } })
  assert.equal(state.turns.length, 250)
})
