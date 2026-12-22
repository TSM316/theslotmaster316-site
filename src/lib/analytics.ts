import { FEATURED_STREAM, LINKS } from '../config'
import { PRODUCTS } from '../data/products'
import { RECENT_STREAMS } from '../data/streams'

const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
export const analyticsConfigured = /^G-[A-Z0-9]{6,20}$/.test(id ?? '')
export const analyticsKey = 'tsm316:analytics:v1'
export type Choice = 'allow' | 'decline'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}
const disabledKey = `ga-disable-${id}` as const
let initialized = false
let active = false

export function privacyRequested() {
  const browser = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string }
  const dnt = browser.doNotTrack ?? browser.msDoNotTrack ?? (window as Window & { doNotTrack?: string }).doNotTrack
  return browser.globalPrivacyControl === true || dnt === '1' || dnt === 'yes'
}

export function savedChoice(): Choice | null {
  try {
    const choice = localStorage.getItem(analyticsKey)
    if (choice === 'allow' || choice === 'decline') return choice
  } catch {
    // Private browsing may block storage. Never infer permission.
  }
  return null
}

function enable() {
  if (initialized) {
    window[disabledKey] = false
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
    return
  }

  // Basic consent mode. Only create the queue and load Google's code after opt-in.
  initialized = true
  window.dataLayer ??= []
  window.gtag = function () { window.dataLayer!.push(arguments) }
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('consent', 'update', { analytics_storage: 'granted' })
  window.gtag('js', new Date())
  window.gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_prefix: 'tsm316',
    cookie_domain: location.hostname,
    cookie_expires: 90 * 24 * 60 * 60,
    cookie_update: false,
    cookie_flags: 'SameSite=Lax;Secure',
    // Use the known canonical path for each public page, never search strings or fragments.
    page_location: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? location.origin + '/',
    page_referrer: document.referrer ? new URL(document.referrer).origin + '/' : '',
  })

  const script = document.createElement('script')
  script.async = true
  script.referrerPolicy = 'no-referrer'
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.append(script)
}

function eraseCookies() {
  // Leave Fourthwall's and any other site's cookies alone.
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0]
    if (!/^tsm316_ga(?:_[A-Z0-9]+)?$/.test(name)) continue
    const expired = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax'
    document.cookie = expired
    document.cookie = expired + '; Domain=' + location.hostname
  }
}

export function applyChoice(choice: Choice | null) {
  if (!analyticsConfigured) return
  const allowed = choice === 'allow' && !privacyRequested()
  if (allowed && !active) {
    if (!initialized && window[disabledKey]) return
    enable()
    active = true
    // Capture before React removes the replay button or changes the swatch.
    document.addEventListener('click', track, true)
  } else if (!allowed) {
    if (active) {
      active = false
      document.removeEventListener('click', track, true)
      window[disabledKey] = true
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    }
    try {
      eraseCookies()
    } catch {
      // A browser that restricts access to cookies must still be able to opt out.
    }
  }
}

function track(event: MouseEvent) {
  if (!active || !(event.target instanceof Element)) return
  if (privacyRequested()) {
    applyChoice('decline')
    return
  }
  // Send only known catalog and video values, never link URLs or arbitrary DOM text.
  const control = event.target.closest<HTMLElement>('a[href],button,[data-shirt-color]')
  if (!control) return
  const send = (name: string, data: Record<string, string>) =>
    window.gtag?.('event', name, { ...data, send_to: id })

  const swatch = control.closest<HTMLElement>('[data-shirt-color]')
  if (swatch) {
    if (swatch.getAttribute('aria-pressed') === 'true') return // Deselecting a preview.
    const productId = swatch.closest<HTMLElement>('[data-product]')?.dataset.product
    const item = PRODUCTS.find(p => p.id === productId)
    const color = item?.colors.find(c => c.name === swatch.dataset.shirtColor)
    if (item && color) send('shirt_color_select', { product_id: item.id, shirt_color: color.name })
    return
  }

  if (control.matches('[data-replay], button[aria-label^="Play replay"]')) {
    return send('replay_click', { destination: 'embedded', video_id: FEATURED_STREAM.id })
  }
  if (!(control instanceof HTMLAnchorElement)) {
    if (control.dataset.analytics === 'video') send('replay_click', { destination: 'uploads' })
    return
  }

  const href = control.origin + control.pathname
  const product = PRODUCTS.find(p => p.href === href)
  if (product) return send('shop_click', { destination: 'product', product_id: product.id })
  if (href === LINKS.catalog || href === LINKS.shop.replace(/\/?$/, '/')) {
    return send('shop_click', { destination: href === LINKS.catalog ? 'catalog' : 'store' })
  }
  if (href === LINKS.twitch) return send('stream_click', { destination: 'twitch' })
  if (href === LINKS.twitchSubscribe || href === LINKS.youtubeJoin) {
    return send('membership_click', { destination: href === LINKS.twitchSubscribe ? 'twitch' : 'youtube' })
  }
  if (href === LINKS.youtubeLive || href === LINKS.youtubeStreams) {
    return send('stream_click', { destination: href === LINKS.youtubeLive ? 'live' : 'streams' })
  }
  if (href === LINKS.youtubeVideos) return send('replay_click', { destination: 'videos' })
  if (control.href === LINKS.uploadsPlaylist) return send('replay_click', { destination: 'youtube_uploads' })
  if (href === 'https://www.youtube.com/watch') {
    const videoId = new URLSearchParams(control.search).get('v')
    const video = [FEATURED_STREAM, ...RECENT_STREAMS].find(v => v.id === videoId)
    if (video) send('replay_click', { destination: 'youtube', video_id: video.id })
  }
}
