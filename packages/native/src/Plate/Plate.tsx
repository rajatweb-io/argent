import { plateMetal, type PlateContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { useContext, type ReactNode } from 'react'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { useMetal } from '../metal/context'
import { SurfaceProvider, surfaceStyle } from '../metal/MetalSurface'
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
  const metal = plateMetal(tone, settings)
  const tint = status === 'idle' ? null : EDGE[status]
  return (
    <View
      accessibilityLabel={label}
      onTouchStart={slot?.onActive}
      onFocus={slot?.onActive}
      style={[
        slot && {
          position: 'absolute',
          left: slot.box.x,
          top: slot.box.y,
          width: slot.box.width,
          height: slot.box.height,
        },
        surfaceStyle(metal, settings, slot?.box.x, slot?.box.y),
        {
          overflow: 'hidden',
          padding: 16,
          gap: base.space[2],
          borderRadius:
            settings.corners === 'square' ? Math.min(4, settings.cornerSize) : settings.cornerSize,
          boxShadow: tint
            ? `inset 0px 0px 12px ${tint}99, inset 0px 10px 40px -6px ${tint}99`
            : 'inset 1px 1px 0px rgba(255, 255, 255, 0.4)',
        },
        tint && { borderWidth: 2, borderColor: tint },
        style,
      ]}
    >
      <SurfaceProvider metal={metal}>{children}</SurfaceProvider>
    </View>
  )
}
