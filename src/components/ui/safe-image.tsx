'use client'

import Image from 'next/image'
import { useState } from 'react'

interface SafeImageProps {
  src: string
  alt: string
  className?: string
  style?: React.CSSProperties
  fallbackSrc?: string
  width?: number
  height?: number
  fill?: boolean
}

/**
 * Composant Image sécurisé avec gestion d'erreur
 * Utilisable dans les Client Components
 */
export function SafeImage({
  src,
  alt,
  className,
  style,
  fallbackSrc = '/uploads/system/placeholder.png',
  width,
  height,
  fill = false,
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [hasError, setHasError] = useState(false)

  const handleError = () => {
    if (!hasError && imgSrc !== fallbackSrc) {
      setHasError(true)
      setImgSrc(fallbackSrc)
    }
  }

  if (fill) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', ...style }}>
        <Image
          src={imgSrc}
          alt={alt}
          fill
          className={className}
          onError={handleError}
          style={{ objectFit: 'contain' }}
        />
      </div>
    )
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      onError={handleError}
      width={width}
      height={height}
    />
  )
}
