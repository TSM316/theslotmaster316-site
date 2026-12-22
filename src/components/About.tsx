import { ExternalLink } from 'lucide-react'
import { BRAND, LINKS } from '../config'

export function About() {
  return (
    <section id="about" className="casino-backdrop relative overflow-hidden py-16 sm:py-20">
      <div className="grain" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="hero-portrait mx-auto w-full max-w-sm rounded-[1.5rem]">
          <img
            src="/images/face-corey.webp"
            width={392}
            height={610}
            loading="lazy"
            decoding="async"
            alt="Corey, known on stream as The Slot Master 316"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">The creator</p>
          <h2 className="mt-2 font-display text-5xl text-white sm:text-6xl">
            About The Slot Master 316
          </h2>
          <div className="mt-6 space-y-4 text-base leading-7 text-white/75">
            <p>
              Corey is The Slot Master 316, the {BRAND.tagline.toLowerCase()} from the 316. The
              channel is built around live casino slot play: roaming the floor, bouncing when a
              machine goes cold, and staying loud when a bonus finally lands.
            </p>
            <p>
              Sunday night is the main event. At 9:00 PM CT the Casino Crew shows up on YouTube and
              X for bonus hunts, high-limit sessions, and the handpays that turn a quiet night into
              a story. Between streams, the channel keeps the reels moving with fresh casino
              sessions and big-win recaps.
            </p>
            <p>
              This is entertainment from a real casino floor, with a community that treats every
              Sunday like a hometown broadcast. If you want the gear Corey and the crew wear on
              stream, visit the official merch store or browse the Amazon storefront.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={LINKS.amazon}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian hover:bg-gold-bright"
            >
              Amazon Gear Storefront
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a
              href={LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-gold/35 px-5 py-3 text-sm font-semibold text-gold-bright hover:bg-gold/10"
            >
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
