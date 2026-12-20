import { useState } from 'react';
import { Theater } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#0F172A] px-6 py-8 text-center text-[#FAF9F6] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Theater className="mb-3 h-8 w-8 text-[#D4AF37]" aria-hidden="true" />
        <p className="font-serif text-base font-medium tracking-wide text-[#FAF9F6]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
