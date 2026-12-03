import { ListingCardSkeleton } from '@/components/ListingCard'

export default function Loading() {
  return (
    <main className="container my-16">
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <ListingCardSkeleton key={i} />
        ))}
      </div>
    </main>
  )
}
