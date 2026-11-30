import type { AccordionContract } from '@rajatweb/argent-core'
import { Accordion as Radix } from 'radix-ui'
import type { ReactNode } from 'react'
import { cx } from '../cx'
import { useSurface } from '../metal/useSurface'

export type AccordionItem = {
  value: string
  title: string
  content: ReactNode
  disabled?: boolean
}

export type AccordionProps = AccordionContract & {
  items: readonly AccordionItem[]
  /** Heading level of the section titles. @default 3 */
  headingLevel?: 2 | 3 | 4 | 5 | 6
  className?: string
}

export function Accordion({
  items,
  multiple = false,
  value,
  defaultValue,
  onValueChange,
  headingLevel = 3,
  className,
}: AccordionProps) {
  const surface = useSurface('base')
  const Heading = `h${headingLevel}` as const
  const sections = items.map((item) => (
    <Radix.Item
      key={item.value}
      value={item.value}
      disabled={item.disabled}
      {...surface}
      className="argent-surface argent-accordion__item"
    >
      <Radix.Header asChild>
        <Heading className="argent-accordion__heading">
          <Radix.Trigger className="argent-accordion__trigger">
            {item.title}
            <span className="argent-chevron" aria-hidden="true" />
          </Radix.Trigger>
        </Heading>
      </Radix.Header>
      <Radix.Content className="argent-accordion__content">
        <div className="argent-accordion__body">{item.content}</div>
      </Radix.Content>
    </Radix.Item>
  ))
  const classes = cx('argent-accordion', className)

  if (multiple) {
    return (
      <Radix.Root
        type="multiple"
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        className={classes}
      >
        {sections}
      </Radix.Root>
    )
  }
  return (
    <Radix.Root
      type="single"
      collapsible
      value={value && (value[0] ?? '')}
      defaultValue={defaultValue?.[0]}
      onValueChange={(next) => onValueChange?.(next ? [next] : [])}
      className={classes}
    >
      {sections}
    </Radix.Root>
  )
}
