import type { ToastOptions } from '@rajatweb/argent-core'
import type { Meta, StoryObj } from '@storybook/react-native'
import { View } from 'react-native'
import { Button } from '../Button/Button'
import { ToastProvider, useToast } from './Toast'

function Demo(options: ToastOptions) {
  const toast = useToast()
  return <Button onPress={() => toast(options)}>Show toast</Button>
}

const meta = {
  title: 'Core/Toast',
  component: Demo,
  args: { title: 'Saved', description: 'Your changes are live.' },
  decorators: [
    (Story) => (
      <View style={{ height: 440 }}>
        <ToastProvider>
          <Story />
        </ToastProvider>
      </View>
    ),
  ],
} satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = {}
export const Success: Story = { args: { tone: 'success' } }
export const Danger: Story = { args: { tone: 'danger', title: 'Could not save' } }
export const WithAction: Story = {
  args: { duration: 0, action: { label: 'Undo', onAction: () => {} } },
}
