import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { Accordion } from './Accordion'

const meta = {
  title: 'Core/Accordion',
  component: Accordion,
  args: {
    onValueChange: fn(),
    items: [
      { value: 'time', title: 'How long does it take?', content: 'Two to four weeks.' },
      { value: 'cost', title: 'What does it cost?', content: 'Each project is quoted.' },
      { value: 'soon', title: 'Coming soon', content: 'Later.', disabled: true },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {
  play: async ({ args, canvas }) => {
    const first = canvas.getByRole('button', { name: 'How long does it take?' })
    await userEvent.click(first)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(['time'])
    await userEvent.click(canvas.getByRole('button', { name: 'What does it cost?' }))
    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith([])
  },
}
export const Multiple: Story = { args: { multiple: true, defaultValue: ['time', 'cost'] } }
