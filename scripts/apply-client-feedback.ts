/**
 * Moves existing site content onto the new layout from the client's first round of feedback.
 * Saves a JSON backup first. Safe to run again: it skips anything already done.
 *
 *   pnpm payload run scripts/apply-client-feedback.ts
 */
import config from '@payload-config'
import { mkdirSync, writeFileSync } from 'fs'
import { getPayload } from 'payload'

import type { Form, Listing, Page } from '@/payload-types'

const payload = await getPayload({ config })
const context = { disableRevalidate: true }

const findPage = async (slug: string) => {
  const { docs } = await payload.find({
    collection: 'pages',
    depth: 0,
    limit: 1,
    where: { slug: { equals: slug } },
  })
  return docs[0] as Page | undefined
}

// ---- Backup
const backup = {
  pages: (await payload.find({ collection: 'pages', depth: 0, limit: 100 })).docs,
  listings: (await payload.find({ collection: 'listings', depth: 0, limit: 1000 })).docs,
  forms: (await payload.find({ collection: 'forms', depth: 0, limit: 100 })).docs,
  header: await payload.findGlobal({ slug: 'header', depth: 0 }),
  footer: await payload.findGlobal({ slug: 'footer', depth: 0 }),
  contact: await payload.findGlobal({ slug: 'contact', depth: 0 }),
}
mkdirSync('backups', { recursive: true })
const file = `backups/content-${new Date().toISOString().replace(/[:.]/g, '-')}.json`
writeFileSync(file, JSON.stringify(backup, null, 2))
payload.logger.info(`Backup saved to ${file}`)

// ---- Contact form: phone as text (a number field drops the leading 0) and an email to the office
const form = backup.forms[0] as Form | undefined
const contact = backup.contact
if (form) {
  const office = contact.email || 'admin@dnrealty.com.au'
  const paragraph = (text: string) => ({
    root: {
      type: 'root',
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
      children: [
        {
          type: 'paragraph',
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
          textFormat: 0,
          children: [
            { type: 'text', text, detail: 0, format: 0, mode: 'normal', style: '', version: 1 },
          ],
        },
      ],
    },
  })
  await payload.update({
    collection: 'forms',
    id: form.id,
    context,
    data: {
      submitButtonLabel: 'Send message',
      confirmationMessage: paragraph(
        'Thanks, your message has been sent. We will be in touch soon.',
      ),
      fields: form.fields?.map((field) =>
        'name' in field && field.name === 'phone'
          ? { blockType: 'text' as const, name: 'phone', label: 'Phone', width: 100 }
          : field,
      ),
      emails: [
        {
          emailTo: office,
          replyTo: '{{email}}',
          subject: 'New website enquiry from {{full-name}}',
          message: paragraph('{{*:table}}'),
        },
        {
          emailTo: '{{email}}',
          replyTo: office,
          subject: 'Thanks for contacting DN Realty',
          message: paragraph('Thanks for your message. We will be in touch soon.'),
        },
      ],
    },
  })
  await payload.updateGlobal({
    slug: 'contact',
    context,
    data: {
      contactForm: form.id,
      openingHours:
        contact.openingHours || 'Monday to Friday, 9am to 5pm\nSaturday by appointment (sample)',
    },
  })
}

// ---- Home page
const home = await findPage('home')
if (home && !home.layout.some((block) => block.blockType === 'listingRow')) {
  const layout = home.layout.flatMap((block): Page['layout'] => {
    // The automatic row replaces the hand-picked group.
    if (block.blockType === 'listingGroup') return []
    if (block.blockType === 'carousel' && block.type === 'testimonial') {
      return [{ blockType: 'googleReviews', heading: 'What our clients say' }]
    }
    if (block.blockType === 'content') {
      return [
        {
          ...block,
          columns: block.columns?.map((column) =>
            column.link?.label === 'Meet the Team' ? { ...column, enableLink: false } : column,
          ),
        },
      ]
    }
    return [block]
  })
  await payload.update({
    collection: 'pages',
    id: home.id,
    context,
    data: {
      _status: 'published',
      layout: [
        {
          blockType: 'listingRow',
          heading: 'Latest listings',
          intro: 'Homes for sale and rent across South Western Sydney.',
          limit: 10,
        },
        ...layout,
      ],
    },
  })
}

// ---- Copy that was pasted in with HTML codes showing, such as "buyer&apos;s"
for (const slug of ['home', 'about', 'our-team']) {
  const page = await findPage(slug)
  if (!page) continue
  const before = JSON.stringify({ hero: page.hero, layout: page.layout })
  const after = before.replace(/&apos;/g, '’').replace(/&ndash;/g, '–')
  if (after === before) continue
  await payload.update({
    collection: 'pages',
    id: page.id,
    context,
    data: { _status: 'published', ...(JSON.parse(after) as Pick<Page, 'hero' | 'layout'>) },
  })
}

// ---- Contact page
const contactPage = await findPage('contact')
if (
  form &&
  contactPage &&
  !contactPage.layout.some((block) => block.blockType === 'contactSection')
) {
  await payload.update({
    collection: 'pages',
    id: contactPage.id,
    context,
    data: {
      _status: 'published',
      hero: { type: 'none' },
      layout: [
        {
          blockType: 'contactSection',
          heading: 'Talk to us',
          intro:
            'Buying, selling or leasing? Call, email or send a message and the DN Realty team will get back to you.',
          form: form.id,
        },
      ],
    },
  })
}

// ---- Listings: every listing needs a slug now that each one has its own page
const toSlug = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

for (const listing of backup.listings as Listing[]) {
  if (listing.slug) continue
  await payload.update({
    collection: 'listings',
    id: listing.id,
    context,
    data: { slug: toSlug(listing.title), _status: listing._status },
  })
}

// ---- Sample listings, one for each status that has nothing to show yet
const HOUSE_PHOTOS = [
  'service-buying.png',
  'service-selling.png',
  'service-leasing.png',
  'service-renting.png',
  'service-staging.png',
]
const media = (
  await payload.find({
    collection: 'media',
    limit: 100,
    where: { filename: { in: HOUSE_PHOTOS } },
  })
).docs
const type = (await payload.find({ collection: 'listing-types', limit: 1 })).docs[0]
const hasSamples = backup.listings.some((listing) => listing.title.startsWith('Sample:'))

if (!hasSamples && type && media.length > 0) {
  const samples = [
    ['Family home near the park', 'deposit-taken', 'Liverpool', '2170', 985000, 'total', 4, 2, 2],
    ['Two bedroom unit by the station', 'for-rent', 'Campbelltown', '2560', 560, 'week', 2, 1, 1],
    ['Corner block with a granny flat', 'for-sale', 'Fairfield', '2165', 1250000, 'total', 5, 3, 2],
    ['Renovated townhouse', 'sold', 'Casula', '2170', 870000, 'total', 3, 2, 1],
    ['Garden apartment', 'deposit-taken', 'Parramatta', '2150', 640, 'week', 2, 2, 1],
  ] as const

  for (const [i, sample] of samples.entries()) {
    const [name, listingStatus, suburb, postcode, amount, period, bedrooms, bathrooms, parking] =
      sample
    const title = `Sample: ${name}`
    const cover = media[i % media.length]!
    await payload.create({
      collection: 'listings',
      context,
      data: {
        _status: 'published',
        title,
        slug: toSlug(title),
        listingStatus,
        address: { suburb, state: 'NSW', postcode },
        pricing: { type: 'fixed', amount, period, currency: 'AUD' },
        bedrooms,
        bathrooms,
        parking,
        listingType: type.id,
        coverImage: cover.id,
        gallery: media.filter(({ id }) => id !== cover.id).map(({ id }) => ({ image: id })),
        'Additional Features': [
          { feature: 'Air conditioning' },
          { feature: 'Built-in wardrobes' },
          { feature: 'Close to transport' },
        ],
        // Big Buck Bunny, an open film, standing in for a real walkthrough.
        youtubeUrl: i === 0 ? 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' : undefined,
      },
    })
  }
}

payload.logger.info('Done')
process.exit(0)
