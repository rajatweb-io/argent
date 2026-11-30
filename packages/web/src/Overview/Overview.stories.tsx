import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accordion } from '../Accordion/Accordion'
import { Badge } from '../Badge/Badge'
import { Button } from '../Button/Button'
import { Checkbox } from '../Checkbox/Checkbox'
import { Dialog } from '../Dialog/Dialog'
import { Hallmark } from '../Hallmark/Hallmark'
import { Input } from '../Input/Input'
import { Popover } from '../Popover/Popover'
import { RadioGroup } from '../RadioGroup/RadioGroup'
import { Select } from '../Select/Select'
import { Switch } from '../Switch/Switch'
import { Tabs } from '../Tabs/Tabs'
import { Tooltip } from '../Tooltip/Tooltip'
import { GlowButton } from '../GlowButton/GlowButton'
import { ToastProvider, useToast } from '../Toast/Toast'

const row = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 12,
  alignItems: 'center',
  marginBottom: 14,
} as const
const parts = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))',
  gap: '36px 56px',
  fontFamily: 'var(--argent-font-family-sans)',
} as const
const pair = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
  gap: '18px 20px',
} as const
const stack = { display: 'grid', gap: 12, justifyItems: 'start' } as const

const plans = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale', disabled: true },
]

function Overlays() {
  const toast = useToast()
  return (
    <div style={row}>
      <Dialog
        title="Delete project?"
        description="This cannot be undone."
        trigger={<Button variant="outline">Dialog</Button>}
        footer={<Button variant="danger">Delete</Button>}
      />
      <Popover label="Filters" trigger={<Button variant="outline">Popover</Button>}>
        Nothing to filter yet.
      </Popover>
      <Tooltip content="Copy link">
        <Button variant="outline">Tooltip</Button>
      </Tooltip>
      <Button
        variant="outline"
        onClick={() =>
          toast({ title: 'Saved', description: 'Your changes are live.', tone: 'success' })
        }
      >
        Toast
      </Button>
    </div>
  )
}

/** Every core component on one page. */
function Showcase() {
  return (
    <ToastProvider>
      <div style={parts}>
        <section aria-labelledby="show-actions">
          <h2 id="show-actions">Actions</h2>
          <div style={row}>
            <Button>Save changes</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Delete</Button>
            <Button loading>Saving</Button>
          </div>
          <div style={row}>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <GlowButton>Start a project</GlowButton>
          </div>
        </section>
        <section aria-labelledby="show-fields">
          <h2 id="show-fields">Fields</h2>
          <div style={pair}>
            <Input label="Email" placeholder="you@example.com" hint="We never share it." />
            <Input label="Postcode" defaultValue="SW" error="Enter a full postcode." />
            <Select label="Plan" options={plans} defaultValue="growth" />
            <Input label="Company" placeholder="Optional" />
          </div>
        </section>
        <section aria-labelledby="show-choices">
          <h2 id="show-choices">Choices</h2>
          <div style={pair}>
            <div style={stack}>
              <Checkbox label="Send me updates" defaultChecked />
              <Checkbox label="Remember me" />
              <Switch label="Notifications" defaultChecked />
              <Switch label="Sound" />
            </div>
            <RadioGroup label="Plan" options={plans} defaultValue="starter" />
          </div>
        </section>
        <section aria-labelledby="show-display">
          <h2 id="show-display">Display</h2>
          <Tabs
            label="Project"
            items={[
              { value: 'overview', label: 'Overview', content: 'Project overview.' },
              { value: 'activity', label: 'Activity', content: 'Recent activity.' },
              { value: 'billing', label: 'Billing', content: 'Billing.' },
            ]}
          />
          <div style={row}>
            <Badge>Draft</Badge>
            <Badge variant="solid">New</Badge>
            <Badge tone="success">Paid</Badge>
            <Badge tone="warning">Due</Badge>
            <Badge tone="danger">Late</Badge>
            <Badge tone="info">Sent</Badge>
            <Hallmark />
          </div>
        </section>
        <section aria-labelledby="show-overlays">
          <h2 id="show-overlays">Overlays</h2>
          <Overlays />
        </section>
        <section aria-labelledby="show-accordion">
          <h2 id="show-accordion">Accordion</h2>
          <Accordion
            items={[
              { value: 'time', title: 'How long does it take?', content: 'Two to four weeks.' },
              { value: 'cost', title: 'What does it cost?', content: 'Each project is quoted.' },
            ]}
          />
        </section>
      </div>
    </ToastProvider>
  )
}

const meta = {
  title: 'Overview/All components',
  component: Showcase,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Showcase>

export default meta

export const Default: StoryObj<typeof meta> = {}
