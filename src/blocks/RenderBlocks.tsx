import { cn } from '@/utilities/ui'
import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { CarouselBlock } from '@/blocks/CarouselBlock/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { ContactSectionBlock } from './ContactSection/Component'
import { GoogleReviewsBlock } from './GoogleReviews/Component'
import { ListingGroupBlock } from './ListingGroupBlock/Component'
import { ListingRowBlock } from './ListingRow/Component'
import { TeamInfoBlock } from './TeamInfoBlock/Component'
import { VideoBlock } from './Video/Component'

const blockComponents = {
  archive: ArchiveBlock,
  carousel: CarouselBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  listingGroup: ListingGroupBlock,
  teamInfoBlock: TeamInfoBlock,
  listingRow: ListingRowBlock,
  googleReviews: GoogleReviewsBlock,
  video: VideoBlock,
  contactSection: ContactSectionBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div
                  className={cn(
                    blockType === 'contactSection' ? '-mt-16' : 'mt-20',
                    // Coloured sections run straight into the footer when they come last.
                    index === blocks.length - 1 &&
                      (blockType === 'contactSection' || blockType === 'googleReviews') &&
                      '-mb-24',
                  )}
                  key={index}
                >
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
