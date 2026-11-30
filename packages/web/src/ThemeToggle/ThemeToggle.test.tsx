import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { setTheme, themeScript } from '../theme/theme'
import { ThemeToggle } from './ThemeToggle'

const root = document.documentElement
const button = () => screen.getByRole('button')

afterEach(() => {
  Reflect.deleteProperty(document, 'startViewTransition')
})

describe('ThemeToggle', () => {
  it('switches the page theme, remembers it and renames itself', async () => {
    const onThemeChange = vi.fn()
    render(<ThemeToggle onThemeChange={onThemeChange} />)
    expect(button()).toHaveAccessibleName('Switch to light theme')
    fireEvent.click(button())
    expect(root.dataset.theme).toBe('light')
    expect(localStorage.getItem('argent-theme')).toBe('light')
    expect(onThemeChange).toHaveBeenCalledWith('light')
    await waitFor(() => expect(button()).toHaveAccessibleName('Switch to dark theme'))
  })

  it('follows theme changes made elsewhere', async () => {
    render(<ThemeToggle />)
    root.dataset.theme = 'light'
    await waitFor(() => expect(button()).toHaveAccessibleName('Switch to dark theme'))
  })

  it('can skip persistence and be cancelled', () => {
    const { rerender } = render(<ThemeToggle persist={false} />)
    fireEvent.click(button())
    expect(localStorage.getItem('argent-theme')).toBeNull()
    root.dataset.theme = 'dark'
    rerender(<ThemeToggle onClick={(event) => event.preventDefault()} />)
    fireEvent.click(button())
    expect(root.dataset.theme).toBe('dark')
  })

  it('reveals through a view transition when the browser has them', () => {
    const start = vi.fn((update: () => void) => {
      update()
      return { ready: new Promise(() => {}), finished: new Promise(() => {}) }
    })
    Object.assign(document, { startViewTransition: start })
    render(<ThemeToggle />)
    fireEvent.click(button())
    expect(start).toHaveBeenCalledOnce()
    expect(root.dataset.theme).toBe('light')
    root.removeAttribute('data-argent-reveal')
  })

  it('switches instantly for reduced motion', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('reduced-motion'),
      addEventListener: () => {},
      removeEventListener: () => {},
    }))
    const start = vi.fn()
    Object.assign(document, { startViewTransition: start })
    setTheme('light', { origin: { x: 0, y: 0 } })
    expect(start).not.toHaveBeenCalled()
    expect(root.dataset.theme).toBe('light')
  })

  it('returns to the device setting', () => {
    setTheme('light')
    setTheme('system')
    expect(root.dataset.theme).toBeUndefined()
    expect(localStorage.getItem('argent-theme')).toBeNull()
  })

  it('renders on the server', () => {
    expect(renderToString(<ThemeToggle />)).toContain('Switch to light theme')
  })

  it('restores a saved theme before paint', () => {
    localStorage.setItem('argent-theme', 'light')
    new Function(themeScript)()
    expect(root.dataset.theme).toBe('light')
  })
})
