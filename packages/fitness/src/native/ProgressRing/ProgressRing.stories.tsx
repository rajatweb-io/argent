import type { Meta, StoryObj } from '@storybook/react-native'
import { View } from 'react-native'
import { ProgressRing } from './ProgressRing'

const meta = {
  title: 'Fitness/ProgressRing',
  component: ProgressRing,
  args: {
    label: 'Sessions this week',
    value: 0.75,
    valueText: '3',
    valueSuffix: '/4',
    caption: 'Sessions this week',
  },
  render: (args) => (
    <View style={{ padding: 16, alignItems: 'flex-start' }}>
      <ProgressRing {...args} />
    </View>
  ),
} satisfies Meta<typeof ProgressRing>

export default meta
type Story = StoryObj<typeof meta>

export const Sessions: Story = {}
export const Percent: Story = {
  args: {
    value: 0.42,
    valueText: undefined,
    valueSuffix: undefined,
    caption: 'Programme',
    tone: 'info',
  },
}
export const Small: Story = { args: { size: 72, thickness: 6, tone: 'success' } }
