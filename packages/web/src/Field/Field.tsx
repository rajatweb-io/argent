import type { FieldContract } from '@rajatweb/argent-core'
import type { ReactNode } from 'react'
import { cx } from '../cx'

type FieldProps = Pick<FieldContract, 'label' | 'hint' | 'error' | 'required'> & {
  id: string
  className?: string
  children: ReactNode
}

/** Attributes that tie a control to its hint and error text. */
export function describedBy(id: string, hint?: string, error?: string) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  return { 'aria-describedby': ids || undefined, 'aria-invalid': error ? true : undefined }
}

export function FieldNotes({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return (
    <>
      {hint && (
        <p id={`${id}-hint`} className="argent-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="argent-field__error">
          {error}
        </p>
      )}
    </>
  )
}

export function Field({ id, label, hint, error, required, className, children }: FieldProps) {
  return (
    <div className={cx('argent-field', className)}>
      <label htmlFor={id} className="argent-field__label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      <FieldNotes id={id} hint={hint} error={error} />
    </div>
  )
}
