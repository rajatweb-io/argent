import { ArgentProvider } from '@rajatweb/argent-native'
import { act, fireEvent, render, screen } from '@testing-library/react-native'
import type { ReactElement } from 'react'
import { AccessibilityInfo } from 'react-native'
import {
  MetricTile,
  NumberStepper,
  ProgressRing,
  SetLogger,
  SyncBadge,
  TrendChart,
  WeekStrip,
  RestTimer,
} from './index'

// render and fireEvent are async here: React 19 commits through act.
const show = (ui: ReactElement) => render(<ArgentProvider theme="dark">{ui}</ArgentProvider>)
const button = (name: string) => screen.getByRole('button', { name })
const press = (name: string) => fireEvent.press(button(name))

beforeEach(() => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true)
})
afterEach(() => {
  jest.restoreAllMocks()
  jest.useRealTimers()
})

describe('NumberStepper', () => {
  it('steps exactly and stops at the bounds', async () => {
    const onValueChange = jest.fn()
    await show(
      <NumberStepper
        label="Weight"
        defaultValue={20}
        step={2.5}
        min={20}
        max={25}
        unit="kg"
        onValueChange={onValueChange}
      />,
    )
    await press('Increase Weight')
    await press('Increase Weight')
    expect(onValueChange).toHaveBeenLastCalledWith(25)
    expect(button('Weight: 25 kg')).toBeTruthy()
    expect(button('Increase Weight')).toBeDisabled()
    await press('Decrease Weight')
    expect(button('Weight: 22.5 kg')).toBeTruthy()
  })

  it('repeats while held', async () => {
    const onValueChange = jest.fn()
    await show(<NumberStepper label="Reps" defaultValue={0} onValueChange={onValueChange} />)
    jest.useFakeTimers()
    await fireEvent(button('Increase Reps'), 'pressIn')
    await act(async () => {
      jest.advanceTimersByTime(400 + 100 * 3 + 10)
    })
    await fireEvent(button('Increase Reps'), 'pressOut')
    await press('Increase Reps')
    await act(async () => {
      jest.advanceTimersByTime(1000)
    })
    // One on press-in, repeats at 400, 500, 600 and 700 ms, and the release press is ignored.
    expect(onValueChange).toHaveBeenCalledTimes(5)
    expect(onValueChange).toHaveBeenLastCalledWith(5)
  })

  it('lets a typed value in, snapped to the step', async () => {
    const onValueChange = jest.fn()
    await show(
      <NumberStepper
        label="Weight"
        defaultValue={20}
        step={2.5}
        unit="kg"
        onValueChange={onValueChange}
      />,
    )
    await press('Weight: 20 kg')
    const input = screen.getByLabelText('Weight')
    await fireEvent.changeText(input, '42,54')
    await fireEvent(input, 'submitEditing')
    expect(onValueChange).toHaveBeenLastCalledWith(42.5)
    expect(button('Weight: 42.5 kg')).toBeTruthy()
  })

  it('keeps the value when the typed text is not a number', async () => {
    const onValueChange = jest.fn()
    await show(<NumberStepper label="Reps" defaultValue={8} onValueChange={onValueChange} />)
    await press('Reps: 8')
    await fireEvent.changeText(screen.getByLabelText('Reps'), 'ten')
    await fireEvent(screen.getByLabelText('Reps'), 'blur')
    expect(onValueChange).not.toHaveBeenCalled()
    expect(button('Reps: 8')).toBeTruthy()
  })
})

describe('SetLogger', () => {
  it('starts from the last set, takes an RPE, and logs the draft', async () => {
    const onLog = jest.fn()
    await show(
      <SetLogger
        setNumber={2}
        targetSets={4}
        loadUnit="kg"
        last={{ weight: 22.5, reps: 9 }}
        onLog={onLog}
      />,
    )
    expect(button('Weight: 22.5 kg')).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Same as last' })).toBeNull()
    await press('Increase Weight')
    await press('Decrease Reps')
    await fireEvent.press(screen.getByRole('radio', { name: 'RPE 8, 2 reps left' }))
    expect(screen.getByText('RPE 8, 2 reps left')).toBeTruthy()
    await press('Log set 2 of 4')
    expect(onLog).toHaveBeenCalledWith({ weight: 25, reps: 8, rpe: 8 })
  })

  it('offers "Same as last" only when the draft differs, and copies the numbers', async () => {
    const onLog = jest.fn()
    await show(
      <SetLogger
        setNumber={3}
        loadUnit="kg"
        defaultValues={{ weight: 20, reps: 8, rpe: null }}
        last={{ weight: 22.5, reps: 10 }}
        onLog={onLog}
      />,
    )
    await press('Same as last')
    expect(screen.queryByRole('button', { name: 'Same as last' })).toBeNull()
    await press('Log set 3')
    expect(onLog).toHaveBeenCalledWith({ weight: 22.5, reps: 10, rpe: null })
  })

  it('counts seconds for timed work and leaves weight out for bodyweight', async () => {
    const onLog = jest.fn()
    await show(<SetLogger setNumber={1} timed last={{ seconds: 30 }} onLog={onLog} />)
    expect(screen.queryByRole('button', { name: /Weight/ })).toBeNull()
    await press('Increase Seconds')
    await press('Log set 1')
    expect(onLog).toHaveBeenCalledWith({ seconds: 35, rpe: null })
  })

  it('ignores everything while disabled', async () => {
    const onLog = jest.fn()
    await show(<SetLogger setNumber={1} loadUnit="kg" disabled onLog={onLog} />)
    await press('Increase Weight')
    await press('Log set 1')
    expect(onLog).not.toHaveBeenCalled()
  })
})

describe('dashboard tiles', () => {
  it('ProgressRing reports its value and shows the text', async () => {
    await show(
      <>
        <ProgressRing
          label="Sessions this week"
          value={0.75}
          valueText="3"
          valueSuffix="/4"
          caption="Sessions"
        />
        <MetricTile label="Volume this week" value="3,120" unit="kg" tone="accent" />
        <SyncBadge pending={2} />
        <WeekStrip
          label="This week"
          days={[
            { key: 'a', label: 'Mon', state: 'done' },
            { key: 'b', label: 'Thu', state: 'planned', today: true },
          ]}
        />
      </>,
    )
    const ring = screen.getByRole('progressbar', { name: 'Sessions this week' })
    expect(ring.props.accessibilityValue).toMatchObject({ now: 75, text: '3/4, Sessions' })
    expect(screen.getByLabelText('Volume this week: 3,120 kg')).toBeTruthy()
    expect(screen.getByText('2 to sync')).toBeTruthy()
    expect(screen.getByLabelText('Thu: today, planned')).toBeTruthy()
  })
})

describe('TrendChart', () => {
  const points = [4120, 4380, 5210].map((value, i) => ({ key: `w${i}`, label: `W${i + 1}`, value }))

  it('shows the latest value, the change and a summary for a screen reader', async () => {
    await show(<TrendChart label="Weekly volume" points={points} unit="kg" />)
    expect(
      screen.getByLabelText(
        'Weekly volume: 3 points, from 4,120 kg to 5,210 kg, latest 5,210 kg, up 26%',
      ),
    ).toBeTruthy()
    expect(screen.getByText('5,210')).toBeTruthy()
    expect(screen.getByText('▲ 1,090 kg since W1')).toBeTruthy()
  })

  it('says when there is not enough data', async () => {
    await show(<TrendChart label="Body weight" points={points.slice(0, 1)} />)
    expect(screen.getByText('Not enough data yet')).toBeTruthy()
  })
})

describe('RestTimer', () => {
  it('counts down, fires onDone once, and extends', async () => {
    jest.useFakeTimers()
    const onDone = jest.fn()
    const onSkip = jest.fn()
    await show(
      <RestTimer
        seconds={2}
        startedAt={Date.now()}
        next="Next: set 2 of 3"
        onDone={onDone}
        onSkip={onSkip}
      />,
    )
    const clock = (t: string) => screen.getByText(t, { includeHiddenElements: true })
    expect(clock('0:02')).toBeTruthy()
    expect(screen.getByText('Next: set 2 of 3')).toBeTruthy()
    await press('+30 s')
    expect(clock('0:32')).toBeTruthy()
    await act(async () => {
      jest.advanceTimersByTime(33_000)
    })
    expect(clock('0:00')).toBeTruthy()
    expect(onDone).toHaveBeenCalledTimes(1)
    await press('Next set')
    expect(onSkip).toHaveBeenCalledTimes(1)
  })
})
