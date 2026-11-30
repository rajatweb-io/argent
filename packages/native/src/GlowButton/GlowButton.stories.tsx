import type { Meta, StoryObj } from '@storybook/react-native'
import { GlowButton } from './GlowButton'

const meta = {
  title: 'Signature/GlowButton',
  component: GlowButton,
  args: { children: 'Start a project', variant: 'solid', size: 'md', pulse: false, loading: false },
  argTypes: {
    variant: { control: 'radio', options: ['solid', 'outline'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    onPress: { action: 'pressed' },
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
