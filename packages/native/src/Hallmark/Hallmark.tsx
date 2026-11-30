import { FINENESS } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import Svg, { Circle, Path } from 'react-native-svg'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Label } from '../Label'
import { useMetal } from '../metal/context'
import { useTheme } from '../theme'

export type HallmarkProps = { style?: StyleProp<ViewStyle> }

const SHAPES: ViewStyle[] = [
  { borderRadius: 13 },
  {
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
  },
  { borderRadius: 4 },
]

function Mark({ children }: { children: string }) {
  return <Label style={{ fontSize: 13, fontWeight: base.font.weight.bold }}>{children}</Label>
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
          style={[
            {
              minWidth: 30,
              height: 26,
              paddingHorizontal: base.space[2],
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.16)',
              boxShadow: 'inset 1px 1px 2px rgba(0, 0, 0, 0.55)',
            },
            SHAPES[index],
          ]}
        >
          {mark}
        </View>
      ))}
    </View>
  )
}
