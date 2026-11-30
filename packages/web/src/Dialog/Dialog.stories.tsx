import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import { useState } from 'react'
import { Button } from '../Button/Button'
import type { DialogProps } from './Dialog'
import { Dialog } from './Dialog'

const meta = {
  title: 'Core/Dialog',
  component: Dialog,
  args: { title: 'Delete project?', description: 'This cannot be undone.', onOpenChange: fn() },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    trigger: <Button variant="outline">Open dialog</Button>,
    footer: <Button variant="danger">Delete</Button>,
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Open dialog' })
    await userEvent.click(trigger)
    const dialog = await screen.findByRole('dialog', { name: 'Delete project?' })
    await expect(dialog).toHaveAccessibleDescription('This cannot be undone.')
    await expect(dialog.contains(document.activeElement)).toBe(true)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

function ControlledDialog(args: DialogProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open controlled</Button>
      <Dialog {...args} open={open} onOpenChange={setOpen} />
    </>
  )
}

export const Controlled: Story = {
  render: (args) => <ControlledDialog {...args} />,
  play: async ({ canvas }) => {
    const opener = canvas.getByRole('button')
    await userEvent.click(opener)
    await userEvent.click(await screen.findByRole('button', { name: 'Close' }))
    await waitFor(() => expect(opener).toHaveFocus())
  },
}

export const Open: Story = {
  args: { defaultOpen: true, footer: <Button variant="danger">Delete</Button> },
}
