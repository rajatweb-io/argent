import type { Size } from './common'

// Props that mean the same thing on web and React Native. Children, triggers and
// styling are typed per platform.

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'danger'

export type ButtonContract = {
  /** @default 'solid' */
  variant?: ButtonVariant
  /** @default 'md' */
  size?: Size
  /** Shows a spinner and ignores presses. */
  loading?: boolean
  disabled?: boolean
  /** Fills the width of its container. */
  fullWidth?: boolean
}

export type IconButtonContract = Omit<ButtonContract, 'fullWidth'> & {
  /** Accessible name, since the icon alone has none. */
  label: string
}

export type FieldContract = {
  label: string
  /** Help text under the field. */
  hint?: string
  /** Error text. Also marks the field invalid. */
  error?: string
  disabled?: boolean
  required?: boolean
}

export type InputContract = FieldContract & {
  /** @default 'md' */
  size?: Size
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
}

export type TextareaContract = Omit<InputContract, 'size'> & {
  /** Visible lines. @default 4 */
  rows?: number
}

export type CheckboxContract = {
  label: string
  hint?: string
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
}

export type SwitchContract = CheckboxContract

export type Option = { value: string; label: string; disabled?: boolean }

export type RadioGroupContract = FieldContract & {
  options: readonly Option[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export type SelectContract = RadioGroupContract & {
  /** @default 'md' */
  size?: Size
  placeholder?: string
}

export type OpenContract = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export type DialogContract = OpenContract & {
  title: string
  description?: string
  /** Name of the close button. @default 'Close' */
  closeLabel?: string
}

export type PopoverContract = OpenContract & {
  /** Accessible name of the popover. */
  label: string
}

export type TooltipContract = { content: string }

export type TabsContract = {
  /** Accessible name of the tab list. */
  label: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export type AccordionContract = {
  /** Let more than one section be open. @default false */
  multiple?: boolean
  /** Values of the open sections. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info'

export type BadgeContract = {
  /** @default 'neutral' */
  tone?: Tone
  /** @default 'soft' */
  variant?: 'soft' | 'solid'
}

export type ToastOptions = {
  title: string
  description?: string
  /** @default 'neutral' */
  tone?: Tone
  /** Milliseconds before it closes. 0 keeps it open. @default 5000 */
  duration?: number
  action?: { label: string; onAction: () => void }
}

export const TOAST_DURATION = 5000
