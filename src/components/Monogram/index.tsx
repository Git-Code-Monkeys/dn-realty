import { Logo } from '@/components/Logo/Logo'

/** The DN house mark, used as decoration. `white` is for photos and dark backgrounds. */
export const Monogram: React.FC<{ className?: string; tone?: 'color' | 'white' }> = (props) => (
  <Logo decorative variant="mark" {...props} />
)
