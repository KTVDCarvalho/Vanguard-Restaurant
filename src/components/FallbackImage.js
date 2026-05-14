import React, { useState } from 'react';

const placeholder =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg width="600" height="400" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#131a24" />
      <text x="50%" y="50%" fill="#9bb0c8" font-family="Arial, sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle">
        Image unavailable
      </text>
    </svg>`
  );

export function FallbackImage({ src, alt, className, ...props }) {
  const [imageSrc, setImageSrc] = useState(src);

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (imageSrc !== placeholder) {
          setImageSrc(placeholder);
        }
      }}
      {...props}
    />
  );
}
