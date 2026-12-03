import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/utilities/ui'
import { Search } from 'lucide-react'

export type SearchMode = 'all' | 'buy' | 'rent' | 'sold'

const MODES: { value: SearchMode; label: string }[] = [
  { value: 'buy', label: 'Buy' },
  { value: 'rent', label: 'Rent' },
  { value: 'sold', label: 'Sold' },
]

/**
 * Buy / Rent / Sold tabs plus a suburb field. A plain GET form to /listings, so it works
 * without JavaScript and the result is a shareable URL: /listings?mode=rent&q=Liverpool
 */
export const ListingSearch: React.FC<{
  className?: string
  defaultMode?: SearchMode
  defaultQuery?: string
  /** Adds an "All" tab (used on the listings page). */
  includeAll?: boolean
}> = ({ className, defaultMode = 'buy', defaultQuery = '', includeAll = false }) => {
  const modes = includeAll ? [{ value: 'all' as const, label: 'All' }, ...MODES] : MODES

  return (
    <form
      action="/listings"
      className={cn('rounded bg-background text-foreground', className)}
      method="get"
      role="search"
    >
      <fieldset className="flex gap-2 border-b border-border px-3">
        <legend className="sr-only">Listing type</legend>
        {modes.map((mode) => (
          <label className="relative cursor-pointer" key={mode.value}>
            <input
              className="peer sr-only"
              defaultChecked={mode.value === defaultMode}
              name="mode"
              type="radio"
              value={mode.value}
            />
            <span className="-mb-px block border-b-2 border-transparent px-3 py-3 text-label uppercase text-muted-foreground transition-colors duration-micro ease-exit hover:text-foreground peer-checked:border-primary peer-checked:text-foreground peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
              {mode.label}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-col gap-3 p-3 sm:flex-row">
        <label className="sr-only" htmlFor="listing-search-q">
          Suburb or postcode
        </label>
        <Input
          autoComplete="off"
          className="h-12 flex-1 text-body"
          defaultValue={defaultQuery}
          id="listing-search-q"
          name="q"
          placeholder="Suburb or postcode, e.g. Liverpool"
          type="search"
        />
        <Button className="h-12 gap-2 sm:px-8" type="submit" variant="signal">
          <Search aria-hidden="true" className="size-4" />
          Search
        </Button>
      </div>
    </form>
  )
}
