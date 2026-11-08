import React from 'react';

interface ClimedLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export const ClimedLogo: React.FC<ClimedLogoProps> = ({
  size = 'md',
  showText = true,
  showSubtitle = true,
  className = ''
}) => {
  const iconSizes = {
    sm: 28,
    md: 36,
    lg: 48,
    xl: 64
  };

  const px = iconSizes[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Custom Medical + Leaf + Climate Circular Glyph */}
      <div className="relative flex-shrink-0 flex items-center justify-center">
        <svg
          width={px}
          height={px}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm transition-transform duration-300 hover:scale-105"
        >
          {/* Outer Climate Atmospheric Ring */}
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="url(#climedGrad1)"
            strokeWidth="3.5"
            strokeDasharray="4 2"
            opacity="0.6"
          />
          {/* Inner Protective Biosphere Orbit */}
          <circle
            cx="50"
            cy="50"
            r="38"
            stroke="url(#climedGrad2)"
            strokeWidth="2"
            opacity="0.3"
          />
          {/* Dark Glass Sphere Core */}
          <circle
            cx="50"
            cy="50"
            r="33"
            fill="url(#coreGradient)"
          />

          {/* Integrated Medical Cross (Vertical & Horizontal Bar) */}
          <rect
            x="45"
            y="28"
            width="10"
            height="44"
            rx="5"
            fill="url(#crossGradient)"
          />
          <rect
            x="28"
            y="45"
            width="44"
            height="10"
            rx="5"
            fill="url(#crossGradient)"
          />

          {/* Environmental Vital Leaf Curve flowing through the cross */}
          <path
            d="M50 24C65 26 76 38 74 54C72 68 59 76 49 76C49 62 55 42 66 32"
            stroke="#10B981"
            strokeWidth="3"
            strokeLinecap="round"
            fill="url(#leafGradient)"
            fillOpacity="0.45"
          />

          {/* Leaf Central Rib */}
          <path
            d="M50 76C55 64 61 50 74 38"
            stroke="#6EE7B7"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="2 1.5"
          />

          {/* Center Cellular Nucleus / Pulse Indicator */}
          <circle cx="50" cy="50" r="4.5" fill="#FFFFFF" />
          <circle cx="50" cy="50" r="2" fill="#0D9488" />

          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="climedGrad1" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0D9488" />
              <stop offset="0.5" stopColor="#10B981" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="climedGrad2" x1="100" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10B981" />
              <stop offset="1" stopColor="#0EA5E9" />
            </linearGradient>
            <radialGradient id="coreGradient" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </radialGradient>
            <linearGradient id="crossGradient" x1="30" y1="30" x2="70" y2="70" gradientUnits="userSpaceOnUse">
              <stop stopColor="#14B8A6" />
              <stop offset="1" stopColor="#0D9488" />
            </linearGradient>
            <linearGradient id="leafGradient" x1="50" y1="24" x2="74" y2="76" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="1" stopColor="#059669" />
            </linearGradient>
          </defs>
        </svg>

        {/* Pulse Dot in Top Right */}
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-teal-900 to-emerald-800 dark:from-white dark:via-teal-200 dark:to-emerald-400 bg-clip-text text-transparent">
              CLIMED
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60">
              TR-81
            </span>
          </div>
          {showSubtitle && (
            <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400 tracking-tight mt-0.5">
              Çevresel Sağlık İstihbaratı
            </span>
          )}
        </div>
      )}
    </div>
  );
};
