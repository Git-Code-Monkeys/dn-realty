import { FormBlock } from '@/blocks/Form/Component'
import { formatPrice, ListingCard, StatusBadge } from '@/components/ListingCard'
import { Reveal } from '@/components/Reveal'
import RichText from '@/components/RichText'
import { ScrollRow } from '@/components/ScrollRow'
import { YouTube } from '@/components/YouTube'
import type { Contact, Media as MediaType } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { ACTIVE_STATUSES } from '@/utilities/listingModes'
import { telHref } from '@/utilities/telHref'
import { getYouTubeId } from '@/utilities/youtube'
import configPromise from '@payload-config'
import type { Form as FormType } from '@payloadcms/plugin-form-builder/types'
import { ArrowLeft, Bath, BedDouble, Car, Check, Phone, Ruler } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { Gallery } from './Gallery.client'

type Args = { params: Promise<{ slug: string }> }

const queryListing = cache(async (slug: string) => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'listings',
    depth: 2,
    limit: 1,
    overrideAccess: false,
    where: { slug: { equals: slug } },
  })
  return docs[0] ?? null
})

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'listings',
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: { slug: true },
  })
  return docs.flatMap(({ slug }) => (slug ? [{ slug }] : []))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const listing = await queryListing(decodeURIComponent((await params).slug))
  if (!listing) return {}
  return {
    title: listing.meta?.title || listing.title,
    description:
      listing.meta?.description ||
      [listing.title, listing.address?.suburb].filter(Boolean).join(', '),
  }
}

export default async function ListingPage({ params }: Args) {
  const listing = await queryListing(decodeURIComponent((await params).slug))
  if (!listing) notFound()

  const payload = await getPayload({ config: configPromise })
  const [contact, related] = await Promise.all([
    getCachedGlobal('contact', 1)() as Promise<Contact>,
    payload.find({
      collection: 'listings',
      depth: 1,
      limit: 6,
      overrideAccess: false,
      sort: '-publishedAt',
      where: {
        and: [{ id: { not_equals: listing.id } }, { listingStatus: { in: ACTIVE_STATUSES } }],
      },
    }),
  ])

  const { address, listingType, pricing } = listing
  const images = [listing.coverImage, ...(listing.gallery ?? []).map(({ image }) => image)].filter(
    (image): image is MediaType => typeof image === 'object' && image !== null,
  )
  const price = formatPrice(pricing)
  const location = [address?.street, address?.suburb, address?.state, address?.postcode]
    .filter(Boolean)
    .join(', ')
  const features = (listing['Additional Features'] ?? []).flatMap(({ feature }) =>
    feature ? [feature] : [],
  )
  const facts = [
    { icon: BedDouble, value: listing.bedrooms, label: 'Bedrooms' },
    { icon: Bath, value: listing.bathrooms, label: 'Bathrooms' },
    { icon: Car, value: listing.parking, label: 'Parking' },
    { icon: Ruler, value: listing.size, label: 'Size' },
  ].filter(({ value }) => Boolean(value))
  const form = contact?.contactForm
  const isActive = ACTIVE_STATUSES.includes(listing.listingStatus)

  return (
    <main className="pb-24 pt-8">
      <div className="container">
        <Link
          className="mb-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          href="/listings"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All listings
        </Link>

        <Gallery images={images} title={listing.title}>
          <div className="absolute left-4 top-4">
            <StatusBadge status={listing.listingStatus} />
          </div>
        </Gallery>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_26rem]">
          <div className="space-y-12">
            <Reveal>
              {typeof listingType === 'object' && (
                <p className="font-semibold text-primary">{listingType.title}</p>
              )}
              <h1 className="mt-1 font-display text-display-lg">{listing.title}</h1>
              {location && <p className="mt-3 text-body-lg text-muted-foreground">{location}</p>}
              <p className="mt-5 font-display text-heading">
                {price ?? 'Contact us for the price'}
              </p>
            </Reveal>

            {facts.length > 0 && (
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {facts.map(({ icon: Icon, value, label }, index) => (
                  <li key={label}>
                    <Reveal className="h-full rounded bg-secondary p-5" index={index} variant="pop">
                      <Icon aria-hidden="true" className="size-6 text-primary" />
                      <p className="mt-3 font-display text-subheading">{value}</p>
                      <p className="text-body-sm text-muted-foreground">{label}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}

            {listing.description && (
              <section>
                <h2 className="mb-4 font-display text-heading">About this property</h2>
                <RichText className="mx-0" data={listing.description} enableGutter={false} />
              </section>
            )}

            {features.length > 0 && (
              <section>
                <h2 className="mb-4 font-display text-heading">Features</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li className="flex items-center gap-3" key={feature}>
                      <Check aria-hidden="true" className="size-5 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {getYouTubeId(listing.youtubeUrl) && (
              <section>
                <h2 className="mb-4 font-display text-heading">Video tour</h2>
                <YouTube title={`Video tour of ${listing.title}`} url={listing.youtubeUrl!} />
              </section>
            )}
          </div>

          <aside>
            <div className="rounded border border-border bg-background p-6 shadow-sm lg:sticky lg:top-24">
              <h2 className="font-display text-heading">
                {isActive ? 'Enquire about this property' : 'Looking for something similar?'}
              </h2>
              {contact?.phone && (
                <a
                  className="mt-3 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                  href={telHref(contact.phone)}
                >
                  <Phone aria-hidden="true" className="size-4" />
                  {contact.phone}
                </a>
              )}
              {typeof form === 'object' && form ? (
                <div className="mt-6">
                  <FormBlock
                    className="px-0"
                    enableIntro={false}
                    form={form as unknown as FormType}
                    initialValues={{
                      message: isActive
                        ? `Hi, I'd like to know more about ${listing.title}.`
                        : `Hi, I'm looking for something similar to ${listing.title}.`,
                    }}
                  />
                </div>
              ) : (
                <Link className="mt-6 block font-semibold underline" href="/contact">
                  Send us a message
                </Link>
              )}
            </div>
          </aside>
        </div>

        {related.docs.length > 0 && (
          <section className="mt-24">
            <ScrollRow
              header={<h2 className="font-display text-display-sm">More properties</h2>}
              label="More properties"
            >
              {related.docs.map((item) => (
                <ListingCard key={item.id} listing={item} variant="standard" />
              ))}
            </ScrollRow>
          </section>
        )}
      </div>
    </main>
  )
}
