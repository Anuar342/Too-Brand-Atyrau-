import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ClinicImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
}

export function ClinicImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-teal-50/60 border border-slate-200 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-teal-200 bg-white text-teal-700">
          <Stethoscope className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-semibold text-slate-900">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-slate-500">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={imgClassName || `h-full w-full object-cover ${className}`}
    />
  );
}
