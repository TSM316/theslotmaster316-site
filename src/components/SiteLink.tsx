import type { ComponentPropsWithoutRef } from 'react'

type SiteLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'target' | 'rel'> & { href: string }

// Keep section jumps in place. Use native links so new pages also work before hydration.
export function SiteLink({ href, ...props }: SiteLinkProps) {
  if (href.startsWith('#')) return <a href={href} {...props} />
  return (
    <a
      href={href}
      target="_blank"
      rel={href.startsWith('/') ? 'noopener' : 'noopener noreferrer'}
      title="Opens in a new tab or window"
      {...props}
    />
  )
}
