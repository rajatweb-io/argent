import type { CheckboxContract } from '@rajatweb/argent-core'
import { Checkbox as Radix } from 'radix-ui'
import { useId, type ComponentProps } from 'react'
import { cx } from '../cx'
import { describedBy, FieldNotes } from '../Field/Field'

export type CheckboxProps = CheckboxContract &
  Omit<ComponentProps<typeof Radix.Root>, keyof CheckboxContract | 'asChild' | 'children'>

export function Checkbox({ label, hint, id, className, onCheckedChange, ...rest }: CheckboxProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  return (
    <div className={cx('argent-choice', className)}>
      <Radix.Root
        {...rest}
        {...describedBy(fieldId, hint)}
        id={fieldId}
        className="argent-checkbox argent-metal-well"
        onCheckedChange={(checked) => onCheckedChange?.(checked === true)}
      >
        <Radix.Indicator className="argent-metal-control">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none">
            <path
              d="m3.5 8.5 3 3 6-7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Radix.Indicator>
      </Radix.Root>
      <div>
        <label htmlFor={fieldId}>{label}</label>
        <FieldNotes id={fieldId} hint={hint} />
      </div>
    </div>
  )
}
