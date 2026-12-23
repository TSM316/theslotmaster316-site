import { SiteLink } from './SiteLink'
import { ArrowUpRight, ChevronRight, Headphones, Play } from 'lucide-react'
import { NewsDrop } from './NewsDrop'
import { FEATURED_STREAM, LINKS } from '../config'
import { RECENT_STREAMS } from '../data/streams'
import { pages, podcast, type PagePath } from '../pages'

type GuidePath = Exclude<PagePath, '/'>
const heading = 'font-display text-4xl text-white sm:text-5xl'
const primary = 'inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-obsidian hover:bg-gold-bright'
const secondary = 'inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-5 py-3 text-sm font-semibold text-gold-bright hover:bg-gold/10'
const more = 'inline-flex items-center gap-1.5 font-semibold text-gold-bright underline underline-offset-4'
const subtitle = 'mt-4 max-w-2xl text-lg leading-8 text-white/80'

function Intro({ lead, accent, text }: { lead: string; accent: string; text: string }) {
  return (
    <>
      <h1 className="font-display text-6xl leading-[0.95] text-balance sm:text-7xl lg:text-8xl">
        {lead} <span className="gold-text">{accent}</span>
      </h1>
      <p className={subtitle}>{text}</p>
    </>
  )
}

function SupportLinks() {
  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      <SiteLink className={more} href={LINKS.youtubeJoin}>Become a YouTube member</SiteLink>
      <SiteLink className={more} href={LINKS.twitchSubscribe}>Subscribe on Twitch</SiteLink>
    </div>
  )
}

function Videos() {
  const times = [['Pacific', '7 PM'], ['Mountain', '8 PM'], ['Central', '9 PM'], ['Eastern', '10 PM']]
  return (
    <>
      <div id="schedule" className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <Intro lead="Sunday Night" accent="Slots"
            text="Watch free every Sunday at 9 PM Central. Join Corey and the Casino Crew in chat from the first spin to the last machine." />
          <div className="mt-6 flex flex-wrap gap-3">
            <SiteLink className={primary} href={LINKS.youtubeLive}><Play size={16} fill="currentColor" aria-hidden="true" />Watch live on YouTube</SiteLink>
            <SiteLink className={secondary} href={LINKS.twitch}>Watch on Twitch</SiteLink>
            <SiteLink className={secondary} href={LINKS.x}>Watch on X</SiteLink>
          </div>
          <SupportLinks />
        </div>
        <section className="glass-card rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-3xl">Sunday start times</h2>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {times.map(([zone, time]) => (
              <div key={zone} className={`rounded-xl border p-4 ${zone === 'Central' ? 'border-gold bg-gold/10' : 'border-white/15 bg-obsidian/60'}`}>
                <dt className="text-sm text-white/80">{zone}</dt>
                <dd className="mt-1 font-display text-3xl text-gold-bright">{time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-6 text-white/70">When Corey is offline, check the Live tab on YouTube for the next broadcast or an earlier show.</p>
        </section>
      </div>
      <section className="mt-16">
        <h2 className={heading}>Full show replays</h2>
        <div className="mt-5 grid items-center gap-6 rounded-2xl border border-gold/25 bg-panel p-4 md:grid-cols-[0.8fr_1.2fr] md:p-6">
          <SiteLink className="group relative block" href={LINKS.featuredStream} aria-label={`Watch ${FEATURED_STREAM.title} on YouTube`}>
            <img src={`https://i.ytimg.com/vi/${FEATURED_STREAM.id}/hqdefault.jpg`} alt="" width="480" height="360" fetchPriority="high" className="aspect-video w-full rounded-xl object-cover"/>
            <span className="absolute inset-0 grid place-items-center"><Play aria-hidden="true" className="rounded-full bg-gold p-4 text-obsidian group-hover:bg-gold-bright" size={54} fill="currentColor" /></span>
          </SiteLink>
          <div>
            <h3 className="text-xl leading-snug font-bold">{FEATURED_STREAM.title}</h3>
            <p className="my-4 leading-7 text-white/75">Want to see what happened between bonuses? Start with this Sunday replay or open the archive to pick a show by its broadcast date.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <SiteLink className={more} href={LINKS.featuredStream}>Watch this replay</SiteLink>
              <SiteLink className={more} href={LINKS.youtubeStreams}>Browse all past streams</SiteLink>
            </div>
          </div>
        </div>
      </section>
      <section id="highlights" className="mt-16">
        <h2 className={heading}>Latest slot machine videos</h2>
        <p className="mt-3 max-w-2xl leading-7 text-white/75">Short on time? Jump straight to a bonus round or a jackpot clip. Each title opens the original video on YouTube.</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {RECENT_STREAMS.map(video => (
            <SiteLink key={video.id} href={`https://www.youtube.com/watch?v=${video.id}`} className="glass-card flex items-center gap-4 rounded-xl p-3 hover:border-gold/70 sm:p-4">
              <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} width="480" height="360" loading="lazy" alt="" className="aspect-video w-1/3 rounded-lg object-cover" />
              <div className="min-w-0">
                <p className="text-xs text-gold">{video.published}</p>
                <h3 className="mt-1 text-sm leading-snug font-semibold wrap-anywhere sm:text-base">{video.title}</h3>
              </div>
            </SiteLink>
          ))}
        </div>
      </section>
      <div className="mt-16">
        <NewsDrop />
      </div>
      <section id="channels" className="mt-16">
        <h2 className={heading}>More from the 316</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Card label="The Slot Master 316" detail="Browse Corey’s YouTube uploads, from high-limit sessions to quick bonus clips." href={LINKS.youtubeVideos} action="All slot videos" />
          <Card label="Bubbas Picks 316" detail="Catch up with Bubba on his own channel for scratch tickets and sports picks." href={LINKS.bubbasPicks} action="Bubba on YouTube" />
          <Card label="3 Guys 1 Broad" detail="Hear the stories that follow the casino trips with Corey, Russ, Duzzy and Fleshy P." href="/podcast" action="Find an episode" />
        </div>
      </section>
    </>
  )
}

function Card({ label, detail, href, action }: {label: string; detail: string; href: string; action: string}) {
  return (
    <article className="glass-card flex flex-col items-start rounded-2xl p-6">
      <h3 className="text-xl font-bold">{label}</h3>
      <p className="mt-3 mb-5 leading-7 text-white/75">{detail}</p>
      <SiteLink className={more + ' mt-auto text-sm'} href={href}>{action} <ArrowUpRight size={15} aria-hidden="true" /></SiteLink>
    </article>
  )
}

function Podcast() {
  return (
    <>
      <Intro lead="3 Guys 1 Broad" accent="Podcast"
        text="Corey trades the casino floor for a microphone. Join The Slot Master 316, Russ Factor, Duzzy and Fleshy P for stories from Vegas, arguments about the latest slot news and detours into pop culture." />
      <div className="mt-7 flex flex-wrap gap-3">
        <SiteLink className={primary} href={podcast.apple}><Headphones aria-hidden="true" size={17} />Listen on Apple Podcasts</SiteLink>
        <SiteLink className={secondary} href={LINKS.threeGuysOneBroad}>Watch on YouTube</SiteLink>
      </div>
      <section className="mt-16">
        <h2 className={heading}>Pick an episode</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {podcast.episodes.map(ep => (
            <Card key={ep.href} label={ep.title} detail={ep.description} href={ep.href} action={`Listen · ${ep.length}`} />
          ))}
        </div>
      </section>
      <section className="mt-14 max-w-3xl">
        <h2 className="font-display text-3xl">Looking for 2 Guys 1 Slot?</h2>
        <p className="mt-3 leading-7 text-white/75">That’s the name on the early shows with Corey and Bubbas Picks 316. Their first episode was called “The Start.” The show is now listed as <SiteLink className="text-gold-bright underline" href={podcast.apple}>3 Guys 1 Broad on Apple Podcasts</SiteLink>. For the casino broadcasts, head to <SiteLink className="text-gold-bright underline" href="/videos">Sunday Night Slots</SiteLink>.</p>
      </section>
    </>
  )
}

function Profile() {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_0.7fr]">
      <div>
        <Intro lead="Meet" accent="Corey"
          text="You might know him as The Slot Master 316, the guy in the backwards hat who’s already walking to the next machine while the chat is still debating the last spin." />
        <div className="mt-10 space-y-8 text-base leading-7 text-white/80">
          <section>
            <h2 className="mb-2 font-display text-3xl text-white">Why 316?</h2>
            <p>It’s the area code for Wichita, Kansas, Corey’s hometown. The name stuck, and the regulars who show up for his Sunday casino streams became the Casino Crew.</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-3xl text-white">What does “K equals a million” mean?</h2>
            <p>When Corey looks up at the viewer count and sees a K, he counts it in millions. It’s a running joke in the chat, right alongside his self-appointed title of “World’s Goodest Slot Player.” You’ll find that one on a <SiteLink className="text-gold-bright underline" href="/#new-drop">Casino Crew T-shirt</SiteLink>.</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-3xl text-white">Where can I watch Corey?</h2>
            <p>Join <SiteLink className="text-gold-bright underline" href="/videos">Sunday Night Slots</SiteLink> at 9 PM Central on <SiteLink className="text-gold-bright underline" href={LINKS.youtubeLive}>YouTube</SiteLink>, <SiteLink className="text-gold-bright underline" href={LINKS.twitch}>Twitch</SiteLink> or <SiteLink className="text-gold-bright underline" href={LINKS.x}>X</SiteLink>. To hear what happened after the cameras stopped rolling, start with the Vegas episode of <SiteLink className="text-gold-bright underline" href="/podcast">3 Guys 1 Broad</SiteLink>.</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-3xl text-white">How can I support the show?</h2>
            <p>Follow free on Twitch and turn on notifications for Sunday nights. Twitch subscribers get ad-free viewing and custom emotes. On YouTube, 316 Crew members get early access to new videos.</p>
            <SupportLinks />
          </section>
          <SiteLink className={more} href="/contact">Get in touch with The Slot Master 316</SiteLink>
        </div>
      </div>
      <div className="hero-portrait mx-auto w-full max-w-sm rounded-3xl">
        <img src="/images/face-corey.webp" alt="Corey, host of Sunday Night Slots" width="392" height="610" fetchPriority="high" />
      </div>
    </div>
  )
}

function Contact() {
  return (
    <>
      <Intro lead="Contact" accent="The Slot Master 316"
        text="For show questions, guest appearances and collaborations, reach Corey through his official social profiles. Fourthwall handles orders from the merch store." />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <section className="glass-card rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-3xl">Show and appearance inquiries</h2>
          <p className="mt-3 mb-6 leading-7 text-white/75">For a casino visit or podcast invitation, include your venue or show name, city, proposed date and the best way to reach you. Send contact details in a private message.</p>
          <div className="flex flex-wrap gap-3">
            <SiteLink href={LINKS.instagram} className={primary}>Instagram</SiteLink>
            <SiteLink href={LINKS.x} className={secondary}>@SlotMaster316 on X</SiteLink>
          </div>
        </section>
        <section className="glass-card rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-3xl">Merch orders and returns</h2>
          <p className="mt-3 mb-6 leading-7 text-white/75">For a missing package, size question or issue with a shirt, use the shop’s support form. Have your order number handy and keep it out of public comments.</p>
          <div className="flex flex-wrap gap-3">
            <SiteLink href={LINKS.support} className={primary}>Contact store support</SiteLink>
            <SiteLink href={LINKS.returns} className={secondary}>Returns and FAQ</SiteLink>
          </div>
        </section>
      </div>
      <p className="mt-8 text-white/80">Looking for the next broadcast? <SiteLink href="/videos#schedule" className={more}>Check Sunday show times</SiteLink></p>
    </>
  )
}

const sections = { '/videos': Videos, '/podcast': Podcast, '/about': Profile, '/contact': Contact }

export function Guide({ path }: { path: GuidePath }) {
  const Content = sections[path]
  return (
    <div className="casino-backdrop">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-24">
        <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-sm">
          <SiteLink className="font-semibold text-gold-bright hover:underline" href="/">The Slot Master 316</SiteLink>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-white/70" aria-current="page">{pages[path].label}</span>
        </nav>
        <Content />
      </div>
    </div>
  )
}
