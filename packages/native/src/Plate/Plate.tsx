import { plateMetal, type PlateContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { useContext, useState, type ReactNode } from 'react'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { useMetal } from '../metal/context'
import { SurfaceProvider, surfaceStyle } from '../metal/MetalSurface'
import { PlateArt } from '../metal/PlateArt'
import { PlateSizeContext } from './size'
import { PlateSlotContext } from './slot'

export type PlateProps = PlateContract & {
  children?: ReactNode
  style?: StyleProp<ViewStyle>
}

const EDGE = { error: '#ff5247', done: '#5fe39b' }

/** One tile of a Salver. Everything inside takes colours that suit its metal. */
export function Plate({ label, tone = 'base', status = 'idle', children, style }: PlateProps) {
  const settings = useMetal()
  const slot = useContext(PlateSlotContext)
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)
  const { corners, cornerSize, finish, texture } = settings
  const metal = plateMetal(tone, settings)
  const tint = status === 'idle' ? null : EDGE[status]
  const cut = corners === 'chamfer' || corners === 'scoop'
  const brushed = finish === 'brushed'
  const inset = corners === 'scoop' ? cornerSize * 0.5 : cut ? cornerSize * 0.2 : 0
  const x = slot?.box.x ?? 0
  const y = slot?.box.y ?? 0

  return (
    <View
      accessibilityLabel={label}
      onTouchStart={slot?.onActive}
      onFocus={slot?.onActive}
      onLayout={({ nativeEvent: { layout } }) =>
        setSize({ width: layout.width, height: layout.height })
      }
      style={[
        slot && {
          position: 'absolute',
          left: x,
          top: y,
          width: slot.box.width,
          height: slot.box.height,
        },
        // Drawn lines replace the sheen that plain views use for brushing.
        surfaceStyle(metal, brushed ? { ...settings, finish: 'satin' } : settings, x, y),
        {
          overflow: 'hidden',
          gap: base.space[2],
          borderRadius: corners === 'square' ? Math.min(4, cornerSize) : cornerSize,
          boxShadow: tint
            ? `inset 0px 0px 60px -20px ${tint}`
            : `inset 0px 1px 0px rgba(255, 255, 255, ${metal === 'oxidised' ? 0.06 : 0.5})`,
        },
        { padding: 20 + inset },
        tint && { borderWidth: 2, borderColor: tint },
        cut && {
          borderWidth: 0,
          borderRadius: 0,
          backgroundColor: 'transparent',
          backgroundImage: 'none',
          boxShadow: 'none',
        },
        style,
      ]}
    >
      {size && (cut || brushed || tint) && (
        <PlateArt
          width={size.width}
          height={size.height}
          metal={metal}
          corners={corners}
          cornerSize={cornerSize}
          brushed={brushed}
          texture={texture}
          x={x}
          y={y}
          status={status}
        />
      )}
      <PlateSizeContext.Provider value={size}>
        <SurfaceProvider metal={metal}>{children}</SurfaceProvider>
      </PlateSizeContext.Provider>
    </View>
  )
}
