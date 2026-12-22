export const pages = {
  '/': {
    title: 'The Slot Master 316 | Live Casino Slots & Official Merch',
    description: 'Watch Sunday Night Slots with Corey at 9 PM Central on YouTube and X. Catch slot machine bonus hunts, replay casino highlights and shop Casino Crew shirts.',
    label: 'The Slot Master 316',
  },
  '/videos': {
    title: 'Sunday Night Slots Schedule & Videos | The Slot Master 316',
    description: 'Find the Sunday Night Slots start time in your time zone, watch The Slot Master 316 live on YouTube or X, and catch up on bonus rounds and full replays.',
    label: 'Slot videos and schedule',
  },
  '/podcast': {
    title: '3 Guys 1 Broad Podcast | The Slot Master 316',
    description: 'Hear Corey, Russ Factor, Duzzy and Fleshy P swap Vegas stories and debate casino news. Pick an episode on Apple Podcasts or watch 3 Guys 1 Broad on YouTube.',
    label: 'Podcast',
  },
  '/about': {
    title: 'Who Is The Slot Master 316? Meet Corey & the Casino Crew',
    description: 'Meet Corey, the Wichita creator behind Sunday Night Slots. Find out why he chose 316, what the Casino Crew calls a million and where to watch the next show.',
    label: 'About Corey',
  },
  '/contact': {
    title: 'Contact The Slot Master 316 | Show Inquiries & Merch Help',
    description: 'Reach The Slot Master 316 for show questions and appearances, or contact Fourthwall for help with Casino Crew shirt sizes, shipping, orders and returns.',
    label: 'Contact',
  },
} as const

export type PagePath = keyof typeof pages

export function pagePath(path: string): PagePath {
  const clean = path.replace(/\/(index\.html)?$/, '')
  return Object.hasOwn(pages, clean) ? clean as PagePath : '/'
}

export const podcast = {
  apple: 'https://podcasts.apple.com/us/podcast/3-guys-1-broad/id1654031393',
  episodes: [
    {
      title: 'Back from Vegas',
      description: 'The crew reunites in the studio to compare trips. Duzzy and Fleshy P have a casino run to tell Corey about, and Pey Pey keeps coming up.',
      length: '1 hr 14 min',
      href: 'https://podcasts.apple.com/us/podcast/the-gangs-back-3-guys-1-broad-live/id1654031393?i=1000774387165',
    },
    {
      title: 'A split in the slot community',
      description: 'Corey, Russ, Duzzy and Fleshy P take up the disagreement between Bad Bet Adam and PDSlots. Hear both sides and decide where you land.',
      length: '1 hr 28 min',
      href: 'https://podcasts.apple.com/us/podcast/were-breaking-down-the-biggest-slot-drama-right-now/id1654031393?i=1000776174102',
    },
    {
      title: 'Russ gets the birthday treatment',
      description: 'Russ takes questions from the rest of the crew. Then the conversation turns to The Roulette Master and whether April Fools’ Day still works.',
      length: '1 hr 2 min',
      href: 'https://podcasts.apple.com/us/podcast/we-put-russ-on-the-hot-seat-for-his-birthday-and-he/id1654031393?i=1000758910739',
    },
  ],
}
