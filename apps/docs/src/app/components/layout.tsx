import { Sidebar } from '@/components/Sidebar'
import type { ReactNode } from 'react'

export default function ComponentsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="docs wide">
      <Sidebar />
      <div className="docs__body">{children}</div>
    </div>
  )
}
