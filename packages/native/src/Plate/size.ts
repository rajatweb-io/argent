import { createContext } from 'react'

/** Measured size of the plate around a component. */
export const PlateSizeContext = createContext<{ width: number; height: number } | null>(null)
