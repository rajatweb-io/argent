import type { DialogContract } from '@rajatweb/argent-core'
import { Dialog as Radix } from 'radix-ui'
import { useRef, type ReactElement, type ReactNode } from 'react'
import { cx } from '../cx'
import { useSurface } from '../metal/useSurface'

export type DialogProps = DialogContract & {
  /** Element that opens the dialog. Leave out when you control `open`. */
  trigger?: ReactElement
  children?: ReactNode
  /** Actions, shown at the bottom. */
  footer?: ReactNode
  className?: string
}

export function Dialog({
  title,
  description,
  closeLabel = 'Close',
  trigger,
  children,
  footer,
  className,
  ...state
}: DialogProps) {
  const surface = useSurface('base')
  const opener = useRef<HTMLElement | null>(null)
  return (
    <Radix.Root {...state}>
      {trigger && <Radix.Trigger asChild>{trigger}</Radix.Trigger>}
      <Radix.Portal>
        <Radix.Overlay className="argent-overlay" />
        <Radix.Content
          {...(description ? {} : { 'aria-describedby': undefined })}
          {...surface}
          className={cx('argent-surface argent-popup argent-dialog', className)}
          onOpenAutoFocus={() => {
            opener.current = document.activeElement as HTMLElement | null
          }}
          // Radix only returns focus to its own trigger, so handle controlled dialogs here.
          onCloseAutoFocus={(event) => {
            if (trigger) return
            event.preventDefault()
            opener.current?.focus()
          }}
        >
          <Radix.Title className="argent-dialog__title">{title}</Radix.Title>
          {description && (
            <Radix.Description className="argent-dialog__description">
              {description}
            </Radix.Description>
          )}
          {children}
          {footer && <div className="argent-dialog__footer">{footer}</div>}
          <Radix.Close className="argent-close argent-dialog__close" aria-label={closeLabel}>
            <span aria-hidden="true">×</span>
          </Radix.Close>
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  )
}
