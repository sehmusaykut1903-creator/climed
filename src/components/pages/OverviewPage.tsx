import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { CLIMED_LOGO_SRC, CLIMED_LOGO_ALT } from '../common/ClimedLogo';
import { RegionalIntelligencePanel } from '../common/RegionalIntelligencePanel';
import { ALL_INTERNATIONAL_ADMIN_UNITS } from '../../data/internationalDataset';
import { getLocalizedRegionName, getLocalizedDataQuality } from '../../utils/i18nHelpers';
import {
  Globe,
  Map,
  Activity,
  HeartPulse,
  Flame,
  Droplets,
  Apple,
  ShieldAlert,
  ArrowRight,
  Scale,
  FileText,
  BookOpen,
  Database,
  MapPin
} from 'lucide-react';

export const OverviewPage: React.FC = () => {
  const {
    language,
    setActiveTab,
    selectedCountry,
    selectedProvince,
    selectedDistrictId,
    selectedUkAuthorityId,
    allProvincesList,
    setAnalysisSubTab,
    openRegionalReport,
    t
  } = useApp();

  const isTr = selectedCountry === 'TR';
  const activeUkUnit = useMemo(
    () =>
      ALL_INTERNATIONAL_ADMIN_UNITS.find((u) => u.id === selectedUkAuthorityId) ||
      ALL_INTERNATIONAL_ADMIN_UNITS.find((u) => u.countryCode.startsWith('GB')) ||
      ALL_INTERNATIONAL_ADMIN_UNITS[0],
    [selectedUkAuthorityId]
  );

  const activeDistrict = isTr
    ? selectedProvince.districts.find((d) => d.id === selectedDistrictId)
    : null;

  const indicators = isTr ? selectedProvince.indicators : activeUkUnit.indicators;
  const activeLocationLabel = isTr
    ? `${selectedProvince.name} (${selectedProvince.plate})${activeDistrict ? ` • ${activeDistrict.name}` : ''}`
    : `${activeUkUnit.name} (${activeUkUnit.code})`;
  const activeRegionLabel = isTr
    ? getLocalizedRegionName(selectedProvince.region, language)
    : `${activeUkUnit.regionName || activeUkUnit.countryName} • ${activeUkUnit.countryName}`;
  const activeQualityLabel = getLocalizedDataQuality(
    isTr ? selectedProvince.dataQuality : activeUkUnit.dataQuality,
    language
  );

  const totalDistricts = useMemo(
    () => allProvincesList.reduce((acc, p) => acc + p.districts.length, 0),
    [allProvincesList]
  );

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Academic Congress Hero Card */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#101B2D] via-[#17263D] to-[#0D9488]/40 text-white border border-slate-700/80 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-5 sm:gap-6">
          <div className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-3xl overflow-hidden bg-[#081523] p-1.5 flex items-center justify-center ring-1 ring-cyan-400/40 shadow-2xl shadow-teal-950/60">
            <img
              src={CLIMED_LOGO_SRC}
              alt={CLIMED_LOGO_ALT}
              width={512}
              height={512}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex-1 space-y-4 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-mono font-bold border border-teal-400/30">
                {t('dashHeroEdition')}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 text-xs font-medium border border-slate-700">
                {t('dashHeroTag')}
              </span>
            </div>

            <div>
              <h1 className="text-xl sm:text-3xl font-black tracking-tight text-white">
                {t('dashHeroTitle')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                {t('dashHeroDesc')}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="text-slate-300">
                <span className="text-slate-400 block text-[11px]">{t('supervisorLabel')}:</span>
                <strong className="text-teal-300 font-bold">Prof. Dr. Vugar Ali TÜRKSOY</strong>
              </div>
              <div className="text-slate-300">
                <span className="text-slate-400 block text-[11px]">{t('researchTeamLabel')}:</span>
                <span className="font-medium text-slate-200">Şehmus AYKUT • Fatma Nur AYKUT</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('map')}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition cursor-pointer"
                >
                  <Map className="w-4 h-4" />
                  <span>{t('btnLaunchMap')}</span>
                </button>
                <button
                  type="button"
                  onClick={openRegionalReport}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs flex items-center gap-1.5 border border-white/25 transition cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-teal-300" />
                  <span>{t('dashQuickReport')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Location Snapshot Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 block">
              {t('selectedLocation')}
            </span>
            <div className="text-sm font-black text-slate-900 dark:text-white truncate">
              {activeLocationLabel}
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block truncate">
              {activeRegionLabel} • {activeQualityLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('map')}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            {t('dashQuickMap')}
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('analysis');
              setAnalysisSubTab('comparison');
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition cursor-pointer"
          >
            {t('dashQuickCompare')}
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('analysis');
              setAnalysisSubTab('evidence');
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t('dashQuickLiterature')}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer flex items-center gap-1"
          >
            <Database className="w-3.5 h-3.5" />
            <span>{t('dashQuickSources')}</span>
          </button>
        </div>
      </div>

      {/* 5 Key Environmental Health Pillars */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-600" />
              <span>{t('dashPillarsTitle')}</span>
            </h2>
            <DemoBadge variant="compact" />
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {activeLocationLabel} • {activeQualityLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {/* Pillar 1: Toxic Exposure */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {t('dashPillarToxic')}
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                {indicators.pm25} <span className="text-xs font-normal text-slate-500">µg/m³ PM2.5</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              WHO 2021: 5 µg/m³ • NO2: {indicators.no2} µg/m³
            </p>
          </div>

          {/* Pillar 2: Nutrition */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <Apple className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {t('dashPillarNutrition')}
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                {indicators.salt_intake} <span className="text-xs font-normal text-slate-500">g/d</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              WHO &lt;5 g/d • Fiber: {indicators.fiber_intake} g/d
            </p>
          </div>

          {/* Pillar 3: Chronic Diseases */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center">
              <HeartPulse className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {t('dashPillarCardio')}
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                {indicators.cardio_disease}% <span className="text-xs font-normal text-slate-500">CVD</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              Asthma/COPD: {indicators.asthma_copd}% • T2DM: {indicators.diabetes}%
            </p>
          </div>

          {/* Pillar 4: Climate & Weather */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {t('dashPillarClimate')}
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                {indicators.avg_temp}°C
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              Heat days: {indicators.extreme_heat} • UTCI: {indicators.utci_thermal}
            </p>
          </div>

          {/* Pillar 5: Environment Quality */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <Droplets className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {t('dashPillarEnv')}
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                {indicators.water_quality} <span className="text-xs font-normal text-slate-500">/ 100 WQI</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              Vulnerability: {indicators.env_vulnerability}/100
            </p>
          </div>
        </div>
      </div>

      {/* Regional Intelligence Highlight Panel (compact mode) */}
      <RegionalIntelligencePanel compact />

      {/* Data Coverage Matrix (Never represents missing data as zero) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Database className="w-4 h-4 text-teal-600" />
              <span>{t('dashCoverageTitle')}</span>
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{t('dashCoverageSub')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/60 space-y-1">
            <span className="font-bold text-amber-900 dark:text-amber-300 block">{t('sourceStatusDemo')}</span>
            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              TR 81 Provinces ({totalDistricts} schematic district refs) &amp; UK 9 representative markers • 36 indicators.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200/80 dark:border-teal-800/60 space-y-1">
            <span className="font-bold text-teal-900 dark:text-teal-300 block">{t('sourceStatusCurated')}</span>
            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              MGM 2025, UK Met Office 2025, TÜİK 2025, ONS/OHID, WHO AQG 2021, verified peer-reviewed DOIs/PMIDs.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
            <span className="font-bold text-slate-800 dark:text-slate-200 block">{t('sourceStatusReferenceOnly')}</span>
            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              Live district-level station feeds (UHKİA, DEFRA AURN, DSİ, SEPA, NRW) are currently unavailable at local resolution (never displayed as 0).
            </p>
          </div>
        </div>
      </div>

      {/* Two Direct Action Feature Portals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-teal-900/10 to-teal-900/20 dark:from-teal-950/40 dark:to-teal-900/40 border border-teal-200 dark:border-teal-800/80 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-teal-700 dark:text-teal-300 font-bold text-xs uppercase tracking-wider">
              <Map className="w-4 h-4" />
              <span>{t('dashPortalMapTag')}</span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              {t('dashPortalMapTitle')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {t('dashPortalMapDesc')}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              81 TR • {totalDistricts} • 9 UK • 36
            </span>
            <button
              type="button"
              onClick={() => setActiveTab('map')}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition cursor-pointer"
            >
              <span>{t('dashPortalMapBtn')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-indigo-900/10 to-indigo-900/20 dark:from-indigo-950/40 dark:to-indigo-900/40 border border-indigo-200 dark:border-indigo-800/80 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-xs uppercase tracking-wider">
              <Globe className="w-4 h-4" />
              <span>{t('dashPortalUkTag')}</span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              {t('dashPortalUkTitle')}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {t('dashPortalUkDesc')}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              ASMR • UK (9+32+22+11) vs TR (81)
            </span>
            <button
              type="button"
              onClick={() => {
                setActiveTab('analysis');
                setAnalysisSubTab('comparison');
              }}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition cursor-pointer"
            >
              <span>{t('dashPortalUkBtn')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Epidemiological Guardrails */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Scale className="w-4 h-4 text-teal-600" />
          <span>{t('dashGuardrailsTitle')}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60">
            <strong className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
              • {t('dashCausationTitle')}
            </strong>
            {t('dashCausationDesc')}
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60">
            <strong className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
              • {t('dashClinicalTitle')}
            </strong>
            {t('dashClinicalDesc')}
          </div>
        </div>
      </div>
    </div>
  );
};
