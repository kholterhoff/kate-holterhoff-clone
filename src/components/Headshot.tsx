import Image from 'next/image'

export const headshot = { src: '/kate-profile-new.png', width: 1280, height: 1283 }

/** Kate's portrait, circular with the accent ring. */
export default function Headshot({
  sizes,
  priority = false,
  className = '',
}: {
  sizes: string
  priority?: boolean
  className?: string
}) {
  return (
    <Image
      src={headshot.src}
      alt="Portrait of Kate Holterhoff"
      width={headshot.width}
      height={headshot.height}
      priority={priority}
      fetchPriority={priority ? 'high' : undefined}
      sizes={sizes}
      className={`aspect-square w-full rounded-full object-cover ring-2 ring-accent ring-offset-[6px] ring-offset-paper ${className}`}
    />
  )
}
