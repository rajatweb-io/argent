export type Anchor = { x: number; y: number; width: number; height: number }

export type Box = { width: number; height: number }

/** Puts a box beside its anchor, flipping when there is no room and staying on screen. */
export function place(
  anchor: Anchor,
  box: Box,
  window: Box,
  prefer: 'top' | 'bottom',
  gap = 8,
  margin = 16,
) {
  const above = anchor.y - gap - box.height
  const below = anchor.y + anchor.height + gap
  const fitsAbove = above >= margin
  const fitsBelow = below + box.height <= window.height - margin
  const top =
    prefer === 'top'
      ? fitsAbove || !fitsBelow
        ? above
        : below
      : fitsBelow || !fitsAbove
        ? below
        : above
  const left = anchor.x + anchor.width / 2 - box.width / 2
  return {
    top: Math.max(margin, Math.min(top, window.height - margin - box.height)),
    left: Math.max(margin, Math.min(left, window.width - margin - box.width)),
  }
}
