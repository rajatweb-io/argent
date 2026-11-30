'use client'

import { Button, Input, Select } from '@rajatweb/argent'
import { Code } from './Code'
import { choices, defaults, useSite, type SiteMetal } from './SiteProvider'

const names: Record<keyof typeof choices, string> = {
  metal: 'Metal',
  finish: 'Finish',
  pairing: 'Pairing',
  accent: 'Accent',
  corners: 'Corners',
}

const labels: Record<string, string> = {
  fine: 'Fine 999',
  britannia: 'Britannia 958',
  sterling: 'Sterling 925',
  coin: 'Coin 900',
  gold: 'Gold 750',
  dark: 'Oxidised',
  rose: 'Rose vermeil',
}

const label = (value: string) => labels[value] ?? value[0]!.toUpperCase() + value.slice(1)

export function settingsCode(settings: SiteMetal): string {
  const props = (Object.keys(settings) as (keyof SiteMetal)[])
    .filter((key) => settings[key] !== defaults[key])
    .map((key) => `  ${key}="${settings[key]}"`)
  return props.length ? `<ArgentProvider\n${props.join('\n')}\n>` : '<ArgentProvider>'
}

export function Studio() {
  const { settings, set } = useSite()
  return (
    <section className="studio" aria-labelledby="studio">
      <h2 id="studio">Studio</h2>
      <p>Choose a metal and the whole site changes with it.</p>
      <div className="studio__fields">
        {(Object.keys(choices) as (keyof typeof choices)[]).map((key) => (
          <Select
            key={key}
            label={names[key]}
            size="sm"
            value={settings[key]}
            options={choices[key].map((value) => ({ value, label: label(value) }))}
            onValueChange={(value) => set({ [key]: value })}
          />
        ))}
        <Input
          label="Initials"
          size="sm"
          maxLength={3}
          value={settings.maker}
          onValueChange={(maker) => set({ maker })}
        />
      </div>
      <Code label="Your settings as code">{settingsCode(settings)}</Code>
      <Button size="sm" variant="ghost" onClick={() => set(defaults)}>
        Reset
      </Button>
    </section>
  )
}
