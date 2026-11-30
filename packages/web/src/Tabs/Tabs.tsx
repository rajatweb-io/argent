import type { TabsContract } from '@rajatweb/argent-core'
import { Tabs as Radix } from 'radix-ui'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { cx } from '../cx'

export type TabItem = { value: string; label: string; content: ReactNode; disabled?: boolean }

export type TabsProps = TabsContract & { items: readonly TabItem[]; className?: string }

/** Keeps the slug under the active tab without tracking the value in React. */
function useSlug() {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const list = ref.current
    if (!list) return
    const place = () => {
      const tab = list.querySelector<HTMLElement>('[data-state="active"]')
      list.toggleAttribute('data-slug', Boolean(tab))
      if (!tab) return
      list.style.setProperty('--argent-slug-x', `${tab.offsetLeft}px`)
      list.style.setProperty('--argent-slug-width', `${tab.offsetWidth}px`)
    }
    place()
    const states = new MutationObserver(place)
    states.observe(list, { subtree: true, childList: true, attributeFilter: ['data-state'] })
    const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(place)
    sizes?.observe(list)
    return () => {
      states.disconnect()
      sizes?.disconnect()
    }
  }, [])
  return ref
}

export function Tabs({ label, items, defaultValue, className, ...rest }: TabsProps) {
  const list = useSlug()
  return (
    <Radix.Root
      {...rest}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.value}
      className={cx('argent-tabs', className)}
    >
      <Radix.List aria-label={label} ref={list} className="argent-tabs__list argent-metal-well">
        <span className="argent-tabs__slug" aria-hidden="true" />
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
