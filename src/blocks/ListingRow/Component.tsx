import { ListingCard } from '@/components/ListingCard'
import { Reveal } from '@/components/Reveal'
import { ScrollRow } from '@/components/ScrollRow'
import { Button } from '@/components/ui/button'
import type { ListingRowBlock as ListingRowBlockProps } from '@/payload-types'
import { ACTIVE_STATUSES } from '@/utilities/listingModes'
import configPromise from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'

export const ListingRowBlock: React.FC<ListingRowBlockProps> = async ({
  heading,
  intro,
  limit,
}) => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'listings',
    depth: 1,
    limit: limit || 10,
    overrideAccess: false,
    sort: '-publishedAt',
    where: { listingStatus: { in: ACTIVE_STATUSES } },
  })

  if (docs.length === 0) return null

  return (
    <section className="container">
      <ScrollRow
        header={
          <Reveal variant="left">
            <h2 className="font-display text-display-md">{heading}</h2>
            {intro && <p className="mt-2 text-body-lg text-muted-foreground">{intro}</p>}
          </Reveal>
        }
        label={heading}
      >
        {docs.map((listing, index) => (
          <Reveal index={index} key={listing.id} variant="right">
            <ListingCard listing={listing} variant="standard" />
          </Reveal>
        ))}
      </ScrollRow>
      <Button asChild className="mt-4" variant="default">
        <Link href="/listings">View all listings</Link>
      </Button>
    </section>
  )
}
