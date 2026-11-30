import type { Meta, StoryObj } from '@storybook/react-native'
import { View } from 'react-native'
import { Badge } from './Badge'

const meta = { title: 'Core/Badge', component: Badge, args: { children: 'New' } } satisfies Meta<
  typeof Badge
>

export default meta
type Story = StoryObj<typeof meta>

const tones = ['neutral', 'success', 'warning', 'danger', 'info'] as const

export const Soft: Story = {
  render: () => (
    <View style={{ gap: 12 }}>
      {tones.map((tone) => (
        <Badge key={tone} tone={tone}>
          {tone}
        </Badge>
      ))}
    </View>
  ),
}
export const Solid: Story = {
  render: () => (
    <View style={{ gap: 12 }}>
      {tones.map((tone) => (
        <Badge key={tone} tone={tone} variant="solid">
          {tone}
        </Badge>
      ))}
    </View>
  ),
}
