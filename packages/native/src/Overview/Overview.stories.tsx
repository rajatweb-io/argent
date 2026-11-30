import type { Meta, StoryObj } from '@storybook/react-native'
import type { ReactNode } from 'react'
import { View } from 'react-native'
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
import { Label } from '../Label'

const plans = [
  { value: 'starter', label: 'Starter' },
  { value: 'growth', label: 'Growth' },
  { value: 'scale', label: 'Scale', disabled: true },
]

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: 14 }}>
      <Label accessibilityRole="header" style={{ fontSize: 15, opacity: 0.7 }}>
        {title}
      </Label>
      {children}
    </View>
  )
}

function Row({ children }: { children: ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      {children}
    </View>
  )
}

function Showcase() {
  return (
    <View style={{ gap: 36 }}>
      <Part title="Actions">
        <Row>
          <Button>Save changes</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Delete</Button>
          <Button loading>Saving</Button>
        </Row>
        <Row>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <GlowButton>Start a project</GlowButton>
        </Row>
      </Part>
      <Part title="Fields">
        <Input label="Email" placeholder="you@example.com" hint="We never share it." />
        <Input label="Postcode" defaultValue="SW" error="Enter a full postcode." />
        <Select label="Plan" options={plans} defaultValue="growth" />
      </Part>
      <Part title="Choices">
        <View>
          <Checkbox label="Send me updates" defaultChecked />
          <Checkbox label="Remember me" />
          <Switch label="Notifications" defaultChecked />
          <Switch label="Sound" />
        </View>
        <RadioGroup label="Plan" options={plans} defaultValue="starter" />
      </Part>
      <Part title="Display">
        <Tabs
          label="Project"
          items={[
            { value: 'overview', label: 'Overview', content: 'Project overview.' },
            { value: 'activity', label: 'Activity', content: 'Recent activity.' },
            { value: 'billing', label: 'Billing', content: 'Billing.' },
          ]}
        />
        <Row>
          <Badge>Draft</Badge>
          <Badge variant="solid">New</Badge>
          <Badge tone="success">Paid</Badge>
          <Badge tone="warning">Due</Badge>
          <Badge tone="danger">Late</Badge>
          <Badge tone="info">Sent</Badge>
        </Row>
        <Hallmark />
      </Part>
      <Part title="Overlays">
        <Row>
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
            <Button variant="outline">Hold for tooltip</Button>
          </Tooltip>
        </Row>
      </Part>
      <Part title="Accordion">
        <Accordion
          items={[
            { value: 'time', title: 'How long does it take?', content: 'Two to four weeks.' },
            { value: 'cost', title: 'What does it cost?', content: 'Each project is quoted.' },
          ]}
        />
      </Part>
    </View>
  )
}

const meta = {
  title: 'Overview/All components',
  component: Showcase,
} satisfies Meta<typeof Showcase>

export default meta

export const Default: StoryObj<typeof meta> = {}
