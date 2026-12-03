import { ListingCard } from '@/components/ListingCard'
import { Reveal } from '@/components/Reveal'
import configPromise from '@payload-config'
import { Metadata } from 'next'
import { getPayload } from 'payload'
import PageClient from './page.client'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const listings = await payload.find({
    collection: 'listings',
    depth: 3,
    limit: 12,
    overrideAccess: false,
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

  return (
    <main className="container my-16">
      <PageClient />
      <div className="space-y-12">
        <header className="space-y-4 border-b border-border pb-8">
          <p className="text-label uppercase text-muted-foreground">Current listings</p>
          <h1 className="max-w-display font-display text-display-lg">Homes on the market</h1>
        </header>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {listings.docs.map((listing, index) => {
            if (typeof listing === 'string') return null
            return (
              <Reveal key={listing.id} index={index}>
                <ListingCard listing={listing} variant="featured" />
              </Reveal>
            )
          })}
        </div>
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
