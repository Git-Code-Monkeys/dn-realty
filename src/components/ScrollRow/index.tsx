'use client'

import { cn } from '@/utilities/ui'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

/** A row that swipes sideways, with previous and next buttons when there is more to see. */
export const ScrollRow: React.FC<{
  children: React.ReactNode
  /** Sits beside the buttons, above the row. */
  header?: React.ReactNode
  itemClassName?: string
  label: string
}> = ({ children, header, itemClassName, label }) => {
  const ref = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: true })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () =>
      setEdges({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      })
    update()
    el.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [])

  const move = (direction: 1 | -1) => {
    const el = ref.current
    const item = el?.firstElementChild as HTMLElement | null
    if (!el || !item) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({
      left: direction * (item.offsetWidth + 24),
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  const buttonClass =
    'inline-flex size-12 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors duration-state hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-40'

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>{header}</div>
        {!(edges.start && edges.end) && (
          <div className="flex gap-3">
            <button
              aria-label={`Previous: ${label}`}
              className={buttonClass}
              disabled={edges.start}
              onClick={() => move(-1)}
              type="button"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              aria-label={`Next: ${label}`}
              className={buttonClass}
              disabled={edges.end}
              onClick={() => move(1)}
              type="button"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        )}
      </div>
      <ul
        aria-label={label}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto px-4 pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        ref={ref}
        tabIndex={0}
      >
        {React.Children.map(children, (child) => (
          <li
            className={cn(
              'w-[82vw] shrink-0 snap-start [&>*]:h-full sm:w-[22rem] lg:w-[24rem]',
              itemClassName,
            )}
          >
            {child}
          </li>
        ))}
      </ul>
    </div>
  )
}
