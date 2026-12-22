import { ExternalLink } from 'lucide-react'
import { LINKS } from '../config'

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
              Corey is the Wichita, Kansas creator behind The Slot Master 316. The 316 in the
              name is Wichita’s area code. The “World’s Goodest Slot Player” part is up for
              debate, especially in the live chat.
            </p>
            <p>
              On Sunday nights, the Casino Crew follows Corey from one machine to the next.
              Sometimes the bonus lands. Sometimes the chat wants to know why he moved just
              when things were getting good.
            </p>
            <p>
              <a className="text-gold-bright underline underline-offset-4" href="/about">Meet Corey and the Casino Crew</a>
              {' '}or hear the stories behind the streams on the{' '}
              <a className="text-gold-bright underline underline-offset-4" href="/podcast">3 Guys 1 Broad podcast</a>.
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
