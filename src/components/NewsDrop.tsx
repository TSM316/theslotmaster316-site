import { SiteLink } from './SiteLink'
import { useState } from 'react'
import { ArrowUpRight, Newspaper, Radio, Trophy } from 'lucide-react'
import { newsLists } from '../data/newsWire'

const filters = [
  { id: 'top', label: 'Top stories' },
  { id: 'jackpots', label: 'Jackpots' },
  { id: 'gambling', label: 'Gambling news' },
] as const
const date = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/Chicago',
})
const time = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'America/Chicago',
})

function publishedAt(value: string) {
  // Some releases provide only a calendar date. Don't invent a timestamp or shift the day.
  if (value.length === 10) return date.format(new Date(value + 'T12:00:00Z'))
  const stamp = new Date(value)
  return date.format(stamp) + ' · ' + time.format(stamp).replace(/\s/g, ' ') + ' CT'
}

export function NewsDrop() {
  const [topic, setTopic] = useState<keyof typeof newsLists>('top')
  const stories = newsLists[topic]

  return (
    <section id="news" aria-labelledby="news-title" className="scroll-mt-1">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-gold uppercase">
            <Radio size={17} aria-hidden="true" />316 News Drop
          </p>
          <h2 id="news-title" className="font-display text-4xl leading-tight text-white min-[390px]:text-5xl sm:text-6xl">
            Jackpots <span className="text-gold">&amp;</span> Gambling News
          </h2>
        </div>
        <div className="flex flex-wrap gap-1 rounded-3xl border border-gold/25 bg-obsidian p-1" role="group" aria-label="Filter news">
          {filters.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={topic === id} aria-controls="news-list"
              onClick={() => setTopic(id)}
              className={`min-h-10 cursor-pointer rounded-full px-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                topic === id ? 'bg-gold text-obsidian' : 'text-white/80 hover:bg-gold/10 hover:text-gold-bright'
              }`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{stories.length} {filters.find(f => f.id === topic)?.label} headlines</p>
      <ul id="news-list" className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-gold/25 bg-panel">
        {stories.map(story => {
          const jackpot = story.category === 'jackpots'
          const Icon = jackpot ? Trophy : Newspaper
          return (
            <li key={story.url}>
              <SiteLink href={story.url} data-news-topic={story.category}
                className="group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-gold/5 focus-visible:outline-offset-[-4px] sm:gap-5 sm:px-6">
                <span className={`hidden size-10 shrink-0 place-items-center rounded-full sm:grid ${
                  jackpot ? 'bg-gold/10 text-gold-bright' : 'bg-white/5 text-white/70'
                }`}>
                  <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[0.98rem] leading-snug font-semibold wrap-anywhere text-white group-hover:text-gold-bright sm:text-[1.075rem]">
                    {story.title}
                  </h3>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs leading-5 text-white/65">
                    <span className={jackpot ? 'font-semibold text-gold-bright' : 'font-semibold text-white/85'}>
                      {jackpot ? 'Jackpot' : 'Gambling'}
                    </span>
                    <span className="border-l border-white/25 pl-2.5">{story.source}</span>
                    <time dateTime={story.published} className="tabular-nums">{publishedAt(story.published)}</time>
                  </p>
                  <span className="sr-only">Opens the original story in a new tab or window</span>
                </div>
                <ArrowUpRight size={19} className="shrink-0 text-white/45 group-hover:text-gold-bright" aria-hidden="true" />
              </SiteLink>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-xs leading-5 text-white/60">
        We check for new stories every three hours. Times are Central. Each headline opens the original report in a new tab or window.
      </p>
    </section>
  )
}
