'use client'
import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { ListingSearch } from '@/components/ListingSearch'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

export const HighImpactHero: React.FC<Page['hero'] & { showSearch?: boolean }> = ({
  links,
  media,
  richText,
  showSearch = false,
}) => {
  return (
    <div className="relative -mt-16 flex items-center justify-center overflow-hidden text-white">
      <div className="container pt-32 pb-20 md:pt-40 md:pb-28 z-10 relative flex items-center justify-center">
        <div className="max-w-5xl md:text-center">
          <p className="mb-4 animate-reveal text-body font-semibold text-white">
            DN Realty · South Western Sydney
          </p>
          {richText && (
            <RichText
              className="prose-invert mb-10 animate-reveal [animation-delay:150ms] [&_h1]:mx-auto [&_h1]:mb-6 [&_h1]:max-w-3xl [&_h1]:text-balance [&_h1]:text-[2.25rem] md:[&_h1]:text-[3.5rem] [&_h1]:leading-[1.08] [&_h1]:tracking-normal [&_p]:mx-auto [&_p]:my-0 [&_p]:max-w-2xl [&_p]:text-pretty [&_p]:text-sm md:[&_p]:text-base [&_p]:leading-7 [&_p]:text-white/90"
              data={richText}
              enableGutter={false}
            />
          )}
          {Array.isArray(links) && links.length > 0 && (
            <ul className="flex md:justify-center gap-4">
              {links.map(({ link }, i) => {
                return (
                  <li key={i}>
                    <CMSLink
                      {...link}
                      appearance="default"
                      className="h-12 bg-signal px-7 text-base text-white hover:bg-signal/90"
                    />
                  </li>
                )
              })}
            </ul>
          )}
          {showSearch && (
            <div className="mx-auto mt-10 max-w-3xl animate-pop text-left [animation-delay:450ms]">
              <ListingSearch className="shadow-2xl" />
            </div>
          )}
        </div>
      </div>
      <div className={cn('select-none', showSearch ? 'min-h-[88vh]' : 'min-h-[60vh]')}>
        {media && typeof media === 'object' && (
          <>
            <Media
              fill
              imgClassName="-z-10 animate-hero-zoom object-cover"
              priority
              resource={media}
            />
            {/* Darkest behind the text, lighter at the edges so the photo still reads. */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,24,64,0.78)_0%,rgba(0,32,84,0.6)_55%,rgba(0,40,100,0.4)_100%)]" />
          </>
        )}
      </div>
    </div>
  )
}
