import { base, themes } from '@rajatweb/tokens/native'
import { describe, expect, it } from 'vitest'
import { glowButtonStyles, type GlowButtonStyleInput } from '../src/GlowButton/styles'

const styles = (input: Partial<GlowButtonStyleInput> = {}) =>
  glowButtonStyles({
    theme: themes.dark,
    variant: 'solid',
    size: 'md',
    pressed: false,
    disabled: false,
    fullWidth: false,
    metal: 'sterling',
    ...input,
  })

describe('GlowButton styles', () => {
  it('is struck from the control metal', () => {
    for (const metal of ['sterling', 'gold', 'oxidised'] as const) {
      const { surface, label, glow } = styles({ metal })
      expect(surface.backgroundColor).toBe(base.color.metal[metal].mid)
      expect(label.color).toBe(base.color.metal[metal].on)
      expect(glow.boxShadow).toContain(base.color.ring.edge)
    }
  })

  it('reaches the minimum touch target at every size', () => {
    for (const size of ['sm', 'md', 'lg'] as const) {
      const { surface, hitSlop } = styles({ size })
      expect(surface.minHeight + hitSlop * 2).toBeGreaterThanOrEqual(base.size.touch.min)
    }
  })

  it('shows pressed, disabled and full-width states', () => {
    expect(styles({ pressed: true }).surface).not.toEqual(styles().surface)
    expect(styles({ disabled: true }).root.opacity).toBe(0.5)
    expect(styles({ fullWidth: true }).root.alignSelf).toBe('stretch')
  })
})
