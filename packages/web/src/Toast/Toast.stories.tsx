import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ToastOptions } from '@rajatweb/argent-core'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import { Button } from '../Button/Button'
import { ToastProvider, useToast } from './Toast'

function Demo(options: ToastOptions) {
  const toast = useToast()
  return <Button onClick={() => toast(options)}>Show toast</Button>
}

const meta = {
  title: 'Core/Toast',
  component: Demo,
  args: { title: 'Saved', description: 'Your changes are live.', duration: 0 },
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

const show: Story['play'] = async ({ canvas }) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))
  await screen.findByRole('button', { name: 'Dismiss' })
}

export const Neutral: Story = {
  play: async (context) => {
    await show(context)
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Dismiss' })).toBeNull())
  },
}
export const Success: Story = { args: { tone: 'success' }, play: show }
export const Danger: Story = { args: { tone: 'danger', title: 'Could not save' }, play: show }
export const TimesOut: Story = {
  args: { duration: 300 },
  play: async (context) => {
    await show(context)
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Dismiss' })).toBeNull(), {
      timeout: 3000,
    })
  },
}
const onAction = fn()
export const WithAction: Story = {
  args: { action: { label: 'Undo', onAction } },
  play: async (context) => {
    await show(context)
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }))
    await expect(onAction).toHaveBeenCalledOnce()
  },
}
