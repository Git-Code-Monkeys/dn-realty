'use client'

import type { TeamMember as TeamMemberType } from '@/payload-types'
import { telHref } from '@/utilities/telHref'
import { cn } from '@/utilities/ui'
import { Mail, Phone, X } from 'lucide-react'
import React, { useRef } from 'react'
import { Media } from '../Media'
import { Monogram } from '../Monogram'
import RichText from '../RichText'
import { SocialMedia } from '../SocialMedia'
import { Button } from '../ui/button'

const Photo: React.FC<{ className?: string } & Pick<TeamMemberType, 'image' | 'name'>> = ({
  className,
  image,
  name,
}) => (
  <div className={cn('relative overflow-hidden bg-secondary', className)}>
    {image && typeof image === 'object' ? (
      <Media
        alt={image.alt || name}
        fill
        imgClassName="object-cover object-top transition-transform duration-image ease-enter group-hover:scale-105"
        resource={image}
        size="(max-width: 768px) 100vw, 400px"
      />
    ) : (
      <div className="flex size-full items-center justify-center">
        <Monogram className="h-24" />
      </div>
    )}
  </div>
)

const ContactLinks: React.FC<Pick<TeamMemberType, 'email' | 'phone' | 'socialLinks'>> = ({
  email,
  phone,
  socialLinks,
}) => (
  <div className="flex flex-col gap-2">
    {phone && (
      <a className="flex items-center gap-3 hover:underline" href={telHref(phone)}>
        <Phone aria-hidden="true" className="size-5 text-primary" />
        {phone}
      </a>
    )}
    {email && (
      <a className="flex items-center gap-3 break-all hover:underline" href={`mailto:${email}`}>
        <Mail aria-hidden="true" className="size-5 shrink-0 text-primary" />
        {email}
      </a>
    )}
    {socialLinks && socialLinks.length > 0 && (
      <div className="mt-2 flex gap-3">
        {socialLinks.map((link) => (
          <SocialMedia key={link.id} {...link} />
        ))}
      </div>
    )}
  </div>
)

export const TeamMember: React.FC<TeamMemberType & { reverse?: boolean }> = (props) => {
  const { name, role, image, bio, reverse } = props
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = `team-${props.id}`

  return (
    <>
      <article
        className={cn(
          'group flex flex-col overflow-hidden rounded border border-border bg-card transition duration-state hover:shadow-md md:flex-row',
          reverse && 'md:flex-row-reverse',
        )}
      >
        <Photo
          className="aspect-[4/3] md:aspect-auto md:min-h-80 md:w-2/5"
          image={image}
          name={name}
        />
        <div className="flex flex-1 flex-col items-start justify-center gap-5 p-7 md:p-10">
          <div>
            <h2 className="font-display text-display-sm">{name}</h2>
            {role && <p className="mt-1 text-muted-foreground">{role}</p>}
          </div>
          <ContactLinks {...props} />
          <Button onClick={() => dialog.current?.showModal()} type="button">
            About {name.trim().split(' ')[0]}
          </Button>
        </div>
      </article>

      <dialog
        aria-labelledby={titleId}
        className="m-auto max-h-[88dvh] w-[min(46rem,calc(100vw-2rem))] overflow-y-auto rounded bg-background p-0 text-foreground shadow-2xl backdrop:bg-[rgba(0,24,64,0.7)] open:animate-pop"
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        ref={dialog}
      >
        <button
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-secondary text-foreground"
          onClick={() => dialog.current?.close()}
          type="button"
        >
          <X className="size-5" />
        </button>
        <div className="grid md:grid-cols-[15rem_1fr]">
          <Photo className="aspect-[4/3] md:aspect-auto" image={image} name={name} />
          <div className="flex flex-col gap-5 p-7 md:p-9">
            <div className="pr-12">
              <h2 className="font-display text-heading" id={titleId}>
                {name}
              </h2>
              {role && <p className="text-muted-foreground">{role}</p>}
            </div>
            <RichText className="mx-0 prose-base md:prose-base" data={bio} enableGutter={false} />
            <ContactLinks {...props} />
          </div>
        </div>
      </dialog>
    </>
  )
}
