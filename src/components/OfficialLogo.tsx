import React from 'react';

interface OfficialLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-10 h-10 ring-1 ring-white/30',
  md: 'w-12 h-12 ring-2 ring-white/25',
  lg: 'w-24 h-24 ring-2 ring-[#38BDF8]/50 shadow-xl shadow-black/40',
};

/**
 * Displays the official circular Amazing India Travels emblem directly from the
 * uploaded brand asset, precisely cropped to remove outer dark screenshot margins.
 */
export const OfficialLogo: React.FC<OfficialLogoProps> = ({
  size = 'sm',
  className = '',
}) => {
  return (
    <span
      className={`relative inline-block rounded-full overflow-hidden bg-white shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src="/assets/aistudio/Screenshot_2026-10-25_180341_88b621fd.png"
        alt="Amazing India Travels — Official Logo (Established Since 2012)"
        className="absolute max-w-none w-[125%] h-[145.3%] -left-[13.5%] -top-[29.7%] object-fill"
      />
    </span>
  );
};
