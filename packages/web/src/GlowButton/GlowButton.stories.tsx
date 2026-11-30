import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { GlowButton } from './GlowButton'

const meta = {
  title: 'Signature/GlowButton',
  component: GlowButton,
  args: { children: 'Start a project', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'outline'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof GlowButton>

export default meta
type Story = StoryObj<typeof meta>

export const Solid: Story = {
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole('button')
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await expect(getComputedStyle(button).outlineStyle).toBe('solid')
    await userEvent.keyboard('{Enter}')
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledTimes(2)
  },
}
export const Outline: Story = { args: { variant: 'outline' } }
export const Pulse: Story = { args: { pulse: true } }
export const Loading: Story = {
  args: { loading: true },
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button'))
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}
export const Disabled: Story = { args: { disabled: true } }
export const FullWidth: Story = { args: { fullWidth: true } }
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      <GlowButton {...args} size="sm" />
      <GlowButton {...args} size="md" />
      <GlowButton {...args} size="lg" />
    </div>
  ),
}
