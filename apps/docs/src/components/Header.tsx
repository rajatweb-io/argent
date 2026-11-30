'use client'

import { ThemeToggle } from '@rajatweb/argent'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  ['/get-started/', 'Get started'],
  ['/components/', 'Components'],
  ['/metal/', 'Metal'],
  ['/accessibility/', 'Accessibility'],
] as const

export function Header() {
  const path = usePathname()
  return (
    <header className="header">
      <Link href="/" className="brand">
        <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true">
          <path d="M11 1.2a7 7 0 1 0 0 13.6A5.6 5.6 0 0 1 11 1.2z" fill="currentColor" />
        </svg>
        Argent
      </Link>
      <nav aria-label="Main">
        {links.map(([href, text]) => (
          <Link key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>
            {text}
          </Link>
        ))}
        <a href="https://github.com/rajatweb-io/argent">GitHub</a>
      </nav>
      <ThemeToggle />
    </header>
  )
}
