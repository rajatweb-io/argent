import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { Textarea } from './Textarea'

const meta = {
  title: 'Core/Textarea',
  component: Textarea,
  args: { label: 'Message', placeholder: 'What are you building?', onValueChange: fn() },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.type(canvas.getByLabelText('Message'), 'hi')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('hi')
  },
}
export const WithHint: Story = {
  args: { hint: 'We reply within a day.' },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Message')).toHaveAccessibleDescription(
      'We reply within a day.',
    )
  },
}
export const WithError: Story = {
  args: { error: 'This field is required.', required: true },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox')
    await expect(field).toBeInvalid()
    await expect(field).toHaveAccessibleDescription('This field is required.')
  },
}
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Read only' } }
