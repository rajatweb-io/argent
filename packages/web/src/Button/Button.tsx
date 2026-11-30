import type { ButtonContract } from '@rajatweb/argent-core'
import type { ComponentProps, MouseEvent } from 'react'
import { cx } from '../cx'

export type ButtonProps = ButtonContract & Omit<ComponentProps<'button'>, 'disabled'>

export function Button({
  variant = 'solid',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  className,
  children,
  onClick,
  ...rest
}: ButtonProps) {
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
      className={cx(
        'argent-button',
        (variant === 'solid' || variant === 'danger') && 'argent-metal-control',
        className,
      )}
      data-variant={variant}
      data-size={size}
      data-full-width={fullWidth || undefined}
      onClick={handleClick}
    >
      {loading && <span className="argent-button__spinner" aria-hidden="true" />}
      {children}
    </button>
  )
}
