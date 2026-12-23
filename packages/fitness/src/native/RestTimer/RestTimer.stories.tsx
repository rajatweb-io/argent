import type { Meta, StoryObj } from '@storybook/react-native'
import { View } from 'react-native'
import { RestTimer } from './RestTimer'

const meta = {
  title: 'Fitness/RestTimer',
  component: RestTimer,
  args: { seconds: 90, next: 'Next: set 3 of 4 · 8–10 reps' },
  render: (args) => (
    <View style={{ padding: 16 }}>
      <RestTimer {...args} />
    </View>
  ),
} satisfies Meta<typeof RestTimer>

export default meta
type Story = StoryObj<typeof meta>

export const NinetySeconds: Story = {}
export const Short: Story = { args: { seconds: 10, next: undefined } }
export const Over: Story = { args: { seconds: 5, startedAt: Date.now() - 10_000 } }
