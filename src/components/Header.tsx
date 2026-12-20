import { Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { LINKS } from '../config'

const NAV = [
  { href: '#new-drop', label: 'New Drop' },
  { href: '#watch', label: 'Watch Live' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#about', label: 'About' },
  { href: '#shop', label: 'Shop All' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-obsidian/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="font-display text-2xl tracking-[0.14em] text-gold-bright sm:text-3xl">
          THE SLOT MASTER 316
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-white/80 transition hover:text-gold-bright"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={LINKS.shop}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-2 text-sm font-semibold text-obsidian transition hover:bg-gold-bright sm:px-4"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Shop Merch</span>
            <span className="sm:hidden">Shop</span>
          </a>
          <button
            type="button"
            className="inline-flex rounded-full border border-gold/30 p-2 text-gold-bright lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-gold/15 px-4 py-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-base text-white/85"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={LINKS.shop}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-obsidian"
            >
              <ShoppingBag size={16} aria-hidden="true" />
              Shop Merch
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
