import type { Meta, StoryObj } from '@storybook/react-native'
import { Button } from '../Button/Button'
import { Dialog } from './Dialog'

const meta = {
  title: 'Core/Dialog',
  component: Dialog,
  args: {
    title: 'Delete project?',
    description: 'This cannot be undone.',
    trigger: <Button variant="outline">Open dialog</Button>,
    footer: <Button variant="danger">Delete</Button>,
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Open: Story = { args: { defaultOpen: true } }
