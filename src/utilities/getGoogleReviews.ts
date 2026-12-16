export type GoogleReview = {
  author: string
  authorUrl?: string
  photo?: string
  rating: number
  text: string
  when: string
  url?: string
}

export type GoogleReviews = {
  rating: number
  total: number
  url: string
  reviews: GoogleReview[]
}

type PlaceResponse = {
  rating?: number
  userRatingCount?: number
  googleMapsUri?: string
  reviews?: {
    rating?: number
    relativePublishTimeDescription?: string
    googleMapsUri?: string
    text?: { text?: string }
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string }
  }[]
}

/**
 * Returns null when the keys are not set or Google cannot be reached.
 * Refreshed hourly, so about 750 requests a month against Google's 1,000 free ones.
 * Before launch, confirm the hourly refresh against Google's caching terms.
 */
export const getGoogleReviews = async (): Promise<GoogleReviews | null> => {
  const key = process.env.GOOGLE_PLACES_API_KEY
  const placeId = process.env.GOOGLE_PLACE_ID
  if (!key || !placeId) return null

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en-AU`,
      {
        headers: {
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      },
    )
    if (!res.ok) {
      console.error(`Google reviews request failed: ${res.status}`)
      return null
    }
    const place = (await res.json()) as PlaceResponse

    return {
      rating: place.rating ?? 0,
      total: place.userRatingCount ?? 0,
      url: place.googleMapsUri ?? '',
      reviews: (place.reviews ?? [])
        .filter((review) => review.text?.text)
        .map((review) => ({
          author: review.authorAttribution?.displayName ?? 'Google user',
          authorUrl: review.authorAttribution?.uri,
          photo: review.authorAttribution?.photoUri,
          rating: review.rating ?? 0,
          text: review.text?.text ?? '',
          when: review.relativePublishTimeDescription ?? '',
          url: review.googleMapsUri,
        })),
    }
  } catch (error) {
    console.error('Google reviews request failed', error)
    return null
  }
}
