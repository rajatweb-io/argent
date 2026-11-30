import { View } from 'react-native'

export function Chevron({ color, up = false }: { color: string; up?: boolean }) {
  return (
    <View
      style={{
        width: 8,
        height: 8,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: color,
        transform: [{ translateY: up ? 2 : -2 }, { rotate: up ? '225deg' : '45deg' }],
      }}
    />
  )
}
