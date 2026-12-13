import Image from 'next/image'

export const headshot = { src: '/kate-profile-new.png', width: 1280, height: 1283 }

/** The newer portrait used on the homepage. */
export const homeHeadshot = { src: '/kate-headshot-2026.jpg', width: 1122, height: 1122 }

/** The full, uncropped homepage photo: the About page's download link and the structured data use it. */
export const pressHeadshot = { src: '/kate-holterhoff-headshot.jpg', width: 1122, height: 1402 }

type Photo = typeof headshot

/** Kate's portrait, circular with the accent ring. */
export default function Headshot({
  photo = headshot,
  sizes,
  priority = false,
  className = '',
}: {
  photo?: Photo
  sizes: string
  priority?: boolean
  className?: string
}) {
  return (
    <Image
      src={photo.src}
      alt="Portrait of Kate Holterhoff"
      width={photo.width}
      height={photo.height}
      priority={priority}
      fetchPriority={priority ? 'high' : undefined}
      sizes={sizes}
      className={`aspect-square w-full rounded-full object-cover ring-2 ring-accent ring-offset-[6px] ring-offset-paper ${className}`}
    />
  )
}
