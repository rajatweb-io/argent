import { FINENESS } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Label } from '../Label'
import { useMetal } from '../metal/context'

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

/**
 * Maker's initials, the alchemists' sign for the metal and its fineness, all from
 * the ArgentProvider. Decorative: it is not an assay mark.
 */
export function Hallmark({ style }: HallmarkProps) {
  const { maker, metal } = useMetal()
  const gold = metal === 'gold'
  // The text signs for moon and sun, forced out of emoji style.
  const marks = [maker, gold ? '☉︎' : '☽︎', String(FINENESS[metal])]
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
          <Label style={{ fontSize: 13, fontWeight: base.font.weight.bold }}>{mark}</Label>
        </View>
      ))}
    </View>
  )
}
