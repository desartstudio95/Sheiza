import { useState } from 'react';
import { Briefcase } from 'lucide-react';

interface CorporateImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function CorporateImage({
  src,
  alt,
  className = '',
  priority = false,
}: CorporateImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#020B24] via-[#071630] to-[#0B1933] text-white p-8 border border-[#D6A23A]/25 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Briefcase className="w-10 h-10 text-[#E9A000] mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-white/80 text-center max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
