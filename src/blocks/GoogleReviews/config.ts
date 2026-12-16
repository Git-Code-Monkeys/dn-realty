import type { Block } from 'payload'

export const GoogleReviewsBlock: Block = {
  slug: 'googleReviews',
  interfaceName: 'GoogleReviewsBlock',
  labels: { singular: 'Google Reviews', plural: 'Google Reviews' },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'What our clients say',
      admin: {
        description:
          'Reviews come from Google automatically once GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are set. Until then, sample cards are shown.',
      },
    },
  ],
}
