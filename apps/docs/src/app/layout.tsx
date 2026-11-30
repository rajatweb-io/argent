import { Header } from '@/components/Header'
import { SiteProvider } from '@/components/SiteProvider'
import '@rajatweb/argent/styles.css'
import { themeScript } from '@rajatweb/argent'
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import type { ReactNode } from 'react'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ui.rajatweb.io'),
  title: {
    default: 'Argent UI: metal components for React and React Native',
    template: '%s | Argent UI',
  },
  description:
    'An open-source design system made of silver and gold. Accessible components for React and React Native from one set of tokens.',
  openGraph: { type: 'website', siteName: 'Argent UI' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geist.variable} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteProvider>
          <Header />
          <main id="main">{children}</main>
          <footer className="footer">
            <p>
              Argent UI is open source under the MIT licence. Made by{' '}
              <a href="https://rajatweb.io">Rajat</a>. Try every component in{' '}
              <a href="https://storybook.rajatweb.io">Storybook</a>.
            </p>
          </footer>
        </SiteProvider>
      </body>
    </html>
  )
}
