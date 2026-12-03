import Link from 'next/link'
import React from 'react'

import { Monogram } from '@/components/Monogram'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="container flex flex-1 flex-col items-start justify-center gap-8 py-28">
      <Monogram className="size-14 text-primary" />
      <div className="space-y-4">
        <p className="text-label uppercase text-muted-foreground">Error 404</p>
        <h1 className="max-w-display font-display text-display-lg">This page has moved on.</h1>
        <p className="max-w-measure text-body-lg text-muted-foreground">
          The address may have changed, or the listing may have sold. Start again from home.
        </p>
      </div>
      <Button asChild>
        <Link href="/">Back to home</Link>
      </Button>
    </main>
  )
}
