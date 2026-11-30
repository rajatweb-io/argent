import { act, fireEvent, render, screen } from '@testing-library/react-native'
import type { ReactElement } from 'react'
import { AccessibilityInfo, Text } from 'react-native'
import {
  Accordion,
  ArgentProvider,
  Badge,
  Button,
  Checkbox,
  Dialog,
  IconButton,
  Input,
  Popover,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  Textarea,
  ToastProvider,
  Tooltip,
  useToast,
} from './index'

const show = (ui: ReactElement) => render(<ArgentProvider theme="dark">{ui}</ArgentProvider>)
const press = async (role: string, name: string) =>
  fireEvent.press(screen.getByRole(role as 'button', { name }))

const options = [
  { value: 'a', label: 'Starter' },
  { value: 'b', label: 'Growth' },
  { value: 'c', label: 'Scale', disabled: true },
]

beforeEach(() => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true)
})
afterEach(() => jest.restoreAllMocks())

it('Button presses, and ignores presses while loading or disabled', async () => {
  const onPress = jest.fn()
  await show(
    <>
      <Button onPress={onPress}>Go</Button>
      <Button loading onPress={onPress}>
        Busy
      </Button>
      <Button disabled onPress={onPress}>
        Off
      </Button>
    </>,
  )
  await press('button', 'Go')
  await press('button', 'Busy')
  await press('button', 'Off')
  expect(onPress).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('button', { name: 'Busy' })).toBeBusy()
})

it('IconButton is named by its label', async () => {
  const onPress = jest.fn()
  await show(
    <IconButton label="Add" onPress={onPress}>
      {(color) => <Text style={{ color }}>+</Text>}
    </IconButton>,
  )
  await press('button', 'Add')
  expect(onPress).toHaveBeenCalled()
})

it.each([
  ['Input', Input],
  ['Textarea', Textarea],
])('%s reports text and announces its error', async (_, Component) => {
  const onValueChange = jest.fn()
  await show(<Component label="Email" error="Required." required onValueChange={onValueChange} />)
  const field = screen.getByLabelText('Email, required')
  expect(field).toHaveProp('accessibilityHint', 'Required.')
  await fireEvent.changeText(field, 'hi')
  expect(onValueChange).toHaveBeenLastCalledWith('hi')
})

it.each([
  ['checkbox', Checkbox],
  ['switch', Switch],
] as const)(
  '%s toggles when uncontrolled and stays put when controlled',
  async (role, Component) => {
    const onFree = jest.fn()
    const onHeld = jest.fn()
    await show(
      <>
        <Component label="Free" onCheckedChange={onFree} />
        <Component label="Held" checked={false} onCheckedChange={onHeld} />
        <Component label="Off" disabled onCheckedChange={onFree} />
      </>,
    )
    await press(role, 'Free')
    await press(role, 'Held')
    await press(role, 'Off')
    expect(onFree).toHaveBeenCalledTimes(1)
    expect(screen.getByRole(role, { name: 'Free' })).toBeChecked()
    expect(onHeld).toHaveBeenCalledWith(true)
    expect(screen.getByRole(role, { name: 'Held' })).not.toBeChecked()
  },
)

it('RadioGroup selects one enabled option', async () => {
  const onValueChange = jest.fn()
  await show(<RadioGroup label="Plan" options={options} onValueChange={onValueChange} />)
  await press('radio', 'Growth')
  await press('radio', 'Scale')
  expect(onValueChange.mock.calls).toEqual([['b']])
  expect(screen.getByRole('radio', { name: 'Growth' })).toBeChecked()
})

it('Select opens, chooses and closes', async () => {
  const onValueChange = jest.fn()
  await show(<Select label="Plan" options={options} onValueChange={onValueChange} />)
  const trigger = screen.getByRole('combobox', { name: 'Plan' })
  await fireEvent.press(trigger)
  await press('button', 'Close')
  expect(screen.queryByRole('radio')).toBeNull()
  await fireEvent.press(trigger)
  await press('radio', 'Growth')
  expect(onValueChange).toHaveBeenCalledWith('b')
  expect(screen.queryByRole('radio')).toBeNull()
  expect(screen.getByRole('combobox')).toHaveAccessibilityValue({ text: 'Growth' })
})

it('Dialog opens from its trigger, keeps the trigger handler and closes', async () => {
  const onPress = jest.fn()
  const onOpenChange = jest.fn()
  await show(
    <Dialog
      title="Delete?"
      description="No undo."
      onOpenChange={onOpenChange}
      trigger={<Button onPress={onPress}>Open</Button>}
    />,
  )
  expect(screen.queryByText('Delete?')).toBeNull()
  await press('button', 'Open')
  expect(screen.getByText('No undo.')).toBeOnTheScreen()
  await press('button', 'Close')
  expect(screen.queryByText('Delete?')).toBeNull()
  expect(onPress).toHaveBeenCalledTimes(1)
  expect(onOpenChange.mock.calls).toEqual([[true], [false]])
})

it('Popover opens and closes', async () => {
  await show(
    <Popover label="Filters" trigger={<Button>Filters</Button>}>
      Empty
    </Popover>,
  )
  await press('button', 'Filters')
  expect(screen.getByText('Empty', { includeHiddenElements: true })).toBeTruthy()
  await press('button', 'Close')
  expect(screen.queryByText('Empty')).toBeNull()
})

it('Tooltip opens on a long press and is a hint for screen readers', async () => {
  await show(
    <Tooltip content="Copy link">
      <Button>Share</Button>
    </Tooltip>,
  )
  const button = screen.getByRole('button', { name: 'Share' })
  expect(button).toHaveProp('accessibilityHint', 'Copy link')
  await fireEvent(button, 'longPress')
  expect(screen.getByText('Copy link', { includeHiddenElements: true })).toBeTruthy()
})

it('Tabs shows the chosen panel only', async () => {
  await show(
    <Tabs
      label="Project"
      items={[
        { value: 'a', label: 'One', content: 'First' },
        { value: 'b', label: 'Two', content: 'Second' },
      ]}
    />,
  )
  expect(screen.getByText('First')).toBeOnTheScreen()
  await press('tab', 'Two')
  expect(screen.getByRole('tab', { name: 'Two' })).toBeSelected()
  expect(screen.queryByText('First')).toBeNull()
})

it.each([
  [false, [['a'], ['b'], []]],
  [true, [['a'], ['a', 'b'], ['a']]],
])('Accordion with multiple=%s', async (multiple, calls) => {
  const onValueChange = jest.fn()
  await show(
    <Accordion
      multiple={multiple}
      onValueChange={onValueChange}
      items={[
        { value: 'a', title: 'One', content: 'First' },
        { value: 'b', title: 'Two', content: 'Second' },
      ]}
    />,
  )
  await press('button', 'One')
  await press('button', 'Two')
  await press('button', 'Two')
  expect(onValueChange.mock.calls.map(([value]) => value)).toEqual(calls)
})

it('Badge shows its text', async () => {
  await show(<Badge tone="success">Live</Badge>)
  expect(screen.getByText('Live')).toBeOnTheScreen()
})

describe('Toast', () => {
  const onAction = jest.fn()
  function Demo({ duration }: { duration: number }) {
    const toast = useToast()
    return (
      <Button
        onPress={() => toast({ title: 'Saved', duration, action: { label: 'Undo', onAction } })}
      >
        Show
      </Button>
    )
  }
  const open = async (duration: number) => {
    await show(
      <ToastProvider>
        <Demo duration={duration} />
      </ToastProvider>,
    )
    await press('button', 'Show')
  }

  beforeEach(() => jest.useFakeTimers())
  afterEach(() => jest.useRealTimers())

  it('announces itself and times out', async () => {
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility')
    await open(300)
    expect(announce).toHaveBeenCalledWith('Saved')
    await act(async () => jest.advanceTimersByTime(300))
    expect(screen.queryByText('Saved')).toBeNull()
  })

  it('stays when duration is 0, until its action is used', async () => {
    await open(0)
    await act(async () => jest.advanceTimersByTime(60_000))
    expect(screen.getByText('Saved')).toBeOnTheScreen()
    await press('button', 'Undo')
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(screen.queryByText('Saved')).toBeNull()
  })
})
