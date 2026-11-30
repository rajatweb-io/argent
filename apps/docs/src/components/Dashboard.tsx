'use client'

import {
  Badge,
  Button,
  Hallmark,
  Input,
  Plate,
  Salver,
  Switch,
  Tabs,
  TimerRing,
} from '@rajatweb/argent'
import { useEffect, useState } from 'react'

const REST = 20
const SETS = 14
const week = [62, 4, 80, 44, 4, 96, 30]

export function Dashboard() {
  const [sets, setSets] = useState(6)
  const [strap, setStrap] = useState(true)
  const [end, setEnd] = useState<number | null>(null)
  const [left, setLeft] = useState(REST)
  const done = sets >= SETS

  useEffect(() => {
    if (end === null) return
    const timer = setInterval(() => {
      const next = Math.max(0, (end - Date.now()) / 1000)
      setLeft(next)
      if (next === 0) setEnd(null)
    }, 200)
    return () => clearInterval(timer)
  }, [end])

  function log() {
    setSets(sets + 1)
    if (sets + 1 < SETS) {
      setLeft(REST)
      setEnd(Date.now() + REST * 1000)
    } else {
      setEnd(null)
    }
  }

  const seconds = Math.ceil(left)
  return (
    <Salver label="Example workout" rowHeight={188}>
      <Plate label="Upper body" size="2x2" status={done ? 'done' : 'idle'}>
        <div className="row">
          <Badge variant="solid">Week 4</Badge>
          <Hallmark />
        </div>
        <p className="figure">Upper body</p>
        <p role="status">{done ? '✓ Workout saved' : `${sets} of ${SETS} sets done`}</p>
        <div className="row end">
          <Button disabled={done} onClick={log}>
            {done ? 'All done' : 'Log a set'}
          </Button>
          <Button variant="outline" disabled={sets === 0} onClick={() => setSets(sets - 1)}>
            Undo
          </Button>
        </div>
      </Plate>
      <Plate label="Heart rate" size="2x1" tone="contrast" status={strap ? 'idle' : 'error'}>
        <p className="title">Heart rate</p>
        <p role="status">{strap ? 'Strap connected' : '! Strap disconnected'}</p>
        <p className="figure end">{strap ? '132 bpm' : '--'}</p>
      </Plate>
      <Plate label="Rest timer">
        <TimerRing
          label="Rest"
          value={left / REST}
          valueText={`${seconds} seconds left`}
          running={end !== null}
        />
        <p className="title">Rest timer</p>
        <p className="figure end">0:{String(seconds).padStart(2, '0')}</p>
        <p>{end ? 'Resting' : left === 0 ? '✓ Rest over' : 'Ready'}</p>
      </Plate>
      <Plate label="Streak" tone="accent">
        <p className="title">Streak</p>
        <p className="figure end">12</p>
        <p>days in a row</p>
      </Plate>
      <Plate label="Session" tone="contrast">
        <p className="title">Session</p>
        <div className="stack end">
          <Switch label="Strap" checked={strap} onCheckedChange={setStrap} />
          <Switch label="Sound" />
        </div>
      </Plate>
      <Plate label="This week" size="2x1">
        <Tabs
          label="This week"
          items={[
            {
              value: 'volume',
              label: 'Volume',
              content: (
                <div className="bars" role="img" aria-label="Volume by day, highest on Saturday">
                  {week.map((value, i) => (
                    <span key={i} style={{ height: `${value}%` }} />
                  ))}
                </div>
              ),
            },
            { value: 'time', label: 'Time', content: 'Four hours and ten minutes this week.' },
          ]}
        />
      </Plate>
      <Plate label="Coach">
        <Input label="Coach" placeholder="Reply" />
      </Plate>
    </Salver>
  )
}
