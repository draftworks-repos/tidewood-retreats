'use client';

import Image from 'next/image';
import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  hideFallbackLabel?: boolean;
  onLoadError?: () => void;
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  sizes,
  priority = false,
  className = 'object-cover',
  hideFallbackLabel = false,
  onLoadError,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center bg-[#F2ECE3] px-4 text-center text-sm font-medium text-[#66717A]"
        role="img"
        aria-label={alt || fallbackLabel}
      >
        {!hideFallbackLabel && <span>{fallbackLabel}</span>}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => {
        setFailed(true);
        onLoadError?.();
      }}
      className={className}
    />
  );
}
