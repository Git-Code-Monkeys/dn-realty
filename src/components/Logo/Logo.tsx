import clsx from 'clsx'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="DN Realty"
      width={47}
      height={64}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('h-16 w-auto py-1 bg-transparent dark:brightness-0 dark:invert', className)}
      src="/logo.png"
    />
  )
}
