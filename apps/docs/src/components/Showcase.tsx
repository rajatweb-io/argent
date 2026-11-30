'use client'

import {
  Accordion,
  Badge,
  Button,
  Checkbox,
  Dialog,
  Hallmark,
  Input,
  Popover,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  Tooltip,
  GlowButton,
  ToastProvider,
  useToast,
} from '@rajatweb/argent'

const plans = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale', disabled: true },
]

function Overlays() {
  const toast = useToast()
  return (
    <div className="row">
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
export function Showcase() {
  return (
    <ToastProvider>
      <div className="showcase">
        <section aria-labelledby="show-actions">
          <h2 id="show-actions">Actions</h2>
          <div className="row">
            <Button>Save changes</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Delete</Button>
            <Button loading>Saving</Button>
          </div>
          <div className="row">
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <GlowButton>Start a project</GlowButton>
          </div>
        </section>
        <section aria-labelledby="show-fields">
          <h2 id="show-fields">Fields</h2>
          <div className="pair">
            <Input label="Email" placeholder="you@example.com" hint="We never share it." />
            <Input label="Postcode" defaultValue="SW" error="Enter a full postcode." />
            <Select label="Plan" options={plans} defaultValue="growth" />
            <Input label="Company" placeholder="Optional" />
          </div>
        </section>
        <section aria-labelledby="show-choices">
          <h2 id="show-choices">Choices</h2>
          <div className="pair">
            <div className="stack">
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
          <div className="row">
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
