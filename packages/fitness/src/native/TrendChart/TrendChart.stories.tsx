import type { Meta, StoryObj } from '@storybook/react-native'
import { Plate } from '@rajatweb/argent-native'
import { View } from 'react-native'
import { TrendChart } from './TrendChart'

const weeks = [4120, 4380, 4260, 4610, 4800, 4720, 5050, 5210].map((value, i) => ({
  key: `w${i + 1}`,
  label: `W${i + 1}`,
  value,
}))

const weight = (
  [
    ['19 Oct', 82.4],
    ['26 Oct', 82.1],
    ['2 Nov', 81.7],
    ['9 Nov', 81.4],
    ['16 Nov', 81.0],
    ['23 Nov', 80.7],
    ['30 Nov', 80.3],
  ] as const
).map(([label, value]) => ({ key: label, label, value }))

const meta = {
  title: 'Fitness/TrendChart',
  component: TrendChart,
  args: { label: 'Weekly volume', points: weeks, unit: 'kg' },
  render: (args) => (
    <View style={{ padding: 16 }}>
      <Plate label={args.label} style={{ padding: 14 }}>
        <TrendChart {...args} />
      </Plate>
    </View>
  ),
} satisfies Meta<typeof TrendChart>

export default meta
type Story = StoryObj<typeof meta>

export const Volume: Story = {}
export const BodyWeight: Story = {
  args: { label: 'Body weight', points: weight, unit: 'kg', tone: 'info', goal: 'either' },
}
export const TopSet: Story = {
  args: {
    label: 'Back Squat top set',
    unit: 'kg',
    tone: 'success',
    points: [60, 62.5, 62.5, 65, 67.5, 70].map((value, i) => ({
      key: `s${i}`,
      label: `S${i + 1}`,
      value,
    })),
  },
}
export const Empty: Story = { args: { points: weeks.slice(0, 1) } }
