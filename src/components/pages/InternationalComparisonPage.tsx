import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { ALL_COUNTRY_PROFILES } from '../../data/internationalDataset';
import { ALL_INDICATORS, CATEGORIES_CONFIG } from '../../data/indicatorsMetadata';
import { CountryProfile, CountryCode } from '../../types/geography';
import {
  Globe,
  ArrowRightLeft,
  Info,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Building2,
  Activity,
  ShieldCheck,
  FileText,
  BarChart3,
  Scale
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ReferenceLine
} from 'recharts';

export const InternationalComparisonPage: React.FC = () => {
  const { t, theme } = useApp();

  const [countryCodeA, setCountryCodeA] = useState<CountryCode>('TR');
  const [countryCodeB, setCountryCodeB] = useState<CountryCode>('GB-ENG');
  const [selectedCategory, setSelectedCategory] = useState<string>('toxic');
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string>('pm25');

  const profileA = ALL_COUNTRY_PROFILES.find((p) => p.code === countryCodeA) || ALL_COUNTRY_PROFILES[0];
  const profileB = ALL_COUNTRY_PROFILES.find((p) => p.code === countryCodeB) || ALL_COUNTRY_PROFILES[1];

  const categoryIndicators = ALL_INDICATORS.filter((ind) => ind.category === selectedCategory);
  const currentIndicator = ALL_INDICATORS.find((ind) => ind.id === selectedIndicatorId) || categoryIndicators[0] || ALL_INDICATORS[0];

  const valA = profileA.indicators[currentIndicator.id] ?? 0;
  const valB = profileB.indicators[currentIndicator.id] ?? 0;
  const diff = valA - valB;
  const pctDiff = valB !== 0 ? ((diff / valB) * 100).toFixed(1) : '0';

  // Key multi-indicator benchmark list for the cross-country chart
  const benchmarkIndicators = [
    { id: 'pm25', label: 'PM2.5 (µg/m³)', who: 5 },
    { id: 'no2', label: 'NO2 (µg/m³)', who: 10 },
    { id: 'salt_intake', label: 'Tuz (g/gün)', who: 5 },
    { id: 'ultra_processed', label: 'UPF Diyet (%)', who: 20 },
    { id: 'cardio_disease', label: 'Kardiyovasküler (%)', who: 15 },
    { id: 'asthma_copd', label: 'Astım/KOAH (%)', who: 8 }
  ];

  const comparisonChartData = benchmarkIndicators.map((item) => ({
    indicator: item.label,
    [profileA.name]: profileA.indicators[item.id] ?? 0,
    [profileB.name]: profileB.indicators[item.id] ?? 0,
    whoTarget: item.who
  }));

  const isDark = theme === 'dark';

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Academic Header */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#101B2D] to-[#17263D] text-white border border-slate-700/60 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Globe className="w-5 h-5 text-teal-400" />
              <span className="text-xs uppercase tracking-wider font-bold text-teal-300">
                CLIMED Uluslararası Karşılaştırmalı Epidemiyoloji Modülü
              </span>
              <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-mono border border-teal-400/30">
                British Congress Edition
              </span>
            </div>
            <h1 className="text-2xl font-black tracking-tight">
              Türkiye ve Birleşik Krallık Çevresel Sağlık Karşılaştırması
            </h1>
            <p className="text-xs text-slate-300 max-w-3xl mt-1 leading-relaxed">
              Türkiye ve Birleşik Krallık'ın dört kurucu ülkesi (İngiltere, İskoçya, Galler, Kuzey İrlanda) arasında
              çevresel maruziyet, hava kalitesi, iklim kırılganlığı ve popülasyon sağlığı göstergelerinin uluslararası standartlarda metodolojik analizi.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs">
            <Scale className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <div className="text-[11px] leading-tight">
              <span className="text-slate-400 block">Metodolojik Standart:</span>
              <span className="font-semibold text-slate-200">Yaşa Göre Standardize Oranlar (ASMR / 100k)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Country & Indicator Control Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Country A Selection */}
          <div className="md:col-span-5 space-y-1">
            <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <span>Referans Ülke / Bölge 1</span>
            </label>
            <select
              value={countryCodeA}
              onChange={(e) => setCountryCodeA(e.target.value as CountryCode)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-teal-500 outline-none"
            >
              {ALL_COUNTRY_PROFILES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code === 'TR' ? '🇹🇷' : '🇬🇧'} {c.name} ({c.nativeName}) — Pop: {(c.population / 1_000_000).toFixed(1)}M
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-2 flex justify-center">
            <button
              onClick={() => {
                const temp = countryCodeA;
                setCountryCodeA(countryCodeB);
                setCountryCodeB(temp);
              }}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition border border-slate-200 dark:border-slate-700 shadow-xs"
              title="Ülkeleri Değiştir (Swap)"
            >
              <ArrowRightLeft className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            </button>
          </div>

          {/* Country B Selection */}
          <div className="md:col-span-5 space-y-1">
            <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <span>Karşılaştırılan Ülke / Bölge 2</span>
            </label>
            <select
              value={countryCodeB}
              onChange={(e) => setCountryCodeB(e.target.value as CountryCode)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-teal-500 outline-none"
            >
              {ALL_COUNTRY_PROFILES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code === 'TR' ? '🇹🇷' : '🇬🇧'} {c.name} ({c.nativeName}) — Pop: {(c.population / 1_000_000).toFixed(1)}M
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category & Indicator Chips */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap mr-1">
              Kategori:
            </span>
            {CATEGORIES_CONFIG.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  const firstInCat = ALL_INDICATORS.find((i) => i.category === cat.id);
                  if (firstInCat) setSelectedIndicatorId(firstInCat.id);
                }}
                className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition text-xs ${
                  selectedCategory === cat.id
                    ? 'bg-teal-600 text-white shadow-xs font-semibold'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap mr-1">
              Gösterge:
            </span>
            {categoryIndicators.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setSelectedIndicatorId(ind.id)}
                className={`px-2.5 py-1 rounded-lg text-xs whitespace-nowrap transition ${
                  selectedIndicatorId === ind.id
                    ? 'bg-slate-900 dark:bg-teal-500 text-white dark:text-slate-950 font-bold'
                    : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 hover:bg-slate-100'
                }`}
              >
                {ind.shortName}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Side-by-Side Country Cards for Selected Indicator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Profile Card A */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-500 to-emerald-500" />
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">{profileA.code === 'TR' ? '🇹🇷' : '🇬🇧'}</span>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {profileA.name}
                </h2>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {profileA.nativeName} • Başkent: {profileA.capital}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 text-xs font-semibold border border-teal-200 dark:border-teal-800">
              Nüfus: {(profileA.population / 1_000_000).toFixed(2)} M
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
              {currentIndicator.name}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 dark:text-white">
                {valA}
              </span>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {currentIndicator.unit}
              </span>
            </div>
            {currentIndicator.whoStandard && (
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                DSÖ Eşik Referansı: <strong className="text-slate-700 dark:text-slate-300">{currentIndicator.whoStandard}</strong>
              </span>
            )}
          </div>

          <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between py-0.5">
              <span className="text-slate-400">Hava Kalitesi Ağı:</span>
              <span className="font-medium text-right text-[11px]">{profileA.officialAirNetwork}</span>
            </div>
            <div className="flex justify-between py-0.5">
              <span className="text-slate-400">Resmî Sağlık Otoritesi:</span>
              <span className="font-medium text-right text-[11px]">{profileA.officialHealthAgency}</span>
            </div>
            <div className="flex justify-between py-0.5">
              <span className="text-slate-400">İstatistik Kaynağı:</span>
              <span className="font-medium text-right text-[11px]">{profileA.officialStatsAgency}</span>
            </div>
          </div>
        </div>

        {/* Profile Card B */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500" />
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">{profileB.code === 'TR' ? '🇹🇷' : '🇬🇧'}</span>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {profileB.name}
                </h2>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {profileB.nativeName} • Başkent: {profileB.capital}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 text-xs font-semibold border border-blue-200 dark:border-blue-800">
              Nüfus: {(profileB.population / 1_000_000).toFixed(2)} M
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
              {currentIndicator.name}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 dark:text-white">
                {valB}
              </span>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {currentIndicator.unit}
              </span>
            </div>
            {currentIndicator.whoStandard && (
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                DSÖ Eşik Referansı: <strong className="text-slate-700 dark:text-slate-300">{currentIndicator.whoStandard}</strong>
              </span>
            )}
          </div>

          <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between py-0.5">
              <span className="text-slate-400">Hava Kalitesi Ağı:</span>
              <span className="font-medium text-right text-[11px]">{profileB.officialAirNetwork}</span>
            </div>
            <div className="flex justify-between py-0.5">
              <span className="text-slate-400">Resmî Sağlık Otoritesi:</span>
              <span className="font-medium text-right text-[11px]">{profileB.officialHealthAgency}</span>
            </div>
            <div className="flex justify-between py-0.5">
              <span className="text-slate-400">İstatistik Kaynağı:</span>
              <span className="font-medium text-right text-[11px]">{profileB.officialStatsAgency}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Delta / Comparison Summary Metric Bar */}
      <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-black text-sm shadow-xs">
            Δ
          </div>
          <div>
            <span className="font-bold text-slate-900 dark:text-white block text-sm">
              Mutlak Fark: {Math.abs(diff).toFixed(1)} {currentIndicator.unit} ({diff > 0 ? '+' : ''}{pctDiff}%)
            </span>
            <span className="text-slate-600 dark:text-slate-300 text-xs">
              {profileA.name}, {profileB.name}'e kıyasla {currentIndicator.name} göstergesinde {diff > 0 ? 'daha yüksek' : 'daha düşük'} değere sahiptir.
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {diff > 0 ? (
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-700">
              <TrendingUp className="w-4 h-4" /> Yüksek Maruziyet Farkı
            </span>
          ) : (
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-700">
              <TrendingDown className="w-4 h-4" /> Düşük Maruziyet Seviyesi
            </span>
          )}
        </div>
      </div>

      {/* 4. Synchronized Benchmark Multi-Indicator Chart */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-teal-600" />
              Çoklu Gösterge Karşılaştırma Grafiği (Multi-Indicator Benchmark)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hava kirliliği, diyet ve kardiyorespiratuar hastalık göstergelerinin iki ülke arasındaki eşzamanlı seviyeleri
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Kaynak: ÇŞİDB, DEFRA, TÜİK, ONS & WHO
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonChartData} margin={{ top: 20, right: 30, left: 10, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#E2E8F0'} />
              <XAxis
                dataKey="indicator"
                tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#64748B' }}
                interval={0}
                angle={-15}
                textAnchor="end"
              />
              <YAxis tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#64748B' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                  borderColor: isDark ? '#334155' : '#E2E8F0',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
              <Bar dataKey={profileA.name} fill="#0D9488" radius={[4, 4, 0, 0]} />
              <Bar dataKey={profileB.name} fill="#6366F1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 5. Methodological & Epidemiological Warning Panel */}
      <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 space-y-3">
        <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          <h4 className="text-xs font-bold uppercase tracking-wider">
            Akademik Metodoloji ve Karşılaştırılabilirlik İlkeleri (Methodological Governance)
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-amber-950 dark:text-amber-200/90 leading-relaxed">
          <div className="p-3 bg-white/60 dark:bg-slate-900/40 rounded-xl border border-amber-200/60 dark:border-amber-900/60">
            <strong className="block font-bold mb-1">1. Ham Sayılar vs Yaşa Göre Standardizasyon:</strong>
            Farklı nüfus büyüklüklerine ve yaş piramitlerine sahip ülkeler arasında ham vaka sayıları kıyaslanamaz. Bu modülde tüm hastalık göstergeleri 100.000 nüfus başına standardize prevalans veya ASMR olarak ifade edilmektedir.
          </div>

          <div className="p-3 bg-white/60 dark:bg-slate-900/40 rounded-xl border border-amber-200/60 dark:border-amber-900/60">
            <strong className="block font-bold mb-1">2. Olgu Tanımı ve Sağlık Sistemi Kayıtları:</strong>
            Birleşik Krallık NHS/HES sistemi ile Türkiye Sağlık Bakanlığı Medula/e-Nabız tanı kodlama pratikleri (ICD-10) arasındaki farklar göz ardı edilmemelidir.
          </div>

          <div className="p-3 bg-white/60 dark:bg-slate-900/40 rounded-xl border border-amber-200/60 dark:border-amber-900/60">
            <strong className="block font-bold mb-1">3. Ölçüm Ağı ve Sensör Yerleşimi:</strong>
            DEFRA AURN ve ÇŞİDB UHKİA istasyonlarının cadde üzeri (kerbside) ve kentsel arka plan (urban background) oranları doğrudan maruziyet ortalamalarını etkileyebilmektedir.
          </div>
        </div>
      </div>
    </div>
  );
};
