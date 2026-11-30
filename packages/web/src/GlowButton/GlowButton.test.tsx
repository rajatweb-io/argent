import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { GlowButton } from './GlowButton'

const button = () => screen.getByRole('button')

describe('GlowButton', () => {
  it('is a labelled button that does not submit forms by default', () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <GlowButton ref={ref} className="mine">
        Start
      </GlowButton>,
    )
    expect(button()).toHaveAccessibleName('Start')
    expect(button()).toHaveAttribute('type', 'button')
    expect(button()).toHaveClass('argent-glow-button', 'mine')
    expect(ref.current).toBe(button())
  })

  it('calls onClick', () => {
    const onClick = vi.fn()
    render(<GlowButton onClick={onClick}>Start</GlowButton>)
    fireEvent.click(button())
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('stays focusable but ignores presses while loading', () => {
    const onClick = vi.fn()
    const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault())
    render(
      <form onSubmit={onSubmit}>
        <GlowButton type="submit" loading pulse onClick={onClick}>
          Save
        </GlowButton>
      </form>,
    )
    button().focus()
    expect(button()).toHaveFocus()
    expect(button()).toHaveAttribute('aria-busy', 'true')
    expect(button()).toHaveAttribute('aria-disabled', 'true')
    expect(button()).not.toHaveAttribute('data-pulse')
    fireEvent.click(button())
    expect(onClick).not.toHaveBeenCalled()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('does not respond when disabled', () => {
    const onClick = vi.fn()
    render(
      <GlowButton disabled onClick={onClick}>
        Start
      </GlowButton>,
    )
    expect(button()).toBeDisabled()
    fireEvent.click(button())
    expect(onClick).not.toHaveBeenCalled()
  })
})
