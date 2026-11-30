import type { Meta, StoryObj } from '@storybook/react-native'
import { RadioGroup } from './RadioGroup'
const options = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale', disabled: true },
]

const meta = {
  title: 'Core/RadioGroup',
  component: RadioGroup,
  args: { label: 'Plan', options, defaultValue: 'starter' },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithError: Story = { args: { error: 'Choose a plan.', defaultValue: '' } }
export const Disabled: Story = { args: { disabled: true } }
