import React from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Calendar, Layers, Building, Globe } from 'lucide-react';
import { ALL_INDICATORS } from '../../data/indicatorsMetadata';
import { UK_LOCAL_AUTHORITIES } from '../../data/ukGeographyData';
import { getLocalizedIndicatorName, getLocalizedRegionName } from '../../utils/i18nHelpers';
import { CountryCode } from '../../types';

export const MapTopFilterBar: React.FC = () => {
  const {
    t,
    language,
    selectedCountry,
    setSelectedCountry,
    selectedUkAuthorityId,
    setSelectedUkAuthorityId,
    selectedRegion,
    setSelectedRegion,
    selectedProvinceId,
    setSelectedProvinceId,
    selectedProvince,
    allProvincesList,
    selectedDistrictId,
    setSelectedDistrictId,
    selectedTimeRange,
    setSelectedTimeRange,
    setSelectedCategory,
    selectedIndicatorId,
    setSelectedIndicatorId
  } = useApp();

  const isUk = selectedCountry.startsWith('GB');

  const regions = [
    { id: 'All', label: t('allRegions') },
    { id: 'Marmara', label: getLocalizedRegionName('Marmara', language) },
    { id: 'Ege', label: getLocalizedRegionName('Ege', language) },
    { id: 'Akdeniz', label: getLocalizedRegionName('Akdeniz', language) },
    { id: 'İç Anadolu', label: getLocalizedRegionName('İç Anadolu', language) },
    { id: 'Karadeniz', label: getLocalizedRegionName('Karadeniz', language) },
    { id: 'Doğu Anadolu', label: getLocalizedRegionName('Doğu Anadolu', language) },
    { id: 'Güneydoğu Anadolu', label: getLocalizedRegionName('Güneydoğu Anadolu', language) },
  ];

  const ukNations: { code: CountryCode; label: string }[] = [
    { code: 'GB', label: t('ukAll') },
    { code: 'GB-ENG', label: t('ukEngland') },
    { code: 'GB-SCT', label: t('ukScotland') },
    { code: 'GB-WLS', label: t('ukWales') },
    { code: 'GB-NIR', label: t('ukNorthernIreland') },
  ];

  const timeRanges = [
    { id: '24h', label: t('time24h') },
    { id: '7d', label: t('time7d') },
    { id: '30d', label: t('time30d') },
    { id: '1y', label: t('time1y') },
    { id: 'trend', label: t('timeTrend') },
  ];

  const filteredProvinces = selectedRegion === 'All'
    ? allProvincesList
    : allProvincesList.filter((p) => p.region === selectedRegion);

  const availableDistricts = selectedProvince.districts || [];

  const ukUnits = selectedCountry === 'GB'
    ? UK_LOCAL_AUTHORITIES
    : UK_LOCAL_AUTHORITIES.filter((u) => u.countryCode === selectedCountry);

  return (
    <div className="bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm transition-colors">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 sm:gap-3">
        {/* 0. Country Selector (TR / UK) */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>{t('filterCountry')}</span>
          </label>
          <select
            value={isUk ? 'GB' : 'TR'}
            onChange={(e) => {
              const val = e.target.value as CountryCode;
              setSelectedCountry(val);
            }}
            className="w-full min-h-[40px] text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
          >
            <option value="TR">🇹🇷 {t('countryTR')}</option>
            <option value="GB">🇬🇧 {t('countryUK')}</option>
          </select>
        </div>

        {!isUk ? (
          <>
            {/* 1. Coğrafi Bölge Seçimi */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>{t('filterRegion')}</span>
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => {
                  const newRegion = e.target.value;
                  setSelectedCountry('TR');
                  setSelectedRegion(newRegion);
                  if (newRegion !== 'All') {
                    const regionProvs = allProvincesList.filter((p) => p.region === newRegion);
                    if (regionProvs.length > 0 && !regionProvs.some((p) => p.id === selectedProvinceId)) {
                      setSelectedProvinceId(regionProvs[0].id);
                      setSelectedDistrictId(null);
                    }
                  }
                }}
                className="w-full min-h-[40px] text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
              >
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>{r.label}</option>
                ))}
              </select>
            </div>

            {/* 2. İl Seçimi */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>{t('filterProvince')}</span>
              </label>
              <select
                value={selectedProvinceId}
                onChange={(e) => {
                  const pid = Number(e.target.value);
                  setSelectedCountry('TR');
                  setSelectedProvinceId(pid);
                  setSelectedDistrictId(null);
                }}
                className="w-full min-h-[40px] text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
              >
                {filteredProvinces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.plate} - {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. İlçe Seçimi */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Building className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>{t('filterDistrict')}</span>
              </label>
              <select
                value={selectedDistrictId || ''}
                onChange={(e) => {
                  setSelectedCountry('TR');
                  setSelectedDistrictId(e.target.value || null);
                }}
                className="w-full min-h-[40px] text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
              >
                <option value="">{t('allDistricts')}</option>
                {availableDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} {d.hasReliableData ? '✓' : t('mapNoSensor')}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <>
            {/* UK Nation Selector */}
            <div className="space-y-1 sm:col-span-1 lg:col-span-1">
              <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 text-indigo-500" />
                <span>{t('filterRegion')}</span>
              </label>
              <select
                value={selectedCountry}
                onChange={(e) => {
                  const nextNation = e.target.value as CountryCode;
                  setSelectedCountry(nextNation);
                  const matching = nextNation === 'GB'
                    ? UK_LOCAL_AUTHORITIES
                    : UK_LOCAL_AUTHORITIES.filter((u) => u.countryCode === nextNation);
                  if (matching.length > 0) setSelectedUkAuthorityId(matching[0].id);
                }}
                className="w-full min-h-[40px] text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition"
              >
                {ukNations.map((n) => (
                  <option key={n.code} value={n.code}>{n.label}</option>
                ))}
              </select>
            </div>

            {/* UK Local Authority Selector */}
            <div className="space-y-1 sm:col-span-1 lg:col-span-2">
              <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Building className="w-3.5 h-3.5 text-indigo-500" />
                <span>{t('filterUkAuthority')}</span>
              </label>
              <select
                value={selectedUkAuthorityId || ukUnits[0]?.id || ''}
                onChange={(e) => setSelectedUkAuthorityId(e.target.value)}
                className="w-full min-h-[40px] text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition"
              >
                {ukUnits.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} — {u.countryName} ({u.code})
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {/* 4. Tarih Aralığı */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>{t('filterTimeRange')}</span>
          </label>
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="w-full min-h-[40px] text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
          >
            {timeRanges.map((tr) => (
              <option key={tr.id} value={tr.id}>{tr.label}</option>
            ))}
          </select>
        </div>

        {/* 5. Aktif Gösterge Hızlı Seçici */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>{t('mapLayerLabel')}</span>
          </label>
          <select
            value={selectedIndicatorId}
            onChange={(e) => {
              const newId = e.target.value;
              setSelectedIndicatorId(newId);
              const found = ALL_INDICATORS.find((i) => i.id === newId);
              if (found) setSelectedCategory(found.category);
            }}
            className="w-full min-h-[40px] text-xs font-bold px-3 py-2 rounded-xl bg-teal-50/80 dark:bg-teal-950/60 border border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition truncate"
          >
            {ALL_INDICATORS.map((ind) => (
              <option key={ind.id} value={ind.id}>
                {getLocalizedIndicatorName(ind.id, language, ind.shortName)} ({ind.unit})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
