import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemeToggle } from './ThemeToggle'

const meta = {
  title: 'Signature/ThemeToggle',
  component: ThemeToggle,
  args: { persist: false },
} satisfies Meta<typeof ThemeToggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const CustomLabel: Story = { args: { label: (next) => `Use the ${next} theme` } }
export const Disabled: Story = { args: { disabled: true } }
