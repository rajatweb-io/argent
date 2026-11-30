import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'
import { ThemeToggle } from './ThemeToggle'

const meta = {
  title: 'Signature/ThemeToggle',
  component: ThemeToggle,
  args: { persist: false },
} satisfies Meta<typeof ThemeToggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    const root = document.documentElement
    const before = root.dataset.theme
    const button = canvas.getByRole('button')
    const name = button.getAttribute('aria-label')
    await userEvent.click(button)
    await waitFor(() => expect(root.dataset.theme).not.toBe(before))
    await waitFor(() => expect(button).not.toHaveAccessibleName(name!))
    // Wait out the reveal before the accessibility check.
    await waitFor(() => expect(root).not.toHaveAttribute('data-argent-reveal'), { timeout: 3000 })
  },
}
export const CustomLabel: Story = { args: { label: (next) => `Use the ${next} theme` } }
export const Disabled: Story = { args: { disabled: true } }
