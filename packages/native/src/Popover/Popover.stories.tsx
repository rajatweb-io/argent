import type { Meta, StoryObj } from '@storybook/react-native'
import { Button } from '../Button/Button'
import { Popover } from './Popover'

const meta = {
  title: 'Core/Popover',
  component: Popover,
  args: {
    label: 'Filters',
    trigger: <Button variant="outline">Filters</Button>,
    children: 'Nothing to filter yet.',
  },
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Open: Story = { args: { defaultOpen: true } }
