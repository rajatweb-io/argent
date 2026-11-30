import type { Meta, StoryObj } from '@storybook/react-native'
import { Text } from 'react-native'
import { IconButton } from './IconButton'
const plus = (color: string) => <Text style={{ color, fontSize: 22, lineHeight: 26 }}>+</Text>

const meta = {
  title: 'Core/IconButton',
  component: IconButton,
  args: { label: 'Add item', children: plus },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Solid: Story = {}
export const Outline: Story = { args: { variant: 'outline' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Loading: Story = { args: { loading: true } }
export const Disabled: Story = { args: { disabled: true } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
