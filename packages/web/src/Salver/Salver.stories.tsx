import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, waitFor } from 'storybook/test'
import { Badge } from '../Badge/Badge'
import { Button } from '../Button/Button'
import { Hallmark } from '../Hallmark/Hallmark'
import { Input } from '../Input/Input'
import { ArgentProvider } from '../metal/ArgentProvider'
import { Plate } from '../Plate/Plate'
import { Switch } from '../Switch/Switch'
import { Salver } from './Salver'

const heading = { margin: 0, fontSize: 18 }
const figure = { margin: 'auto 0 0', fontSize: 56, fontWeight: 700, lineHeight: 1 }

function Workout() {
  const [strap, setStrap] = useState(true)
  const [sets, setSets] = useState(6)
  const done = sets >= 14
  return (
    <Salver label="Workout">
      <Plate label="Upper body" size="2x2" status={done ? 'done' : 'idle'}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <Badge variant="solid">Week 4</Badge>
          <Hallmark />
        </div>
        <h2 style={{ margin: 0, fontSize: 44, lineHeight: 1.1 }}>Upper body</h2>
        <p role="status" style={{ margin: 0 }}>
          {done ? '✓ Workout saved' : `${sets} of 14 sets done`}
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
          <Button disabled={done} onClick={() => setSets(sets + 1)}>
            Log a set
          </Button>
          <Button variant="outline" disabled={sets === 0} onClick={() => setSets(sets - 1)}>
            Undo
          </Button>
        </div>
      </Plate>
      <Plate label="Heart rate" size="2x1" tone="contrast" status={strap ? 'idle' : 'error'}>
        <h3 style={heading}>Heart rate</h3>
        <p role="status" style={{ margin: 0 }}>
          {strap ? 'Strap connected' : '! Strap disconnected'}
        </p>
        <p style={figure}>{strap ? '132' : '--'}</p>
      </Plate>
      <Plate label="Coach">
        <Input label="Coach" placeholder="Reply" />
      </Plate>
      <Plate label="Streak" tone="accent">
        <h3 style={heading}>Streak</h3>
        <p style={figure}>12</p>
        <p style={{ margin: 0 }}>days in a row</p>
      </Plate>
      <Plate label="Session" size="2x1" tone="contrast">
        <h3 style={heading}>Session</h3>
        <div style={{ display: 'grid', gap: 12, marginTop: 'auto' }}>
          <Switch label="Strap" checked={strap} onCheckedChange={setStrap} />
          <Switch label="Auto rest" defaultChecked />
        </div>
      </Plate>
      <Plate label="Plan" size="2x1">
        <h3 style={heading}>Plan</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto' }}>
          <Button size="sm">Solid</Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
          <Button size="sm" variant="ghost">
            Ghost
          </Button>
          <Button size="sm" variant="danger">
            Danger
          </Button>
        </div>
      </Plate>
    </Salver>
  )
}

const meta = {
  title: 'Metal/Salver',
  component: Salver,
  parameters: { layout: 'padded' },
  args: { label: 'Workout' },
  render: () => <Workout />,
} satisfies Meta<typeof Salver>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const ring = canvasElement.querySelector('.argent-ring')!
    await expect(ring).not.toHaveAttribute('data-on')
    await userEvent.tab()
    await waitFor(() => expect(ring).toHaveAttribute('data-on'))
    const path = () => ring.querySelector('path')!.getAttribute('d')
    await waitFor(() => expect(path()).toBeTruthy())
    const before = path()
    canvas.getByRole('textbox').focus()
    await waitFor(() => expect(path()).not.toBe(before))
    await userEvent.click(canvas.getByRole('switch', { name: 'Strap' }))
    await expect(canvas.getByRole('region', { name: 'Heart rate' })).toHaveAttribute(
      'data-status',
      'error',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Log a set' }))
    await expect(canvas.getByText('7 of 14 sets done')).toBeVisible()
    ;(document.activeElement as HTMLElement).blur()
  },
}

const own = { metalProvider: false }

export const Gold: Story = {
  parameters: own,
  render: () => (
    <ArgentProvider metal="gold" finish="satin" maker="RW">
      <Workout />
    </ArgentProvider>
  ),
}

export const GoldMirror: Story = {
  parameters: own,
  render: () => (
    <ArgentProvider
      metal="gold"
      finish="mirror"
      pairing="dark"
      accent="none"
      corners="chamfer"
      cornerSize={16}
    >
      <Workout />
    </ArgentProvider>
  ),
}

export const Brushed: Story = {
  parameters: own,
  render: () => (
    <ArgentProvider finish="brushed">
      <Workout />
    </ArgentProvider>
  ),
}

export const Heirloom: Story = {
  parameters: own,
  render: () => (
    <ArgentProvider metal="coin" accent="vermeil" patina={1} corners="scoop" cornerSize={18}>
      <Workout />
    </ArgentProvider>
  ),
}

export const Modern: Story = {
  parameters: own,
  render: () => (
    <ArgentProvider metal="fine" accent="none" corners="square" groove={8}>
      <Workout />
    </ArgentProvider>
  ),
}

export const ManyPlates: Story = {
  render: () => (
    <Salver label="Forty plates" rowHeight={120}>
      {Array.from({ length: 40 }, (_, i) => (
        <Plate
          key={i}
          label={`Plate ${i + 1}`}
          tone={i % 5 === 0 ? 'accent' : i % 2 ? 'contrast' : 'base'}
        >
          <span>Plate {i + 1}</span>
        </Plate>
      ))}
    </Salver>
  ),
}
