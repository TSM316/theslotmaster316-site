import variants from './teeVariants.json'

type Variant = { id: string; cents: number }
type Sizes = Record<string, Variant>
const tees: Record<string, Record<string, Sizes>> = variants

// The store's variant ID identifies a size AND a color. Never guess a size
// or send these store-specific IDs to a different Fourthwall shop.
export function teeSizes(href: string, color: string | null): Sizes | undefined {
  if (!color) return
  const prefix = 'https://shop.theslotmaster316.com/products/'
  if (!href.startsWith(prefix)) return
  return tees[href.slice(prefix.length)]?.[color]
}

export function variantLink(href: string, variant: Variant) {
  const url = new URL(href)
  url.searchParams.set('variant', variant.id)
  return url.href
}
