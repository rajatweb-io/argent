import { TOAST_DURATION, type ToastOptions } from '@rajatweb/argent-core'
import { Toast as Radix } from 'radix-ui'
import { useSurface } from '../metal/useSurface'
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

type ToastItem = ToastOptions & { id: number; open: boolean }

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null)

/** Returns a function that shows a toast. Needs a ToastProvider above it. */
export function useToast(): (options: ToastOptions) => void {
  const show = useContext(ToastContext)
  if (!show) throw new Error('useToast must be used inside ToastProvider')
  return show
}

export type ToastProviderProps = {
  children: ReactNode
  /** Accessible name of the toast area. @default 'Notifications' */
  label?: string
  /** Name of each close button. @default 'Dismiss' */
  closeLabel?: string
}

export function ToastProvider({
  children,
  label = 'Notifications',
  closeLabel = 'Dismiss',
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(0)
  const surface = useSurface('contrast')

  const show = useCallback((options: ToastOptions) => {
    const id = nextId.current++
    // Closed toasts are dropped here, so they never pile up.
    setToasts((current) => [...current.filter((t) => t.open), { ...options, id, open: true }])
  }, [])

  const close = (id: number) =>
    setToasts((current) => current.map((t) => (t.id === id ? { ...t, open: false } : t)))

  return (
    <ToastContext.Provider value={show}>
      <Radix.Provider label={label}>
        {children}
        {toasts.map(({ id, open, title, description, tone = 'neutral', duration, action }) => (
          <Radix.Root
            key={id}
            open={open}
            onOpenChange={(next) => !next && close(id)}
            duration={duration === 0 ? Infinity : (duration ?? TOAST_DURATION)}
            type={tone === 'danger' ? 'foreground' : 'background'}
            {...surface}
            className="argent-surface argent-popup argent-toast"
            data-tone={tone}
          >
            <div className="argent-toast__text">
              <Radix.Title className="argent-toast__title">{title}</Radix.Title>
              {description && (
                <Radix.Description className="argent-toast__description">
                  {description}
                </Radix.Description>
              )}
            </div>
            {action && (
              <Radix.Action
                altText={action.label}
                className="argent-button"
                data-variant="ghost"
                data-size="sm"
                onClick={action.onAction}
              >
                {action.label}
              </Radix.Action>
            )}
            <Radix.Close className="argent-close" aria-label={closeLabel}>
              <span aria-hidden="true">×</span>
            </Radix.Close>
          </Radix.Root>
        ))}
        <Radix.Viewport className="argent-toast-viewport" />
      </Radix.Provider>
    </ToastContext.Provider>
  )
}
