import type { Meta, StoryObj } from '@storybook/react-native'
import { Switch } from './Switch'

const meta = {
  title: 'Core/Switch',
  component: Switch,
  args: { label: 'Notifications' },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const WithHint: Story = { args: { hint: 'You can change this later.' } }
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } }
