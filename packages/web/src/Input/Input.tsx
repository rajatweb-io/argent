import type { InputContract } from '@rajatweb/argent-core'
import { useId, type ComponentProps } from 'react'
import { Field, describedBy } from '../Field/Field'

export type InputProps = InputContract &
  Omit<ComponentProps<'input'>, keyof InputContract | 'children'>

export function Input({
  label,
  hint,
  error,
  required,
  size = 'md',
  onValueChange,
  onChange,
  id,
  className,
  ...rest
}: InputProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  return (
    <Field
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={className}
    >
      <input
        {...rest}
        {...describedBy(fieldId, hint, error)}
        id={fieldId}
        required={required}
        className="argent-control argent-metal-well"
        data-size={size}
        onChange={(event) => {
          onChange?.(event)
          onValueChange?.(event.target.value)
        }}
      />
    </Field>
  )
}
