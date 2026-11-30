import type { RadioGroupContract } from '@rajatweb/argent-core'
import { RadioGroup as Radix } from 'radix-ui'
import { useId, type ComponentProps } from 'react'
import { cx } from '../cx'
import { describedBy, FieldNotes } from '../Field/Field'

export type RadioGroupProps = RadioGroupContract &
  Omit<ComponentProps<typeof Radix.Root>, keyof RadioGroupContract | 'asChild' | 'children'>

export function RadioGroup({
  label,
  hint,
  error,
  options,
  required,
  id,
  className,
  ...rest
}: RadioGroupProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  return (
    <div className={cx('argent-field', className)}>
      <span id={`${fieldId}-label`} className="argent-field__label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
      <Radix.Root
        {...rest}
        {...describedBy(fieldId, hint, error)}
        id={fieldId}
        required={required}
        aria-labelledby={`${fieldId}-label`}
        className="argent-radio-group"
      >
        {options.map((option, index) => (
          <div key={option.value} className="argent-choice">
            <Radix.Item
              id={`${fieldId}-${index}`}
              value={option.value}
              disabled={option.disabled}
              className="argent-radio argent-metal-well"
            >
              <Radix.Indicator className="argent-metal-control" />
            </Radix.Item>
            <label htmlFor={`${fieldId}-${index}`}>{option.label}</label>
          </div>
        ))}
      </Radix.Root>
      <FieldNotes id={fieldId} hint={hint} error={error} />
    </div>
  )
}
