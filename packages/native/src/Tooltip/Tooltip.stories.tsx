import type { Meta, StoryObj } from '@storybook/react-native'
import { Button } from '../Button/Button'
import { Tooltip } from './Tooltip'

const meta = {
  title: 'Core/Tooltip',
  component: Tooltip,
  args: {
    content: 'Copy link',
    children: <Button variant="outline">Hold to see the tooltip</Button>,
  },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
