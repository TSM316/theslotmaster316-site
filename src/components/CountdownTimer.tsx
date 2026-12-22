import { SiteLink } from './SiteLink'
import { Radio } from 'lucide-react'
import { LINKS } from '../config'
import { useSundayCountdown } from '../hooks/useSundayCountdown'

function pad(value: number) {
  return String(value).padStart(2, '0')
}

export function CountdownTimer({ compact = false }: { compact?: boolean }) {
  const countdown = useSundayCountdown()

  if (countdown?.isLive) {
    return (
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4">
        <div className="flex items-center gap-3">
          <Radio className="text-gold" size={22} aria-hidden="true" />
          <p className="font-display text-3xl text-gold-bright">Sunday Night Slots</p>
        </div>
        <p className="text-sm leading-6 text-white/80">
          Check the stream on{' '}
          <SiteLink href={LINKS.twitch} className="font-semibold text-gold-bright underline underline-offset-4">Twitch</SiteLink>
          {' or '}
          <SiteLink href={LINKS.youtubeLive} className="font-semibold text-gold-bright underline underline-offset-4">YouTube</SiteLink>
        </p>
      </div>
    )
  }

  const units = [
    { label: 'Days', value: countdown?.days },
    { label: 'Hrs', value: countdown?.hours },
    { label: 'Min', value: countdown?.minutes },
    { label: 'Sec', value: countdown?.seconds },
  ]

  return (
    <div data-countdown="" data-nosnippet="" className={`glass-card rounded-2xl ${compact ? 'px-4 py-4' : 'px-5 py-5'}`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Next Live Stream
        </p>
        <p className="text-xs text-white/60">Sunday 9:00 PM CT</p>
      </div>
      <div role="timer" aria-label="Time until the next scheduled stream" className="grid grid-cols-4 gap-2 sm:gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-xl border border-gold/25 bg-obsidian/70 px-2 py-3 text-center"
          >
            <p className="font-display text-3xl text-gold-bright sm:text-4xl">{unit.value === undefined ? '–' : pad(unit.value)}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.10em] text-white/70">{unit.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
