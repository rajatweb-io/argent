import type { Meta, StoryObj } from '@storybook/react-native'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Core/Checkbox',
  component: Checkbox,
  args: { label: 'Send me updates' },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const WithHint: Story = { args: { hint: 'You can change this later.' } }
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } }
