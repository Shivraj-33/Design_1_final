import { useState } from 'react';
import { User } from 'lucide-react';
import { profileData } from '../data/profile';

interface PortraitFrameProps {
  caption?: string;
  variant?: 'hero' | 'about';
  tone?: 'light' | 'dark';
}

export function PortraitFrame({
  caption = profileData.portraitCaption,
  variant = 'hero',
  tone = 'light',
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);
  const isDark = tone === 'dark';

  return (
    <figure className="relative w-full">
      <div
        className={`relative w-full overflow-hidden border bg-[#081712] ${
          isDark ? 'border-[#BFE84C]/30' : 'border-[#0D221B]/20'
        } ${variant === 'hero' ? 'aspect-[4/5] max-h-[540px]' : 'aspect-[4/5]'}`}
      >
        {/* Subtle corner registration marks for museum plate framing */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-3 top-3 z-10 h-3 w-3 border-l border-t ${
            isDark ? 'border-[#BFE84C]/70' : 'border-[#F7F8F6]/70'
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 bottom-3 z-10 h-3 w-3 border-r border-b ${
            isDark ? 'border-[#BFE84C]/70' : 'border-[#F7F8F6]/70'
          }`}
        />

        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#F7F8F6]">
            <User className="h-10 w-10 text-[#BFE84C] mb-4" strokeWidth={1.5} />
            <p className="font-serif text-xl font-medium">{profileData.fullName}</p>
            <p className="mt-2 text-xs text-[#F7F8F6]/75">{profileData.primaryDesignation}</p>
          </div>
        ) : (
          <img
            src={profileData.portraitUrl}
            alt={profileData.portraitAlt}
            referrerPolicy="no-referrer"
            loading="eager"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.015]"
          />
        )}
      </div>

      <figcaption
        className={`mt-3 flex flex-col gap-1 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${
          isDark ? 'text-[#F7F8F6]/75' : 'text-[#4C5A54]'
        }`}
      >
        <span className="font-serif italic">{caption}</span>
        <span
          className={`font-mono text-[11px] shrink-0 ${
            isDark ? 'text-[#D3F472]' : 'text-[#2C6214]'
          }`}
        >
          NIMG · Pune
        </span>
      </figcaption>
    </figure>
  );
}
