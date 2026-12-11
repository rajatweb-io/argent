import type { Meta, StoryObj } from '@storybook/react-native'
import { View } from 'react-native'
import { MetricTile } from './MetricTile'

const meta = {
  title: 'Fitness/MetricTile',
  component: MetricTile,
  args: { label: 'Volume this week', value: '3,120', unit: 'kg', tone: 'accent' },
  render: (args) => (
    <View style={{ padding: 16, gap: 12 }}>
      <MetricTile {...args} />
    </View>
  ),
} satisfies Meta<typeof MetricTile>

export default meta
type Story = StoryObj<typeof meta>

export const Volume: Story = {}
export const Emphasis: Story = {
  args: {
    label: 'Skipped',
    value: 1,
    unit: undefined,
    tone: 'danger',
    emphasis: true,
    layout: 'column',
  },
}
