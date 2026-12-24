'use client'

import {
  ArgentProvider,
  type Accent,
  type BaseMetal,
  type Corners,
  type Finish,
  type Pairing,
} from '@rajatweb/argent'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type SiteMetal = {
  metal: BaseMetal
  finish: Finish
  pairing: Pairing
  accent: Accent
  corners: Corners
  maker: string
}

export const defaults: SiteMetal = {
  metal: 'sterling',
  finish: 'satin',
  pairing: 'mixed',
  accent: 'vermeil',
  corners: 'round',
  maker: 'Ag',
}

export const choices = {
  metal: ['fine', 'britannia', 'sterling', 'coin', 'gold'],
  finish: ['satin', 'brushed', 'mirror'],
  pairing: ['mixed', 'bright', 'dark'],
  accent: ['rose', 'vermeil', 'coral', 'mint', 'sky', 'none'],
  corners: ['round', 'square', 'chamfer', 'scoop'],
} as const

// A new name drops choices saved by older versions, which stored the old defaults too.
const KEY = 'argent-site-choices'

type Site = {
  settings: SiteMetal
  set: (change: Partial<SiteMetal>) => void
  platform: string
  setPlatform: (platform: string) => void
}

const SiteContext = createContext<Site | null>(null)

export function useSite(): Site {
  const site = useContext(SiteContext)
  if (!site) throw new Error('useSite must be used inside SiteProvider')
  return site
}

function readSaved(): Partial<SiteMetal> {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, unknown>
    const valid = Object.entries(choices).filter(([key, values]) =>
      (values as readonly unknown[]).includes(saved[key]),
    )
    const result: Partial<SiteMetal> = Object.fromEntries(valid.map(([key]) => [key, saved[key]]))
    if (typeof saved.maker === 'string') result.maker = saved.maker.slice(0, 3)
    return result
  } catch {
    return {}
  }
}

/** The metal chosen in the studio dresses the whole site. */
export function SiteProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(defaults)
  const [platform, setPlatform] = useState('web')

  // Saved choices are read after hydration, so the server and first client render agree.
  useEffect(() => {
    const saved = readSaved()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- storage is only readable here
    if (Object.keys(saved).length) setSettings((current) => ({ ...current, ...saved }))
  }, [])

  function set(change: Partial<SiteMetal>) {
    const next = { ...settings, ...change }
    setSettings(next)
    try {
      // Only what differs from the defaults, so better defaults reach returning visitors.
      const chosen = Object.entries(next).filter(
        ([key, value]) => value !== defaults[key as keyof SiteMetal],
      )
      localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(chosen)))
    } catch {
      // Storage is unavailable: the choice lasts for this visit.
    }
  }

  return (
    <SiteContext.Provider value={{ settings, set, platform, setPlatform }}>
      <ArgentProvider {...settings}>{children}</ArgentProvider>
    </SiteContext.Provider>
  )
}
