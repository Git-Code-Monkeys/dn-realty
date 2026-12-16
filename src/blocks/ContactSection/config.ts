import type { Block } from 'payload'

export const ContactSectionBlock: Block = {
  slug: 'contactSection',
  interfaceName: 'ContactSectionBlock',
  labels: { singular: 'Contact Section', plural: 'Contact Sections' },
  fields: [
    { name: 'heading', type: 'text', required: true, defaultValue: 'Talk to us' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
      admin: {
        description:
          'Phone, email, address and opening hours come from Settings > Contact automatically.',
      },
    },
  ],
}
