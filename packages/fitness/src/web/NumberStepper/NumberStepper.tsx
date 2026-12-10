import { useEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react'
import {
  atBound,
  formatNumber,
  numberStepperDefaults,
  parseNumber,
  snap,
  stepPrecision,
  stepValue,
  useControllable,
  useHoldRepeat,
  type NumberStepperContract,
} from '../../core'

export type NumberStepperProps = NumberStepperContract &
  Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'>

/**
 * Minus, a number you can type into, plus. Hold a button to repeat; arrow keys step
 * from the field. Every change is snapped to the step's precision.
 */
export function NumberStepper({
  label,
  value,
  defaultValue = 0,
  onValueChange,
  step = numberStepperDefaults.step,
  min,
  max,
  unit,
  size = numberStepperDefaults.size,
  disabled = numberStepperDefaults.disabled,
  className,
  ...rest
}: NumberStepperProps) {
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange)
  const [typing, setTyping] = useState<string | null>(null)
  const bounds = { min, max, step }
  const latest = useRef(current)
  // Keeps up with a controlling parent that changed or refused the value.
  useEffect(() => {
    latest.current = current
  }, [current])
  // Repeats can outrun a render, so the newest value is kept here as well as in state.
  const change = (next: number) => {
    latest.current = next
    setCurrent(next)
  }
  const hold = useHoldRepeat((direction) => change(stepValue(latest.current, direction, bounds)))
  const unitId = useId()

  function commit() {
    if (typing !== null) {
      const parsed = parseNumber(typing)
      if (parsed !== null) change(snap(parsed, bounds))
    }
    setTyping(null)
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      commit()
      change(stepValue(latest.current, event.key === 'ArrowUp' ? 1 : -1, bounds))
    } else if (event.key === 'Enter') {
      commit()
    }
  }

  const shown = formatNumber(current, step)

  const stepButton = (direction: 1 | -1) => (
    <button
      type="button"
      className="argent-stepper__button"
      aria-label={`${direction > 0 ? 'Increase' : 'Decrease'} ${label}`}
      disabled={disabled || atBound(current, direction, bounds)}
      onPointerDown={(event) => {
        // Keep focus on the field so the value stays readable while stepping.
        event.preventDefault()
        hold.start(direction)
      }}
      onPointerUp={hold.stop}
      onPointerLeave={hold.stop}
      onPointerCancel={hold.stop}
      onKeyDown={(event) => {
        if (event.key === ' ' || event.key === 'Enter') {
          event.preventDefault()
          change(stepValue(latest.current, direction, bounds))
        }
      }}
    >
      <span aria-hidden="true">{direction > 0 ? '+' : '−'}</span>
    </button>
  )

  return (
    <div
      {...rest}
      role="group"
      aria-label={label}
      className={['argent-stepper', className].filter(Boolean).join(' ')}
      data-size={size}
      data-disabled={disabled || undefined}
    >
      {stepButton(-1)}
      <span className="argent-stepper__field">
        <input
          className="argent-stepper__input"
          type="text"
          inputMode={stepPrecision(step) > 0 ? 'decimal' : 'numeric'}
          role="spinbutton"
          aria-label={label}
          aria-valuenow={current}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={unit ? `${shown} ${unit}` : shown}
          aria-describedby={unit ? unitId : undefined}
          disabled={disabled}
          value={typing ?? shown}
          onChange={(event) => setTyping(event.target.value)}
          onFocus={(event) => event.target.select()}
          onBlur={commit}
          onKeyDown={onKeyDown}
        />
        {unit ? (
          <span id={unitId} className="argent-stepper__unit">
            {unit}
          </span>
        ) : null}
      </span>
      {stepButton(1)}
    </div>
  )
}
