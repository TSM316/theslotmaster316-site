import { SCHEDULE } from '../config'

export type CountdownState = {
  isLive: boolean
  days: number
  hours: number
  minutes: number
  seconds: number
  targetLabel: string
}

type ChicagoParts = {
  weekday: string
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

const chicagoTime = new Intl.DateTimeFormat('en-US', {
  timeZone: SCHEDULE.timezone,
  weekday: 'short',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
  hourCycle: 'h23',
})

function getChicagoParts(date: Date): ChicagoParts {
  const parts = chicagoTime.formatToParts(date)

  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '0'

  return {
    weekday: read('weekday'),
    year: Number(read('year')),
    month: Number(read('month')),
    day: Number(read('day')),
    hour: Number(read('hour')),
    minute: Number(read('minute')),
    second: Number(read('second')),
  }
}

function chicagoLocalToUtcMs(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second = 0,
): number {
  let utc = Date.UTC(year, month - 1, day, hour, minute, second)

  for (let i = 0; i < 4; i += 1) {
    const parts = getChicagoParts(new Date(utc))
    const asUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
    )
    const desired = Date.UTC(year, month - 1, day, hour, minute, second)
    utc += desired - asUtc
  }

  return utc
}

function addChicagoDays(parts: ChicagoParts, days: number): ChicagoParts {
  const utcGuess = Date.UTC(parts.year, parts.month - 1, parts.day + days, 12, 0, 0)
  return getChicagoParts(new Date(utcGuess))
}

function splitDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

export function getSundayCountdown(now = new Date()): CountdownState {
  const parts = getChicagoParts(now)
  const weekday = WEEKDAY_INDEX[parts.weekday] ?? 0
  const minutesNow = parts.hour * 60 + parts.minute
  const liveStart = SCHEDULE.startHour * 60 + SCHEDULE.startMinute
  const liveEnd = SCHEDULE.endHour * 60 + SCHEDULE.endMinute
  const isSunday = weekday === SCHEDULE.weekday
  const isLive = isSunday && minutesNow >= liveStart && minutesNow < liveEnd

  if (isLive) {
    return {
      isLive: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetLabel: 'Scheduled show time for Sunday Night Slots',
    }
  }

  let daysUntilSunday = (SCHEDULE.weekday - weekday + 7) % 7
  if (daysUntilSunday === 0 && minutesNow >= liveStart) {
    daysUntilSunday = 7
  }

  const targetDay = daysUntilSunday === 0 ? parts : addChicagoDays(parts, daysUntilSunday)
  const targetMs = chicagoLocalToUtcMs(
    targetDay.year,
    targetDay.month,
    targetDay.day,
    SCHEDULE.startHour,
    SCHEDULE.startMinute,
  )

  return {
    isLive: false,
    ...splitDuration(targetMs - now.getTime()),
    targetLabel: 'Next live stream Sunday 9:00 PM CT',
  }
}
