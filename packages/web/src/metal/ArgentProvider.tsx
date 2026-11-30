import { resolveMetal, type MetalContract, type MetalSettings } from '@rajatweb/argent-core'
import {
  createContext,
  useContext,
  useMemo,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { cx } from '../cx'

const MetalContext = createContext<MetalSettings>(resolveMetal({}))

/** The metal settings in use. Outside an ArgentProvider these are the defaults. */
export function useMetal(): MetalSettings {
  return useContext(MetalContext)
}

export type ArgentProviderProps = MetalContract &
  Omit<ComponentProps<'div'>, keyof MetalContract> & { children?: ReactNode }

/** Chooses the metal and structure for everything inside it. */
export function ArgentProvider({
  metal,
  finish,
  pairing,
  accent,
  corners,
  cornerSize,
  groove,
  texture,
  patina,
  maker,
  className,
  style,
  ...rest
}: ArgentProviderProps) {
  const settings = useMemo(
    () =>
      resolveMetal({
        metal,
        finish,
        pairing,
        accent,
        corners,
        cornerSize,
        groove,
        texture,
        patina,
        maker,
      }),
    [metal, finish, pairing, accent, corners, cornerSize, groove, texture, patina, maker],
  )
  return (
    <MetalContext.Provider value={settings}>
      <div
        {...rest}
        className={cx('argent-root', className)}
        data-argent-base={settings.metal}
        data-finish={settings.finish}
        style={
          {
            '--argent-texture': settings.texture,
            '--argent-patina': settings.patina,
            '--argent-groove': `${settings.groove}px`,
            ...style,
          } as CSSProperties
        }
      />
    </MetalContext.Provider>
  )
}
