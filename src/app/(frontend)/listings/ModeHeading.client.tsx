'use client'

import { LISTING_MODES, listingHref, type SearchMode } from '@/utilities/listingModes'
import { cn } from '@/utilities/ui'
import { Check, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'

/** The page heading doubles as a dropdown for switching between listing types. */
export const ModeHeading: React.FC<{ mode: SearchMode }> = ({ mode }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = LISTING_MODES.find(({ value }) => value === mode) ?? LISTING_MODES[0]!

  useEffect(() => setOpen(false), [mode])

  useEffect(() => {
    if (!open) return
    const onDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  return (
    <div
      className="relative"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
      ref={ref}
    >
      <h1 className="font-display text-display-lg">
        <button
          aria-expanded={open}
          className="group flex items-center gap-4 rounded text-left"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {current.heading}
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors duration-state group-hover:bg-secondary">
            <ChevronDown
              aria-hidden="true"
              className={cn('size-6 transition-transform duration-state', open && 'rotate-180')}
            />
          </span>
        </button>
      </h1>
      {open && (
        <ul className="absolute left-0 top-full z-20 mt-3 w-72 animate-menu-in overflow-hidden rounded border border-border bg-background py-2 shadow-xl">
          {LISTING_MODES.map(({ value, heading }) => (
            <li key={value}>
              <Link
                aria-current={value === mode ? 'page' : undefined}
                className={cn(
                  'flex items-center justify-between px-5 py-3 transition-colors duration-micro hover:bg-secondary hover:text-primary',
                  value === mode && 'font-semibold text-primary',
                )}
                href={listingHref(value)}
                onClick={() => setOpen(false)}
              >
                {heading}
                {value === mode && <Check aria-hidden="true" className="size-4" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
