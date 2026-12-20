import { About } from './components/About'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MerchShowcase } from './components/MerchShowcase'
import { UpcomingStrip } from './components/UpcomingStrip'
import { WatchLive } from './components/WatchLive'

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-white">
      <a
        href="#new-drop"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-obsidian"
      >
        Skip to merch
      </a>
      <Header />
      <main>
        <Hero />
        <UpcomingStrip />
        <MerchShowcase />
        <WatchLive />
        <About />
      </main>
      <Footer />
    </div>
  )
}
