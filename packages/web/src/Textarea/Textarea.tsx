import type { TextareaContract } from '@rajatweb/argent-core'
import { useId, type ComponentProps } from 'react'
import { Field, describedBy } from '../Field/Field'

export type TextareaProps = TextareaContract &
  Omit<ComponentProps<'textarea'>, keyof TextareaContract | 'children'>

export function Textarea({
  label,
  hint,
  error,
  required,
  rows = 4,
  onValueChange,
  onChange,
  id,
  className,
  ...rest
}: TextareaProps) {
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
      <textarea
        {...rest}
        {...describedBy(fieldId, hint, error)}
        id={fieldId}
        required={required}
        rows={rows}
        className="argent-control argent-metal-well"
        onChange={(event) => {
          onChange?.(event)
          onValueChange?.(event.target.value)
        }}
      />
    </Field>
  )
}
