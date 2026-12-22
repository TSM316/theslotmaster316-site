import { SiteLink } from './SiteLink'
import { Radio, Video } from 'lucide-react'
import { LINKS } from '../config'

export function UpcomingStrip() {
  return (
    <section className="border-b border-gold/15 bg-panel">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 md:grid-cols-3">
        <article className="glass-card rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Weekly stream</p>
          <h2 className="mt-2 font-display text-3xl text-white">
            Sunday 9:00 PM CT
          </h2>
          <p className="mt-2 text-sm text-white/70">
            Bonus hunts, high-limit action, and handpays with the Casino Crew.
          </p>
        </article>
        <article id="where-to-watch" className="glass-card rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Where to watch</p>
          <h2 className="mt-2 font-display text-3xl text-white">Sunday Night Slots</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { label: 'YouTube', href: LINKS.youtubeLive },
              { label: 'Twitch', href: LINKS.twitch },
              { label: 'X', href: LINKS.x },
            ].map(({ label, href }) => (
              <SiteLink key={label} href={href} aria-label={`Watch on ${label}`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold/50 px-3 text-sm font-semibold text-gold-bright hover:bg-gold/10">
                {label}
              </SiteLink>
            ))}
          </div>
        </article>
        <article className="glass-card flex flex-col justify-between rounded-2xl p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">This week</p>
            <h2 className="mt-2 font-display text-3xl text-white">Fresh casino sessions</h2>
            <p className="mt-2 text-sm text-white/70">
              New slot videos land on the channel between Sunday broadcasts.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <SiteLink
              href={LINKS.youtubeStreams}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright"
            >
              <Video size={16} aria-hidden="true" />
              Stream archive
            </SiteLink>
            <SiteLink
              href={LINKS.x}
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright"
            >
              <Radio size={16} aria-hidden="true" />
              Follow on X
            </SiteLink>
          </div>
        </article>
      </div>
    </section>
  )
}
