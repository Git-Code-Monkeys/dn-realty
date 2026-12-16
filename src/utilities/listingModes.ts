import type { Listing } from '@/payload-types'
import type { Where } from 'payload'

export type ListingStatus = NonNullable<Listing['listingStatus']>
export type SearchMode = 'all' | 'buy' | 'rent' | 'deposit' | 'sold' | 'leased'

/** The listing views offered in the header dropdown and the listings page heading. */
export const LISTING_MODES: { value: SearchMode; label: string; heading: string }[] = [
  { value: 'all', label: 'All listings', heading: 'All properties' },
  { value: 'buy', label: 'For sale', heading: 'Properties for sale' },
  { value: 'rent', label: 'For rent', heading: 'Properties for rent' },
  { value: 'deposit', label: 'Deposit taken', heading: 'Deposit taken' },
  { value: 'sold', label: 'Sold', heading: 'Recently sold' },
  { value: 'leased', label: 'Leased', heading: 'Recently leased' },
]

export const STATUS_LABELS: Record<ListingStatus, string> = {
  'for-sale': 'For sale',
  'for-rent': 'For rent',
  'deposit-taken': 'Deposit taken',
  sold: 'Sold',
  leased: 'Leased',
  'off-market': 'Off market',
}

/** Still worth enquiring about. Shown on the home page. */
export const ACTIVE_STATUSES: ListingStatus[] = ['for-sale', 'for-rent', 'deposit-taken']

export const listingHref = (mode: SearchMode) =>
  mode === 'all' ? '/listings' : `/listings?mode=${mode}`

export const parseMode = (value?: string): SearchMode =>
  LISTING_MODES.find((mode) => mode.value === value)?.value ?? 'all'

const isRental: Where = { 'pricing.period': { in: ['week', 'month'] } }
const isDepositTaken: Where = { listingStatus: { equals: 'deposit-taken' } }

/** Deposit taken stays under Buy or Rent, decided by whether the price is per week or month. */
export const whereForMode = (mode: SearchMode): Where => {
  switch (mode) {
    case 'buy':
      return {
        or: [
          { listingStatus: { equals: 'for-sale' } },
          { and: [isDepositTaken, { 'pricing.period': { not_in: ['week', 'month'] } }] },
        ],
      }
    case 'rent':
      return {
        or: [{ listingStatus: { equals: 'for-rent' } }, { and: [isDepositTaken, isRental] }],
      }
    case 'deposit':
      return isDepositTaken
    case 'sold':
    case 'leased':
      return { listingStatus: { equals: mode } }
    default:
      return { listingStatus: { not_equals: 'off-market' } }
  }
}
