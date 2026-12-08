import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { buildRegionalIntelligence } from '../../data/regionalIntelligence';
import { ALL_INTERNATIONAL_ADMIN_UNITS } from '../../data/internationalDataset';
import { DemoBadge } from './DemoBadge';
import {
  MapPin,
  FileText,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Info,
  Activity,
  ShieldAlert,
  Thermometer,
  Wind,
  Droplets,
  Apple,
  HeartPulse,
  BookOpen,
  Database,
  Scale
} from 'lucide-react';

interface RegionalIntelligencePanelProps {
  compact?: boolean;
}

const CARD_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  climate: Thermometer,
  air: Wind,
  water_soil: Droplets,
  toxicology: ShieldAlert,
  nutrition: Apple,
  disease: HeartPulse,
  evidence: BookOpen,
  availability: Database
};

export const RegionalIntelligencePanel: React.FC<RegionalIntelligencePanelProps> = ({
  compact = false
}) => {
  const {
    language,
    selectedCountry,
    selectedProvince,
    selectedDistrictId,
    selectedUkAuthorityId,
    currentIndicatorMeta,
    openRegionalReport,
    t
  } = useApp();

  const [expandedCardIds, setExpandedCardIds] = useState<string[]>(['climate', 'air']);
  const [showAllSummary, setShowAllSummary] = useState<boolean>(!compact);

  const selectedUkUnit = useMemo(() => {
    return (
      ALL_INTERNATIONAL_ADMIN_UNITS.find((u) => u.id === selectedUkAuthorityId) ||
      ALL_INTERNATIONAL_ADMIN_UNITS.find((u) => u.countryCode.startsWith('GB')) ||
      null
    );
  }, [selectedUkAuthorityId]);

  const briefing = useMemo(
    () =>
      buildRegionalIntelligence({
        country: selectedCountry,
        province: selectedProvince,
        districtId: selectedDistrictId,
        ukUnit: selectedUkUnit,
        indicatorMeta: currentIndicatorMeta,
        language
      }),
    [selectedCountry, selectedProvince, selectedDistrictId, selectedUkUnit, currentIndicatorMeta, language]
  );

  const toggleCard = (id: string) => {
    setExpandedCardIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAllCards = () => setExpandedCardIds(briefing.expandableCards.map((c) => c.id));
  const collapseAllCards = () => setExpandedCardIds([]);

  const visibleSummarySections = showAllSummary
    ? briefing.summarySections
    : briefing.summarySections.slice(0, 4);

  return (
    <section className="bg-white dark:bg-[#17263D] p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5 transition-colors">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-teal-700 dark:text-teal-400">
              <MapPin className="w-4 h-4 shrink-0" />
              {t('riTitle')}
            </span>
            <DemoBadge variant="compact" />
          </div>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
            {briefing.locationTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {briefing.locationSubtitle} • <span className="font-mono">{briefing.coordinatesLabel}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={openRegionalReport}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition shrink-0 cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>{t('riGenerateReportBtn')}</span>
        </button>
      </div>

      {/* Explicit Missing Local Data Disclosure (when district or local resolution lacks direct sensor feed) */}
      {briefing.missingLocalDataStatement && (
        <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="inline-block px-2 py-0.5 rounded-md bg-amber-500/20 text-[10px] font-bold uppercase tracking-wider">
              {t('riRegionalContextBadge')}
            </span>
            <p className="leading-relaxed">{briefing.missingLocalDataStatement}</p>
          </div>
        </div>
      )}

      {/* Active Indicator Scientific Interpretation Box */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
              {t('riIndicatorInterpretTitle')}: {briefing.indicatorInterpretation.indicatorName}
            </h4>
          </div>
          <span className="text-sm font-black font-mono text-teal-700 dark:text-teal-300 tabular-nums">
            {briefing.indicatorInterpretation.valueDisplay} {briefing.indicatorInterpretation.unit}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white dark:bg-[#17263D] border border-slate-100 dark:border-slate-800 space-y-1">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 block">
              {t('riWhatMeasures')}
            </span>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {briefing.indicatorInterpretation.whatMeasures}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-[#17263D] border border-slate-100 dark:border-slate-800 space-y-1">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 block">
              {t('riWhyMatters')}
            </span>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {briefing.indicatorInterpretation.whyMatters}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-[#17263D] border border-slate-100 dark:border-slate-800 space-y-1">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block">
              {t('riHowInterpret')}
            </span>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {briefing.indicatorInterpretation.howInterpret}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-[#17263D] border border-slate-100 dark:border-slate-800 space-y-1">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
              {t('riVulnerableGroups')}
            </span>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {briefing.indicatorInterpretation.vulnerableGroups}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400">
          <span>
            <strong>{t('riDataTypeLabel')}:</strong> {briefing.indicatorInterpretation.dataType} •{' '}
            <strong>{t('dataSource')}:</strong> {briefing.indicatorInterpretation.source} •{' '}
            <strong>{t('mapPeriodLabel')}:</strong> {briefing.indicatorInterpretation.datePeriod}
          </span>
        </div>
        <div className="flex items-start gap-2 text-[11px] text-amber-800 dark:text-amber-300 font-medium">
          <Scale className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{briefing.indicatorInterpretation.causationReminder}</span>
        </div>
      </div>

      {/* 10-Part Structured Concise Location Summary */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-teal-600" />
            <span>{t('riSummaryHeading')}</span>
          </h4>
          {compact && (
            <button
              type="button"
              onClick={() => setShowAllSummary((prev) => !prev)}
              className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
            >
              {showAllSummary ? t('riCollapseAll') : t('riExpandAll')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {visibleSummarySections.map((sec) => (
            <div
              key={sec.id}
              className="p-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {t(sec.titleKey)}
                </span>
                <span
                  className={`text-[9.5px] font-mono px-1.5 py-0.5 rounded font-bold uppercase shrink-0 ${
                    sec.dataStatusTag === 'synthetic'
                      ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300'
                      : sec.dataStatusTag === 'unavailable_local'
                        ? 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                        : 'bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300'
                  }`}
                >
                  {sec.dataStatusTag === 'synthetic'
                    ? 'DEMO'
                    : sec.dataStatusTag === 'unavailable_local'
                      ? 'NO LIVE API'
                      : 'REF'}
                </span>
              </div>
              <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {sec.content}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 8 Expandable Scientific Information Cards */}
      {!compact && (
        <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200">
              {t('riExpandableHeading')}
            </h4>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAllCards}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                {t('riExpandAll')}
              </button>
              <button
                type="button"
                onClick={collapseAllCards}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                {t('riCollapseAll')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {briefing.expandableCards.map((card) => {
              const isOpen = expandedCardIds.includes(card.id);
              const Icon = CARD_ICONS[card.id] || Info;
              return (
                <div
                  key={card.id}
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleCard(card.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[44px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {t(card.titleKey)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300">
                        {card.badge}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-3.5 pb-3.5 pt-1 border-t border-slate-200/60 dark:border-slate-800 space-y-2 text-xs">
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {card.summary}
                      </p>
                      <ul className="space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                        {card.bullets.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-teal-600 dark:text-teal-400 font-bold">•</span>
                            <span className="leading-snug">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
