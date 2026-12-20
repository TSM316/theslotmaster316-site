import { Radio, Video } from 'lucide-react'
import { LINKS } from '../config'
import { useSundayCountdown } from '../hooks/useSundayCountdown'

export function UpcomingStrip() {
  const countdown = useSundayCountdown()

  return (
    <section className="border-b border-gold/15 bg-panel">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 md:grid-cols-3">
        <article className="glass-card rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Upcoming stream</p>
          <h2 className="mt-2 font-display text-3xl text-white">
            {countdown.isLive ? 'Live right now' : 'Sunday 9:00 PM CT'}
          </h2>
          <p className="mt-2 text-sm text-white/70">
            Bonus hunts, high-limit action, and handpays with the Casino Crew.
          </p>
        </article>
        <article className="glass-card rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Where to watch</p>
          <h2 className="mt-2 font-display text-3xl text-white">YouTube and X</h2>
          <p className="mt-2 text-sm text-white/70">
            The Sunday show simulcasts on both channels at 9:00 PM CT.
          </p>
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
            <a
              href={LINKS.youtubeStreams}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright"
            >
              <Video size={16} aria-hidden="true" />
              Live streams
            </a>
            <a
              href={LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright"
            >
              <Radio size={16} aria-hidden="true" />
              Follow on X
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
