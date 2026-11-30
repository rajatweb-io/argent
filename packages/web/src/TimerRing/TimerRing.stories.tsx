import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { expect, userEvent, waitFor } from 'storybook/test'
import { Button } from '../Button/Button'
import { Plate } from '../Plate/Plate'
import { Salver } from '../Salver/Salver'
import { TimerRing } from './TimerRing'

const meta = {
  title: 'Metal/TimerRing',
  component: TimerRing,
  parameters: { layout: 'padded' },
  args: { label: 'Rest remaining', value: 0.65, valueText: '13 seconds left' },
  render: (args) => (
    <Salver label="Timers">
      <Plate label="Rest" size="2x1">
        <TimerRing {...args} />
        <strong>Rest timer</strong>
        <span>{args.valueText}</span>
      </Plate>
      <Plate label="Hold" size="2x1" tone="contrast">
        <TimerRing {...args} />
        <strong>Hold</strong>
        <span>{args.valueText}</span>
      </Plate>
    </Salver>
  ),
} satisfies Meta<typeof TimerRing>

export default meta
type Story = StoryObj<typeof meta>

export const Running: Story = {
  play: async ({ canvas }) => {
    const [ring] = canvas.getAllByRole('progressbar', { name: 'Rest remaining' })
    await expect(ring).toHaveAttribute('aria-valuenow', '65')
    await expect(ring!.querySelector('path')!.getAttribute('d')).toContain('M')
  },
}

const TOTAL = 3

function Countdown() {
  const [end, setEnd] = useState<number | null>(null)
  const [left, setLeft] = useState(TOTAL)
  useEffect(() => {
    if (end === null) return
    const timer = setInterval(() => {
      const next = Math.max(0, (end - Date.now()) / 1000)
      setLeft(next)
      if (next === 0) setEnd(null)
    }, 100)
    return () => clearInterval(timer)
  }, [end])
  const words = `${Math.ceil(left)} seconds left`
  return (
    <Salver label="Timer">
      <Plate label="Rest" size="2x1">
        <TimerRing label="Rest" value={left / TOTAL} valueText={words} running={end !== null} />
        <strong role="status">{end ? 'Resting' : left === 0 ? '✓ Rest over' : 'Ready'}</strong>
        <span>{words}</span>
        <Button
          size="sm"
          onClick={() => {
            setLeft(TOTAL)
            setEnd(Date.now() + TOTAL * 1000)
          }}
        >
          Start
        </Button>
      </Plate>
    </Salver>
  )
}

export const CountsDown: Story = {
  render: () => <Countdown />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Start' }))
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('data-running')
    await waitFor(() => expect(canvas.getByText('✓ Rest over')).toBeVisible(), { timeout: 6000 })
  },
}
