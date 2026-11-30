'use client'

import {
  Accordion,
  Badge,
  Button,
  Checkbox,
  Dialog,
  GlowButton,
  Hallmark,
  IconButton,
  Input,
  Plate,
  Popover,
  RadioGroup,
  Salver,
  Select,
  Switch,
  Tabs,
  Textarea,
  ThemeToggle,
  TimerRing,
  ToastProvider,
  Tooltip,
  useToast,
} from '@rajatweb/argent'
import type { ReactNode } from 'react'
import { Dashboard } from './Dashboard'

const plans = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale', disabled: true },
]

function ToastDemo() {
  const toast = useToast()
  return (
    <div className="row">
      <Button onClick={() => toast({ title: 'Saved', tone: 'success' })}>Success</Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: 'Project deleted',
            action: { label: 'Undo', onAction: () => toast({ title: 'Restored' }) },
          })
        }
      >
        With Undo
      </Button>
      <Button variant="danger" onClick={() => toast({ title: 'Could not save', tone: 'danger' })}>
        Danger
      </Button>
    </div>
  )
}

const tones = ['neutral', 'success', 'warning', 'danger', 'info'] as const

const demos: Record<string, () => ReactNode> = {
  salver: () => <Dashboard />,
  plate: () => (
    <Salver label="Plates">
      <Plate label="Base">Base</Plate>
      <Plate label="Contrast" tone="contrast">
        Contrast
      </Plate>
      <Plate label="Accent" tone="accent">
        Accent
      </Plate>
      <Plate label="Error" status="error">
        ! Needs fixing
      </Plate>
    </Salver>
  ),
  'timer-ring': () => (
    <Salver label="Timers">
      <Plate label="Rest" size="2x1">
        <TimerRing label="Rest" value={0.65} valueText="13 seconds left" />
        13 seconds left
      </Plate>
      <Plate label="Hold" size="2x1" tone="contrast">
        <TimerRing label="Hold" value={0.3} valueText="9 seconds left" />9 seconds left
      </Plate>
    </Salver>
  ),
  hallmark: () => <Hallmark />,
  button: () => (
    <div className="row">
      <Button>Solid</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button loading>Loading</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
  'icon-button': () => (
    <div className="row">
      {(['solid', 'outline', 'ghost'] as const).map((variant) => (
        <IconButton key={variant} variant={variant} label={`Add, ${variant}`}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </IconButton>
      ))}
    </div>
  ),
  input: () => (
    <div className="stack narrow">
      <Input label="Email" placeholder="you@example.com" hint="We never share it." />
      <Input label="Postcode" error="Enter a postcode, like SW1A 1AA." defaultValue="SW" />
    </div>
  ),
  textarea: () => (
    <div className="narrow">
      <Textarea label="Message" hint="We reply within a day." />
    </div>
  ),
  checkbox: () => (
    <div className="stack">
      <Checkbox label="Send me updates" defaultChecked />
      <Checkbox label="Remember me" hint="On this device only." />
    </div>
  ),
  'radio-group': () => <RadioGroup label="Plan" options={plans} defaultValue="starter" />,
  switch: () => (
    <div className="stack">
      <Switch label="Notifications" defaultChecked />
      <Switch label="Sound" />
    </div>
  ),
  select: () => (
    <div className="narrow">
      <Select label="Plan" options={plans} placeholder="Choose a plan" />
    </div>
  ),
  dialog: () => (
    <Dialog
      title="Delete project?"
      description="This cannot be undone."
      trigger={<Button variant="outline">Open dialog</Button>}
      footer={<Button variant="danger">Delete</Button>}
    />
  ),
  popover: () => (
    <Popover label="Filters" trigger={<Button variant="outline">Filters</Button>}>
      Nothing to filter yet.
    </Popover>
  ),
  tooltip: () => (
    <Tooltip content="Copy link">
      <Button variant="outline">Hover or focus me</Button>
    </Tooltip>
  ),
  toast: () => (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  ),
  tabs: () => (
    <Tabs
      label="Project"
      items={[
        { value: 'overview', label: 'Overview', content: 'Project overview.' },
        { value: 'activity', label: 'Activity', content: 'Recent activity.' },
        { value: 'billing', label: 'Billing', content: 'Billing.', disabled: true },
      ]}
    />
  ),
  accordion: () => (
    <div className="narrow">
      <Accordion
        headingLevel={2}
        items={[
          { value: 'time', title: 'How long does it take?', content: 'Two to four weeks.' },
          { value: 'cost', title: 'What does it cost?', content: 'Each project is quoted.' },
        ]}
      />
    </div>
  ),
  badge: () => (
    <div className="stack">
      {(['soft', 'solid'] as const).map((variant) => (
        <div key={variant} className="row">
          {tones.map((tone) => (
            <Badge key={tone} tone={tone} variant={variant}>
              {tone}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
  'glow-button': () => (
    <div className="row">
      <GlowButton>Start a project</GlowButton>
      <GlowButton variant="outline">Outline</GlowButton>
      <GlowButton pulse>Pulse</GlowButton>
    </div>
  ),
  'theme-toggle': () => <ThemeToggle />,
}

export function Demo({ slug }: { slug: string }) {
  const render = demos[slug]
  return render ? render() : null
}
