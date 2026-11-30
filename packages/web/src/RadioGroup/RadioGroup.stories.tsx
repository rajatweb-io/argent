import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor } from 'storybook/test'
import { RadioGroup } from './RadioGroup'
const options = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale', disabled: true },
]

const meta = {
  title: 'Core/RadioGroup',
  component: RadioGroup,
  args: { label: 'Plan', options, onValueChange: fn() },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { defaultValue: 'starter' },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('radiogroup')).toHaveAccessibleName('Plan')
    canvas.getByLabelText('Starter').focus()
    // Radix moves focus a tick later, so the key is held down as a person would.
    await userEvent.keyboard('{ArrowDown>}')
    await waitFor(() => expect(args.onValueChange).toHaveBeenLastCalledWith('growth'))
    await userEvent.keyboard('{/ArrowDown}')
    await expect(canvas.getByLabelText('Scale')).toBeDisabled()
  },
}
export const WithError: Story = { args: { error: 'Choose a plan.' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'growth' } }
