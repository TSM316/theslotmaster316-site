export const SHOP_BASE_URL =
  import.meta.env.VITE_SHOP_BASE_URL || 'https://shop.theslotmaster316.com'

export const BRAND = {
  name: 'The Slot Master 316',
  creator: 'Corey',
  tagline: "World's Goodest Slot Player",
  domain: 'theslotmaster316.com',
  subscribersLabel: '46K',
} as const

export const FEATURED_STREAM = {
  id: 'qXC_8PIus04',
  title: 'LIVE Slot Machine Bonus Hunt: Can We Hit a MAJOR Tonight? Sunday Night Slots',
} as const

const YOUTUBE_CHANNEL = 'https://www.youtube.com/@theslotmaster316'
const UPLOADS_PLAYLIST = 'UUSjQxRROT9kJIzTXDzDMnHw'

export const LINKS = {
  youtube: YOUTUBE_CHANNEL,
  youtubeJoin: `${YOUTUBE_CHANNEL}/join`,
  youtubeLive: `${YOUTUBE_CHANNEL}/live`,
  youtubeStreams: `${YOUTUBE_CHANNEL}/streams`,
  youtubeVideos: `${YOUTUBE_CHANNEL}/videos`,
  uploadsPlaylist: `https://www.youtube.com/playlist?list=${UPLOADS_PLAYLIST}`,
  uploadsEmbed: `https://www.youtube-nocookie.com/embed/videoseries?list=${UPLOADS_PLAYLIST}`,
  featuredStream: `https://www.youtube.com/watch?v=${FEATURED_STREAM.id}`,
  featuredEmbed: `https://www.youtube-nocookie.com/embed/${FEATURED_STREAM.id}`,
  twitch: 'https://www.twitch.tv/theslotmaster316',
  twitchSubscribe: 'https://www.twitch.tv/subs/theslotmaster316',
  instagram: 'https://www.instagram.com/theslotmaster316/',
  x: 'https://x.com/SlotMaster316',
  amazon: 'https://www.amazon.com/shop/theslotmaster316',
  shop: SHOP_BASE_URL,
  catalog: `${SHOP_BASE_URL}/collections/all`,
  support: `${SHOP_BASE_URL}/contact`,
  returns: `${SHOP_BASE_URL}/pages/returns-faq`,
  bubbasPicks: 'https://www.youtube.com/@BubbasPicks316',
  threeGuysOneBroad: 'https://www.youtube.com/@3Guys1Broad',
} as const

export const SCHEDULE = {
  timezone: 'America/Chicago',
  weekday: 0,
  startHour: 21,
  startMinute: 0,
  endHour: 23,
  endMinute: 30,
  label: 'Every Sunday at 9:00 PM CT',
} as const
