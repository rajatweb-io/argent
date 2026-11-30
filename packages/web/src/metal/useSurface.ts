import { controlMetal, plateMetal, plateTheme, type PlateTone } from '@rajatweb/argent-core'
import type { CSSProperties } from 'react'
import { useMetal } from './ArgentProvider'

/**
 * Attributes that turn an element into a piece of metal. Popups render outside the
 * ArgentProvider in the page, so everything they need is set here.
 */
export function useSurface(tone: PlateTone) {
  const settings = useMetal()
  const metal = plateMetal(tone, settings)
  return {
    'data-argent-metal': metal,
    'data-argent-control': controlMetal(metal, settings.metal),
    'data-argent-base': settings.metal,
    'data-argent-finish': settings.finish,
    'data-theme': plateTheme(metal),
    style: {
      '--argent-texture': settings.texture,
      '--argent-patina': settings.patina,
    } as CSSProperties,
  }
}
