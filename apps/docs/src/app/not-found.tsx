import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="prose">
      <h1>Page not found</h1>
      <p>
        Try the <Link href="/components/">components</Link>.
      </p>
    </div>
  )
}
