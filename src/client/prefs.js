/** Shared between the React panel and the plugin's auto-open controller. */
const PREF_PREFIX = 'dsh-trace:'
const LEGACY_PREFIX = 'dsh-agent-ops:'

export const PREF_AUTO_OPEN = `${PREF_PREFIX}auto-open`
export const PREF_AUTO_FOLLOW = `${PREF_PREFIX}auto-follow`
export const PREF_MODE = `${PREF_PREFIX}mode`
export const PREF_EVENT = `${PREF_PREFIX}pref`

function legacyKeyFor(key) {
  return key.startsWith(PREF_PREFIX) ? LEGACY_PREFIX + key.slice(PREF_PREFIX.length) : null
}

export function readPref(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key) ?? (() => {
      // Preferences from the plugin's earlier Agent Ops name keep working.
      const legacy = legacyKeyFor(key)
      return legacy ? window.localStorage.getItem(legacy) : null
    })()
    if (raw === null) return fallback
    if (raw === 'true') return true
    if (raw === 'false') return false
    return typeof fallback === 'string' ? raw : fallback
  } catch {
    return fallback
  }
}

export function writePref(key, value) {
  try {
    window.localStorage.setItem(key, String(value))
    const legacy = legacyKeyFor(key)
    if (legacy) window.localStorage.removeItem(legacy)
  } catch {
    // Private mode / storage disabled: the in-memory preference still works
    // for this tab via the custom event below.
  }
  try {
    window.dispatchEvent(new CustomEvent(PREF_EVENT, { detail: { key, value } }))
  } catch {
    // CustomEvent is available in every supported browser.
  }
}
