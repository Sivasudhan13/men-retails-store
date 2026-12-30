import { useState } from 'react';

const FALLBACK_IMAGE = '/images/products/jersey-01.jpg';

export function ProductImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  aspectClass = 'aspect-[4/5]'
}) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMAGE);

  return (
    <div className={`relative overflow-hidden bg-[#F5F5F3] ${aspectClass}`}>
      <img
        src={imgSrc}
        alt={alt}
        loading={loading}
        onError={() => {
          if (imgSrc !== FALLBACK_IMAGE) {
            setImgSrc(FALLBACK_IMAGE);
          }
        }}
        className={`h-full w-full object-cover object-center ${className}`}
      />
    </div>
  );
}
