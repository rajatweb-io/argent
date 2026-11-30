import { Dashboard } from '@/components/Dashboard'
import { Showcase } from '@/components/Showcase'
import { Studio } from '@/components/Studio'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <section className="hero wide">
        <h1>Components made of metal</h1>
        <p className="lead">
          Argent is an open-source design system for React and React Native. Pick a silver or gold,
          a finish and a shape, and every component is cut from it.
        </p>
        <p className="row">
          <Link
            className="argent-button argent-metal-control"
            data-variant="solid"
            data-size="lg"
            href="/get-started/"
          >
            Get started
          </Link>
          <Link className="argent-button" data-variant="outline" data-size="lg" href="/components/">
            See components
          </Link>
        </p>
      </section>
      <div className="bench wide">
        <Dashboard />
        <Studio />
      </div>
      <p className="wide note">The workout above is sample data.</p>
      <div className="wide">
        <Showcase />
      </div>
      <section className="wide reasons" aria-label="Why Argent">
        <div>
          <h2>One light</h2>
          <p>
            One light follows your pointer across every plate, and one gold line shows where you
            are.
          </p>
        </div>
        <div>
          <h2>Two platforms</h2>
          <p>
            React and React Native share prop names, tokens and rules. Tests fail if they drift.
          </p>
        </div>
        <div>
          <h2>Readable metal</h2>
          <p>Text contrast is tested on every shade of every metal, under every finish.</p>
        </div>
        <div>
          <h2>Status without colour</h2>
          <p>Red and green come with the line patterns that engravers have used for centuries.</p>
        </div>
      </section>
    </>
  )
}
