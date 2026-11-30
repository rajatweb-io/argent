import type { Finish, Metal } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'

export function metalShades(metal: Metal) {
  return base.color.metal[metal]
}

/** A raised control. Pressing it shows the gold edge. */
export function controlSurface(metal: Metal | 'danger', pressed = false) {
  const { hi, mid, edge } = metal === 'danger' ? danger : metalShades(metal)
  return {
    backgroundImage: `linear-gradient(180deg, ${hi}, ${mid})`,
    backgroundColor: mid,
    borderWidth: 1,
    borderColor: `${edge}73`,
    boxShadow: pressed
      ? goldEdge
      : 'inset 0px 1px 0px rgba(255, 255, 255, 0.18), 0px 1px 2px rgba(0, 0, 0, 0.14)',
  }
}

/** The gold edge: you are here. */
export const goldEdge = `0px 0px 0px 1.5px ${base.color.ring.edge}, 0px 0px 7px 2px ${base.color.ring.glow}99`

export const danger = {
  hi: '#d4372c',
  mid: '#cc3026',
  lo: '#cc3026',
  edge: '#cc3026',
  on: '#ffffff',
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
  // The shine rests at the salver's top left and runs on from plate to plate.
  const shine = metal === 'oxidised' ? 0.07 : 0.42
  layers.push(
    `radial-gradient(circle 420px at ${at}, rgba(255, 255, 255, ${shine}) 0%, rgba(255, 255, 255, 0) 70%)`,
    `linear-gradient(165deg, ${hi} 0%, ${mid} 55%, ${lo} 100%)`,
  )
  return { backgroundImage: layers.join(', '), backgroundColor: mid }
}
