import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { Input } from './Input'

const meta = {
  title: 'Core/Input',
  component: Input,
  args: { label: 'Email', placeholder: 'you@example.com', onValueChange: fn() },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.type(canvas.getByLabelText('Email'), 'hi')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('hi')
  },
}
export const WithHint: Story = {
  args: { hint: 'We reply within a day.' },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Email')).toHaveAccessibleDescription(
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
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Input {...args} size="sm" />
      <Input {...args} size="md" />
      <Input {...args} size="lg" />
    </div>
  ),
}
