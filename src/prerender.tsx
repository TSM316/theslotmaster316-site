import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { BRAND, LINKS } from './config'
import { newsLists } from './data/newsWire'
import { PRODUCTS } from './data/products'
import { RECENT_STREAMS } from './data/streams'
import { pages, podcast, type PagePath } from './pages'

const site = 'https://' + BRAND.domain + '/'
const website = { '@id': site + '#website' }
const creator = { '@id': site + '#creator' }
const types = {
  '/': 'WebPage',
  '/videos': 'CollectionPage',
  '/podcast': 'WebPage',
  '/about': 'AboutPage',
  '/contact': 'ContactPage',
}

function itemList(id: string, name: string, entries: { name: string; url: string }[]) {
  return {
    '@type': 'ItemList', '@id': id, name,
    numberOfItems: entries.length,
    itemListElement: entries.map(({ name, url }, i) => ({
      '@type': 'ListItem', position: i + 1, name, url,
    })),
  }
}

function metadata(path: PagePath) {
  const { title, description, label } = pages[path]
  const url = new URL(path, site).href
  const home = path === '/'
  const identity = {
    '@type': 'Person', ...creator, name: BRAND.name, givenName: BRAND.creator,
    url: site + 'about', image: site + 'images/face-corey.webp',
    sameAs: [LINKS.youtube, LINKS.twitch, LINKS.instagram, LINKS.x],
  }
  const graph: object[] = [
    {
      '@type': 'WebSite', ...website, name: BRAND.name, alternateName: 'Slot Master 316',
      url: site, inLanguage: 'en-US', publisher: creator,
    },
    identity,
    {
      '@type': types[path], '@id': url + '#webpage', name: title, description, url,
      isPartOf: website, inLanguage: 'en-US', publisher: creator,
      ...(path === '/about' || home ? { about: creator } : {}),
      ...(!home ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}),
      ...(path === '/podcast' ? { mainEntity: { '@id': url + '#show' } } : {}),
      ...(path === '/videos' ? { mainEntity: { '@id': url + '#highlights' } } : {}),
      ...(home ? { mentions: [{ '@id': url + '#new-drop' }, { '@id': url + '#watch' }] } : {}),
    },
  ]
  if (!home) {
    graph.push({
      '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [
        { '@type': 'ListItem', position: 1, name: BRAND.name, item: site },
        { '@type': 'ListItem', position: 2, name: label, item: url },
      ],
    })
  }
  if (home) {
    graph.push(itemList(url + '#new-drop', 'Official Slot Master 316 Merch',
      PRODUCTS.map(p => ({ name: p.name, url: p.href }))))
  }
  if (home || path === '/videos') {
    graph.push(itemList(url + '#news', 'Jackpots & Gambling News',
      newsLists.top.map(story => ({ name: story.title, url: story.url }))))
    graph.push(itemList(url + (home ? '#watch' : '#highlights'), 'Latest Slot Machine Videos',
      RECENT_STREAMS.map(v => ({ name: v.title, url: 'https://www.youtube.com/watch?v=' + v.id }))))
  }
  if (path === '/podcast') {
    graph.push({
      '@type': 'PodcastSeries', '@id': url + '#show', name: '3 Guys 1 Broad', description,
      url, inLanguage: 'en-US', sameAs: [podcast.apple, LINKS.threeGuysOneBroad],
      contributor: creator,
    })
  }
  // All feed titles are untrusted, including potential end tags for the JSON script.
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  const image = site + (home ? 'images/casino-crew-t-shirt.png' : 'images/face-corey.png')
  const alt = home ? 'The Slot Master 316 Casino Crew T-shirt' : 'Corey, The Slot Master 316'
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="max-image-preview:large" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BRAND.name} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={home ? '1024' : '392'} />
      <meta property="og:image:height" content={home ? '1024' : '610'} />
      <meta property="og:image:alt" content={alt} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:site" content="@SlotMaster316" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={alt} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </>
  )
}

export function renderPages() {
  return (Object.keys(pages) as PagePath[]).map(path => {
    const markup = renderToString(<App path={path} />)
    // React can hoist a high-priority image preload before the app markup.
    const preload = markup.match(/^(?:<link\b[^>]*>)+/)?.[0] ?? ''
    return {
      path,
      url: new URL(path, site).href,
      head: metadata(path) + preload,
      body: markup.slice(preload.length),
    }
  })
}
