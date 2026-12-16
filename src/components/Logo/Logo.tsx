import { cn } from '@/utilities/ui'
import React from 'react'
import { LETTER_D, LETTER_N, ROOF, VIEW_BOX, WORD_HORIZONTAL, WORD_VERTICAL } from './paths'

interface Props {
  className?: string
  /** `horizontal` for headers, `vertical` for stacked spaces, `mark` for the roof and initials alone. */
  variant?: 'horizontal' | 'vertical' | 'mark'
  /** `white` is for blue, dark or photo backgrounds. */
  tone?: 'color' | 'white'
  /** Draws the roofline once, on load. */
  animate?: boolean
  /** Hides it from screen readers when it is only decoration. */
  decorative?: boolean
}

const RED = '#E5202B'
const BLUE = '#0048A8'
const WHITE = '#FFFFFF'

export const Logo: React.FC<Props> = ({
  className,
  variant = 'horizontal',
  tone = 'color',
  animate = false,
  decorative = false,
}) => {
  const main = tone === 'white' ? WHITE : BLUE

  return (
    <svg
      className={cn('block h-12 w-auto overflow-visible', className)}
      viewBox={VIEW_BOX[variant]}
      xmlns="http://www.w3.org/2000/svg"
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': 'DN Realty' })}
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
        <path
          className={cn(animate && 'animate-draw')}
          d={ROOF}
          pathLength={1}
          stroke={tone === 'white' ? WHITE : RED}
          strokeDasharray={animate ? 1 : undefined}
        />
        <path d={LETTER_D} stroke={main} />
        <path d={LETTER_N} stroke={main} />
      </g>
      {variant !== 'mark' && (
        <path d={variant === 'vertical' ? WORD_VERTICAL : WORD_HORIZONTAL} fill={main} />
      )}
    </svg>
  )
}
