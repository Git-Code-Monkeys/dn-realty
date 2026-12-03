import { Listing } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { Media } from '../Media'
import { Monogram } from '../Monogram'
import { Badge } from '../ui/badge'

interface ListingCardProps {
  listing: Pick<
    Listing,
    | 'id'
    | 'coverImage'
    | 'title'
    | 'address'
    | 'pricing'
    | 'bedrooms'
    | 'bathrooms'
    | 'size'
    | 'listingStatus'
    | 'listingType'
    | 'parking'
  >
  variant: 'standard' | 'featured'
}

const formatPrice = (pricing: ListingCardProps['listing']['pricing']) => {
  if (!pricing || pricing.isHidden) return null
  if (pricing.type === 'poa') return 'Price on application'

  const amount = new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: pricing.currency || 'AUD',
    maximumFractionDigits: 0,
  }).format(pricing.amount || 0)

  switch (pricing.period) {
    case 'week':
      return `${amount} / week`
    case 'month':
      return `${amount} / month`
    default:
      return amount
  }
}

/**
 * One cue per element: the photo carries the radius, the text sits on a hairline.
 * Hover: image scales 1.03 over 400ms. Nothing else moves.
 */
export function ListingCard({ listing, variant }: ListingCardProps) {
  const price = formatPrice(listing.pricing)
  const location = listing.address
    ? [listing.address.street, listing.address.suburb].filter(Boolean).join(', ')
    : null
  const facts = [
    listing.bedrooms ? `${listing.bedrooms} bed` : null,
    listing.bathrooms ? `${listing.bathrooms} bath` : null,
    listing.parking ? `${listing.parking} car` : null,
    listing.size || null,
  ].filter(Boolean) as string[]

  return (
    <article className="group flex flex-col">
      <div
        className={cn(
          'relative overflow-hidden rounded bg-secondary',
          variant === 'featured' ? 'aspect-[4/5]' : 'aspect-[4/3]',
        )}
      >
        {typeof listing.coverImage === 'object' && listing.coverImage && (
          <Media
            resource={listing.coverImage}
            alt={listing.coverImage.alt ?? listing.title}
            size="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            fill
            imgClassName="object-cover transition-transform duration-image ease-enter group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          <StatusBadge status={listing.listingStatus} />
        </div>
        <Monogram
          tone="white"
          className="pointer-events-none absolute bottom-3 right-3 h-12 opacity-50"
        />
      </div>

      <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
        <div className="flex items-baseline justify-between gap-4">
          {price && <p className="font-sans text-subheading tabular-nums">{price}</p>}
          <TypeLabel type={listing.listingType} />
        </div>
        <h3 className="font-display text-display-sm line-clamp-2">{listing.title}</h3>
        {location && <p className="text-body-sm text-muted-foreground line-clamp-1">{location}</p>}
        {facts.length > 0 && (
          <p className="text-body-sm tabular-nums text-muted-foreground">{facts.join('  ·  ')}</p>
        )}
      </div>
    </article>
  )
}

export function ListingCardSkeleton() {
  return (
    <div className="flex animate-shimmer flex-col" aria-hidden="true">
      <div className="aspect-[4/5] rounded bg-secondary" />
      <div className="mt-4 space-y-3 border-t border-border pt-4">
        <div className="h-6 w-1/3 rounded-sm bg-secondary" />
        <div className="h-8 w-4/5 rounded-sm bg-secondary" />
        <div className="h-4 w-1/2 rounded-sm bg-secondary" />
      </div>
    </div>
  )
}

const STATUS_LABELS: Record<NonNullable<Listing['listingStatus']>, string> = {
  'for-sale': 'For sale',
  'for-rent': 'For rent',
  sold: 'Sold',
  leased: 'Leased',
  'off-market': 'Off market',
}

function StatusBadge({ status }: { status: Listing['listingStatus'] }) {
  const label = status ? STATUS_LABELS[status] : null
  if (!label) return null
  const live = status === 'for-sale' || status === 'for-rent'
  return <Badge variant={live ? 'signal' : 'default'}>{label}</Badge>
}

function TypeLabel({ type }: { type: string | Listing['listingType'] }) {
  const label = typeof type === 'string' ? type : type?.title
  if (!label) return null
  return <span className="text-label uppercase text-muted-foreground">{label}</span>
}
