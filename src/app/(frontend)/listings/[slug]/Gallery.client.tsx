'use client'

import { Media } from '@/components/Media'
import type { Media as MediaType } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import React, { useState } from 'react'

export const Gallery: React.FC<{
  children?: React.ReactNode
  images: MediaType[]
  title: string
}> = ({ children, images, title }) => {
  const [index, setIndex] = useState(0)
  const image = images[index]
  const step = (by: number) => setIndex((index + by + images.length) % images.length)
  const arrow =
    'absolute top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-md transition-colors duration-state hover:bg-secondary'

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded bg-secondary md:aspect-[2/1]">
        {image && (
          <div className="absolute inset-0 animate-in fade-in duration-500" key={image.id}>
            <Media
              alt={image.alt || `${title}, photo ${index + 1}`}
              fill
              imgClassName="object-cover"
              priority
              resource={image}
              size="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        )}
        {children}
        {images.length > 1 && (
          <>
            <button
              aria-label="Previous photo"
              className={cn(arrow, 'left-4')}
              onClick={() => step(-1)}
              type="button"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              aria-label="Next photo"
              className={cn(arrow, 'right-4')}
              onClick={() => step(1)}
              type="button"
            >
              <ChevronRight className="size-6" />
            </button>
            <p className="absolute bottom-4 right-4 rounded bg-black/70 px-3 py-1 text-body-sm tabular-nums text-white">
              {index + 1} / {images.length}
            </p>
          </>
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto p-1">
          {images.map((thumb, i) => (
            <li className="shrink-0" key={thumb.id}>
              <button
                aria-current={i === index}
                aria-label={`Show photo ${i + 1}`}
                className={cn(
                  'relative block h-16 w-24 overflow-hidden rounded ring-2 transition',
                  i === index ? 'ring-primary' : 'opacity-70 ring-transparent hover:opacity-100',
                )}
                onClick={() => setIndex(i)}
                type="button"
              >
                <Media alt="" fill imgClassName="object-cover" resource={thumb} size="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
