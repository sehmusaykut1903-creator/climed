import React from 'react';
import { AlertCircle, Info } from 'lucide-react';

interface DemoBadgeProps {
  label?: string;
  variant?: 'banner' | 'chip' | 'compact';
  className?: string;
}

export const DemoBadge: React.FC<DemoBadgeProps> = ({
  label = 'GÖSTERİM VERİSİ (DEMO DATA)',
  variant = 'chip',
  className = ''
}) => {
  if (variant === 'banner') {
    return (
      <div className={`bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-3 ${className}`}>
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          <span className="font-semibold">{label}:</span>
          <span className="hidden sm:inline">
            Bu platform Prof. Dr. Vugar Ali TÜRKSOY danışmanlığındaki bir akademik araştırma prototipidir. Veriler gösterim ve mimari doğrulama amaçlıdır.
          </span>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-300 flex-shrink-0">
          PROTOTYPE v1.2
        </span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <span
        title="Bu veri gösterim (demo) amaçlıdır, resmî tanı teşkil etmez."
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[9.5px] font-mono font-semibold rounded bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50 ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
        DEMO
      </span>
    );
  }

  return (
    <div
      title="Bu veri gösterim (demo) amaçlıdır, resmî tanı teşkil etmez."
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 shadow-xs ${className}`}
    >
      <Info className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
      <span className="font-semibold tracking-wide">{label}</span>
    </div>
  );
};
