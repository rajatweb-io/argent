import type { Meta, StoryObj } from '@storybook/react-native'
import { Label } from '../Label'
import { Plate } from '../Plate/Plate'
import { Salver } from '../Salver/Salver'
import { TimerRing } from './TimerRing'

const meta = {
  title: 'Metal/TimerRing',
  component: TimerRing,
  args: { label: 'Rest remaining', value: 0.65, valueText: '13 seconds left', running: true },
  render: (args) => (
    <Salver label="Timers" rowHeight={150}>
      <Plate label="Rest" size="2x1">
        <TimerRing {...args} />
        <Label style={{ fontWeight: '700' }}>Rest timer</Label>
        <Label>{args.valueText}</Label>
      </Plate>
      <Plate label="Hold" size="2x1" tone="contrast">
        <TimerRing {...args} />
        <Label style={{ fontWeight: '700' }}>Hold</Label>
        <Label>{args.valueText}</Label>
      </Plate>
    </Salver>
  ),
} satisfies Meta<typeof TimerRing>

export default meta
type Story = StoryObj<typeof meta>

export const Running: Story = {}
export const NearlyDone: Story = { args: { value: 0.1, valueText: '2 seconds left' } }
