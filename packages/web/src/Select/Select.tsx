import type { SelectContract } from '@rajatweb/argent-core'
import { Select as Radix } from 'radix-ui'
import { useId } from 'react'
import { useSurface } from '../metal/useSurface'
import { describedBy, Field } from '../Field/Field'

export type SelectProps = SelectContract & {
  id?: string
  /** Form field name. */
  name?: string
  className?: string
}

export function Select({
  label,
  hint,
  error,
  required,
  size = 'md',
  options,
  placeholder = 'Select…',
  id,
  className,
  ...rest
}: SelectProps) {
  const generatedId = useId()
  const surface = useSurface('base')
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
      <Radix.Root {...rest} required={required}>
        <Radix.Trigger
          {...describedBy(fieldId, hint, error)}
          id={fieldId}
          className="argent-control argent-metal-well argent-select"
          data-size={size}
        >
          <Radix.Value placeholder={placeholder} />
          <Radix.Icon asChild>
            <span className="argent-chevron" />
          </Radix.Icon>
        </Radix.Trigger>
        <Radix.Portal>
          <Radix.Content
            {...surface}
            className="argent-surface argent-popup argent-select__content"
            position="popper"
            sideOffset={4}
          >
            <Radix.Viewport>
              {options.map((option) => (
                <Radix.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="argent-select__item"
                >
                  <Radix.ItemText>{option.label}</Radix.ItemText>
                  <Radix.ItemIndicator className="argent-select__check">✓</Radix.ItemIndicator>
                </Radix.Item>
              ))}
            </Radix.Viewport>
          </Radix.Content>
        </Radix.Portal>
      </Radix.Root>
    </Field>
  )
}
