import { ListingCard } from '@/components/ListingCard'
import { ListingSearch, type SearchMode } from '@/components/ListingSearch'
import { Reveal } from '@/components/Reveal'
import configPromise from '@payload-config'
import { Metadata } from 'next'
import Link from 'next/link'
import { getPayload, type Where } from 'payload'
import PageClient from './page.client'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

const MODE_STATUSES: Record<Exclude<SearchMode, 'all'>, string[]> = {
  buy: ['for-sale'],
  rent: ['for-rent'],
  sold: ['sold', 'leased'],
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const rawMode = first(params.mode)
  const mode: SearchMode =
    rawMode === 'buy' || rawMode === 'rent' || rawMode === 'sold' ? rawMode : 'all'
  const q = (first(params.q) ?? '').trim().slice(0, 80)

  const and: Where[] = []
  if (mode !== 'all') and.push({ listingStatus: { in: MODE_STATUSES[mode] } })
  if (q) {
    and.push({
      or: [
        { 'address.suburb': { like: q } },
        { 'address.postcode': { like: q } },
        { title: { like: q } },
      ],
    })
  }

  const payload = await getPayload({ config: configPromise })

  const listings = await payload.find({
    collection: 'listings',
    depth: 3,
    limit: 12,
    overrideAccess: false,
    where: and.length ? { and } : undefined,
    select: {
      title: true,
      address: true,
      bathrooms: true,
      bedrooms: true,
      size: true,
      coverImage: true,
      listingStatus: true,
      listingType: true,
      pricing: true,
      parking: true,
      description: true,
    },
  })

  const isFiltered = mode !== 'all' || q !== ''

  return (
    <main className="container my-16">
      <PageClient />
      <div className="space-y-12">
        <header className="space-y-6 border-b border-border pb-8">
          <div className="space-y-4">
            <p className="text-label uppercase text-muted-foreground">Current listings</p>
            <h1 className="max-w-display font-display text-display-lg">Homes on the market</h1>
          </div>
          <ListingSearch
            className="max-w-3xl border border-border"
            defaultMode={mode}
            defaultQuery={q}
            includeAll
          />
          <p className="text-body-sm tabular-nums text-muted-foreground" aria-live="polite">
            {listings.totalDocs} {listings.totalDocs === 1 ? 'listing' : 'listings'}
            {q ? ` for “${q}”` : ''}
            {isFiltered && (
              <>
                {' · '}
                <Link className="underline underline-offset-4" href="/listings">
                  Clear search
                </Link>
              </>
            )}
          </p>
        </header>

        {listings.docs.length === 0 ? (
          <p className="max-w-measure text-body-lg text-muted-foreground">
            Nothing matches that search yet. Try a nearby suburb, or call the office and we will
            tell you what is coming up.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {listings.docs.map((listing, index) => {
              if (typeof listing === 'string') return null
              return (
                <Reveal key={`${mode}-${q}-${listing.id}`} index={index}>
                  <ListingCard listing={listing} variant="featured" />
                </Reveal>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `Listings`,
    description: `Browse our listings`,
    openGraph: {
      title: `Listings`,
      description: `Browse our listings`,
    },
  }
}
