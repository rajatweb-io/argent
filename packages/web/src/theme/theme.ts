import { resolveTheme, type ThemeName, type ThemePreference } from '@rajatweb/argent-core'
import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'argent-theme'
const LIGHT_QUERY = '(prefers-color-scheme: light)'
const REVEAL_MS = 500

// The data-theme attribute on <html> is the only source of truth, so every copy
// of the library, and any other script on the page, stays in step.

function getPreference(): ThemePreference {
  const value = document.documentElement.dataset.theme
  return value === 'dark' || value === 'light' ? value : 'system'
}

function getSystemTheme(): ThemeName {
  return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark'
}

function getTheme(): ThemeName {
  return resolveTheme(getPreference(), getSystemTheme())
}

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  const media = window.matchMedia(LIGHT_QUERY)
  media.addEventListener('change', onChange)
  return () => {
    observer.disconnect()
    media.removeEventListener('change', onChange)
  }
}

function apply(preference: ThemePreference): void {
  const { dataset } = document.documentElement
  if (preference === 'system') delete dataset.theme
  else dataset.theme = preference
}

function persist(preference: ThemePreference): void {
  try {
    if (preference === 'system') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, preference)
  } catch {
    // Storage is unavailable: the theme still applies for this page view.
  }
}

export type SetThemeOptions = {
  /** Remember the choice for the next visit. @default true */
  persist?: boolean
  /** Viewport point the circular reveal grows from. Without it the theme switches instantly. */
  origin?: { x: number; y: number }
}

/** Sets the page theme. `system` follows the device setting. */
export function setTheme(preference: ThemePreference, options: SetThemeOptions = {}): void {
  if (options.persist ?? true) persist(preference)

  const { origin } = options
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!origin || reducedMotion || typeof document.startViewTransition !== 'function') {
    apply(preference)
    return
  }

  const root = document.documentElement
  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  )
  const at = `${origin.x}px ${origin.y}px`

  root.toggleAttribute('data-argent-reveal', true)
  const transition = document.startViewTransition(() => apply(preference))
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${at})`, `circle(${radius}px at ${at})`] },
        {
          duration: REVEAL_MS,
          easing: 'cubic-bezier(0.2, 0, 0, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => {
      // Skipped, for example by a second toggle. The theme is applied either way.
    })
  transition.finished.finally(() => root.removeAttribute('data-argent-reveal')).catch(() => {})
}

/** The theme in use. Renders as dark on the server, then updates after hydration. */
export function useTheme(): ThemeName {
  return useSyncExternalStore(subscribe, getTheme, () => 'dark')
}

/**
 * Inline this in <head> before any stylesheet so a saved theme applies before
 * the first paint.
 */
export const themeScript = `try{var t=localStorage.getItem('${STORAGE_KEY}');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`
