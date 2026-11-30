import type { Meta, StoryObj } from '@storybook/react-native'
import { Input } from './Input'

const meta = {
  title: 'Core/Input',
  component: Input,
  args: { label: 'Email', placeholder: 'you@example.com' },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'We reply within a day.' } }
export const WithError: Story = { args: { error: 'This field is required.', required: true } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Read only' } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
