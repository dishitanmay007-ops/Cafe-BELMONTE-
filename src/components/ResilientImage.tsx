import {useState} from 'react';
import {Coffee} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFE6D8] via-[#FAF6EF] to-[#E2D5C1] text-[#3A271C] p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full border border-[#B68639]/35 bg-white/70 flex items-center justify-center text-[#B68639]">
          <Coffee className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="font-serif text-lg font-medium text-[#231710] max-w-xs">
          {fallbackLabel || alt}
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
