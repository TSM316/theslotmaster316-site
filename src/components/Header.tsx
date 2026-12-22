import { SiteLink } from './SiteLink'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { LINKS } from '../config'

export function Header({ home, hasNewsAndSchedule }: { home: boolean; hasNewsAndSchedule: boolean }) {
  const prefix = home ? '' : '/'
  const nav = [
    { href: prefix + '#new-drop', label: 'Merch' },
    { href: prefix + '#watch', label: 'Watch Live' },
    { href: '/videos', label: 'Videos' },
    { href: hasNewsAndSchedule ? '#news' : '/#news', label: 'News' },
    { href: hasNewsAndSchedule ? '#schedule' : '/videos#schedule', label: 'Schedule' },
    { href: '/podcast', label: 'Podcast' },
    { href: '/about', label: 'About' },
  ]
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="sticky top-0 z-50 border-b border-gold/20 bg-obsidian/85 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <SiteLink href={home ? '#top' : '/'} onClick={() => setOpen(false)} className="font-display text-xl min-[390px]:text-2xl tracking-[0.14em] text-gold-bright sm:text-3xl">
          THE SLOT MASTER 316
        </SiteLink>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Primary">
          {nav.map((item) => (
            <SiteLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-white/80 transition hover:text-gold-bright"
            >
              {item.label}
            </SiteLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SiteLink
            href={LINKS.shop}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-2 text-sm font-semibold text-obsidian transition hover:bg-gold-bright sm:px-4"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Shop Merch</span>
            <span className="sm:hidden">Shop</span>
          </SiteLink>
          <button
            ref={toggle}
            type="button"
            className="inline-flex rounded-full border border-gold/30 p-2 text-gold-bright lg:hidden"
            aria-expanded={open}
            aria-controls={open ? 'mobile-nav' : undefined}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-gold/15 px-4 py-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                className="py-1 text-base text-white/85"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </SiteLink>
            ))}
            <SiteLink
              href={LINKS.shop}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-obsidian"
            >
              <ShoppingBag size={16} aria-hidden="true" />
              Shop Merch
            </SiteLink>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
