import type { Block } from 'payload'

export const ListingRowBlock: Block = {
  slug: 'listingRow',
  interfaceName: 'ListingRowBlock',
  labels: { singular: 'Latest Listings Row', plural: 'Latest Listings Rows' },
  fields: [
    { name: 'heading', type: 'text', required: true, defaultValue: 'Latest listings' },
    { name: 'intro', type: 'text' },
    {
      name: 'limit',
      type: 'number',
      min: 1,
      max: 20,
      defaultValue: 10,
      admin: {
        description:
          'The newest listings that are For Sale, For Rent or Deposit Taken appear automatically.',
      },
    },
  ],
}
