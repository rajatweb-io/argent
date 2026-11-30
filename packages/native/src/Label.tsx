import type { ReactNode } from 'react'
import { Text, type TextProps } from 'react-native'
import { useTheme } from './theme'

/** Text in the theme's font and primary colour. */
export function Label({ style, ...rest }: TextProps & { children?: ReactNode }) {
  const { color, fontFamily } = useTheme()
  return <Text {...rest} style={[{ color: color.text.primary, fontFamily, fontSize: 16 }, style]} />
}
