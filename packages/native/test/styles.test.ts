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
    ...input,
  })

describe('GlowButton styles', () => {
  it('uses the theme tokens', () => {
    for (const theme of [themes.dark, themes.light]) {
      const { surface, label, glow } = styles({ theme })
      expect(surface.backgroundColor).toBe(theme.color.accent.solid)
      expect(label.color).toBe(theme.color.accent.on)
      expect(glow.boxShadow).toBe(theme.shadow.glow)
    }
  })

  it('reaches the minimum touch target at every size', () => {
    for (const size of ['sm', 'md', 'lg'] as const) {
      const { surface, hitSlop } = styles({ size })
      expect(surface.minHeight + hitSlop * 2).toBeGreaterThanOrEqual(base.size.touch.min)
    }
  })

  it('shows pressed, disabled and full-width states', () => {
    expect(styles({ pressed: true }).surface.backgroundColor).toBe(themes.dark.color.accent.active)
    expect(styles({ disabled: true }).root.opacity).toBe(0.5)
    expect(styles({ fullWidth: true }).root.alignSelf).toBe('stretch')
  })
})
