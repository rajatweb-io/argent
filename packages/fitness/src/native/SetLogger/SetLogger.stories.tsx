import type { Meta, StoryObj } from '@storybook/react-native'
import { useState } from 'react'
import { Text, View } from 'react-native'
import type { SetValues } from '../../core'
import { SetLogger, type SetLoggerProps } from './SetLogger'

const meta = {
  title: 'Fitness/SetLogger',
  component: SetLogger,
  args: {
    setNumber: 2,
    targetSets: 4,
    target: '8–10 reps',
    loadUnit: 'kg',
    last: { weight: 22.5, reps: 9, rpe: 8 },
    onLog: () => {},
  },
  render: (args) => (
    <View style={{ padding: 16 }}>
      <SetLogger {...args} />
    </View>
  ),
} satisfies Meta<typeof SetLogger>

export default meta
type Story = StoryObj<typeof meta>

export const Weighted: Story = {}
export const Bodyweight: Story = {
  args: { loadUnit: undefined, last: { reps: 12 }, target: '12 reps' },
}
export const Timed: Story = {
  args: { timed: true, loadUnit: undefined, last: { seconds: 30 }, target: '30 s' },
}
export const WithoutRpe: Story = { args: { showRpe: false } }
export const Disabled: Story = { args: { disabled: true } }

/** Logs sets one after another, as the app will: the draft carries over to the next set. */
function LoggingDemo(args: SetLoggerProps) {
  const [logged, setLogged] = useState<SetValues[]>([])
  return (
    <View style={{ padding: 16, gap: 16 }}>
      <SetLogger
        {...args}
        setNumber={logged.length + 1}
        last={logged[logged.length - 1] ?? args.last}
        onLog={(values) => setLogged([...logged, values])}
      />
      {logged.map((set, i) => (
        <Text key={i} style={{ color: '#9aa3ad' }}>
          Set {i + 1}: {set.weight} kg × {set.reps}
          {set.rpe != null ? ` @ RPE ${set.rpe}` : ''}
        </Text>
      ))}
    </View>
  )
}

export const Logging: Story = { render: (args) => <LoggingDemo {...args} /> }
