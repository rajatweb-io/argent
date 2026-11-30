import type { ThemeName } from '@rajatweb/argent-core'
import type { ComponentProps, MouseEvent } from 'react'
import { cx } from '../cx'
import { setTheme, useTheme } from '../theme/theme'

export type ThemeToggleProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  /** Accessible name for the theme a press will switch to. */
  label?: (next: ThemeName) => string
  /** Remember the choice for the next visit. @default true */
  persist?: boolean
  onThemeChange?: (theme: ThemeName) => void
}

export function ThemeToggle({
  label = (next) => `Switch to ${next} theme`,
  persist = true,
  onThemeChange,
  className,
  onClick,
  type = 'button',
  ...rest
}: ThemeToggleProps) {
  const theme = useTheme()
  const next: ThemeName = theme === 'dark' ? 'light' : 'dark'

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event)
    if (event.defaultPrevented) return
    const box = event.currentTarget.getBoundingClientRect()
    setTheme(next, {
      persist,
      origin: { x: box.left + box.width / 2, y: box.top + box.height / 2 },
    })
    onThemeChange?.(next)
  }

  return (
    <button
      {...rest}
      type={type}
      aria-label={label(next)}
      className={cx('argent-theme-toggle argent-metal-control', className)}
      data-theme-current={theme}
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none">
        {theme === 'dark' ? (
          <path
            d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        ) : (
          <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
          </g>
        )}
      </svg>
    </button>
  )
}
