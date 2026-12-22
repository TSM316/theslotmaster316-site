import { useState } from 'react'
import { CalendarClock, ExternalLink, ListVideo, Play, Video } from 'lucide-react'
import { FEATURED_STREAM, LINKS } from '../config'
import { RECENT_STREAMS } from '../data/streams'

export function WatchLive() {
  const [playing, setPlaying] = useState<'uploads' | 'replay' | null>(null)
  const uploads = playing === 'uploads'
  const title = uploads ? 'Latest videos from The Slot Master 316' : FEATURED_STREAM.title

  return (
    <section id="watch" className="bg-panel py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Sundays at 9 PM Central
            </p>
            <h2 className="mt-2 font-display text-5xl text-white sm:text-6xl">Sunday Night Slots Live &amp; Replays</h2>
          </div>
          <a
            href={LINKS.youtubeLive}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright hover:text-gold"
          >
            <Video size={16} aria-hidden="true" />
            Watch live on YouTube
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="glass-card overflow-hidden rounded-2xl">
            <div id="youtube-player" className="aspect-video min-h-[200px] bg-black">
              {playing ? (
                <iframe
                  key={playing}
                  className="h-full w-full"
                  src={uploads ? `${LINKS.uploadsEmbed}&autoplay=1` : `${LINKS.featuredEmbed}?autoplay=1`}
                  title={title}
                  allow="autoplay; encrypted-media; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  data-replay="true"
                  data-video-id={FEATURED_STREAM.id}
                  aria-label={`Play replay of ${FEATURED_STREAM.title}`}
                  className="group relative grid h-full w-full cursor-pointer place-items-center focus-visible:outline-offset-[-4px]"
                  onClick={() => setPlaying('replay')}
                >
                  <img
                    className="absolute inset-0 h-full w-full object-cover"
                    src={`https://i.ytimg.com/vi/${FEATURED_STREAM.id}/hqdefault.jpg`}
                    alt=""
                    width={480}
                    height={360}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-obsidian shadow-lg group-hover:bg-gold-bright">
                    <Play size={18} fill="currentColor" aria-hidden="true" />
                    Play replay
                  </span>
                </button>
              )}
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {uploads ? 'Channel uploads' : 'Featured replay'}
              </p>
              <h3 aria-live="polite" className="mt-2 text-xl font-semibold text-white">{title}</h3>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button
                  type="button"
                  aria-controls="youtube-player"
                  data-analytics={uploads ? undefined : 'video'}
                  data-replay={uploads ? 'true' : undefined}
                  data-video-id={uploads ? FEATURED_STREAM.id : undefined}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-semibold text-obsidian hover:bg-gold-bright"
                  onClick={() => setPlaying(uploads ? 'replay' : 'uploads')}
                >
                  <ListVideo size={18} aria-hidden="true" />
                  {uploads ? 'Play featured replay' : 'Play latest uploads'}
                </button>
                <a
                  href={uploads ? LINKS.uploadsPlaylist : LINKS.featuredStream}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  {uploads ? 'Open uploads on YouTube' : 'Open this replay on YouTube'}
                </a>
              </div>
            </div>
          </div>

          <aside id="schedule" className="glass-card rounded-2xl p-6">
            <div className="mb-4 inline-flex items-center gap-2 text-gold">
              <CalendarClock size={18} aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em]">When to Tune In</p>
            </div>
            <h3 className="font-display text-4xl text-white">Sunday Night Slots</h3>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-white/75">
              <li className="rounded-xl border border-gold/20 bg-obsidian/50 p-4">
                <p className="font-semibold text-gold-bright">Sundays 9:00 PM CT</p>
                <p>Live on YouTube and X for bonus hunts, high-limit action, and handpays.</p>
              </li>
              <li className="rounded-xl border border-gold/20 bg-obsidian/50 p-4">
                <p className="font-semibold text-gold-bright">New slot videos</p>
                <p>New slot sessions, Shorts, and casino wins land on the channel through the week.</p>
              </li>
              <li className="rounded-xl border border-gold/20 bg-obsidian/50 p-4">
                <p className="font-semibold text-gold-bright">Missed a show?</p>
                <a
                  href={LINKS.youtubeStreams}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-white"
                >
                  Browse past streams on YouTube
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>
            <a className="mt-5 inline-block font-semibold text-gold-bright underline underline-offset-4" href="/videos">
              Show times, full replays and slot highlights
            </a>
          </aside>
        </div>

        <div className="mt-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h3 className="font-display text-4xl text-white">Latest Slot Machine Videos</h3>
            <a
              href={LINKS.youtubeVideos}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-gold-bright"
            >
              Latest on YouTube
            </a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {RECENT_STREAMS.map((video) => (
              <a
                key={video.id}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card overflow-hidden rounded-2xl transition hover:border-gold/50"
              >
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-gold">{video.published}</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-white">{video.title}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
