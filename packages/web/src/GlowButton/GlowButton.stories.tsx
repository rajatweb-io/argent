import type { Meta, StoryObj } from '@storybook/react-vite'
import { GlowButton } from './GlowButton'

const meta = {
  title: 'Signature/GlowButton',
  component: GlowButton,
  args: { children: 'Start a project' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'outline'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof GlowButton>

export default meta
type Story = StoryObj<typeof meta>

export const Solid: Story = {}
export const Outline: Story = { args: { variant: 'outline' } }
export const Pulse: Story = { args: { pulse: true } }
export const Loading: Story = { args: { loading: true } }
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
