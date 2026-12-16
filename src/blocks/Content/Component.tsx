import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'
import { Reveal } from '@/components/Reveal'
import React from 'react'

import type { ContentBlock as ContentBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'
import { CMSLink } from '../../components/Link'

type ClassNameProps = {
  className?: string
  classNames?: {
    media?: string
    richText?: string
    link?: string
  }
}

export const ContentBlock: React.FC<ContentBlockProps & ClassNameProps> = (props) => {
  const { columns, classNames, className } = props

  const colsSpanClasses = {
    full: '12',
    half: '6',
    oneThird: '4',
    twoThirds: '8',
  }

  const hasMedia = columns?.some(({ media }) => media)
  // A run of short text columns (such as Services) reads better as cards.
  const isCard = (col: NonNullable<typeof columns>[number]) =>
    !hasMedia && col.size !== 'full' && (columns?.length ?? 0) > 2

  return (
    <div className={cn('container my-16', className)}>
      <div
        className={cn(
          'grid grid-cols-4 gap-8 lg:grid-cols-12',
          hasMedia && 'items-center lg:gap-x-16',
        )}
      >
        {columns &&
          columns.length > 0 &&
          columns.map((col, index) => {
            const { enableLink, link, richText, size, media } = col

            return (
              <Reveal
                className={cn(
                  `col-span-4 lg:col-span-${colsSpanClasses[size!]}`,
                  {
                    'md:col-span-2': size !== 'full',
                  },
                  isCard(col) &&
                    'rounded border border-border bg-card p-7 transition-shadow duration-state hover:shadow-md',
                  classNames?.richText || '',
                )}
                index={index}
                key={index}
                variant={media ? 'right' : 'up'}
              >
                {richText && (
                  <RichText
                    data={richText}
                    enableGutter={false}
                    className={cn({ 'mb-4': !media }, classNames?.richText || '')}
                  />
                )}
                {media && (
                  <Media resource={media} className={cn('mb-4', classNames?.media || '')} />
                )}

                {enableLink && <CMSLink {...link} className={cn(classNames?.link || '')} />}
              </Reveal>
            )
          })}
      </div>
    </div>
  )
}
