import { TOAST_DURATION, type ToastOptions } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { AccessibilityInfo, Pressable, View } from 'react-native'
import { Button } from '../Button/Button'
import { Label } from '../Label'
import { Surface } from '../metal/MetalSurface'

type ToastItem = ToastOptions & { id: number }

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null)

/** Returns a function that shows a toast. Needs a ToastProvider above it. */
export function useToast(): (options: ToastOptions) => void {
  const show = useContext(ToastContext)
  if (!show) throw new Error('useToast must be used inside ToastProvider')
  return show
}

const GLOW = {
  success: 'rgba(95, 227, 155, 0.45)',
  warning: 'rgba(255, 215, 106, 0.45)',
  danger: 'rgba(255, 82, 71, 0.5)',
  info: 'rgba(108, 196, 255, 0.45)',
}

const MARK = { success: '#5fe39b', warning: '#ffd76a', danger: '#ff6f65', info: '#6cc4ff' }

type CardProps = { toast: ToastItem; onClose: (id: number) => void; closeLabel: string }

function ToastCard({ toast, onClose, closeLabel }: CardProps) {
  const { id, title, description, tone = 'neutral', duration = TOAST_DURATION, action } = toast

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility([title, description].filter(Boolean).join('. '))
    if (duration === 0) return
    const timer = setTimeout(() => onClose(id), duration)
    return () => clearTimeout(timer)
  }, [id, title, description, duration, onClose])

  return (
    <Surface
      tone="contrast"
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: base.space[3],
          paddingVertical: base.space[3],
          paddingHorizontal: base.space[4],
          borderRadius: base.radius.lg,
        },
        tone !== 'neutral' && { boxShadow: `inset 0px 0px 18px ${GLOW[tone]}` },
      ]}
    >
      <View
        style={{
          alignSelf: 'stretch',
          width: 8,
          borderRadius: 4,
          backgroundColor: tone === 'neutral' ? '#c4c9d1' : MARK[tone],
        }}
      />
      <View style={{ flex: 1 }}>
        <Label style={{ fontWeight: base.font.weight.semibold }}>{title}</Label>
        {description ? <Label style={{ fontSize: base.font.size.sm }}>{description}</Label> : null}
      </View>
      {action ? (
        <Button
          variant="ghost"
          size="sm"
          style={{ alignSelf: 'center' }}
          onPress={() => {
            action.onAction()
            onClose(id)
          }}
        >
          {action.label}
        </Button>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={closeLabel}
        hitSlop={6}
        onPress={() => onClose(id)}
        style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}
      >
        <Label style={{ fontSize: 22, lineHeight: 26 }}>×</Label>
      </Pressable>
    </Surface>
  )
}

export type ToastProviderProps = {
  children: ReactNode
  /** Space below the toasts, for a tab bar or the home indicator. @default 40 */
  bottomOffset?: number
  /** Name of each close button. @default 'Dismiss' */
  closeLabel?: string
}

/** Place it near the root of the app. It fills its parent. */
export function ToastProvider({
  children,
  bottomOffset = 40,
  closeLabel = 'Dismiss',
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(0)

  const show = useCallback((options: ToastOptions) => {
    const id = nextId.current++
    setToasts((current) => [...current, { ...options, id }])
  }, [])
  const close = useCallback(
    (id: number) => setToasts((current) => current.filter((toast) => toast.id !== id)),
    [],
  )

  return (
    <ToastContext.Provider value={show}>
      <View style={{ flex: 1 }}>
        {children}
        <View
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            left: base.space[4],
            right: base.space[4],
            bottom: bottomOffset,
            gap: base.space[3],
          }}
        >
          {toasts.map((toast) => (
            <ToastCard key={toast.id} toast={toast} onClose={close} closeLabel={closeLabel} />
          ))}
        </View>
      </View>
    </ToastContext.Provider>
  )
}
