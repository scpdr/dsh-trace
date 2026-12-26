import { useEffect, useLayoutEffect, useState } from 'react'

export const PROJECTION_KEY = 'agentOperations'

/**
 * Subscribe to one Session's durable `agentOperations` projection. The face
 * pushes every update; a light poll notices a replaced binding after hydration
 * or reconnect.
 *
 * A snapshot is tagged with its Session so switching Agents can never render
 * the previous Agent's operations for a frame. Pass `{ retain: true }` for a
 * focused child: the Session is retained before the first read, and a fresh
 * read is scheduled when the retain reference becomes ready.
 */
export function useProjection(sessions, sessionId, { retain = false } = {}) {
  const [entry, setEntry] = useState({ sessionId: null, value: null })

  // Layout effect so a focused child is retained before its passive effects
  // (for example TrackView's live-event subscription) run.
  useLayoutEffect(() => {
    let cancelled = false
    let unsubscribe = null
    let attachedFace = null
    let retainRef = null

    const publish = (value) => {
      if (cancelled) return
      setEntry((previous) => (
        previous.sessionId === sessionId && previous.value === value
          ? previous
          : { sessionId, value }
      ))
    }

    if (!sessions || !sessionId) {
      publish(null)
      return undefined
    }

    const tick = () => {
      if (cancelled) return
      let binding = null
      try {
        binding = sessions.binding?.(sessionId) ?? null
      } catch { /* a disposed binding is simply absent */ }
      const face = binding?.session?.projections?.faceOf?.(PROJECTION_KEY)
      if (!face) {
        if (attachedFace) {
          try { unsubscribe?.() } catch { /* ignore */ }
          unsubscribe = null
          attachedFace = null
        }
        publish(null)
        return
      }
      if (face === attachedFace) return
      try { unsubscribe?.() } catch { /* ignore */ }
      attachedFace = face
      const read = () => {
        if (cancelled) return
        try { publish(face.getSnapshot() ?? null) } catch { /* ignore */ }
      }
      read()
      try { unsubscribe = face.subscribe(read) } catch { unsubscribe = null }
    }

    if (retain && typeof sessions.retain === 'function') {
      try {
        retainRef = sessions.retain(sessionId, { source: 'dsh-trace', connection: true })
        retainRef?.ready?.then?.(() => {
          if (!cancelled) tick()
        }, () => {})
      } catch { retainRef = null }
    }

    tick()
    const timer = window.setInterval(tick, 600)
    return () => {
      cancelled = true
      window.clearInterval(timer)
      try { unsubscribe?.() } catch { /* ignore */ }
      try { retainRef?.release?.() } catch { /* ignore */ }
    }
  }, [sessions, sessionId, retain])

  return entry.sessionId === sessionId ? entry.value : null
}

/** Subscribe to the shared Client session-list state (roster + catalog hints). */
export function useSessionList(sessions) {
  const [list, setList] = useState(() => {
    try { return sessions?.list?.getSnapshot?.() ?? null } catch { return null }
  })

  useEffect(() => {
    const observable = sessions?.list
    if (!observable?.getSnapshot) {
      setList(null)
      return undefined
    }
    let cancelled = false
    const read = () => {
      if (cancelled) return
      try { setList(observable.getSnapshot() ?? null) } catch { /* ignore */ }
    }
    read()
    let unsubscribe = null
    try { unsubscribe = observable.subscribe(read) } catch { unsubscribe = null }
    return () => {
      cancelled = true
      try { unsubscribe?.() } catch { /* ignore */ }
    }
  }, [sessions])

  return list
}
