import { Reveal } from '@/components/Reveal'
import { YouTube } from '@/components/YouTube'
import type { VideoBlock as VideoBlockProps } from '@/payload-types'

export const VideoBlock: React.FC<VideoBlockProps> = ({ heading, text, youtubeUrl }) => (
  <section className="container grid items-center gap-10 lg:grid-cols-5">
    <Reveal className="lg:col-span-2" variant="left">
      <h2 className="font-display text-display-md">{heading}</h2>
      {text && (
        <p className="mt-4 whitespace-pre-line text-body-lg text-muted-foreground">{text}</p>
      )}
    </Reveal>
    <Reveal className="lg:col-span-3" variant="right">
      <YouTube title={heading} url={youtubeUrl} />
    </Reveal>
  </section>
)
