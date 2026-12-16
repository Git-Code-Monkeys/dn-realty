'use client'

import { getYouTubeId } from '@/utilities/youtube'
import { Play } from 'lucide-react'
import React, { useState } from 'react'

/** Shows the thumbnail only. YouTube's player loads when someone presses play. */
export const YouTube: React.FC<{ title: string; url: string }> = ({ title, url }) => {
  const [playing, setPlaying] = useState(false)
  const id = getYouTubeId(url)
  if (!id) return null

  return (
    <div className="relative aspect-video overflow-hidden rounded bg-primary">
      {playing ? (
        <iframe
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
        />
      ) : (
        <button
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 size-full"
          onClick={() => setPlaying(true)}
          type="button"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="size-full object-cover transition-transform duration-image ease-enter group-hover:scale-105"
            loading="lazy"
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
          />
          <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-lg transition-transform duration-state group-hover:scale-105">
            <Play aria-hidden="true" className="ml-1 size-8 fill-current" />
          </span>
        </button>
      )}
    </div>
  )
}
