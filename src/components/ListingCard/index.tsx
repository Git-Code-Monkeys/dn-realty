import { Listing } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { type ListingStatus, STATUS_LABELS } from '@/utilities/listingModes'
import Link from 'next/link'
import { Media } from '../Media'
import { Badge } from '../ui/badge'

interface ListingCardProps {
  listing: Pick<
    Listing,
    | 'id'
    | 'slug'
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

export const formatPrice = (pricing: ListingCardProps['listing']['pricing']) => {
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
 * The whole card links to the listing. On hover it lifts slightly and the photo zooms.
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
    <article className="group relative flex h-full flex-col overflow-hidden rounded border border-border bg-card transition duration-state ease-enter focus-within:ring-2 focus-within:ring-ring hover:-translate-y-0.5 hover:shadow-md">
      <div
        className={cn(
          'relative overflow-hidden bg-secondary',
          variant === 'featured' ? 'aspect-[5/4]' : 'aspect-[4/3]',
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
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-4">
          {price && <p className="font-sans text-subheading tabular-nums text-primary">{price}</p>}
          <TypeLabel type={listing.listingType} />
        </div>
        <h3 className="font-display text-subheading line-clamp-2">
          {listing.slug ? (
            <Link
              className="outline-none after:absolute after:inset-0 after:content-['']"
              href={`/listings/${listing.slug}`}
            >
              {listing.title}
            </Link>
          ) : (
            listing.title
          )}
        </h3>
        {location && <p className="text-body-sm text-muted-foreground line-clamp-1">{location}</p>}
        {facts.length > 0 && (
          <p className="mt-auto pt-2 text-body-sm tabular-nums text-muted-foreground">
            {facts.join('  ·  ')}
          </p>
        )}
      </div>
    </article>
  )
}

export function ListingCardSkeleton() {
  return (
    <div className="flex animate-shimmer flex-col" aria-hidden="true">
      <div className="aspect-[5/4] rounded bg-secondary" />
      <div className="mt-4 space-y-3 border-t border-border pt-4">
        <div className="h-6 w-1/3 rounded-sm bg-secondary" />
        <div className="h-8 w-4/5 rounded-sm bg-secondary" />
        <div className="h-4 w-1/2 rounded-sm bg-secondary" />
      </div>
    </div>
  )
}

const STATUS_CLASSES: Record<ListingStatus, string> = {
  'for-sale': 'bg-white text-primary',
  'for-rent': 'bg-white text-primary',
  'deposit-taken': 'bg-signal text-white',
  sold: 'bg-foreground text-white',
  leased: 'bg-foreground text-white',
  'off-market': 'bg-foreground text-white',
}

export function StatusBadge({ status }: { status: Listing['listingStatus'] }) {
  if (!status) return null
  return (
    <Badge className={cn('border-transparent shadow-sm', STATUS_CLASSES[status])} variant="outline">
      {STATUS_LABELS[status]}
    </Badge>
  )
}

function TypeLabel({ type }: { type: string | Listing['listingType'] }) {
  const label = typeof type === 'string' ? type : type?.title
  if (!label) return null
  return <span className="text-label uppercase text-muted-foreground">{label}</span>
}
