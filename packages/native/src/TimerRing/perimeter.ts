import type { Corners } from '@rajatweb/argent-core'

/** Length of the path that outlinePath draws. */
export function perimeter(width: number, height: number, size: number, corners: Corners): number {
  const r = Math.max(
    0,
    Math.min(corners === 'square' ? Math.min(size, 4) : size, width / 2, height / 2),
  )
  const corner = corners === 'chamfer' ? Math.SQRT2 * r : (Math.PI / 2) * r
  return Math.max(0, 2 * (width + height - 4 * r) + 4 * corner)
}
