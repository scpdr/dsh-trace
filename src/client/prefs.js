/** Shared between the React panel and the plugin's auto-open controller. */
export const PREF_AUTO_OPEN = 'dsh-agent-ops:auto-open'
export const PREF_AUTO_FOLLOW = 'dsh-agent-ops:auto-follow'
export const PREF_MODE = 'dsh-agent-ops:mode'
export const PREF_EVENT = 'dsh-agent-ops:pref'

export function readPref(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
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
