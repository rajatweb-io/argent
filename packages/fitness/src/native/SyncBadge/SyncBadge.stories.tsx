import type { Meta, StoryObj } from '@storybook/react-native'
import { View } from 'react-native'
import { SyncBadge } from './SyncBadge'

const meta = {
  title: 'Fitness/SyncBadge',
  component: SyncBadge,
  args: { pending: 0 },
  render: (args) => (
    <View style={{ padding: 16 }}>
      <SyncBadge {...args} />
    </View>
  ),
} satisfies Meta<typeof SyncBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Synced: Story = {}
export const Pending: Story = { args: { pending: 2 } }
export const Offline: Story = { args: { pending: 2, offline: true } }
