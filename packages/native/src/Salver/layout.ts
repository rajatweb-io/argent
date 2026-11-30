import type { PlateSize } from '@rajatweb/argent-core'
import { plateSpan } from '@rajatweb/argent-core'

export type PlateBox = { x: number; y: number; width: number; height: number }

type LayoutInput = {
  sizes: readonly PlateSize[]
  width: number
  groove: number
  rowHeight: number
}

/** Phones get two columns and tablets four. Fills gaps in order, like a dense CSS grid. */
export function layoutPlates({ sizes, width, groove, rowHeight }: LayoutInput) {
  const columns = width >= 700 ? 4 : 2
  const cell = Math.max(0, (width - groove * (columns + 1)) / columns)
  const taken: boolean[][] = []
  const free = (row: number, column: number, rows: number, span: number) => {
    for (let r = row; r < row + rows; r++) {
      for (let c = column; c < column + span; c++) if (taken[r]?.[c]) return false
    }
    return true
  }

  let total = 0
  const boxes = sizes.map((size): PlateBox => {
    const { columns: span, rows } = plateSpan(size)
    for (let row = 0; ; row++) {
      for (let column = 0; column + span <= columns; column++) {
        if (!free(row, column, rows, span)) continue
        for (let r = row; r < row + rows; r++) {
          const line = (taken[r] ??= [])
          for (let c = column; c < column + span; c++) line[c] = true
        }
        total = Math.max(total, row + rows)
        return {
          x: groove + column * (cell + groove),
          y: groove + row * (rowHeight + groove),
          width: span * cell + (span - 1) * groove,
          height: rows * rowHeight + (rows - 1) * groove,
        }
      }
    }
  })
  return { boxes, height: groove + total * (rowHeight + groove) }
}
