import { SiteLink } from './SiteLink'
import { Play, ShoppingBag } from 'lucide-react'
import { BRAND, LINKS } from '../config'
import { CountdownTimer } from './CountdownTimer'

export function Hero() {
  return (
    <section id="top" className="casino-backdrop relative overflow-hidden">
      <div className="casino-grid absolute inset-0" />
      <div className="grain" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-panel/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright">
            <span className="h-2 w-2 rounded-full bg-emerald" />
            Live Sundays 9 PM CT
          </div>
          <h1 className="font-display text-6xl leading-[0.9] text-white sm:text-7xl lg:text-8xl">
            THE SLOT MASTER{' '}
            <span className="gold-text mt-1 block">316</span>
          </h1>
          <p className="mt-4 font-display text-3xl tracking-[0.12em] text-gold sm:text-4xl">
            {BRAND.tagline}
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Join Corey and the Casino Crew for Sunday Night Slots, live from the casino floor
            every Sunday at 9 PM Central. Catch the bonus rounds and tell Corey in chat when
            he’s walking away from the wrong machine.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <SiteLink
              href={LINKS.youtubeLive}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-5 py-3 text-sm font-semibold text-gold-bright transition hover:border-gold hover:bg-gold/10"
            >
              <Play size={16} aria-hidden="true" />
              Watch on YouTube
            </SiteLink>
            <SiteLink
              href={LINKS.twitch}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6441a5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#754bcc]"
            >
              <Play size={16} fill="currentColor" aria-hidden="true" />
              Watch on Twitch
            </SiteLink>
            <SiteLink
              href="#new-drop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian transition hover:bg-gold-bright"
            >
              <ShoppingBag size={17} aria-hidden="true" />
              Shop Merch
            </SiteLink>
          </div>
          <p className="mt-4 text-sm leading-6 text-white/75">
            Follow free on Twitch for live alerts.{' '}
            <SiteLink href="#crew" className="font-semibold text-gold-bright underline underline-offset-4 hover:text-white">
              See subscriber and member perks
            </SiteLink>
          </p>
          <div className="mt-8 max-w-xl">
            <CountdownTimer />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-[460px]">
          <div className="absolute -inset-6 rounded-[2rem] bg-gold/15 blur-3xl" />
          <div className="hero-portrait hero-portrait-billboard relative rounded-[1.6rem]">
            <img
              src="/images/face-corey.webp"
              width={392}
              height={610}
              fetchPriority="high"
              decoding="async"
              alt="Corey, The Slot Master 316, reacting during a casino session"
            />
          </div>
          <div className="relative z-10 mx-auto mt-4 w-full max-w-[372px] rounded-xl border border-gold/30 bg-obsidian/70 px-4 py-3 text-center backdrop-blur-md">
            <p className="font-display text-2xl tracking-[0.12em] text-gold-bright">COREY</p>
            <p className="text-sm text-white/70">The Slot Master 316 · Wichita, Kansas</p>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-gold/20 bg-panel/80 py-3">
        <div data-nosnippet="" aria-hidden="true" className="marquee-track gap-10 text-sm font-semibold uppercase tracking-[0.24em] text-gold/80">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="flex gap-10 px-5">
              <span>Sunday 9 PM CT</span>
              <span>Bonus Hunts</span>
              <span>High-Limit Action</span>
              <span>Handpays</span>
              <span>Casino Crew</span>
              <span>YouTube · Twitch · X</span>
              <span>New Merch Drop</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
