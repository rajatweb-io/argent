import { outlinePath, type Corners, type Metal } from '@rajatweb/argent-core'
import { useId } from 'react'
import Svg, {
  Defs,
  Line,
  LinearGradient,
  Path,
  Pattern,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg'
import { metalShades } from './surface'

type PlateArtProps = {
  width: number
  height: number
  metal: Metal
  corners: Corners
  cornerSize: number
  brushed: boolean
  texture: number
  /** Position in the salver, so the shine runs on from plate to plate. */
  x: number
  y: number
  status: 'idle' | 'done' | 'error'
}

const STATUS = { error: '#ff5247', done: '#5fe39b' }

/** The parts of a plate that plain views cannot draw: cut corners, brushed lines and hatching. */
export function PlateArt(props: PlateArtProps) {
  const { width, height, metal, corners, cornerSize, brushed, texture, x, y, status } = props
  const id = useId().replace(/[^\w]/g, '')
  const { hi, mid, lo, edge } = metalShades(metal)
  const cut = corners === 'chamfer' || corners === 'scoop'
  const size = corners === 'square' ? Math.min(4, cornerSize) : cornerSize
  const d = outlinePath(0.75, 0.75, width - 1.5, height - 1.5, size, corners)
  const tint = status === 'idle' ? null : STATUS[status]

  return (
    <Svg
      pointerEvents="none"
      width={width}
      height={height}
      style={{ position: 'absolute', left: 0, top: 0 }}
    >
      <Defs>
        <LinearGradient id={`face${id}`} x1="0" y1="0" x2="0.25" y2="1">
          <Stop offset="0" stopColor={hi} />
          <Stop offset="0.55" stopColor={mid} />
          <Stop offset="1" stopColor={lo} />
        </LinearGradient>
        <RadialGradient
          id={`shine${id}`}
          gradientUnits="userSpaceOnUse"
          cx={20 - x}
          cy={8 - y}
          r={420}
          fx={20 - x}
          fy={8 - y}
        >
          <Stop offset="0" stopColor="#ffffff" stopOpacity={metal === 'oxidised' ? 0.07 : 0.42} />
          <Stop offset="0.7" stopColor="#ffffff" stopOpacity={0} />
        </RadialGradient>
        <Pattern id={`brush${id}`} patternUnits="userSpaceOnUse" width={4} height={4}>
          <Rect x={0} width={1} height={4} fill="#000000" fillOpacity={texture * 0.08} />
          <Rect x={1} width={1} height={4} fill="#ffffff" fillOpacity={texture * 0.12} />
        </Pattern>
        <Pattern id={`hatch${id}`} patternUnits="userSpaceOnUse" width={8} height={8}>
          {status === 'done' ? (
            <Path d="M-2 -2L10 10M-2 6L2 10M6 -2L10 2" stroke="#2fae6b" strokeWidth={1} />
          ) : (
            <Line x1={0.5} y1={0} x2={0.5} y2={8} stroke="#ff5247" strokeWidth={1} />
          )}
        </Pattern>
      </Defs>
      {cut && <Path d={d} fill={`url(#face${id})`} />}
      {cut && <Path d={d} fill={`url(#shine${id})`} />}
      {brushed && <Path d={d} fill={`url(#brush${id})`} />}
      {tint && <Path d={d} fill={`url(#hatch${id})`} fillOpacity={0.35} />}
      {cut && <Path d={d} fill="none" stroke={tint ?? `${edge}99`} strokeWidth={tint ? 2 : 1} />}
    </Svg>
  )
}
