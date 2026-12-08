import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import {
  ALL_COUNTRY_PROFILES,
  TR_UK_2025_2026_BENCHMARKS
} from '../../data/internationalDataset';
import { UK_ADMIN_HIERARCHY } from '../../data/ukGeographyData';
import { ALL_INDICATORS, CATEGORIES_CONFIG } from '../../data/indicatorsMetadata';
import {
  getKnowledgeTopicsByIndicator,
  UK_NATION_PROFILES,
  TURKEY_REGION_PROFILES
} from '../../data/scientificKnowledgeBase';
import { CountryCode } from '../../types/geography';
import {
  Globe,
  ArrowRightLeft,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Scale,
  BookOpen,
  ArrowUpRight,
  MapPin,
  Sparkles,
  Thermometer,
  Droplets,
  Wind,
  HeartPulse,
  Building2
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
  const { theme, openKnowledgeTopic, openRegionProfile, askAiTopic, t } = useApp();

  const [countryCodeA, setCountryCodeA] = useState<CountryCode>('TR');
  const [countryCodeB, setCountryCodeB] = useState<CountryCode>('GB-ENG');
  const [selectedCategory, setSelectedCategory] = useState<string>('toxic');
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string>('pm25');
  const [selectedUkHierarchyNation, setSelectedUkHierarchyNation] = useState<'GB-ENG' | 'GB-SCT' | 'GB-WLS' | 'GB-NIR'>('GB-ENG');

  const activeUkHierarchy =
    UK_ADMIN_HIERARCHY.find((n) => n.countryCode === selectedUkHierarchyNation) || UK_ADMIN_HIERARCHY[0];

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

  const isDark =
    theme === 'dark' ||
    (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const isHigherBetter = Boolean(currentIndicator.colorScale.invert);
  const isUnfavorableDiff = isHigherBetter ? diff < 0 : diff > 0;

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
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
                {currentIndicator.name}
              </span>
              <DemoBadge variant="compact" />
            </div>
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
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
                {currentIndicator.name}
              </span>
              <DemoBadge variant="compact" />
            </div>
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
          {diff === 0 ? (
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-500/10 text-slate-700 dark:text-slate-300 font-bold border border-slate-300 dark:border-slate-700">
              Eşit Düzey
            </span>
          ) : isUnfavorableDiff ? (
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-700">
              <TrendingUp className="w-4 h-4" /> {isHigherBetter ? 'Daha Düşük Kalite / İndeks' : 'Yüksek Maruziyet Farkı'}
            </span>
          ) : (
            <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-700">
              <TrendingDown className="w-4 h-4" /> {isHigherBetter ? 'Daha Yüksek Kalite / İndeks' : 'Düşük Maruziyet Seviyesi'}
            </span>
          )}
        </div>
      </div>

      {/* 4. Synchronized Benchmark Multi-Indicator Chart */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
              <BarChart3 className="w-4 h-4 text-teal-600" />
              Çoklu Gösterge Karşılaştırma Grafiği (Prototip Gösterim Profili)
              <DemoBadge variant="compact" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Örnekleyici ülke profili değerleri (resmî 2025–2026 ulusal kıyaslama verileri aşağıdaki ayrı bölümde kaynak ve tarihleriyle sunulmuştur)
            </p>
          </div>
          <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300 font-semibold">
            {t('mapSyntheticModelBadge')}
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

      {/* 6. 2025–2026 Verified Turkey–UK Comparative Benchmarks (Climate, Burden of Disease, Drinking Water) */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-teal-600" />
                2025–2026 Resmî Türkiye–Birleşik Krallık Kıyaslama Verileri
              </h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
                RESMÎ REFERANS (SENTETİK DEĞİLDİR)
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              MGM 2025, UK Met Office 2025, DWI/DAERA/DWQR 2025, TÜİK 2025 ve OHID (26 Kasım 2026) kaynaklı doğrulanmış ulusal veriler (yukarıdaki prototip/demo profillerden ayrı tutulur)
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            Çözünürlük: Ulusal &amp; Kurucu Ülke Düzeyi
          </span>
        </div>

        {/* 6A. Climate 2025 Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white">🇹🇷 Türkiye İklim Özeti (2025)</span>
              <span className="text-[10.5px] font-mono text-teal-700 dark:text-teal-300">MGM 2025</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono tabular-nums">
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700">
                <span className="text-[10px] font-sans text-slate-500 block">Yıllık Ort. Sıcaklık</span>
                <span className="text-base font-bold text-slate-900 dark:text-white">{TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.meanTempC}°C</span>
                <span className="text-[10px] text-amber-600 dark:text-amber-400 block">{TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.anomalyC} (Normal: 13.9°C)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700">
                <span className="text-[10px] font-sans text-slate-500 block">Yıllık Toplam Yağış</span>
                <span className="text-base font-bold text-slate-900 dark:text-white">{TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.annualRainfallMm} mm</span>
                <span className="text-[10px] text-rose-600 dark:text-rose-400 block">{TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.rainfallChangePct} (Normal: 573.4)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700 col-span-2 sm:col-span-1">
                <span className="text-[10px] font-sans text-slate-500 block">Ekstrem Olay</span>
                <span className="text-base font-bold text-slate-900 dark:text-white">{TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.extremeEventsTotal.toLocaleString('tr-TR')}</span>
                <span className="text-[10px] text-slate-500 block">1971'den beri 5. en sıcak</span>
              </div>
            </div>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              • <strong>İstasyon Anomalisi:</strong> {TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.stationsAboveNormal}.<br />
              • <strong>Ekstrem Olay Dağılımı:</strong> {TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.extremeEventsBreakdown}.
            </p>
            <p className="text-[10.5px] text-slate-500 dark:text-slate-400">
              <strong>Kanıt Sınırlılığı:</strong> {TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.limitation}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white">🇬🇧 Birleşik Krallık İklim Özeti (2025)</span>
              <span className="text-[10.5px] font-mono text-indigo-700 dark:text-indigo-300">UK Met Office 2025</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700 space-y-1">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {TR_UK_2025_2026_BENCHMARKS.climate2025.uk.headline}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-indigo-700 dark:text-indigo-300">
                {TR_UK_2025_2026_BENCHMARKS.climate2025.uk.decadeAnomaly}
              </div>
            </div>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              • <strong>Büyük Londra Aşırı Sıcakları:</strong> {TR_UK_2025_2026_BENCHMARKS.climate2025.uk.greaterLondonHeat}.<br />
              • <strong>Halk Sağlığı Etkisi:</strong> {TR_UK_2025_2026_BENCHMARKS.climate2025.uk.healthImplication}
            </p>
            <p className="text-[10.5px] text-slate-500 dark:text-slate-400">
              <strong>Kanıt Sınırlılığı:</strong> {TR_UK_2025_2026_BENCHMARKS.climate2025.uk.limitation}
            </p>
          </div>
        </div>

        {/* 6B. Burden of Disease 2025–2026 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-rose-500" />
                Türkiye Hastalık &amp; Ölüm Yükü (TÜİK 2025)
              </span>
              <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                N = {TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.totalDeaths.toLocaleString('tr-TR')} ölüm
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 font-mono tabular-nums">
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700">
                <span className="text-[10px] font-sans text-slate-500 block">Dolaşım Sistemi</span>
                <span className="text-base font-bold text-rose-600 dark:text-rose-400">%{TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.circulatoryPct}</span>
              </div>
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700">
                <span className="text-[10px] font-sans text-slate-500 block">Neoplazmlar</span>
                <span className="text-base font-bold text-slate-900 dark:text-white">%{TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.neoplasmsPct}</span>
              </div>
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700">
                <span className="text-[10px] font-sans text-slate-500 block">Solunum Sistemi</span>
                <span className="text-base font-bold text-slate-900 dark:text-white">%{TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.respiratoryPct}</span>
              </div>
            </div>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.circulatoryBreakdown}.
            </p>
            <p className="text-[10.5px] text-amber-800 dark:text-amber-300">
              <strong>Metodolojik Ayrım:</strong> {TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.methodologicalNote}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-indigo-500" />
                Birleşik Krallık Sürveyans Çerçevesi (2026)
              </span>
              <span className="font-mono text-[10.5px] text-indigo-700 dark:text-indigo-300">26 Kas 2026</span>
            </div>
            <p className="text-[11.5px] text-slate-700 dark:text-slate-200 font-medium">
              {TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.uk2026.source}
            </p>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Kapsanan Göstergeler:</strong> {TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.uk2026.coreMetrics}.
            </p>
            <p className="text-[10.5px] text-amber-800 dark:text-amber-300">
              <strong>Metodolojik Ayrım:</strong> {TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.uk2026.methodologicalNote}
            </p>
          </div>
        </div>

        {/* 6C. UK 2025 Drinking Water Compliance Table */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 uppercase tracking-wider">
              <Droplets className="w-4 h-4 text-teal-600" />
              2025 Birleşik Krallık İçme Suyu Uyum Raporları (Kamusal vs. Özel Kaynak Ayrımı)
            </h4>
            <button
              onClick={() => openKnowledgeTopic('topic-water-microbiology')}
              className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
            >
              Su Mikrobiyolojisi Dosyasını Aç →
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse text-xs min-w-[700px]">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300">
                  <th className="py-2.5 px-3 font-bold">Kurucu Ülke</th>
                  <th className="py-2.5 px-3 font-bold">Düzenleyici Kurum</th>
                  <th className="py-2.5 px-3 font-bold">Kamusal Şebeke (2025)</th>
                  <th className="py-2.5 px-3 font-bold">Özel Kaynaklar (2025)</th>
                  <th className="py-2.5 px-3 font-bold">Öne Çıkan Bulgular &amp; Olaylar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[11.5px]">
                {TR_UK_2025_2026_BENCHMARKS.drinkingWater2025.ukNations.map((row) => (
                  <tr key={row.nation} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.nation}</td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-600 dark:text-slate-300">{row.regulator}</td>
                    <td className="py-2.5 px-3 font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-300">{row.publicCompliance}</td>
                    <td className="py-2.5 px-3 font-mono tabular-nums font-semibold text-amber-700 dark:text-amber-300">{row.privateCompliance}</td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 leading-relaxed">{row.keyIncidentsAndFindings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-amber-900 dark:text-amber-200 bg-amber-50/70 dark:bg-amber-950/30 p-3 rounded-xl border border-amber-200/80 dark:border-amber-800/60">
            {TR_UK_2025_2026_BENCHMARKS.drinkingWater2025.comparisonRule}
          </p>
        </div>
      </div>

      {/* 7. WHO 2021 Air Quality Guidelines — Strict Averaging-Period Separation Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Wind className="w-4 h-4 text-teal-600" />
              DSÖ 2021 Hava Kalitesi Kılavuz Değerleri (WHO 2021 AQG) — Ortalama Süresi &amp; Yasal Sınır Ayrımı
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Yıllık kronik eşikler ile 24 saatlik / 8 saatlik / zirve sezon eşikleri ve yasal mevzuat sınırları kesin olarak ayrı tutulur
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Kaynak: WHO Global AQG (2021)</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left border-collapse text-xs min-w-[720px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300">
                <th className="py-2.5 px-3 font-bold">Kirletici</th>
                <th className="py-2.5 px-3 font-bold">Yıllık / Zirve Sezon (DSÖ)</th>
                <th className="py-2.5 px-3 font-bold">Kısa Süreli Eşik (24s / 8s)</th>
                <th className="py-2.5 px-3 font-bold">Ortalama Süresi &amp; Yasal Sınır Farkı</th>
                <th className="py-2.5 px-3 font-bold text-right">Dosya</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[11.5px]">
              {TR_UK_2025_2026_BENCHMARKS.who2021AqgTable.map((row) => (
                <tr key={row.symbol} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className="font-mono font-bold text-teal-700 dark:text-teal-300">{row.symbol}</span>
                    <span className="block text-[10.5px] text-slate-500 dark:text-slate-400">{row.pollutant}</span>
                  </td>
                  <td className="py-2.5 px-3 font-mono tabular-nums font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                    {row.annualWho}
                  </td>
                  <td className="py-2.5 px-3 font-mono tabular-nums font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                    {row.shortTermWho}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <div>{row.averagingPeriodNote}</div>
                    <div className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5">{row.statutoryComparisonNote}</div>
                  </td>
                  <td className="py-2.5 px-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => openKnowledgeTopic(row.topicId)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/50 text-teal-700 dark:text-teal-300 text-[11px] font-semibold transition cursor-pointer"
                    >
                      İncele <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 8. Peer-Reviewed Meta-Analytic Benchmarks */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white">
              Hakemli Meta-Analitik Referans Etkileri (İklim &amp; Beslenme Epidemiyolojisi)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Heterojenlik (I²) ve kanıt kesinlik derecesi açıkça raporlanan uluslararası havuzlanmış risk tahminleri
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
          {TR_UK_2025_2026_BENCHMARKS.metaAnalyticBenchmarks.map((bm) => (
            <div
              key={bm.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase text-teal-700 dark:text-teal-300 font-bold">
                  {bm.domain}
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white leading-snug">{bm.title}</h4>
                <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {bm.scope}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {bm.effectMetrics.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 font-mono tabular-nums text-[11px] font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed pt-1">
                  <strong>Kanıt Sınırlılığı:</strong> {bm.certaintyAndHeterogeneity}
                </p>
              </div>
              <button
                onClick={() => openKnowledgeTopic(bm.topicId)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 dark:text-teal-300 hover:underline self-start cursor-pointer"
              >
                İlgili Bilgi Dosyasını Aç <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 9. Complete UK 4-Nation Official Administrative Geography Explorer */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-indigo-500" />
              Birleşik Krallık 4 Kurucu Ülke İdari Coğrafya Envanteri (9 + 32 + 22 + 11 Birim)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              İngiltere (9 bölge), İskoçya (32 konsey), Galler (22 temel alan) ve Kuzey İrlanda (11 yerel yönetim bölgesi) — Türkiye'nin il/ilçe yapısına zorlanmadan özgün idari hiyerarşileriyle
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {UK_ADMIN_HIERARCHY.map((nation) => (
              <button
                key={nation.countryCode}
                onClick={() => setSelectedUkHierarchyNation(nation.countryCode)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  selectedUkHierarchyNation === nation.countryCode
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {nation.nationNameTr} ({nation.unitCount})
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">İdari Birim Tipi</span>
            <span className="font-semibold text-slate-900 dark:text-white">{activeUkHierarchy.officialUnitType}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">İstatistik &amp; Sağlık Otoritesi</span>
            <span className="font-semibold text-slate-900 dark:text-white">{activeUkHierarchy.statisticalAuthority} • {activeUkHierarchy.healthAuthority}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Su Düzenleyici Kurum</span>
            <span className="font-semibold text-slate-900 dark:text-white">{activeUkHierarchy.waterRegulator}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-[11.5px] text-slate-600 dark:text-slate-300">
            <strong>Coğrafi Hiyerarşi Notu:</strong> {activeUkHierarchy.structureNote}
          </p>
          <div className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-800/60 text-[11px] text-indigo-900 dark:text-indigo-200">
            <strong>Harita Kapsamı Ayrımı:</strong> Bu tablo Birleşik Krallık’ın tam resmî idari referans listelerini (9 + 32 + 22 + 11 = 74 birim) sunar. İnteraktif harita görünümünde ise şu an yalnızca <strong>9 temsili BK yerel otorite işaretçisi</strong> (İngiltere 5, İskoçya 2, Galler 1, Kuzey İrlanda 1) nokta bazında gösterilmektedir; tüm BK otoriteleri haritada tekil olarak çizilmemiştir ve poligon sınırı içermez.
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left border-collapse text-xs min-w-[560px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300">
                <th className="py-2 px-3 font-bold w-12">#</th>
                <th className="py-2 px-3 font-bold">Resmî GSS / İdari Kod</th>
                <th className="py-2 px-3 font-bold">Birim Adı ({activeUkHierarchy.nationNameEn})</th>
                <th className="py-2 px-3 font-bold">Sınıflandırma</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[11.5px]">
              {activeUkHierarchy.units.map((u, idx) => (
                <tr key={u.code} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="py-1.5 px-3 font-mono tabular-nums text-slate-400">{idx + 1}</td>
                  <td className="py-1.5 px-3 font-mono tabular-nums text-indigo-700 dark:text-indigo-300 font-semibold">{u.code}</td>
                  <td className="py-1.5 px-3 font-semibold text-slate-900 dark:text-white">{u.name}</td>
                  <td className="py-1.5 px-3 text-slate-500 dark:text-slate-400">{u.unitType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 10. Interconnected Scientific Knowledge Dossiers & TR-UK Regional Profiles */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-teal-600" />
              {currentIndicator.name} — Bağlantılı Bilimsel Bilgi Kayıtları ve Ülke Profilleri
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Karşılaştırılan gösterge için doğrulanmış bilimsel dosyalar ve Türkiye–Birleşik Krallık bölgesel profillerine doğrudan geçiş
            </p>
          </div>
          <button
            onClick={() =>
              askAiTopic(
                `${profileA.name} (${valA} ${currentIndicator.unit}) ve ${profileB.name} (${valB} ${currentIndicator.unit}) arasında ${currentIndicator.name} göstergesinin epidemiyolojik ve politik farklarını, DSÖ 2021 ortalama sürelerini ve 2025-2026 kıyaslama verilerini dikkate alarak analiz et.`
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition cursor-pointer self-start sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            CLIMED AI ile Karşılaştır
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {getKnowledgeTopicsByIndicator(currentIndicator.id, 4).map((topic) => (
            <button
              key={topic.id}
              onClick={() => openKnowledgeTopic(topic.id)}
              className="p-3 rounded-xl bg-slate-50 hover:bg-teal-50/70 dark:bg-slate-800/60 dark:hover:bg-teal-950/40 border border-slate-200/80 dark:border-slate-700 hover:border-teal-500 text-left transition flex items-start justify-between gap-2 cursor-pointer"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase text-teal-600 dark:text-teal-400 block">
                  {topic.category.replace('_', ' ')}
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2 mt-0.5 block">
                  {topic.title}
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
            </button>
          ))}
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-slate-500 uppercase mr-1">BK &amp; TR Bölge Profilleri:</span>
          {UK_NATION_PROFILES.map((uk) => (
            <button
              key={uk.id}
              onClick={() => openRegionProfile(uk.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-950/70 border border-blue-200/80 dark:border-blue-800 text-[11px] font-semibold text-blue-800 dark:text-blue-200 transition cursor-pointer"
            >
              <MapPin className="w-3 h-3" />
              {uk.name}
            </button>
          ))}
          {TURKEY_REGION_PROFILES.map((tr) => (
            <button
              key={tr.id}
              onClick={() => openRegionProfile(tr.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/40 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer"
            >
              <MapPin className="w-3 h-3 text-teal-600" />
              {tr.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
