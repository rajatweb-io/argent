import type { IconButtonContract } from '@rajatweb/argent-core'
import { Button, type ButtonProps } from '../Button/Button'

export type IconButtonProps = IconButtonContract & Omit<ButtonProps, 'fullWidth' | 'aria-label'>

export function IconButton({ label, loading = false, children, ...rest }: IconButtonProps) {
  return (
    <Button {...rest} loading={loading} aria-label={label} data-icon-only="">
      {!loading && children}
    </Button>
  )
}
