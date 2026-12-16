import { Reveal } from '@/components/Reveal'
import { ScrollRow } from '@/components/ScrollRow'
import type { GoogleReviewsBlock as GoogleReviewsBlockProps } from '@/payload-types'
import { getGoogleReviews, type GoogleReview } from '@/utilities/getGoogleReviews'
import { cn } from '@/utilities/ui'
import { Star } from 'lucide-react'

/** Clearly labelled stand-ins, so the layout can be reviewed before Google is connected. */
const SAMPLE: GoogleReview[] = [1, 2, 3, 4, 5].map((n) => ({
  author: `Sample reviewer ${n}`,
  rating: 5,
  text: 'Sample text. A real review from the DN Realty Google profile will appear here once the account is connected.',
  when: 'Sample',
}))

const Stars: React.FC<{ rating: number }> = ({ rating }) => (
  <span aria-label={`${rating} out of 5 stars`} className="flex gap-0.5" role="img">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star
        aria-hidden="true"
        className={cn(
          'size-5',
          n <= Math.round(rating) ? 'fill-[#FBBC04] text-[#FBBC04]' : 'text-border',
        )}
        key={n}
      />
    ))}
  </span>
)

export const GoogleReviewsBlock: React.FC<GoogleReviewsBlockProps> = async ({ heading }) => {
  const data = await getGoogleReviews()
  const isSample = !data || data.reviews.length === 0
  const reviews = isSample ? SAMPLE : data.reviews

  return (
    <section className="bg-secondary py-20">
      <div className="container">
        <ScrollRow
          header={
            <Reveal variant="left">
              <h2 className="font-display text-display-md">{heading}</h2>
              {isSample ? (
                <p className="mt-3 inline-block rounded border border-border bg-background px-3 py-1 text-body-sm text-muted-foreground">
                  Sample layout, Google account not connected yet
                </p>
              ) : (
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="font-display text-heading">{data.rating.toFixed(1)}</span>
                  <Stars rating={data.rating} />
                  <a
                    className="font-semibold text-primary underline underline-offset-4"
                    href={data.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    See all {data.total} reviews on Google Maps
                  </a>
                </div>
              )}
            </Reveal>
          }
          label="Google reviews"
        >
          {reviews.map((review, index) => (
            <Reveal
              className="h-full"
              index={index}
              key={`${review.author}-${index}`}
              variant="pop"
            >
              <figure className="flex h-full flex-col gap-4 rounded bg-background p-7 shadow-sm transition duration-state hover:shadow-md">
                <Stars rating={review.rating} />
                <blockquote className="line-clamp-6 flex-1">{review.text}</blockquote>
                <figcaption className="flex items-center gap-3">
                  {review.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt=""
                      className="size-11 rounded-avatar"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      src={review.photo}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex size-11 items-center justify-center rounded-avatar bg-primary font-semibold text-white"
                    >
                      {review.author.charAt(0)}
                    </span>
                  )}
                  <span className="flex flex-col text-body-sm">
                    {review.authorUrl ? (
                      <a
                        className="font-semibold hover:underline"
                        href={review.authorUrl}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {review.author}
                      </a>
                    ) : (
                      <span className="font-semibold">{review.author}</span>
                    )}
                    {review.url ? (
                      <a
                        className="text-muted-foreground underline underline-offset-2"
                        href={review.url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {review.when} on Google Maps
                      </a>
                    ) : (
                      <span className="text-muted-foreground">{review.when}</span>
                    )}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ScrollRow>
        {!isSample && (
          <p className="text-body-sm text-muted-foreground">
            Reviews from Google Maps, shown in Google’s order of relevance.
          </p>
        )}
      </div>
    </section>
  )
}
