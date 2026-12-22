import { Check, ExternalLink, LoaderCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { LINKS } from '../config'
import { PRODUCTS, type Product, type ProductCategory } from '../data/products'
import { SHIRT_PHOTOS } from '../data/shirtPhotos'

type FilterId = 'all' | 'new-drop' | 'classic'

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new-drop', label: 'New Drop Tees' },
  { id: 'classic', label: 'Classics' },
]

function ShirtPreview({ product, color }: { product: Product; color: string }) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  const src = SHIRT_PHOTOS[product.id]?.[color]

  if (!src || state === 'error') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-sm text-obsidian">
        <p role="status">The {color} preview is unavailable. You can still view it on Fourthwall.</p>
        {src && (
          <button
            type="button"
            className="min-h-11 rounded-full bg-obsidian px-5 font-semibold text-white"
            onClick={() => setState('loading')}
          >
            Retry preview
          </button>
        )}
      </div>
    )
  }

  return (
    <>
      {state === 'loading' && (
        <div role="status" className="absolute inset-0 flex items-center justify-center gap-2 text-sm text-obsidian">
          <LoaderCircle size={18} className="motion-safe:animate-spin" aria-hidden="true" />
          Loading {color}…
        </div>
      )}
      <img
        src={src}
        alt={`${product.name} in ${color}`}
        decoding="async"
        className={`h-full w-full object-contain motion-safe:transition-opacity ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setState('ready')}
        onError={() => setState('error')}
      />
    </>
  )
}

function ProductCard({ product }: { product: Product }) {
  const [selected, setSelected] = useState<string | null>(null)
  const classic = product.category === 'classic'
  const width = classic ? 1200 : 1024
  const base = product.image?.replace(/\.webp$/, '')
  const sizes = classic
    ? '(min-width: 1280px) 604px, (min-width: 768px) calc(50vw - 36px), 100vw'
    : '(min-width: 1280px) 394px, (min-width: 640px) calc(50vw - 36px), 100vw'

  return (
    <article
      data-product={product.id}
      aria-labelledby={`product-${product.id}`}
      className={`glass-card flex flex-col overflow-hidden rounded-2xl ${selected ? '' : 'product-zoom'}`}
    >
      <div className="relative aspect-square shrink-0 overflow-hidden bg-[#ece7dc]">
        {selected ? (
          <ShirtPreview key={selected} product={product} color={selected} />
        ) : product.image ? (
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
          <h3 id={`product-${product.id}`} className="text-lg font-semibold text-white">{product.name}</h3>
          <p className="mt-1 font-display text-3xl text-gold-bright">{product.price}</p>
        </div>
        {product.colors.length > 0 ? (
          <div className="space-y-2">
            <div data-preview-hint="" data-nosnippet="" aria-live="polite" aria-atomic="true" className="text-sm text-white/80">
              {selected ? (
                <>Choose <strong className="text-gold-bright">{selected}</strong> again on Fourthwall.</>
              ) : 'Select a color to preview this tee.'}
            </div>
            <ul aria-label="Available colors" className="flex flex-wrap items-center gap-2">
              {product.colors.map((color) => {
                const active = selected === color.name
                return (
                  <li key={color.name} className="whitespace-nowrap">
                    <button
                      type="button"
                      data-shirt-color={color.name}
                      aria-pressed={active}
                      onClick={() => setSelected(active ? null : color.name)}
                      className={`flex min-h-11 items-center gap-1.5 rounded-full border px-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-gold bg-gold/15 text-gold-bright'
                          : 'border-white/25 text-white hover:border-gold/70 hover:bg-white/5'
                      }`}
                    >
                      <span
                        className="grid h-5 w-5 place-items-center rounded-full border border-white/40"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      >
                        {active && (
                          <Check size={14} strokeWidth={3} className={color.name === 'White' || color.name === 'Grey' ? 'text-obsidian' : 'text-white'} />
                        )}
                      </span>
                      {color.name}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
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
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">New Drop</p>
            <h2 className="mt-2 font-display text-5xl text-white sm:text-6xl">Official Slot Master 316 Merch</h2>
            <p className="mt-3 max-w-2xl text-white/70">
              Shop Casino Crew T-shirts and the Build Back Gooder sweatshirt. Every tee comes in
              White, Grey, Black and True Navy. <span data-preview-hint="">Tap a color to preview it here. </span>
              Choose your color and size on Fourthwall.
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
