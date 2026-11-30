import type { PlateSize, SalverContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import {
  Children,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react'
import { Animated, Easing, View, type StyleProp, type ViewStyle } from 'react-native'
import { useMetal } from '../metal/context'
import type { PlateProps } from '../Plate/Plate'
import { PlateSlotContext } from '../Plate/slot'
import { useReducedMotion } from '../useReducedMotion'
import { layoutPlates, type PlateBox } from './layout'

export type SalverProps = SalverContract & {
  /** Plates, as direct children. */
  children: ReactNode
  style?: StyleProp<ViewStyle>
}

/** Boxes keep their identity until the layout changes, so the ring only moves when it should. */
function usePlateLayout(sizes: string, width: number, groove: number, rowHeight: number) {
  return useMemo(
    () =>
      layoutPlates({
        sizes: sizes ? (sizes.split(',') as PlateSize[]) : [],
        width,
        groove,
        rowHeight,
      }),
    [sizes, width, groove, rowHeight],
  )
}

/** A tray of plates cut from one sheet of metal. */
export function Salver({ label, rowHeight = 200, children, style }: SalverProps) {
  const { groove, cornerSize } = useMetal()
  const reducedMotion = useReducedMotion()
  const [width, setWidth] = useState(0)
  const [active, setActive] = useState<number | null>(null)
  const plates = Children.toArray(children).filter((child): child is ReactElement<PlateProps> =>
    isValidElement(child),
  )
  const { boxes, height } = usePlateLayout(
    plates.map((plate) => plate.props.size ?? '1x1').join(),
    width,
    groove,
    rowHeight,
  )
  const box = active === null ? undefined : boxes[active]

  return (
    <View
      accessibilityLabel={label}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      style={[
        {
          height,
          borderRadius: cornerSize + 12,
          backgroundColor: base.color.tray,
          boxShadow: 'inset 0px 2px 8px #000000, 0px 1px 0px rgba(255, 255, 255, 0.2)',
        },
        style,
      ]}
    >
      <Ring box={box} still={reducedMotion} />
      {width > 0 &&
        plates.map((plate, index) => (
          <PlateSlotContext.Provider
            key={plate.key ?? index}
            value={{ box: boxes[index]!, onActive: () => setActive(index) }}
          >
            {plate}
          </PlateSlotContext.Provider>
        ))}
    </View>
  )
}

/** Sits behind the plates and slides to the one last touched or focused. */
function Ring({ box, still }: { box?: PlateBox; still: boolean }) {
  const { cornerSize } = useMetal()
  const [progress] = useState(() => new Animated.Value(1))
  const last = useRef<PlateBox | undefined>(undefined)
  const [trip, setTrip] = useState<{ from: PlateBox; to: PlateBox } | null>(null)

  useEffect(() => {
    if (!box) return
    const from = last.current ?? box
    last.current = box
    setTrip({ from, to: box })
    if (still || from === box) {
      progress.setValue(1)
      return
    }
    progress.setValue(0)
    const slide = Animated.timing(progress, {
      toValue: 1,
      duration: 340,
      easing: Easing.bezier(0.2, 0.8, 0.2, 1),
      useNativeDriver: false,
    })
    slide.start()
    return () => slide.stop()
  }, [box, progress, still])

  if (!trip) return null
  const between = (pick: (b: PlateBox) => number, grow: number) =>
    progress.interpolate({
      inputRange: [0, 1],
      outputRange: [pick(trip.from) + grow, pick(trip.to) + grow],
    })
  return (
    <Animated.View
      pointerEvents="none"
      testID="argent-ring"
      style={{
        position: 'absolute',
        left: between((b) => b.x, -2),
        top: between((b) => b.y, -2),
        width: between((b) => b.width, 4),
        height: between((b) => b.height, 4),
        borderWidth: 2,
        borderRadius: cornerSize + 2,
        borderColor: base.color.ring.edge,
        boxShadow: `0px 0px 5px 1px ${base.color.ring.glow}99`,
      }}
    />
  )
}
