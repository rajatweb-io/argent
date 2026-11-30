import { resolveMetal, type Metal, type MetalSettings } from '@rajatweb/argent-core'
import { createContext, useContext } from 'react'
import { useTheme } from '../theme'

export const MetalContext = createContext<MetalSettings>(resolveMetal({}))

/** Metal of the plate around this component, if there is one. */
export const PlateMetalContext = createContext<Metal | null>(null)

/** The metal settings in use. Outside an ArgentProvider these are the defaults. */
export function useMetal(): MetalSettings {
  return useContext(MetalContext)
}

/** Metal for controls here: the opposite of the plate, or of the page theme. */
export function useControlMetal(): Metal {
  const { metal } = useMetal()
  const plate = useContext(PlateMetalContext)
  const { name } = useTheme()
  if (plate) return plate === 'oxidised' ? metal : 'oxidised'
  return name === 'dark' ? metal : 'oxidised'
}
