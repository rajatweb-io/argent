import type { Meta, StoryObj } from '@storybook/react-native'
import { View } from 'react-native'
import { WeekStrip } from './WeekStrip'

const meta = {
  title: 'Fitness/WeekStrip',
  component: WeekStrip,
  args: {
    label: 'This week',
    days: [
      { key: '1', label: 'Mon', state: 'done' },
      { key: '2', label: 'Tue', state: 'rest' },
      { key: '3', label: 'Wed', state: 'done' },
      { key: '4', label: 'Thu', state: 'planned', today: true },
      { key: '5', label: 'Fri', state: 'missed' },
      { key: '6', label: 'Sat', state: 'booked' },
      { key: '7', label: 'Sun', state: 'rest' },
    ],
  },
  render: (args) => (
    <View style={{ padding: 16 }}>
      <WeekStrip {...args} />
    </View>
  ),
} satisfies Meta<typeof WeekStrip>

export default meta
type Story = StoryObj<typeof meta>

export const Week: Story = {}
