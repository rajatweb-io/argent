import type { Meta, StoryObj } from '@storybook/react-native'
import { Select } from './Select'
const options = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale', disabled: true },
]

const meta = {
  title: 'Core/Select',
  component: Select,
  args: { label: 'Plan', options, placeholder: 'Choose a plan' },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Selected: Story = { args: { defaultValue: 'growth' } }
export const WithError: Story = { args: { error: 'Choose a plan.' } }
export const Disabled: Story = { args: { disabled: true } }
