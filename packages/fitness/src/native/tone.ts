import { useMetal, useTheme } from '@rajatweb/argent-native'
import { base } from '@rajatweb/tokens/native'
import type { MetricTone } from '../core'

/** Colour for a tone. `accent` is the provider's accent metal, so rose apps glow rose. */
export function useToneColor(tone: MetricTone): { solid: string; soft: string } {
  const { color } = useTheme()
  const { accent } = useMetal()
  if (tone === 'accent') {
    const solid = accent === 'none' ? color.accent.solid : base.color.metal[accent].mid
    return { solid, soft: `${solid}29` }
  }
  if (tone === 'neutral') return { solid: color.text.secondary, soft: color.accent.soft }
  return { solid: color.status[tone], soft: color.status[`${tone}Soft`] }
}
