import { GlobalConfig } from 'payload'
import { revalidateContact } from './hooks/revalidateContact'

export const Contact: GlobalConfig = {
  slug: 'contact',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Settings',
  },
  fields: [
    {
      name: 'phone',
      type: 'text',
      label: 'Phone',
      required: false,
    },
    {
      name: 'email',
      type: 'text',
      label: 'Email',
      required: false,
    },
    {
      label: 'Office Address',
      name: 'officeAddress',
      type: 'group',
      fields: [
        { name: 'street', type: 'text', required: false },
        { name: 'suburb', label: 'Suburb / City', type: 'text', required: false },
        {
          name: 'state',
          type: 'select',
          required: false,
          options: [
            { label: 'New South Wales (NSW)', value: 'NSW' },
            { label: 'Victoria (VIC)', value: 'VIC' },
            { label: 'Queensland (QLD)', value: 'QLD' },
            { label: 'Western Australia (WA)', value: 'WA' },
            { label: 'South Australia (SA)', value: 'SA' },
            { label: 'Tasmania (TAS)', value: 'TAS' },
            { label: 'Australian Capital Territory (ACT)', value: 'ACT' },
            { label: 'Northern Territory (NT)', value: 'NT' },
          ],
          defaultValue: 'NSW',
        },
        { name: 'postcode', type: 'text', required: false },
        {
          name: 'country',
          type: 'text',
          hidden: false,
          defaultValue: 'Australia',
        },
      ],
    },
    {
      name: 'openingHours',
      type: 'textarea',
      label: 'Opening hours',
      admin: { description: 'One line per day range, e.g. Monday to Friday, 9am to 5pm' },
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Social media',
      fields: [
        { name: 'url', type: 'text', required: true },
        {
          name: 'socialMedia',
          type: 'select',
          required: true,
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'X', value: 'x' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'TikTok', value: 'tiktok' },
            { label: 'Youtube', value: 'youtube' },
          ],
        },
      ],
    },
    {
      name: 'contactForm',
      type: 'relationship',
      relationTo: 'forms',
      required: false,
      admin: { description: 'Also used for enquiries on listing pages.' },
    },
  ],
  hooks: {
    afterChange: [revalidateContact],
  },
}
