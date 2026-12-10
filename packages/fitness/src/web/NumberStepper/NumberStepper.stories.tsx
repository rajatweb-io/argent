import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { NumberStepper } from './NumberStepper'

const meta = {
  title: 'Fitness/NumberStepper',
  component: NumberStepper,
  args: { label: 'Weight', defaultValue: 20, step: 2.5, min: 0, unit: 'kg', onValueChange: fn() },
} satisfies Meta<typeof NumberStepper>

export default meta
type Story = StoryObj<typeof meta>

export const Weight: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Increase Weight' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(22.5)
    const field = canvas.getByRole('spinbutton', { name: 'Weight' })
    await userEvent.click(field)
    await userEvent.keyboard('{ArrowUp}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(25)
    await userEvent.clear(field)
    await userEvent.type(field, '40.04{Enter}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(40)
  },
}
export const Reps: Story = {
  args: { label: 'Reps', defaultValue: 8, step: 1, unit: undefined, max: 30 },
}
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = { args: { disabled: true } }
export const AtMax: Story = {
  args: { label: 'Reps', defaultValue: 30, step: 1, unit: 'reps', max: 30 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Increase Reps' })).toBeDisabled()
  },
}
