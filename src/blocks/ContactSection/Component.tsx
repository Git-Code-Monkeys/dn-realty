import { FormBlock } from '@/blocks/Form/Component'
import { Monogram } from '@/components/Monogram'
import { Reveal } from '@/components/Reveal'
import type { Contact, ContactSectionBlock as ContactSectionBlockProps } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { telHref } from '@/utilities/telHref'
import type { Form as FormType } from '@payloadcms/plugin-form-builder/types'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'

export const ContactSectionBlock: React.FC<ContactSectionBlockProps> = async ({
  heading,
  intro,
  form,
}) => {
  const contact: Contact = await getCachedGlobal('contact', 1)()
  const { email, phone, officeAddress, openingHours } = contact || {}
  const address = officeAddress?.street
    ? `${officeAddress.street}, ${officeAddress.suburb ?? ''} ${officeAddress.state ?? ''} ${officeAddress.postcode ?? ''}`.trim()
    : null
  const query = address ? encodeURIComponent(address) : null

  const details = [
    phone && { icon: Phone, label: 'Call', value: phone, href: telHref(phone) },
    email && { icon: Mail, label: 'Email', value: email, href: `mailto:${email}` },
    address && {
      icon: MapPin,
      label: 'Visit',
      value: address,
      href: `https://www.google.com/maps/search/?api=1&query=${query}`,
    },
    openingHours && { icon: Clock, label: 'Open', value: openingHours },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string }[]

  return (
    <section className="relative overflow-hidden bg-secondary">
      {/* Logo watermark */}
      <Monogram className="pointer-events-none absolute -right-24 -top-10 h-[34rem] opacity-[0.08] md:h-[56rem] lg:-right-32" />

      <div className="container relative py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal variant="left">
              <h1 className="font-display text-display-xl">{heading}</h1>
              {intro && <p className="mt-5 max-w-[44ch] text-body-lg">{intro}</p>}
            </Reveal>
            <ul className="mt-10 space-y-3">
              {details.map(({ icon: Icon, label, value, href }, index) => {
                const body = (
                  <>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded bg-secondary text-primary">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-body-sm text-muted-foreground">{label}</span>
                      <span className="block whitespace-pre-line break-words font-semibold">
                        {value}
                      </span>
                    </span>
                  </>
                )
                return (
                  <li key={label}>
                    <Reveal index={index} variant="left">
                      {href ? (
                        <a
                          className="group flex items-center gap-4 rounded bg-background p-4 shadow-sm transition duration-state hover:shadow-md"
                          href={href}
                          {...(href.startsWith('http')
                            ? { rel: 'noopener noreferrer', target: '_blank' }
                            : {})}
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 rounded bg-background p-4 shadow-sm">
                          {body}
                        </div>
                      )}
                    </Reveal>
                  </li>
                )
              })}
            </ul>
          </div>

          <Reveal variant="right">
            <div className="rounded bg-background p-6 shadow-md sm:p-10">
              <h2 className="mb-6 font-display text-heading">Send us a message</h2>
              {typeof form === 'object' && (
                <FormBlock
                  className="px-0"
                  enableIntro={false}
                  form={form as unknown as FormType}
                />
              )}
            </div>
          </Reveal>
        </div>

        {query && (
          <Reveal className="mt-16">
            <iframe
              className="h-96 w-full rounded border-0 shadow-sm"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${query}&output=embed`}
              title="Map showing the DN Realty office"
            />
          </Reveal>
        )}
      </div>
    </section>
  )
}
