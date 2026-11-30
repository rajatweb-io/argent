import type { Meta, StoryObj } from '@storybook/react-native'
import { Textarea } from './Textarea'

const meta = {
  title: 'Core/Textarea',
  component: Textarea,
  args: { label: 'Message', placeholder: 'What are you building?' },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'We reply within a day.' } }
export const WithError: Story = { args: { error: 'This field is required.', required: true } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Read only' } }
