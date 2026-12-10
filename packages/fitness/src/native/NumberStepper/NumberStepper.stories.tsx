import type { Meta, StoryObj } from '@storybook/react-native'
import { useState } from 'react'
import { View } from 'react-native'
import { NumberStepper, type NumberStepperProps } from './NumberStepper'

const meta = {
  title: 'Fitness/NumberStepper',
  component: NumberStepper,
  args: { label: 'Weight', defaultValue: 20, step: 2.5, min: 0, unit: 'kg' },
  render: (args) => (
    <View style={{ padding: 16 }}>
      <NumberStepper {...args} />
    </View>
  ),
} satisfies Meta<typeof NumberStepper>

export default meta
type Story = StoryObj<typeof meta>

export const Weight: Story = {}
export const Reps: Story = {
  args: { label: 'Reps', defaultValue: 8, step: 1, unit: undefined, max: 30 },
}
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = { args: { disabled: true } }

function ControlledDemo(args: NumberStepperProps) {
  const [value, setValue] = useState(60)
  return (
    <View style={{ padding: 16 }}>
      <NumberStepper
        {...args}
        label="Seconds"
        unit="s"
        step={5}
        value={value}
        onValueChange={setValue}
      />
    </View>
  )
}

export const Controlled: Story = { render: (args) => <ControlledDemo {...args} /> }
