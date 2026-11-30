import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { Tabs } from './Tabs'

const meta = {
  title: 'Core/Tabs',
  component: Tabs,
  args: {
    label: 'Project',
    onValueChange: fn(),
    items: [
      { value: 'overview', label: 'Overview', content: 'Project overview.' },
      { value: 'activity', label: 'Activity', content: 'Recent activity.' },
      { value: 'billing', label: 'Billing', content: 'Billing.', disabled: true },
    ],
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Overview' }))
    await userEvent.keyboard('{ArrowRight}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith('activity')
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Recent activity.')
    await expect(canvas.getByRole('tab', { name: 'Billing' })).toBeDisabled()
  },
}
