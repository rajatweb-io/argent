import { clampProgress, outlinePath, type TimerRingContract } from '@rajatweb/argent-core'
import { useContext } from 'react'
import { View } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { useMetal } from '../metal/context'
import { PlateSizeContext } from '../Plate/size'
import { useTheme } from '../theme'
import { perimeter } from './perimeter'

export type TimerRingProps = TimerRingContract

const INSET = 8

/** A line that runs round the inside of a Plate and empties as `value` falls. */
export function TimerRing({ label, value, valueText, running = true }: TimerRingProps) {
  const { corners, cornerSize } = useMetal()
  const { name } = useTheme()
  const plate = useContext(PlateSizeContext)
  const left = clampProgress(value)
  const size = Math.max(2, cornerSize - (corners === 'scoop' ? 0 : INSET))
  const width = plate ? plate.width - 2 * INSET : 0
  const height = plate ? plate.height - 2 * INSET : 0
  const length = perimeter(width, height, size, corners)

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(left * 100), text: valueText }}
      pointerEvents="none"
      style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }}
    >
      {plate && running && (
        <Svg width={plate.width} height={plate.height}>
          <Path
            d={outlinePath(INSET, INSET, width, height, size, corners)}
            fill="none"
            stroke={name === 'dark' ? '#6cc4ff' : '#0f5fb8'}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={[left * length, length * 2]}
          />
        </Svg>
      )}
    </View>
  )
}
