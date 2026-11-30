import { useState } from 'react';
import { Leaf } from 'lucide-react';
import type { ImageAsset } from '../data/images';
import type { Lang } from '../data/translations';

interface SafeImageProps {
  asset: ImageAsset;
  lang: Lang;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({ asset, lang, className = '', loading = 'lazy' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${asset.fallbackGradient} text-white/90 p-6 text-center ${className}`}
        role="img"
        aria-label={asset.alt[lang]}
      >
        <Leaf className="w-8 h-8 mb-2 opacity-80" />
        <span className="font-editorial text-sm opacity-90 max-w-xs line-clamp-2">{asset.alt[lang]}</span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt[lang]}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
