import { validateYouTubeUrl } from '@/utilities/youtube'
import type { Block } from 'payload'

export const VideoBlock: Block = {
  slug: 'video',
  interfaceName: 'VideoBlock',
  labels: { singular: 'YouTube Video', plural: 'YouTube Videos' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    {
      name: 'youtubeUrl',
      type: 'text',
      label: 'YouTube link',
      required: true,
      validate: (value: string | null | undefined) =>
        value ? validateYouTubeUrl(value) : 'Enter a YouTube link',
    },
  ],
}
