import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { Switch } from './Switch'

const meta = {
  title: 'Core/Switch',
  component: Switch,
  args: { label: 'Notifications', onCheckedChange: fn() },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByText('Notifications'))
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true)
    await expect(canvas.getByRole('switch')).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(false)
  },
}
export const Checked: Story = { args: { defaultChecked: true } }
export const WithHint: Story = {
  args: { hint: 'You can change this later.' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch')).toHaveAccessibleDescription(
      'You can change this later.',
    )
  },
}
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } }
