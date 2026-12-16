'use client'

import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { LISTING_MODES, listingHref } from '@/utilities/listingModes'
import { cn } from '@/utilities/ui'

type NavItem = NonNullable<HeaderType['navItems']>[number]

const isListings = ({ link }: NavItem) => link.url === '/listings'

const hrefOf = ({ link }: NavItem) => {
  if (link.type === 'reference' && typeof link.reference?.value === 'object') {
    const slug = link.reference.value.slug
    return slug === 'home' ? '/' : `/${slug}`
  }
  return link.url
}

const linkClass =
  'relative py-2 text-body font-semibold text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-entry after:ease-enter hover:after:scale-x-100'

/** The Listings item opens a menu of listing types. It works with hover, click and keyboard. */
const ListingsMenu: React.FC<{ active: boolean; label?: string | null }> = ({ active, label }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => setOpen(false), [pathname])

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!ref.current?.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      ref={ref}
    >
      <button
        aria-expanded={open}
        className={cn(
          linkClass,
          'flex items-center gap-1',
          (open || active) && 'after:scale-x-100',
        )}
        onClick={(event) => {
          // A mouse has already opened it by hovering, so only keyboard and touch toggle.
          if (event.detail === 0 || !open) setOpen((value) => !value)
        }}
        type="button"
      >
        {label || 'Listings'}
        <ChevronDown
          aria-hidden="true"
          className={cn('size-4 transition-transform duration-state', open && 'rotate-180')}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full w-56 pt-3">
          <ul className="animate-menu-in overflow-hidden rounded border border-border bg-background py-2 shadow-xl">
            {LISTING_MODES.map((mode) => (
              <li key={mode.value}>
                <Link
                  className="block px-5 py-2.5 transition-colors duration-micro hover:bg-secondary hover:text-primary"
                  href={listingHref(mode.value)}
                  onClick={() => setOpen(false)}
                >
                  {mode.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className="flex items-center gap-7">
      {(data?.navItems || []).map((item, i) => {
        if (isListings(item)) {
          return (
            <ListingsMenu
              active={pathname.startsWith('/listings')}
              key={i}
              label={item.link.label}
            />
          )
        }
        return (
          <CMSLink
            key={i}
            {...item.link}
            className={cn(linkClass, hrefOf(item) === pathname && 'after:scale-x-100')}
          />
        )
      })}
    </nav>
  )
}

export const MobileNav: React.FC<{ data: HeaderType; onNavigate: () => void }> = ({
  data,
  onNavigate,
}) => (
  <nav aria-label="Main" onClick={onNavigate}>
    <ul className="flex flex-col gap-5 font-display text-heading">
      {(data?.navItems || []).map((item, i) => (
        <li key={i}>
          <CMSLink {...item.link} />
          {isListings(item) && (
            <ul className="mt-3 grid grid-cols-2 gap-x-6 border-l border-border pl-5 font-sans text-body font-normal">
              {LISTING_MODES.slice(1).map((mode) => (
                <li key={mode.value}>
                  <Link className="block py-2.5" href={listingHref(mode.value)}>
                    {mode.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </nav>
)
