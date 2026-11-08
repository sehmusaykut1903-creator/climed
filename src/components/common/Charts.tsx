import React, { useState } from 'react';

// Clean SVG Area / Line Trend Chart
export const TrendChart: React.FC<{
  data: { label: string; value: number }[];
  color?: string;
  unit?: string;
  height?: number;
  label?: string;
}> = ({ data, color = '#0D9488', unit = '', height = 160, label }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!data || data.length === 0) return null;

  const values = data.map((d) => d.value);
  const minVal = Math.min(...values) * 0.9;
  const maxVal = Math.max(...values) * 1.1 || 1;
  const range = maxVal - minVal || 1;

  const width = 500;
  const paddingX = 20;
  const paddingY = 25;
  const innerWidth = width - paddingX * 2;
  const innerHeight = height - paddingY * 2;

  const points = data.map((d, i) => {
    const x = paddingX + (i / (data.length - 1)) * innerWidth;
    const y = height - paddingY - ((d.value - minVal) / range) * innerHeight;
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`;

  return (
    <div className="w-full select-none">
      {label && (
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
          <span className="font-semibold">{label}</span>
          {hoveredIdx !== null ? (
            <span className="font-mono text-teal-600 dark:text-teal-400 font-bold">
              {data[hoveredIdx].label}: {data[hoveredIdx].value} {unit}
            </span>
          ) : (
            <span className="text-[11px] text-slate-400">Trend (Son 12 Ay)</span>
          )}
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        style={{ height }}
      >
        <defs>
          <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 0.5, 1].map((pct, idx) => {
          const y = paddingY + pct * innerHeight;
          const val = (maxVal - pct * range).toFixed(1);
          return (
            <g key={idx}>
              <line
                x1={paddingX}
                y1={y}
                x2={width - paddingX}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeDasharray="4 4"
              />
              <text
                x={paddingX}
                y={y - 4}
                className="text-[9px] fill-slate-400 font-mono"
              >
                {val} {unit}
              </text>
            </g>
          );
        })}

        {/* Gradient Area Fill */}
        <path d={areaD} fill={`url(#grad-${color.replace('#', '')})`} />

        {/* Main Line */}
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Interactive Dots */}
        {points.map((p, i) => (
          <g
            key={i}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="cursor-pointer"
          >
            <circle
              cx={p.x}
              cy={p.y}
              r={hoveredIdx === i ? 6 : 3.5}
              fill="#fff"
              stroke={color}
              strokeWidth="2.5"
              className="transition-all"
            />
            {/* Label on X Axis */}
            {i % 2 === 0 && (
              <text
                x={p.x}
                y={height - 6}
                textAnchor="middle"
                className="text-[9px] fill-slate-400 font-medium"
              >
                {p.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};

// Province Comparison Ranking Bar Chart
export const ProvinceRankingChart: React.FC<{
  data: { name: string; value: number; plate: string }[];
  metricName: string;
  unit: string;
  onSelectProvince?: (name: string) => void;
  maxBars?: number;
}> = ({ data, metricName, unit, onSelectProvince, maxBars = 8 }) => {
  const sorted = [...data].sort((a, b) => b.value - a.value).slice(0, maxBars);
  const maxVal = Math.max(...sorted.map((d) => d.value)) || 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 pb-1 border-b border-slate-100 dark:border-slate-800">
        <span>İl Sıralaması: {metricName}</span>
        <span className="text-[11px] text-slate-400 font-mono">En Yüksek {maxBars} İl</span>
      </div>

      <div className="space-y-1.5 pt-1">
        {sorted.map((item, idx) => {
          const widthPct = Math.max(8, (item.value / maxVal) * 100);
          const isHighRisk = idx < 3;

          return (
            <div
              key={item.plate}
              onClick={() => onSelectProvince && onSelectProvince(item.name)}
              className="group flex items-center gap-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 p-1 rounded-lg transition"
            >
              <span className="w-5 text-[10px] font-mono text-slate-400 text-right">
                {idx + 1}.
              </span>
              <span className="w-20 text-xs font-medium text-slate-800 dark:text-slate-200 truncate group-hover:text-teal-600">
                {item.name}
              </span>
              <div className="flex-1 bg-slate-100 dark:bg-slate-800/90 h-3 rounded-full overflow-hidden relative">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isHighRisk
                      ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                      : 'bg-gradient-to-r from-teal-500 to-emerald-500'
                  }`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
              <span className="w-14 text-right text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                {item.value} <span className="text-[10px] font-normal text-slate-400">{unit}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
