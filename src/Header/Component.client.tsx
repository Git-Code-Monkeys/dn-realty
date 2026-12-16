'use client'
import { Mail, Menu, Phone, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { Button } from '@/components/ui/button'
import { telHref } from '@/utilities/telHref'
import { cn } from '@/utilities/ui'
import { HeaderNav, MobileNav } from './Nav'

interface HeaderClientProps {
  data: Header
  email?: string | null
  phone?: string | null
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data, email, phone }) => {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      {(phone || email) && (
        <div className="relative z-30 hidden border-b border-border bg-secondary text-muted-foreground md:block">
          <div className="container flex h-10 items-center justify-between text-body-sm">
            <p>Your local property experts in South Western Sydney</p>
            <div className="flex gap-6">
              {phone && (
                <a className="flex items-center gap-2 hover:underline" href={telHref(phone)}>
                  <Phone aria-hidden="true" className="size-4" />
                  {phone}
                </a>
              )}
              {email && (
                <a className="flex items-center gap-2 hover:underline" href={`mailto:${email}`}>
                  <Mail aria-hidden="true" className="size-4" />
                  {email}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
      <header
        className={cn(
          'sticky top-0 z-30 border-b border-border bg-background transition-shadow duration-state ease-enter',
          scrolled && 'shadow-sm',
        )}
      >
        <div
          className={cn(
            'container flex items-center justify-between gap-6 transition-[height] duration-state ease-enter',
            scrolled ? 'h-16' : 'h-20',
          )}
        >
          <Link aria-label="DN Realty home" className="shrink-0 rounded-sm" href="/">
            <Logo
              animate
              className={cn(
                'transition-[height] duration-state ease-enter',
                scrolled ? 'h-10' : 'h-12',
              )}
            />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <HeaderNav data={data} />
            <Button asChild variant="signal">
              <Link href="/contact">Free appraisal</Link>
            </Button>
          </div>

          <button
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded text-primary lg:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>

        {open && (
          <div
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] animate-menu-in overflow-y-auto bg-background lg:hidden"
            id="mobile-menu"
          >
            <div className="container flex flex-col gap-8 py-8">
              <MobileNav data={data} onNavigate={() => setOpen(false)} />
              <Button asChild className="h-14 text-base" variant="signal">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  Free appraisal
                </Link>
              </Button>
              {phone && (
                <a className="flex items-center gap-3 text-body-lg" href={telHref(phone)}>
                  <Phone aria-hidden="true" className="size-5 text-primary" />
                  {phone}
                </a>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  )
}
