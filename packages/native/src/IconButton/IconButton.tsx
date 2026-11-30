import type { IconButtonContract } from '@rajatweb/argent-core'
import type { ReactNode } from 'react'
import { ButtonBase, type ButtonProps } from '../Button/Button'
import { buttonColors } from '../Button/styles'
import { useControlMetal } from '../metal/context'
import { useTheme } from '../theme'

export type IconButtonProps = IconButtonContract &
  Omit<ButtonProps, 'children' | 'fullWidth' | 'accessibilityLabel'> & {
    /** The icon, or a function given the colour it should be drawn in. */
    children: ReactNode | ((color: string) => ReactNode)
  }

export function IconButton({ label, children, variant = 'solid', ...rest }: IconButtonProps) {
  const { color } = useTheme()
  const metal = useControlMetal()
  return (
    <ButtonBase {...rest} variant={variant} iconOnly accessibilityLabel={label}>
      {typeof children === 'function'
        ? children(buttonColors(color, variant, false, metal).text)
        : children}
    </ButtonBase>
  )
}
