import type { Meta, StoryObj } from '@storybook/react-native'
import { Tabs } from './Tabs'

const meta = {
  title: 'Core/Tabs',
  component: Tabs,
  args: {
    label: 'Project',
    items: [
      { value: 'overview', label: 'Overview', content: 'Project overview.' },
      { value: 'activity', label: 'Activity', content: 'Recent activity.' },
      { value: 'billing', label: 'Billing', content: 'Billing.', disabled: true },
    ],
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const SecondTab: Story = { args: { defaultValue: 'activity' } }
