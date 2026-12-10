import Image from 'next/image'

interface MediaThumbProps {
  src?: string
  sizes: string
  width: number
  height: number
  /** Aspect ratio and spacing for the frame, e.g. "mb-3 aspect-[16/9]". */
  className: string
}

/**
 * A decorative thumbnail in a bordered frame that keeps its shape when there's no image.
 * The zoom on hover is skipped for people who ask for reduced motion.
 */
export default function MediaThumb({ src, sizes, width, height, className }: MediaThumbProps) {
  return (
    <div className={`overflow-hidden border border-rule bg-accent-wash ${className}`}>
      {src ? (
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          sizes={sizes}
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      ) : null}
    </div>
  )
}
