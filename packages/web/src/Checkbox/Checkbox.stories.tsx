import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Core/Checkbox',
  component: Checkbox,
  args: { label: 'Send me updates', onCheckedChange: fn() },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByText('Send me updates'))
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true)
    await expect(canvas.getByRole('checkbox')).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(false)
  },
}
export const Checked: Story = { args: { defaultChecked: true } }
export const WithHint: Story = {
  args: { hint: 'You can change this later.' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toHaveAccessibleDescription(
      'You can change this later.',
    )
  },
}
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } }
