import { SiteLink } from './SiteLink'
import { LINKS } from '../config'
import { AnalyticsSettingsButton } from './AnalyticsConsent'

const COPYRIGHT_YEAR = new Date().getFullYear()

const SOCIALS = [
  { href: LINKS.youtube, label: 'YouTube' },
  { href: LINKS.twitch, label: 'Twitch' },
  { href: LINKS.instagram, label: 'Instagram' },
  { href: LINKS.x, label: 'X' },
  { href: LINKS.shop, label: 'Merch Store' },
  { href: LINKS.amazon, label: 'Amazon Storefront' },
]

export function Footer({ home }: { home: boolean }) {
  return (
    <footer id="footer" className="border-t border-gold/20 bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Casino Crew</p>
        <h2 className="mt-2 font-display text-5xl text-white">Join the Action</h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Follow the Sunday night stream, shop the new drop, and keep up with Corey across every
          official channel.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {SOCIALS.map((item) => (
            <SiteLink
              key={item.label}
              href={item.href}
              className="glass-card rounded-2xl px-4 py-5 text-center font-semibold text-gold-bright transition hover:border-gold/60"
            >
              {item.label}
            </SiteLink>
          ))}
        </div>

        <nav aria-label="More from The Slot Master 316" className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm font-semibold text-gold-bright">
          <SiteLink href="/">Home</SiteLink>
          <SiteLink href={home ? '#new-drop' : '/#new-drop'}>Official merch</SiteLink>
          <SiteLink href="/videos">Slot videos and schedule</SiteLink>
          <SiteLink href={home ? '#news' : '/#news'}>Jackpots and gambling news</SiteLink>
          <SiteLink href="/podcast">Podcast episodes</SiteLink>
          <SiteLink href="/about">About Corey</SiteLink>
          <SiteLink href="/contact">Contact and order help</SiteLink>
        </nav>
        <div className="mt-10 flex flex-col gap-3 border-t border-gold/15 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>More from 316</p>
          <div className="flex flex-wrap gap-4">
            <SiteLink
              href={LINKS.bubbasPicks}
              className="hover:text-gold-bright"
            >
              BubbasPicks316
            </SiteLink>
            <SiteLink
              href={LINKS.threeGuysOneBroad}
              className="hover:text-gold-bright"
            >
              3 Guys 1 Broad Podcast
            </SiteLink>
          </div>
        </div>

        <div className="mt-8 border-t border-gold/15 pt-6 text-sm leading-6 text-white/70">
          <p>
            Casino content is for adults of legal gambling age. Gambling involves risk and can lead to losses.{' '}
            <SiteLink className="text-gold-bright underline underline-offset-4" href="https://www.ncpgambling.org/help-treatment/">
              Get confidential support
            </SiteLink>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p suppressHydrationWarning>© {COPYRIGHT_YEAR} The Slot Master 316</p>
            <SiteLink className="text-gold-bright underline underline-offset-4" href="/privacy/">Privacy policy</SiteLink>
            <AnalyticsSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  )
}
