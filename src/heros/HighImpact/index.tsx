'use client'
import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { ListingSearch } from '@/components/ListingSearch'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const HighImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  // const { setHeaderTheme } = useHeaderTheme()

  // useEffect(() => {
  //   setHeaderTheme('dark')
  // })

  return (
    <div className="relative -mt-16 flex items-center justify-center text-white" data-theme="dark">
      <div className="container pt-32 pb-20 md:pt-40 md:pb-28 z-10 relative flex items-center justify-center">
        <div className="max-w-5xl md:text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            DN Realty · South Western Sydney
          </p>
          {richText && (
            <RichText
              className="mb-10 [&_h1]:mx-auto [&_h1]:mb-6 [&_h1]:max-w-3xl [&_h1]:text-balance [&_h1]:text-3xl md:[&_h1]:text-[2.75rem] [&_h1]:leading-[1.2] [&_p]:mx-auto [&_p]:my-0 [&_p]:max-w-2xl [&_p]:text-pretty [&_p]:text-sm md:[&_p]:text-base [&_p]:leading-7 [&_p]:text-white/90"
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
                      appearance="outline"
                      className="border-white/70 bg-transparent text-white hover:bg-white hover:text-black"
                    />
                  </li>
                )
              })}
            </ul>
          )}
          {/* Light tokens inside the dark hero so the search card stays readable. */}
          <div className="mx-auto mt-10 max-w-3xl text-left" data-theme="light">
            <ListingSearch className="shadow-lg" />
          </div>
        </div>
      </div>
      <div className="min-h-[90vh] select-none">
        {media && typeof media === 'object' && (
          <>
            <Media fill imgClassName="-z-10 object-cover" priority resource={media} />
            {/* Darkest behind the text, lighter at the edges so the photo still reads. */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.45)_50%,rgba(0,0,0,0.15)_100%)]" />
          </>
        )}
      </div>
    </div>
  )
}
