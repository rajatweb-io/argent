import { Code } from '@/components/Code'
import { Demo } from '@/components/demos'
import { NativeDemo, Platforms } from '@/components/Platforms'
import { PropsTable } from '@/components/PropsTable'
import { components } from '@/content/components'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return components.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const component = components.find((candidate) => candidate.slug === slug)
  return { title: component?.name, description: component?.summary }
}

export default async function ComponentPage({ params }: Params) {
  const { slug } = await params
  const component = components.find((candidate) => candidate.slug === slug)
  if (!component) notFound()
  const { name, summary, web, native, nativeStory, accessibility, dos, donts } = component

  return (
    <article>
      <h1>{name.replace('Provider', '')}</h1>
      <p className="lead">{summary}</p>
      <Platforms
        web={
          <>
            <div className="demo">
              <Demo slug={slug} />
            </div>
            <Code label={`${name} on the web`}>{web}</Code>
            <h2>Props</h2>
            <PropsTable name={name} platform="web" />
          </>
        }
        native={
          native && nativeStory ? (
            <>
              <NativeDemo story={nativeStory} name={name} />
              <Code label={`${name} on React Native`}>{native}</Code>
              <h2>Props</h2>
              <PropsTable name={name} platform="native" />
            </>
          ) : (
            <p>{name} is only on the web.</p>
          )
        }
      />
      <h2>Accessibility</h2>
      <ul>
        {accessibility.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <div className="advice">
        <div>
          <h2>Do</h2>
          <ul>
            {dos.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Don&rsquo;t</h2>
          <ul>
            {donts.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
