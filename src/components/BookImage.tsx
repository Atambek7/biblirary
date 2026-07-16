"use client"

import Image from "next/image"

interface BookImageProps {
  src: string
  alt: string
  className?: string
  fill?: boolean
  width?: number
  height?: number
  priority?: boolean
}

export default function BookImage({ src, alt, className = "", fill = false, width, height, priority = false }: BookImageProps) {
  if (!src) return null

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        priority={priority}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 300}
      height={height || 450}
      className={className}
      priority={priority}
    />
  )
}