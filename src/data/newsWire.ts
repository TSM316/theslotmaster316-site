import stories from './news.json'

// A busy evening of business coverage shouldn't push every jackpot off the front page.
const jackpots = stories.filter(story => story.category === 'jackpots')
const gambling = stories.filter(story => story.category === 'gambling')
const picks = new Set([...jackpots.slice(0, 4), ...gambling.slice(0, 4)])
for (const story of stories) {
  if (picks.size >= 8) break
  picks.add(story)
}

export const newsLists = {
  top: stories.filter(story => picks.has(story)),
  jackpots,
  gambling,
}
