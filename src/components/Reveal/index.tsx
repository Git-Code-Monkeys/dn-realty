'use client'

import { cn } from '@/utilities/ui'
import React, { useEffect, useRef, useState } from 'react'

const REVEAL_CAP = 6
const STAGGER_MS = 90

const ANIMATIONS = {
  up: 'animate-reveal',
  left: 'animate-reveal-left',
  right: 'animate-reveal-right',
  pop: 'animate-pop',
}

/**
 * Entrance animation that runs once when scrolled into view.
 * Only the first six items of a group animate; the rest render plain.
 */
export const Reveal: React.FC<{
  children: React.ReactNode
  className?: string
  index?: number
  variant?: keyof typeof ANIMATIONS
}> = ({ children, className, index = 0, variant = 'up' }) => {
  const ref = useRef<HTMLDivElement>(null)
  const enabled = index < REVEAL_CAP
  const [shown, setShown] = useState(!enabled)

  useEffect(() => {
    const el = ref.current
    if (!enabled || !el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [enabled])

  return (
    <div
      ref={ref}
      className={cn(
        enabled && !shown && 'opacity-0',
        enabled && shown && ANIMATIONS[variant],
        className,
      )}
      style={enabled && shown ? { animationDelay: `${index * STAGGER_MS}ms` } : undefined}
    >
      {children}
    </div>
  )
}
