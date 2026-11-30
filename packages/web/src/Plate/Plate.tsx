import { plateSpan, type PlateContract } from '@rajatweb/argent-core'
import type { ComponentProps, CSSProperties } from 'react'
import { cx } from '../cx'
import { useMetal } from '../metal/ArgentProvider'
import { useSurface } from '../metal/useSurface'

export type PlateProps = PlateContract & Omit<ComponentProps<'section'>, 'aria-label'>

/** One tile of a Salver. Everything inside takes colours that suit its metal. */
export function Plate({
  label,
  size = '1x1',
  tone = 'base',
  status = 'idle',
  className,
  style,
  children,
  ...rest
}: PlateProps) {
  const settings = useMetal()
  const surface = useSurface(tone)
  const { columns, rows } = plateSpan(size)
  const cut = settings.corners === 'chamfer' || settings.corners === 'scoop'
  const inset =
    settings.corners === 'scoop' ? settings.cornerSize * 0.5 : cut ? settings.cornerSize * 0.2 : 0
  return (
    <section
      {...rest}
      {...surface}
      aria-label={label}
      className={cx('argent-surface argent-plate', className)}
      data-argent-plate=""
      data-status={status}
      data-columns={columns}
      data-cut={cut || undefined}
      style={
        {
          ...surface.style,
          '--argent-columns': columns,
          '--argent-rows': rows,
          '--argent-radius': `${settings.corners === 'square' ? Math.min(4, settings.cornerSize) : settings.cornerSize}px`,
          '--argent-pad': `${22 + inset}px`,
          ...style,
        } as CSSProperties
      }
    >
      <svg className="argent-plate__edge" data-argent-edge="" aria-hidden="true">
        <path />
      </svg>
      {children}
    </section>
  )
}
