import { SiteLink } from './SiteLink'
import { LINKS } from '../config'

const button = 'inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition'
const outline = button + ' border border-gold/50 text-gold-bright hover:bg-gold/10'

export function UpcomingStrip() {
  return (
    <section id="crew" aria-label="Watch free or support the show" className="border-b border-gold/15 bg-panel">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 md:grid-cols-3">
        <article id="where-to-watch" className="glass-card flex flex-col rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Where to watch</p>
          <h2 className="mt-2 font-display text-3xl text-white">Sunday Night Slots</h2>
          <p className="mt-2 mb-4 text-sm leading-6 text-white/75">
            Watch free on Sundays at 9 PM Central. Missed a show?{' '}
            <SiteLink href={LINKS.youtubeStreams} className="text-gold-bright underline underline-offset-4">Catch the replay</SiteLink>.
          </p>
          <div className="mt-auto flex flex-wrap gap-2">
            {[
              { label: 'YouTube', href: LINKS.youtubeLive },
              { label: 'Twitch', href: LINKS.twitch },
              { label: 'X', href: LINKS.x },
            ].map(({ label, href }) => (
              <SiteLink key={label} href={href} aria-label={`Watch on ${label}`} className={outline + ' min-w-11'}>
                {label}
              </SiteLink>
            ))}
          </div>
        </article>
        <article className="glass-card flex flex-col items-start rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">YouTube membership</p>
          <h2 className="mt-2 font-display text-3xl text-white">Join the 316 Crew</h2>
          <p className="mt-2 mb-4 text-sm leading-6 text-white/75">
            Get early access to new videos, a loyalty badge and custom emoji for comments and live chat.
          </p>
          <SiteLink href={LINKS.youtubeJoin} className={outline + ' mt-auto'}>
            Become a YouTube member
          </SiteLink>
        </article>
        <article className="glass-card flex flex-col items-start rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ceb1ff]">Twitch subscription</p>
          <h2 className="mt-2 font-display text-3xl text-white">Bring the emotes</h2>
          <p className="mt-2 mb-4 text-sm leading-6 text-white/75">
            Watch ad-free, wear your sub badge and give Corey a “Come on now” in chat with one of 21 custom emotes.
          </p>
          <SiteLink href={LINKS.twitchSubscribe} className={button + ' mt-auto bg-[#6441a5] text-white hover:bg-[#754bcc]'}>
            Subscribe on Twitch
          </SiteLink>
        </article>
      </div>
    </section>
  )
}
