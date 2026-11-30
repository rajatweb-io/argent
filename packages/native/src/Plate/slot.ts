import { createContext } from 'react'
import type { PlateBox } from '../Salver/layout'

/** Where the Salver has put a plate, and how the plate says it is in use. */
export const PlateSlotContext = createContext<{ box: PlateBox; onActive: () => void } | null>(null)
