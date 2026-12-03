'use client'

import { CMSLink } from '@/components/Link'
import { ListingCard } from '@/components/ListingCard'
import { Reveal } from '@/components/Reveal'
import RichText from '@/components/RichText'
import type { ListingGroupBlock as ListingGroupBlockProps } from '@/payload-types'
import { hasText } from '@payloadcms/richtext-lexical/shared'

import React from 'react'

export const ListingGroupBlock: React.FC<ListingGroupBlockProps & { id?: string }> = (props) => {
  const { introContent, listingGroup, link, enableLink } = props

  if (!listingGroup || typeof listingGroup === 'string') return null

  return (
    <>
      <div className="container my-16">
        {introContent && hasText(introContent) ? (
          <RichText data={introContent} enableGutter={false} />
        ) : (
          <>
            <h2 className="font-display text-display-md">{listingGroup.title}</h2>
          </>
        )}
        {enableLink && link && <CMSLink {...link} className="my-4" />}
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {listingGroup.listings?.map((listing, index) => {
            if (typeof listing === 'string') return null

            return (
              <Reveal key={listing.id} index={index}>
                <ListingCard listing={listing} variant="featured" />
              </Reveal>
            )
          })}
        </div>
      </div>
    </>
  )
}
