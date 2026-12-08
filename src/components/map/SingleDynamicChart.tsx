import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import {
  TrendingUp,
  BarChart3,
  AlertTriangle,
  BookOpen,
  ArrowUpRight
} from 'lucide-react';
import { getKnowledgeTopicsByIndicator } from '../../data/scientificKnowledgeBase';
import {
  getLocalizedDataQuality,
  getLocalizedIndicatorName,
  getLocalizedMonths
} from '../../utils/i18nHelpers';
import { UK_LOCAL_AUTHORITIES } from '../../data/ukGeographyData';

export const SingleDynamicChart: React.FC = () => {
  const {
    t,
    language,
    currentIndicatorMeta,
    selectedCountry,
    selectedUkAuthorityId,
    selectedProvince,
    selectedProvinceId,
    setSelectedProvinceId,
    allProvincesList,
    selectedRegion,
    selectedTimeRange,
    chartType,
    setChartType,
    openKnowledgeTopic
  } = useApp();

  const isUk = selectedCountry.startsWith('GB');
  const activeUkUnit = useMemo(() => {
    const pool = selectedCountry === 'GB'
      ? UK_LOCAL_AUTHORITIES
      : UK_LOCAL_AUTHORITIES.filter((u) => u.countryCode === selectedCountry);
    return pool.find((u) => u.id === selectedUkAuthorityId) || pool[0] || UK_LOCAL_AUTHORITIES[0];
  }, [selectedCountry, selectedUkAuthorityId]);

  const activeLocationName = isUk ? activeUkUnit.name : selectedProvince.name;
  const activeDataSource = isUk ? activeUkUnit.metadata.boundarySource : selectedProvince.dataSource;
  const activeDataQuality = getLocalizedDataQuality(
    isUk ? activeUkUnit.dataQuality : selectedProvince.dataQuality,
    language
  );
  const currentVal = isUk
    ? (activeUkUnit.indicators[currentIndicatorMeta.id] ?? 0)
    : (selectedProvince.indicators[currentIndicatorMeta.id] ?? 0);

  const indicatorLabel = getLocalizedIndicatorName(currentIndicatorMeta.id, language, currentIndicatorMeta.name);

  const chartTopics = useMemo(
    () => getKnowledgeTopicsByIndicator(currentIndicatorMeta.id, 3),
    [currentIndicatorMeta.id]
  );

  // Generate 12-month synthetic time series based on the indicator and active location value
  const timeSeriesData = useMemo(() => {
    const months = getLocalizedMonths(language);

    return months.map((month, idx) => {
      let seasonalFactor = 1.0;
      if (['pm25', 'pm10', 'so2', 'no2'].includes(currentIndicatorMeta.id)) {
        seasonalFactor = [1.32, 1.25, 1.1, 0.95, 0.82, 0.75, 0.8, 0.88, 0.95, 1.12, 1.22, 1.35][idx];
      } else if (['avg_temp', 'utci_thermal', 'extreme_heat', 'heatwave_index', 'o3'].includes(currentIndicatorMeta.id)) {
        seasonalFactor = [0.4, 0.45, 0.6, 0.85, 1.15, 1.45, 1.65, 1.6, 1.3, 0.9, 0.6, 0.45][idx];
      } else if (['precipitation'].includes(currentIndicatorMeta.id)) {
        seasonalFactor = [1.4, 1.3, 1.2, 1.1, 0.8, 0.5, 0.3, 0.35, 0.7, 1.0, 1.3, 1.5][idx];
      } else {
        seasonalFactor = 1.0 + Math.sin((idx / 12) * Math.PI * 2) * 0.08;
      }

      const rawVal = currentVal * seasonalFactor;
      const formattedVal = Number(rawVal.toFixed(1));

      return {
        month,
        value: formattedVal,
        location: activeLocationName
      };
    });
  }, [currentVal, currentIndicatorMeta.id, activeLocationName, language]);

  // Ranking data (Top 12 TR provinces or UK authorities)
  const rankingData = useMemo(() => {
    if (isUk) {
      return UK_LOCAL_AUTHORITIES.map((u) => ({
        id: u.id,
        name: u.name.length > 14 ? u.name.slice(0, 13) + '…' : u.name,
        value: u.indicators[currentIndicatorMeta.id] ?? 0,
        isSelected: u.id === activeUkUnit.id
      })).sort((a, b) => b.value - a.value);
    }

    const list = selectedRegion === 'All'
      ? allProvincesList
      : allProvincesList.filter((p) => p.region === selectedRegion);

    return [...list]
      .map((p) => ({
        id: String(p.id),
        name: p.name,
        value: p.indicators[currentIndicatorMeta.id] ?? 0,
        isSelected: p.id === selectedProvinceId
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 12);
  }, [allProvincesList, currentIndicatorMeta.id, selectedProvinceId, selectedRegion, isUk, activeUkUnit.id]);

  return (
    <div className="bg-white dark:bg-[#17263D] p-4 sm:p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
      {/* Top Header of the Single Dynamic Chart */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white break-words">
              {indicatorLabel} — {activeLocationName} ({t('chartAnalyticalCourse')})
            </h3>
            <DemoBadge variant="compact" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 break-words">
            {t('dataSource')}: <strong>{activeDataSource}</strong> • {t('chartReferenceGuide')}: {currentIndicatorMeta.source}
          </p>
        </div>

        {/* View Switcher: Line vs Bar */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto border border-slate-200 dark:border-slate-700 shrink-0">
          <button
            type="button"
            onClick={() => setChartType('line')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition cursor-pointer ${
              chartType === 'line'
                ? 'bg-white dark:bg-slate-700 text-teal-600 dark:text-teal-300 shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{t('chartTimeSeries')}</span>
          </button>

          <button
            type="button"
            onClick={() => setChartType('bar')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition cursor-pointer ${
              chartType === 'bar'
                ? 'bg-white dark:bg-slate-700 text-teal-600 dark:text-teal-300 shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>{t('chartRanking')}</span>
          </button>
        </div>
      </div>

      {/* Main Single Chart Area */}
      <div className="w-full h-64 sm:h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={timeSeriesData} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.6} />
              <XAxis dataKey="month" tick={{ fontSize: 10.5, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 10.5, fill: '#64748b' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(16, 27, 45, 0.95)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  fontSize: '12px'
                }}
                formatter={(val: unknown) => [`${val} ${currentIndicatorMeta.unit} (${t('demoBadgeShort')})`, indicatorLabel]}
                labelFormatter={(label) => `${label} — ${activeLocationName}`}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#0D9488"
                strokeWidth={3}
                dot={{ r: 3.5, fill: '#0D9488', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6.5, fill: '#10B981' }}
              />
            </LineChart>
          ) : (
            <BarChart data={rankingData} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.6} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} interval={0} angle={-28} textAnchor="end" height={52} />
              <YAxis tick={{ fontSize: 10.5, fill: '#64748b' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(16, 27, 45, 0.95)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  fontSize: '12px'
                }}
                formatter={(val: unknown) => [`${val} ${currentIndicatorMeta.unit} (${t('demoBadgeShort')})`, indicatorLabel]}
              />
              <Bar
                dataKey="value"
                radius={[6, 6, 0, 0]}
                onClick={(item: { id?: number | string }) => {
                  if (!isUk && item && typeof item.id === 'number') setSelectedProvinceId(item.id);
                }}
              >
                {rankingData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.isSelected ? '#10B981' : '#0D9488'}
                    cursor="pointer"
                  />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Chart Footer Meta Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <span className="text-[10px] text-slate-400 block font-semibold">{t('indicatorValue')}</span>
          <strong className="text-teal-600 dark:text-teal-400 font-mono tabular-nums text-sm">
            {currentVal} {currentIndicatorMeta.unit}
          </strong>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <span className="text-[10px] text-slate-400 block font-semibold">{t('mapWhoThreshold')}</span>
          <strong className="text-slate-700 dark:text-slate-300 truncate block text-[11.5px]">
            {currentIndicatorMeta.whoStandard || t('mapNoThreshold')}
          </strong>
        </div>

        <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50">
          <span className="text-[10px] text-amber-700 dark:text-amber-300 block font-semibold">{t('dataQuality')}</span>
          <strong className="text-amber-800 dark:text-amber-200 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {activeDataQuality}
          </strong>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <span className="text-[10px] text-slate-400 block font-semibold">{t('filterTimeRange')}</span>
          <strong className="text-slate-700 dark:text-slate-300">
            {selectedTimeRange.toUpperCase()} ({t('chartPeriodSuffix')})
          </strong>
        </div>
      </div>

      {/* Connected Scientific Knowledge Dossiers Strip */}
      {chartTopics.length > 0 && (
        <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
            <BookOpen className="w-3.5 h-3.5 text-teal-600" />
            {t('chartScientificDossier')}:
          </span>
          {chartTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => openKnowledgeTopic(topic.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/50 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-[11px] font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer"
            >
              <span>{language === 'tr' ? topic.title : topic.titleEn || topic.title}</span>
              <ArrowUpRight className="w-3 h-3 text-teal-600" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
