import { ImageOff } from 'lucide-react'
import { useState } from 'react'

export default function ProductImage({ src, alt, className = '' }) {
  const [failedSource, setFailedSource] = useState(null)

  if (!src || failedSource === src) {
    return (
      <div className={`product-image-fallback ${className}`} role="img" aria-label={`${alt} image unavailable`}>
        <ImageOff size={21} />
        <span>f.</span>
      </div>
    )
  }

  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailedSource(src)} />
}
