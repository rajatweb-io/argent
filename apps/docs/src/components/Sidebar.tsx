'use client'

import { components, groups } from '@/content/components'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Sidebar() {
  const path = usePathname()
  return (
    <nav className="sidebar" aria-label="Components">
      {groups.map((group) => (
        <div key={group}>
          <h2>{group}</h2>
          <ul>
            {components
              .filter((component) => component.group === group)
              .map(({ slug, name }) => {
                const href = `/components/${slug}/`
                return (
                  <li key={slug}>
                    <Link href={href} aria-current={path === href ? 'page' : undefined}>
                      {name.replace('Provider', '')}
                    </Link>
                  </li>
                )
              })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
