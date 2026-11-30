import { render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { beforeEach, describe, expect, it } from 'vitest'
import { Hallmark } from '../Hallmark/Hallmark'
import { ArgentProvider } from '../metal/ArgentProvider'
import { Plate } from '../Plate/Plate'
import { Salver } from './Salver'
import { step, toPath, type Point } from './geometry'

beforeEach(() => {
  // jsdom has no SVG geometry.
  Object.assign(SVGElement.prototype, {
    getTotalLength: () => 100,
    getPointAtLength: (x: number) => ({ x, y: 0 }),
  })
})

const tree = (
  <ArgentProvider metal="gold" maker="RW">
    <Salver label="Tray">
      <Plate label="Base" size="2x1">
        <Hallmark />
      </Plate>
      <Plate label="Contrast" tone="contrast" status="error" />
    </Salver>
  </ArgentProvider>
)

describe('Salver', () => {
  it('gives each plate its metal, its control metal and a matching theme', () => {
    render(tree)
    expect(screen.getByRole('group', { name: 'Tray' })).toBeInTheDocument()
    const base = screen.getByRole('region', { name: 'Base' })
    expect(base).toHaveAttribute('data-argent-metal', 'gold')
    expect(base).toHaveAttribute('data-argent-control', 'oxidised')
    expect(base).toHaveAttribute('data-theme', 'light')
    const contrast = screen.getByRole('region', { name: 'Contrast' })
    expect(contrast).toHaveAttribute('data-argent-metal', 'oxidised')
    expect(contrast).toHaveAttribute('data-argent-control', 'gold')
    expect(contrast).toHaveAttribute('data-theme', 'dark')
    expect(contrast).toHaveAttribute('data-status', 'error')
    expect(screen.getByRole('img')).toHaveAccessibleName('RW, gold, 750')
  })

  it('renders on the server', () => {
    expect(renderToString(tree)).toContain('argent-salver')
  })

  it('cleans up when removed', () => {
    const { unmount } = render(tree)
    expect(() => unmount()).not.toThrow()
  })
})

describe('ring', () => {
  it('moves towards its goal and settles', () => {
    const points: Point[] = [
      [0, 0],
      [10, 0],
    ]
    const goal: Point[] = [
      [100, 0],
      [110, 0],
    ]
    expect(step(points, goal)).toBe(100)
    for (let i = 0; i < 200; i++) step(points, goal)
    expect(step(points, goal)).toBeLessThan(0.4)
    expect(toPath(points)).toMatch(/^M.*Z$/)
  })
})
