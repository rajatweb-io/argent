import type { SwitchContract } from '@rajatweb/argent-core'
import { Switch as Radix } from 'radix-ui'
import { useId, type ComponentProps } from 'react'
import { cx } from '../cx'
import { describedBy, FieldNotes } from '../Field/Field'

export type SwitchProps = SwitchContract &
  Omit<ComponentProps<typeof Radix.Root>, keyof SwitchContract | 'asChild' | 'children'>

export function Switch({ label, hint, id, className, ...rest }: SwitchProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  return (
    <div className={cx('argent-choice', className)}>
      <Radix.Root
        {...rest}
        {...describedBy(fieldId, hint)}
        id={fieldId}
        className="argent-switch argent-metal-well"
      >
        <Radix.Thumb className="argent-switch__thumb argent-metal-control" />
      </Radix.Root>
      <div>
        <label htmlFor={fieldId}>{label}</label>
        <FieldNotes id={fieldId} hint={hint} />
      </div>
    </div>
  )
}
