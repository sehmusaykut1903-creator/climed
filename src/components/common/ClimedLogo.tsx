import React from 'react';

export const CLIMED_LOGO_SRC = '/assets/climed-logo.png';
export const CLIMED_LOGO_ALT = 'CLIMED – Climate, Environment, Medicine & Individualized Health';

interface ClimedLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSubtitle?: boolean;
  compactMobile?: boolean;
  className?: string;
}

export const ClimedLogo: React.FC<ClimedLogoProps> = ({
  size = 'md',
  showText = true,
  showSubtitle = true,
  compactMobile = false,
  className = ''
}) => {
  const sizeClasses: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
    sm: 'w-9 h-9 rounded-xl p-0.5',
    md: 'w-12 h-12 rounded-xl p-0.5',
    lg: 'w-16 h-16 rounded-2xl p-1',
    xl: 'w-28 h-28 rounded-3xl p-1'
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none min-w-0 ${className}`}>
      {/* Official CLIMED Emblem (uncropped, aspect-ratio preserved via object-contain) */}
      <div
        className={`relative flex-shrink-0 flex items-center justify-center overflow-hidden bg-[#081523] ring-1 ring-teal-500/35 dark:ring-cyan-400/35 shadow-sm transition-transform duration-300 hover:scale-[1.03] ${sizeClasses[size]}`}
      >
        <img
          src={CLIMED_LOGO_SRC}
          alt={CLIMED_LOGO_ALT}
          width={512}
          height={512}
          className="w-full h-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col text-left min-w-0">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="text-lg sm:text-xl font-extrabold tracking-tight bg-gradient-to-r from-[#081523] via-teal-800 to-emerald-700 dark:from-white dark:via-cyan-200 dark:to-emerald-400 bg-clip-text text-transparent">
              CLIMED
            </span>
            <span
              className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-cyan-300 border border-teal-200 dark:border-cyan-800/60 ${
                compactMobile ? 'hidden sm:inline-flex' : 'inline-flex'
              }`}
            >
              TR • UK
            </span>
          </div>
          {showSubtitle && (
            <span
              className={`text-[10.5px] font-medium text-slate-600 dark:text-slate-300 tracking-tight mt-0.5 truncate ${
                compactMobile ? 'hidden sm:block' : 'block'
              }`}
            >
              Climate, Environment, Medicine &amp; Health
            </span>
          )}
        </div>
      )}
    </div>
  );
};
