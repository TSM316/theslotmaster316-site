import { ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { LINKS } from '../config'
import { PRODUCTS, type Product, type ProductCategory } from '../data/products'

type FilterId = 'all' | 'new-drop' | 'classic'

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new-drop', label: 'New Drop Tees' },
  { id: 'classic', label: 'Classics' },
]

function ProductCard({ product }: { product: Product }) {
  const classic = product.category === 'classic'
  const width = classic ? 1200 : 1024
  const base = product.image?.replace(/\.webp$/, '')
  const sizes = classic
    ? '(min-width: 1280px) 604px, (min-width: 768px) calc(50vw - 36px), 100vw'
    : '(min-width: 1280px) 394px, (min-width: 640px) calc(50vw - 36px), 100vw'

  return (
    <article className="glass-card product-zoom flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-square shrink-0 overflow-hidden bg-[#ece7dc]">
        {product.image ? (
          <img
            src={product.image}
            srcSet={`${base}-400.webp 400w, ${base}-800.webp 800w, ${product.image} ${width}w`}
            sizes={sizes}
            width={width}
            height={classic ? 1600 : 1024}
            loading="lazy"
            decoding="async"
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-panel px-6 text-center">
            <p className="font-display text-4xl tracking-[0.08em] text-gold-bright">{product.name}</p>
          </div>
        )}
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="text-lg font-semibold text-white">{product.name}</h3>
          <p className="mt-1 font-display text-3xl text-gold-bright">{product.price}</p>
        </div>
        {product.colors.length > 0 ? (
          <ul aria-label="Available colors" className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {product.colors.map((color) => (
              <li key={color.name} className="flex items-center gap-1.5 whitespace-nowrap text-xs text-white/80">
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white/40"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
                {color.name}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs uppercase tracking-[0.16em] text-white/50">Official classic</p>
        )}
        <a
          href={product.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-gold-bright"
        >
          {product.colors.length > 1 ? 'Choose color and size' : 'Shop on Fourthwall'}
          <span className="sr-only"> for {product.name}</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

export function MerchShowcase() {
  const [filter, setFilter] = useState<FilterId>('all')

  const visible = useMemo(() => {
    if (filter === 'all') return PRODUCTS
    return PRODUCTS.filter((product) => product.category === (filter as ProductCategory))
  }, [filter])

  const newDrop = visible.filter((product) => product.category === 'new-drop')
  const classics = visible.filter((product) => product.category === 'classic')

  return (
    <section id="new-drop" className="bg-obsidian py-16 sm:py-20">
      <div id="shop" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Official Merch</p>
            <h2 className="mt-2 font-display text-5xl text-white sm:text-6xl">NEW DROP</h2>
            <p className="mt-3 max-w-2xl text-white/70">
              Six new Casino Crew tees, printed on demand and ready for Sunday night. Filter the
              drop, then shop the official Fourthwall store.
            </p>
          </div>
          <div role="group" aria-label="Filter merchandise" className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  filter === item.id
                    ? 'bg-gold text-obsidian'
                    : 'border border-gold/30 text-gold-bright hover:bg-gold/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <p role="status" className="sr-only">{visible.length} items shown</p>

        {newDrop.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {newDrop.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : null}

        {classics.length > 0 ? (
          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Still in rotation</p>
                <h3 className="mt-1 font-display text-4xl text-white">Classics</h3>
              </div>
              <a
                href={LINKS.catalog}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-gold-bright hover:text-gold"
              >
                Shop All Merch
              </a>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {classics.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-gold/20 pt-6 text-sm">
          <p className="text-white/75">Questions about your order?</p>
          <a className="font-semibold text-gold-bright hover:underline" href={LINKS.support}>Contact store support</a>
          <a className="font-semibold text-gold-bright hover:underline" href={LINKS.returns}>Returns &amp; FAQ</a>
        </div>
      </div>
    </section>
  )
}
