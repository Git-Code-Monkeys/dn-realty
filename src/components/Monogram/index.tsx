import { cn } from '@/utilities/ui'

/** "DN" monogram. Inherits colour from the parent via currentColor. */
export const Monogram: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    aria-hidden="true"
    className={cn('size-10', className)}
    viewBox="0 0 48 48"
    fill="currentColor"
  >
    <text
      x="24"
      y="32"
      textAnchor="middle"
      fontFamily="var(--font-fraunces), Georgia, serif"
      fontSize="24"
      fontWeight="400"
      letterSpacing="-1"
    >
      DN
    </text>
  </svg>
)
