import React from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Calendar, Layers, Building, Globe } from 'lucide-react';
import { ALL_INDICATORS } from '../../data/indicatorsMetadata';

export const MapTopFilterBar: React.FC = () => {
  const {
    t,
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
    setSelectedIndicatorId,
    setSelectedCountry
  } = useApp();

  const regions = [
    { id: 'All', label: t('allRegions') },
    { id: 'Marmara', label: 'Marmara' },
    { id: 'Ege', label: 'Ege' },
    { id: 'Akdeniz', label: 'Akdeniz' },
    { id: 'İç Anadolu', label: 'İç Anadolu' },
    { id: 'Karadeniz', label: 'Karadeniz' },
    { id: 'Doğu Anadolu', label: 'Doğu Anadolu' },
    { id: 'Güneydoğu Anadolu', label: 'Güneydoğu Anadolu' },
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

  return (
    <div className="bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm transition-colors">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3">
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
            className="w-full text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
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
            <span>{t('filterProvince')} ({t('mapProvincesCount')})</span>
          </label>
          <select
            value={selectedProvinceId}
            onChange={(e) => {
              const pid = Number(e.target.value);
              setSelectedCountry('TR');
              setSelectedProvinceId(pid);
              setSelectedDistrictId(null);
            }}
            className="w-full text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
          >
            {filteredProvinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.plate} - {p.name} ({p.region})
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
            className="w-full text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
          >
            <option value="">{t('allDistricts')}</option>
            {availableDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} {d.hasReliableData ? '✓' : t('mapNoSensor')}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Tarih Aralığı */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>{t('filterTimeRange')}</span>
          </label>
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="w-full text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition"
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
            className="w-full text-xs font-bold px-3 py-2 rounded-xl bg-teal-50/80 dark:bg-teal-950/60 border border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition truncate"
          >
            {ALL_INDICATORS.map((ind) => (
              <option key={ind.id} value={ind.id}>
                {ind.shortName} ({ind.unit})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
