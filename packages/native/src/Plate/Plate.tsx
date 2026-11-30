import { plateMetal, plateTheme, type PlateContract } from '@rajatweb/argent-core'
import { base, themes } from '@rajatweb/tokens/native'
import { useContext, useMemo, type ReactNode } from 'react'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { PlateMetalContext, useMetal } from '../metal/context'
import { metalShades, plateSurface } from '../metal/surface'
import { ThemeContext, useTheme, type ArgentTheme } from '../theme'
import { PlateSlotContext } from './slot'

export type PlateProps = PlateContract & {
  children?: ReactNode
  style?: StyleProp<ViewStyle>
}

// Theme status colours are tuned for page backgrounds, so darken or lighten them for metal.
const STATUS = {
  light: { success: '#0b4426', warning: '#4a3000', danger: '#6a0c0c', info: '#0a3a63' },
  dark: { success: '#b6f5d3', warning: '#ffe9a8', danger: '#ffd6d6', info: '#cdeaff' },
}

const EDGE = { error: '#ff5247', done: '#5fe39b' }

/** One tile of a Salver. Everything inside takes colours that suit its metal. */
export function Plate({ label, tone = 'base', status = 'idle', children, style }: PlateProps) {
  const settings = useMetal()
  const slot = useContext(PlateSlotContext)
  const { fontFamily } = useTheme()
  const metal = plateMetal(tone, settings)
  const { on, edge } = metalShades(metal)
  const radius =
    settings.corners === 'square' ? Math.min(4, settings.cornerSize) : settings.cornerSize

  const theme = useMemo((): ArgentTheme => {
    const name = plateTheme(metal)
    const { color, shadow } = themes[name]
    return {
      name,
      fontFamily,
      shadow,
      color: {
        ...color,
        bg: {
          ...color.bg,
          surface: name === 'dark' ? 'rgba(0, 0, 0, 0.34)' : 'rgba(255, 255, 255, 0.26)',
        },
        text: { ...color.text, primary: on, secondary: on, muted: on },
        accent: { ...color.accent, text: on, soft: `${on}24` },
        border: { ...color.border, control: `${on}b8`, subtle: `${on}4d` },
        status: { ...color.status, ...STATUS[name] },
      },
    }
  }, [metal, on, fontFamily])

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
        {
          overflow: 'hidden',
          padding: 16,
          gap: base.space[2],
          borderRadius: radius,
          borderWidth: tint ? 2 : 1,
          borderColor: tint ?? edge,
        },
        plateSurface({
          metal,
          finish: settings.finish,
          texture: settings.texture,
          patina: settings.patina,
          x: slot?.box.x ?? 0,
          y: slot?.box.y ?? 0,
        }),
        {
          boxShadow: tint
            ? `inset 0px 0px 12px ${tint}99, inset 0px 10px 40px -6px ${tint}99`
            : 'inset 1px 1px 0px rgba(255, 255, 255, 0.4)',
        },
        style,
      ]}
    >
      <PlateMetalContext.Provider value={metal}>
        <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
      </PlateMetalContext.Provider>
    </View>
  )
}
