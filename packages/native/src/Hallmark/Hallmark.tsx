import { FINENESS } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import Svg, { Circle, Path } from 'react-native-svg'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Label } from '../Label'
import { useMetal } from '../metal/context'
import { useTheme } from '../theme'

export type HallmarkProps = { style?: StyleProp<ViewStyle> }

function Mark({ children }: { children: string }) {
  return <Label style={{ fontSize: 13, fontWeight: base.font.weight.medium }}>{children}</Label>
}

/**
 * Maker's initials, the alchemists' sign for the metal and its fineness, all from
 * the ArgentProvider. Decorative: it is not an assay mark.
 */
export function Hallmark({ style }: HallmarkProps) {
  const { maker, metal } = useMetal()
  const gold = metal === 'gold'
  const on = useTheme().color.text.primary
  const marks = [
    <Mark key="maker">{maker}</Mark>,
    <Svg key="sign" width={14} height={14} viewBox="0 0 16 16">
      {gold ? (
        <>
          <Circle cx={8} cy={8} r={6} fill="none" stroke={on} strokeWidth={1.8} />
          <Circle cx={8} cy={8} r={1.8} fill={on} />
        </>
      ) : (
        <Path d="M11 1.2a7 7 0 1 0 0 13.6A5.6 5.6 0 0 1 11 1.2z" fill={on} />
      )}
    </Svg>,
    <Mark key="fineness">{String(FINENESS[metal])}</Mark>,
  ]
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${maker}, ${gold ? 'gold' : 'silver'}, ${FINENESS[metal]}`}
      style={[{ flexDirection: 'row', gap: 6 }, style]}
    >
      {marks.map((mark, index) => (
        <View
          key={index}
          style={{
            minWidth: 30,
            height: 24,
            paddingHorizontal: base.space[2],
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: `${on}66`,
            borderRadius: 7,
          }}
        >
          {mark}
        </View>
      ))}
    </View>
  )
}
