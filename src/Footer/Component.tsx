import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { SocialMedia } from '@/components/SocialMedia'
import type { Contact, Footer } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { telHref } from '@/utilities/telHref'
import Link from 'next/link'

export async function Footer() {
  const [footerData, contactData]: [Footer, Contact] = await Promise.all([
    getCachedGlobal('footer', 1)(),
    getCachedGlobal('contact', 1)(),
  ])
  const { email, phone, officeAddress, socialLinks } = contactData || {}
  const { companyTagline, privacyPolicyUrl, navItems } = footerData || {}

  return (
    <footer className="mt-auto bg-[#0B2447] text-white">
      <div className="container flex flex-col gap-10 py-14 md:flex-row md:items-center md:justify-between">
        <Link aria-label="DN Realty home" className="self-start rounded-sm" href="/">
          <Logo className="h-24" tone="white" variant="vertical" />
        </Link>

        <address className="flex flex-col gap-2 not-italic md:items-end">
          {phone && (
            <a
              className="font-display text-heading underline-offset-4 hover:underline"
              href={telHref(phone)}
            >
              {phone}
            </a>
          )}
          {email && (
            <a className="underline-offset-4 hover:underline" href={`mailto:${email}`}>
              {email}
            </a>
          )}
          {officeAddress?.street && (
            <p>
              {officeAddress.street}, {officeAddress.suburb} {officeAddress.state}{' '}
              {officeAddress.postcode}
            </p>
          )}
          {socialLinks && socialLinks.length > 0 && (
            <div className="mt-3 flex gap-2">
              {socialLinks.map((link) => (
                <SocialMedia
                  className="rounded bg-white p-2 transition-transform duration-state hover:-translate-y-1"
                  key={link.id}
                  {...link}
                />
              ))}
            </div>
          )}
        </address>
      </div>

      <div className="container">
        <div className="flex flex-col gap-4 border-t border-white/15 py-6 text-body-sm md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navItems?.map((item) => (
                <li key={item.id}>
                  <CMSLink {...item.link} className="underline-offset-4 hover:underline" />
                </li>
              ))}
              {privacyPolicyUrl?.trim() && (
                <li>
                  <Link className="underline-offset-4 hover:underline" href={privacyPolicyUrl}>
                    Privacy policy
                  </Link>
                </li>
              )}
            </ul>
          </nav>
          <p>
            © {new Date().getFullYear()} {companyTagline || 'DN Realty'}
          </p>
        </div>
      </div>
    </footer>
  )
}
