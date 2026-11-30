import { glowButtonDefaults, type GlowButtonContract } from '@rajatweb/argent-core'
import type { ComponentProps, MouseEvent } from 'react'
import { cx } from '../cx'

export type GlowButtonProps = GlowButtonContract & Omit<ComponentProps<'button'>, 'disabled'>

export function GlowButton({
  variant = glowButtonDefaults.variant,
  size = glowButtonDefaults.size,
  pulse = glowButtonDefaults.pulse,
  loading = glowButtonDefaults.loading,
  disabled = glowButtonDefaults.disabled,
  fullWidth = glowButtonDefaults.fullWidth,
  type = 'button',
  className,
  children,
  onClick,
  ...rest
}: GlowButtonProps) {
  // Loading uses aria-disabled instead of disabled so focus is not lost.
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      {...rest}
      type={type}
      disabled={disabled}
      aria-disabled={loading || rest['aria-disabled'] || undefined}
      aria-busy={loading || undefined}
      className={cx('argent-glow-button argent-metal-control', className)}
      data-variant={variant}
      data-size={size}
      data-pulse={(pulse && !disabled && !loading) || undefined}
      data-full-width={fullWidth || undefined}
      onClick={handleClick}
    >
      {loading && <span className="argent-glow-button__spinner" aria-hidden="true" />}
      <span className="argent-glow-button__label">{children}</span>
    </button>
  )
}
