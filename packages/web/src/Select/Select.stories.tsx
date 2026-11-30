import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import { Select } from './Select'
const options = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale', disabled: true },
]

const meta = {
  title: 'Core/Select',
  component: Select,
  args: { label: 'Plan', options, placeholder: 'Choose a plan', onValueChange: fn() },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Plan' })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    await screen.findByRole('option', { name: 'Starter' })
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await waitFor(() => expect(args.onValueChange).toHaveBeenCalledOnce())
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}
export const Selected: Story = {
  args: { defaultValue: 'growth' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toHaveTextContent(/^Growth$/)
  },
}
export const WithError: Story = {
  args: { error: 'Choose a plan.' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toHaveAccessibleDescription('Choose a plan.')
  },
}
export const Disabled: Story = { args: { disabled: true } }
