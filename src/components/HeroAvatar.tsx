import { useState } from 'react';
import type { HeroCharacter } from '../domain/types';

interface HeroAvatarProps {
  hero: HeroCharacter;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<HeroAvatarProps['size']>, string> = {
  sm: 'w-12 h-12 rounded-2xl',
  md: 'w-16 h-16 rounded-2xl',
  lg: 'w-24 h-24 rounded-2xl',
  xl: 'w-28 h-28 rounded-3xl',
};

export function HeroAvatar({ hero, size = 'md', className = '' }: HeroAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#FAF8F4] border-2 border-slate-200 shrink-0 flex items-center justify-center ${SIZE_CLASSES[size]} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={hero.imagePath}
          alt={hero.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
          style={{ backgroundColor: `${hero.accentHex}18` }}
        >
          <span
            className="font-display font-bold text-lg"
            style={{ color: hero.accentHex }}
          >
            {hero.name.slice(0, 2)}
          </span>
        </div>
      )}
    </div>
  );
}
