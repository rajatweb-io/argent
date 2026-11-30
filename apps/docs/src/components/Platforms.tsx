'use client'

import { Tabs, useTheme } from '@rajatweb/argent'
import type { ReactNode } from 'react'
import { useSite } from './SiteProvider'

/** Web and React Native side by side. The choice carries from page to page. */
export function Platforms({ web, native }: { web: ReactNode; native: ReactNode }) {
  const { platform, setPlatform } = useSite()
  return (
    <Tabs
      label="Platform"
      className="platforms"
      value={platform}
      onValueChange={setPlatform}
      items={[
        { value: 'web', label: 'Web', content: web },
        { value: 'native', label: 'React Native', content: native },
      ]}
    />
  )
}

/** The real React Native component, drawn in the browser. */
export function NativeDemo({ story, name }: { story: string; name: string }) {
  const { settings } = useSite()
  const theme = useTheme()
  const globals = Object.entries({
    theme,
    metal: settings.metal,
    finish: settings.finish,
    corners: settings.corners,
  })
    .map(([key, value]) => `${key}:${value}`)
    .join(';')
  return (
    <iframe
      className="native"
      loading="lazy"
      title={`${name} on React Native`}
      src={`/native/iframe.html?id=${story}&viewMode=story&globals=${globals}`}
    />
  )
}
