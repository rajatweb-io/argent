import { components, groups } from '@/content/components'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Components' }

export default function Components() {
  return (
    <>
      <h1>Components</h1>
      <p className="lead">
        {components.length} components. All but ThemeToggle are on both web and React Native.
      </p>
      {groups.map((group) => (
        <section key={group} aria-labelledby={group}>
          <h2 id={group}>{group}</h2>
          <ul className="index">
            {components
              .filter((component) => component.group === group)
              .map(({ slug, name, summary }) => (
                <li key={slug}>
                  <Link href={`/components/${slug}/`}>{name.replace('Provider', '')}</Link>
                  <span>{summary}</span>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  )
}
