/** "(+61) 0433 738 027" -> "tel:+61433738027" (the 0 is dropped after the country code). */
export const telHref = (phone: string) =>
  `tel:${phone.replace(/[^\d+]/g, '').replace(/^\+610/, '+61')}`
