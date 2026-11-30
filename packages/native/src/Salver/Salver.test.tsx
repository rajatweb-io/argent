import { base } from '@rajatweb/tokens/native'
import { act, fireEvent, render, screen } from '@testing-library/react-native'
import { AccessibilityInfo } from 'react-native'
import {
  ArgentProvider,
  Button,
  Hallmark,
  Plate,
  Salver,
  TimerRing,
  type ArgentProviderProps,
} from '../index'
import { Label } from '../Label'

beforeEach(() => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true)
})
afterEach(() => jest.restoreAllMocks())

async function show(props: Partial<ArgentProviderProps> = {}) {
  await render(
    <ArgentProvider theme="dark" metal="gold" maker="RW" {...props}>
      <Salver label="Tray">
        <Plate label="Base" size="2x1">
          <Label>On gold</Label>
          <Button>Press</Button>
          <Hallmark />
        </Plate>
        <Plate label="Contrast" tone="contrast" status="error">
          <Label>On oxidised</Label>
        </Plate>
      </Salver>
    </ArgentProvider>,
  )
  await fireEvent(screen.getByLabelText('Tray'), 'layout', {
    nativeEvent: { layout: { width: 390 } },
  })
}

it('gives plates and their contents matching metals', async () => {
  await show()
  expect(screen.getByLabelText('Base')).toHaveStyle({ backgroundColor: base.color.metal.gold.mid })
  expect(screen.getByText('On gold')).toHaveStyle({ color: base.color.metal.gold.on })
  expect(screen.getByRole('button', { name: 'Press' })).toHaveStyle({
    backgroundColor: base.color.metal.oxidised.mid,
  })
  expect(screen.getByText('On oxidised')).toHaveStyle({ color: base.color.metal.oxidised.on })
  expect(screen.getByLabelText('Contrast')).toHaveStyle({ borderColor: '#ff5247' })
})

it('reads the hallmark as one image', async () => {
  await show()
  expect(screen.getByRole('image', { name: 'RW, gold, 750' })).toBeOnTheScreen()
})

it('moves the ring to the plate in use', async () => {
  await show()
  expect(screen.queryByTestId('argent-ring')).toBeNull()
  await act(async () => fireEvent(screen.getByLabelText('Contrast'), 'touchStart'))
  expect(screen.getByTestId('argent-ring')).toBeOnTheScreen()
})

it('uses the app metal for controls on a dark page', async () => {
  await render(
    <ArgentProvider theme="dark" metal="gold">
      <Button>Go</Button>
    </ArgentProvider>,
  )
  expect(screen.getByRole('button')).toHaveStyle({ backgroundColor: base.color.metal.gold.mid })
})

it.each(['scoop', 'chamfer'] as const)('draws %s plates and ring', async (corners) => {
  await show({ corners })
  await fireEvent(screen.getByLabelText('Contrast'), 'layout', {
    nativeEvent: { layout: { width: 180, height: 200 } },
  })
  expect(screen.getByLabelText('Contrast')).toHaveStyle({ backgroundColor: 'transparent' })
  await act(async () => fireEvent(screen.getByLabelText('Contrast'), 'touchStart'))
  expect(screen.getByTestId('argent-ring')).toBeOnTheScreen()
})

it('TimerRing announces what is left', async () => {
  await render(
    <ArgentProvider>
      <Plate label="Rest">
        <TimerRing label="Rest" value={0.4} valueText="8 seconds left" />
      </Plate>
    </ArgentProvider>,
  )
  expect(screen.getByRole('progressbar', { name: 'Rest' })).toHaveAccessibilityValue({
    now: 40,
    text: '8 seconds left',
  })
})
