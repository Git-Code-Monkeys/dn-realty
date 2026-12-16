/** Gets the video ID from any usual YouTube link (watch, youtu.be, shorts, embed, live). */
export const getYouTubeId = (url?: string | null): string | null => {
  if (!url) return null
  const match = url.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/,
  )
  return match?.[1] ?? null
}

export const validateYouTubeUrl = (value?: string | null): true | string =>
  !value || getYouTubeId(value) ? true : 'Enter a YouTube link, e.g. https://youtu.be/abc123def45'
