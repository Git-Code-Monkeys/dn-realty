import { cn } from '@/utilities/ui'

/** The DN house mark. `white` is for photos and dark backgrounds. */
export const Monogram: React.FC<{ className?: string; tone?: 'color' | 'white' }> = ({
  className,
  tone = 'color',
}) => (
  /* eslint-disable-next-line @next/next/no-img-element */
  <img
    alt=""
    aria-hidden="true"
    className={cn('h-14 w-auto', className)}
    decoding="async"
    height={581}
    loading="lazy"
    src={tone === 'white' ? '/logo-white.png' : '/logo.png'}
    width={429}
  />
)
