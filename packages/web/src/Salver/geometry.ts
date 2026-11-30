import { outlinePath, type Corners } from '@rajatweb/argent-core'

export type Point = [number, number]
export type Box = { x: number; y: number; width: number; height: number }

const POINTS = 180

/** Points along a plate's edge, so the ring can morph from one shape to another. */
export function samplePath(d: string): Point[] {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', d)
  const length = path.getTotalLength()
  return Array.from({ length: POINTS }, (_, i) => {
    const point = path.getPointAtLength((i / POINTS) * length)
    return [point.x, point.y]
  })
}

export function ringPath(box: Box, cornerSize: number, corners: Corners): string {
  const grow = corners === 'round' ? 1 : 0
  return outlinePath(
    box.x - 1,
    box.y - 1,
    box.width + 2,
    box.height + 2,
    cornerSize + grow,
    corners,
  )
}

export function toPath(points: Point[]): string {
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`
}

/** Moves points towards their goal and returns how far the furthest still has to go. */
export function step(points: Point[], goal: Point[]): number {
  let far = 0
  points.forEach((point, i) => {
    // Uneven speed lets the ring stretch as it travels.
    const speed = 0.09 + 0.17 * Math.abs(Math.sin((i / points.length) * Math.PI))
    for (const axis of [0, 1] as const) {
      const distance = goal[i]![axis] - point[axis]
      point[axis] += distance * speed
      far = Math.max(far, Math.abs(distance))
    }
  })
  return far
}
