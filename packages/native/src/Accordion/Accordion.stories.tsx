import type { Meta, StoryObj } from '@storybook/react-native'
import { Accordion } from './Accordion'

const meta = {
  title: 'Core/Accordion',
  component: Accordion,
  args: {
    items: [
      { value: 'time', title: 'How long does it take?', content: 'Two to four weeks.' },
      { value: 'cost', title: 'What does it cost?', content: 'Each project is quoted.' },
      { value: 'soon', title: 'Coming soon', content: 'Later.', disabled: true },
    ],
  },
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {}
export const Multiple: Story = { args: { multiple: true, defaultValue: ['time', 'cost'] } }
