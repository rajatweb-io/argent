import type { TabsContract } from '@rajatweb/argent-core'
import { Tabs as Radix } from 'radix-ui'
import type { ReactNode } from 'react'
import { cx } from '../cx'

export type TabItem = { value: string; label: string; content: ReactNode; disabled?: boolean }

export type TabsProps = TabsContract & { items: readonly TabItem[]; className?: string }

export function Tabs({ label, items, defaultValue, className, ...rest }: TabsProps) {
  return (
    <Radix.Root
      {...rest}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.value}
      className={cx('argent-tabs', className)}
    >
      <Radix.List aria-label={label} className="argent-tabs__list">
        {items.map((item) => (
          <Radix.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className="argent-tabs__tab"
          >
            {item.label}
          </Radix.Trigger>
        ))}
      </Radix.List>
      {items.map((item) => (
        <Radix.Content key={item.value} value={item.value} className="argent-tabs__panel">
          {item.content}
        </Radix.Content>
      ))}
    </Radix.Root>
  )
}
