import React, { useState } from 'react';
import { ImagePreset } from '../types';
import { cn } from '../utils';

interface EditorialImageProps {
  preset: ImagePreset;
  className?: string;
  imgClassName?: string;
  extraFilterClass?: string;
  loading?: 'lazy' | 'eager';
  hoverZoom?: boolean;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  preset,
  className,
  imgClassName,
  extraFilterClass,
  loading = 'lazy',
  hoverZoom = false,
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  const baseScale = preset.scale ?? 1;
  const flip = preset.flipX ? 'scaleX(-1) ' : '';
  const transformValue = `${flip}scale(${baseScale})`;

  if (failed) {
    return (
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#181818] via-[#111111] to-[#090909]',
          className
        )}
        role="img"
        aria-label={preset.alt}
      >
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <span className="h-px w-8 bg-[#B99B72]/60" />
          <span className="aurel-serif text-lg tracking-[0.22em] text-[#F3F0E9]/80 uppercase">
            AUREL
          </span>
          <span className="text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
            {preset.label ?? 'Studio Edition'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-[#141414]', className)}>
      <div
        className={cn(
          'h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
          hoverZoom && 'group-hover:scale-[1.06]'
        )}
      >
        <img
          src={preset.src}
          alt={preset.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : loading}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          style={{
            objectPosition: preset.objectPosition ?? 'center center',
            transform: transformValue,
          }}
          className={cn(
            'h-full w-full object-cover will-change-transform transition-opacity duration-500',
            preset.filterClass,
            extraFilterClass,
            imgClassName
          )}
        />
      </div>
    </div>
  );
};
