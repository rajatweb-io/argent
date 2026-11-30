import type { DialogContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import type { ReactNode } from 'react'
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from 'react-native'
import { Label } from '../Label'
import { useTheme } from '../theme'
import { withHandler, type TriggerElement } from '../trigger'
import { useControllable } from '../useControllable'

export type DialogProps = DialogContract & {
  /** Element that opens the dialog. Leave out when you control `open`. */
  trigger?: TriggerElement
  children?: ReactNode
  /** Actions, shown at the bottom. */
  footer?: ReactNode
}

export function Dialog({
  title,
  description,
  closeLabel = 'Close',
  trigger,
  children,
  footer,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
}: DialogProps) {
  const { color, shadow } = useTheme()
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)
  const close = () => setOpen(false)

  return (
    <>
      {trigger && withHandler(trigger, 'onPress', () => setOpen(true))}
      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1, justifyContent: 'center', padding: base.space[4] }}
        >
          <Pressable
            accessible={false}
            onPress={close}
            style={{ position: 'absolute', inset: 0, backgroundColor: color.overlay }}
          />
          <View
            accessibilityViewIsModal
            role="dialog"
            onAccessibilityEscape={close}
            style={{
              alignSelf: 'center',
              width: '100%',
              maxWidth: 512,
              maxHeight: '85%',
              padding: base.space[6],
              gap: base.space[4],
              borderWidth: base.border.thin,
              borderColor: color.border.subtle,
              borderRadius: base.radius.xl,
              backgroundColor: color.bg.raised,
              boxShadow: shadow.lg,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: base.space[3] }}>
              <Label
                accessibilityRole="header"
                style={{
                  flex: 1,
                  fontSize: base.font.size.xl,
                  fontWeight: base.font.weight.bold,
                }}
              >
                {title}
              </Label>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={closeLabel}
                hitSlop={6}
                onPress={close}
                style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}
              >
                <Label style={{ fontSize: 22, lineHeight: 26, color: color.text.secondary }}>
                  ×
                </Label>
              </Pressable>
            </View>
            {description ? (
              <Label style={{ color: color.text.secondary }}>{description}</Label>
            ) : null}
            {children ? (
              <ScrollView style={{ flexGrow: 0 }} keyboardShouldPersistTaps="handled">
                {children}
              </ScrollView>
            ) : null}
            {footer ? (
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  justifyContent: 'flex-end',
                  gap: base.space[3],
                }}
              >
                {footer}
              </View>
            ) : null}
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  )
}
