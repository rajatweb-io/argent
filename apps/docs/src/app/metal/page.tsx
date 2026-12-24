import { Dashboard } from '@/components/Dashboard'
import { Studio } from '@/components/Studio'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Metal' }

const metals = [
  ['fine', 'Fine', '999', 'The whitest silver.'],
  ['britannia', 'Britannia', '958', 'Softer and bright.'],
  ['sterling', 'Sterling', '925', 'The default.'],
  ['coin', 'Coin', '900', 'Warm, with more copper.'],
  ['gold', 'Gold', '750', 'Eighteen carat.'],
  ['oxidised', 'Oxidised', '', 'Silver darkened on purpose. Used for contrast plates.'],
  ['vermeil', 'Vermeil', '', 'Gold over silver. An accent.'],
  ['rose', 'Rose vermeil', '', 'Rose gold over silver. An accent.'],
  ['coral', 'Coral', '', 'Enamel, not metal: coral to orange. An accent.'],
  ['mint', 'Mint', '', 'Enamel: mint green. An accent.'],
  ['sky', 'Sky', '', 'Enamel: sky blue. An accent.'],
] as const

export default function Metal() {
  return (
    <>
      <div className="prose">
        <h1>Metal</h1>
        <p className="lead">
          <em>Argent</em> is silver, in French and in heraldry. So the system has metals instead of
          a palette.
        </p>
      </div>
      <div className="bench wide">
        <Dashboard />
        <Studio />
      </div>
      <div className="prose">
        <h2>Eight metals</h2>
        <ul className="metals">
          {metals.map(([id, name, fineness, note]) => (
            <li key={id}>
              <span className="swatch" data-argent-metal={id} aria-hidden="true" />
              <strong>
                {name} {fineness}
              </strong>
              <span>{note}</span>
            </li>
          ))}
        </ul>
        <h2>Opposite metals</h2>
        <p>
          A control takes the opposite metal from what it sits on: oxidised on silver and gold, and
          your metal on oxidised. So a button stands out without a brand colour.
        </p>
        <h2>Status in the engraver&rsquo;s code</h2>
        <p>
          Engravers show the colours of heraldry as patterns of lines. A plate that needs fixing
          gets upright red lines, and one that is done gets diagonal green ones. Argent itself is
          plain.
        </p>
        <h2>The hallmark</h2>
        <p>
          Initials, a crescent for silver or a circled dot for gold, and the fineness. It is
          decoration: real hallmarks are controlled by law in many countries.
        </p>
      </div>
    </>
  )
}
