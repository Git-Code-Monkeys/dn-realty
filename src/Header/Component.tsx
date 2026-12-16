import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

import type { Contact, Header } from '@/payload-types'

export async function Header() {
  const [headerData, contactData]: [Header, Contact] = await Promise.all([
    getCachedGlobal('header', 1)(),
    getCachedGlobal('contact', 1)(),
  ])

  return <HeaderClient data={headerData} email={contactData?.email} phone={contactData?.phone} />
}
