import type { Finish, Metal } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'

export function metalShades(metal: Metal) {
  return base.color.metal[metal]
}

/** A raised control, lit from the top left. */
export function controlSurface(metal: Metal | 'enamel', pressed = false) {
  const { hi, mid, lo, edge } = metal === 'enamel' ? enamel : metalShades(metal)
  return {
    backgroundImage: pressed
      ? `linear-gradient(135deg, ${lo}, ${mid} 45%, ${hi})`
      : `linear-gradient(315deg, ${lo}, ${mid} 55%, ${hi})`,
    backgroundColor: mid,
    borderWidth: 1,
    borderColor: edge,
    boxShadow: pressed
      ? `inset 2px 2px 5px rgba(0, 0, 0, 0.45), ${goldEdge}`
      : 'inset 1px 1px 0px rgba(255, 255, 255, 0.45), 2px 3px 7px rgba(0, 0, 0, 0.4)',
  }
}

/** The gold edge: you are here. */
export const goldEdge = `0px 0px 0px 1.5px ${base.color.ring.edge}, 0px 0px 7px 2px ${base.color.ring.glow}99`

/** Red enamel over the metal. */
export const enamel = {
  hi: '#d9453c',
  mid: '#b3261e',
  lo: '#8a140e',
  edge: '#5a0a06',
  on: '#ffffff',
}

export const wellSurface = {
  backgroundColor: 'rgba(0, 0, 0, 0.22)',
  boxShadow: 'inset 2px 2px 5px rgba(0, 0, 0, 0.45), inset -1px -1px 0px rgba(255, 255, 255, 0.25)',
}

type PlateSurfaceInput = {
  metal: Metal
  finish: Finish
  texture: number
  patina: number
  /** Where the plate sits in its salver, so the shine runs on from plate to plate. */
  x: number
  y: number
}

const alpha = (value: number) => Number(value.toFixed(3))

/** A flat piece of the one sheet. The light rests at the salver's top left. */
export function plateSurface({ metal, finish, texture, patina, x, y }: PlateSurfaceInput) {
  const { hi, mid, lo } = metalShades(metal)
  const at = `${Math.round(20 - x)}px ${Math.round(8 - y)}px`
  const layers: string[] = []
  if (finish === 'mirror') {
    const light = `rgba(255, 255, 255, ${alpha(texture * 0.12)})`
    const dark = `rgba(0, 0, 0, ${alpha(texture * 0.08)})`
    layers.push(
      `radial-gradient(circle 1000px at ${at}, rgba(255, 255, 255, 0) 0%, ${light} 9%, ${dark} 15%, rgba(255, 255, 255, 0) 25%, ${light} 34%, ${dark} 40%, rgba(255, 255, 255, 0) 50%)`,
    )
  }
  if (finish === 'brushed') {
    // React Native has no repeating gradients, so brushing is a soft band instead of lines.
    const light = `rgba(255, 255, 255, ${alpha(texture * 0.12)})`
    layers.push(
      `linear-gradient(100deg, rgba(255, 255, 255, 0) 0%, ${light} 30%, rgba(255, 255, 255, 0) 45%, ${light} 70%, rgba(255, 255, 255, 0) 100%)`,
    )
  }
  if (patina > 0 && metal !== 'oxidised') {
    layers.push(
      `radial-gradient(circle farthest-corner at 50% 42%, rgba(30, 24, 18, 0) 45%, rgba(30, 24, 18, ${alpha(patina * 0.12)}) 100%)`,
    )
  }
  layers.push(`radial-gradient(circle 1000px at ${at}, ${hi} 0%, ${mid} 38%, ${lo} 100%)`)
  return { backgroundImage: layers.join(', '), backgroundColor: mid }
}
