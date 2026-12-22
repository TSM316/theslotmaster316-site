import { useLayoutEffect } from 'react'
import { About } from './components/About'
import { AnalyticsConsent } from './components/AnalyticsConsent'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MerchShowcase } from './components/MerchShowcase'
import { UpcomingStrip } from './components/UpcomingStrip'
import { WatchLive } from './components/WatchLive'
import { Guide } from './components/Guide'
import type { PagePath } from './pages'

export default function App({ path = '/' }: { path?: PagePath }) {
  const home = path === '/'
  // Follow incoming section links after React has mounted their targets.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen bg-obsidian text-white">
      <a
        href={home ? '#new-drop' : '#main'}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-obsidian"
      >
        {home ? 'Skip to merch' : 'Skip to content'}
      </a>
      <Header home={home} />
      <main id="main">
        {home ? (
          <>
            <Hero />
            <UpcomingStrip />
            <MerchShowcase />
            <WatchLive />
            <About />
          </>
        ) : <Guide path={path} />}
      </main>
      <Footer />
      <AnalyticsConsent />
    </div>
  )
}
