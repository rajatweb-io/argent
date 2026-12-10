import '@testing-library/jest-dom/vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { NumberStepper } from './NumberStepper'

describe('NumberStepper (web)', () => {
  it('steps with the buttons and stops at the bounds', () => {
    const onValueChange = vi.fn()
    render(
      <NumberStepper
        label="Weight"
        defaultValue={20}
        step={2.5}
        max={22.5}
        unit="kg"
        onValueChange={onValueChange}
      />,
    )
    const up = screen.getByRole('button', { name: 'Increase Weight' })
    fireEvent.pointerDown(up)
    fireEvent.pointerUp(up)
    expect(onValueChange).toHaveBeenLastCalledWith(22.5)
    expect(screen.getByRole('spinbutton', { name: 'Weight' })).toHaveValue('22.5')
    expect(up).toBeDisabled()
  })

  it('repeats while the pointer is held', () => {
    vi.useFakeTimers()
    const onValueChange = vi.fn()
    render(<NumberStepper label="Reps" defaultValue={0} onValueChange={onValueChange} />)
    const up = screen.getByRole('button', { name: 'Increase Reps' })
    fireEvent.pointerDown(up)
    act(() => vi.advanceTimersByTime(400 + 100 * 2 + 10))
    fireEvent.pointerUp(up)
    act(() => vi.advanceTimersByTime(1000))
    // Once on press, then at 400, 500 and 600 ms.
    expect(onValueChange).toHaveBeenCalledTimes(4)
    expect(onValueChange).toHaveBeenLastCalledWith(4)
    vi.useRealTimers()
  })

  it('takes typed and keyboard input through the spinbutton', () => {
    const onValueChange = vi.fn()
    render(
      <NumberStepper
        label="Weight"
        defaultValue={20}
        step={2.5}
        min={0}
        onValueChange={onValueChange}
      />,
    )
    const field = screen.getByRole('spinbutton', { name: 'Weight' })
    fireEvent.change(field, { target: { value: '31,24' } })
    fireEvent.blur(field)
    expect(onValueChange).toHaveBeenLastCalledWith(31.2)
    fireEvent.keyDown(field, { key: 'ArrowDown' })
    expect(onValueChange).toHaveBeenLastCalledWith(28.7)
    expect(field).toHaveAttribute('aria-valuenow', '28.7')
    fireEvent.change(field, { target: { value: 'lots' } })
    fireEvent.blur(field)
    expect(field).toHaveValue('28.7')
  })
})
