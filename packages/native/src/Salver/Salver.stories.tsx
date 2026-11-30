import type { Meta, StoryObj } from '@storybook/react-native'
import { useState } from 'react'
import { View } from 'react-native'
import { ArgentProvider } from '../ArgentProvider'
import { Badge } from '../Badge/Badge'
import { Button } from '../Button/Button'
import { Hallmark } from '../Hallmark/Hallmark'
import { Input } from '../Input/Input'
import { Label } from '../Label'
import { Plate } from '../Plate/Plate'
import { Switch } from '../Switch/Switch'
import { Salver } from './Salver'

const bold = { fontWeight: '700' as const }

function Workout() {
  const [strap, setStrap] = useState(true)
  const [sets, setSets] = useState(6)
  const done = sets >= 14
  return (
    <Salver label="Workout" rowHeight={170} style={{ marginHorizontal: -12 }}>
      <Plate label="Upper body" size="2x2" status={done ? 'done' : 'idle'}>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <Badge variant="solid">Week 4</Badge>
          <Hallmark />
        </View>
        <Label style={[bold, { fontSize: 32 }]}>Upper body</Label>
        <Label>{done ? '✓ Workout saved' : `${sets} of 14 sets done`}</Label>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 'auto' }}>
          <Button disabled={done} onPress={() => setSets(sets + 1)}>
            Log a set
          </Button>
          <Button variant="outline" disabled={sets === 0} onPress={() => setSets(sets - 1)}>
            Undo
          </Button>
        </View>
      </Plate>
      <Plate label="Heart rate" size="2x1" tone="contrast" status={strap ? 'idle' : 'error'}>
        <Label style={bold}>Heart rate</Label>
        <Label>{strap ? 'Strap connected' : '! Strap disconnected'}</Label>
        <Label style={[bold, { fontSize: 44, marginTop: 'auto' }]}>{strap ? '132' : '--'}</Label>
      </Plate>
      <Plate label="Streak" tone="accent">
        <Label style={bold}>Streak</Label>
        <Label style={[bold, { fontSize: 52, marginTop: 'auto' }]}>12</Label>
        <Label>days in a row</Label>
      </Plate>
      <Plate label="Session" tone="contrast">
        <Switch label="Strap" checked={strap} onCheckedChange={setStrap} />
        <Switch label="Rest" defaultChecked />
      </Plate>
      <Plate label="Coach" size="2x1">
        <Input label="Coach" placeholder="Reply" />
      </Plate>
    </Salver>
  )
}

const meta = {
  title: 'Metal/Salver',
  component: Salver,
  args: { label: 'Workout', children: null },
  render: () => <Workout />,
} satisfies Meta<typeof Salver>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Gold: Story = {
  render: () => (
    <ArgentProvider metal="gold" maker="RW">
      <Workout />
    </ArgentProvider>
  ),
}

export const GoldMirror: Story = {
  render: () => (
    <ArgentProvider metal="gold" finish="mirror" pairing="dark" accent="none">
      <Workout />
    </ArgentProvider>
  ),
}

export const Heirloom: Story = {
  render: () => (
    <ArgentProvider metal="coin" accent="vermeil" patina={1} cornerSize={14}>
      <Workout />
    </ArgentProvider>
  ),
}

export const ManyPlates: Story = {
  render: () => (
    <Salver label="Forty plates" rowHeight={90}>
      {Array.from({ length: 40 }, (_, i) => (
        <Plate
          key={i}
          label={`Plate ${i + 1}`}
          tone={i % 5 === 0 ? 'accent' : i % 2 ? 'contrast' : 'base'}
        >
          <Label>Plate {i + 1}</Label>
        </Plate>
      ))}
    </Salver>
  ),
}
