import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { IndicatorCategory } from '../../types';
import { ALL_INTERNATIONAL_ADMIN_UNITS } from '../../data/internationalDataset';
import { ClimedLogo } from './ClimedLogo';
import {
  buildStructuredRegionalReport,
  generateReportPdfBlob,
  generateReportDocxBlob,
  generateReportCsvContent,
  generateApa7Content,
  generateBibtexContent,
  triggerFileDownload
} from '../../utils/reportExporters';
import { getLocalizedCategoryLabel } from '../../utils/i18nHelpers';
import {
  X,
  FileText,
  FileSpreadsheet,
  BookOpen,
  GraduationCap,
  Download,
  Check,
  AlertTriangle,
  Eye
} from 'lucide-react';

type FormatId = 'pdf' | 'docx' | 'csv' | 'apa7' | 'bibtex';

const ALL_CATEGORIES: IndicatorCategory[] = [
  'toxic',
  'nutrition',
  'diseases',
  'climate',
  'environment'
];

export const RegionalReportModal: React.FC = () => {
  const {
    isRegionalReportOpen,
    closeRegionalReport,
    language,
    selectedCountry,
    setSelectedCountry,
    allProvincesList,
    selectedProvinceId,
    setSelectedProvinceId,
    selectedProvince,
    selectedDistrictId,
    setSelectedDistrictId,
    selectedUkAuthorityId,
    setSelectedUkAuthorityId,
    currentIndicatorMeta,
    selectedTimeRange,
    setSelectedTimeRange,
    diseaseFocus,
    setDiseaseFocus,
    t
  } = useApp();

  const [selectedCategories, setSelectedCategories] = useState<IndicatorCategory[]>(ALL_CATEGORIES);
  const [includeComparison, setIncludeComparison] = useState<boolean>(true);
  const [includeMethodology, setIncludeMethodology] = useState<boolean>(true);
  const [includeBibliography, setIncludeBibliography] = useState<boolean>(true);
  const [includeDemoWarning, setIncludeDemoWarning] = useState<boolean>(true);
  const [showPreview, setShowPreview] = useState<boolean>(true);
  const [exportingFormat, setExportingFormat] = useState<FormatId | null>(null);
  const [successFormat, setSuccessFormat] = useState<FormatId | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const ukUnits = useMemo(
    () =>
      selectedCountry === 'GB'
        ? ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode.startsWith('GB'))
        : ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode === selectedCountry),
    [selectedCountry]
  );

  const activeUkUnit = useMemo(
    () =>
      ukUnits.find((u) => u.id === selectedUkAuthorityId) ||
      ukUnits[0] ||
      ALL_INTERNATIONAL_ADMIN_UNITS[0],
    [ukUnits, selectedUkAuthorityId]
  );

  const structuredReport = useMemo(
    () =>
      buildStructuredRegionalReport({
        language,
        country: selectedCountry,
        province: selectedProvince,
        districtId: selectedDistrictId,
        ukUnit: activeUkUnit,
        selectedCategories,
        primaryIndicator: currentIndicatorMeta,
        timeRange: selectedTimeRange,
        diseaseFocus,
        includeComparison,
        includeMethodology,
        includeBibliography,
        includeDemoWarning
      }),
    [
      language,
      selectedCountry,
      selectedProvince,
      selectedDistrictId,
      activeUkUnit,
      selectedCategories,
      currentIndicatorMeta,
      selectedTimeRange,
      diseaseFocus,
      includeComparison,
      includeMethodology,
      includeBibliography,
      includeDemoWarning
    ]
  );

  if (!isRegionalReportOpen) return null;

  const toggleCategory = (cat: IndicatorCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat)
        ? prev.length > 1
          ? prev.filter((c) => c !== cat)
          : prev
        : [...prev, cat]
    );
  };

  const handleExport = async (format: FormatId) => {
    setExportingFormat(format);
    setErrorMsg(null);
    setSuccessFormat(null);
    try {
      const slug = structuredReport.safeFileSlug;
      if (format === 'pdf') {
        const blob = await generateReportPdfBlob(structuredReport);
        triggerFileDownload(blob, 'application/pdf', `CLIMED_Report_${slug}.pdf`);
      } else if (format === 'docx') {
        const blob = await generateReportDocxBlob(structuredReport);
        triggerFileDownload(
          blob,
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          `CLIMED_Report_${slug}.docx`
        );
      } else if (format === 'csv') {
        const csv = generateReportCsvContent(structuredReport);
        triggerFileDownload(csv, 'text/csv;charset=utf-8', `CLIMED_Data_${slug}.csv`);
      } else if (format === 'apa7') {
        const apa = generateApa7Content(structuredReport);
        triggerFileDownload(apa, 'text/plain;charset=utf-8', `CLIMED_References_APA7_${slug}.txt`);
      } else if (format === 'bibtex') {
        const bib = generateBibtexContent(structuredReport);
        triggerFileDownload(bib, 'application/x-bibtex;charset=utf-8', `CLIMED_References_${slug}.bib`);
      }
      setSuccessFormat(format);
      setTimeout(() => setSuccessFormat(null), 2600);
    } catch (err) {
      console.error('Report export failed:', err);
      setErrorMsg(t('exportErrorGeneric'));
    } finally {
      setExportingFormat(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t('reportGeneratorTitle')}
    >
      <div className="w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#17263D] rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 space-y-5 safe-pb">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <ClimedLogo size="sm" showText={false} />
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                {t('reportGeneratorTitle')}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t('reportGeneratorSubtitle')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeRegionalReport}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            aria-label={t('close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Location, Period & Focus Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('country')}</span>
            <select
              value={selectedCountry.startsWith('GB') ? 'GB' : 'TR'}
              onChange={(e) => setSelectedCountry(e.target.value as 'TR' | 'GB')}
              className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
            >
              <option value="TR">Türkiye (81)</option>
              <option value="GB">United Kingdom</option>
            </select>
          </label>

          {selectedCountry === 'TR' ? (
            <>
              <label className="space-y-1">
                <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('province')}</span>
                <select
                  value={selectedProvinceId}
                  onChange={(e) => {
                    setSelectedProvinceId(Number(e.target.value));
                    setSelectedDistrictId(null);
                  }}
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                >
                  {allProvincesList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.plate} — {p.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('district')}</span>
                <select
                  value={selectedDistrictId || ''}
                  onChange={(e) => setSelectedDistrictId(e.target.value || null)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                >
                  <option value="">{t('allDistricts')}</option>
                  {selectedProvince.districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          ) : (
            <label className="space-y-1 sm:col-span-2">
              <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('ukAuthorityLabel')}</span>
              <select
                value={activeUkUnit?.id || ''}
                onChange={(e) => setSelectedUkAuthorityId(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
              >
                {ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode.startsWith('GB')).map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.countryName} • {u.code})
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="space-y-1">
            <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('timeRange')}</span>
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
            >
              <option value="2020-2025">2020–2025</option>
              <option value="2025-2026">2025–2026</option>
              <option value="2015-2025">2015–2025</option>
              <option value="2025">2025</option>
            </select>
          </label>
        </div>

        {/* Indicator Category Checkboxes & Disease Focus */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/70 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-200">
              {t('reportSelectIndicators')} ({structuredReport.indicatorRows.length})
            </span>
            <div className="flex items-center gap-2">
              <span className="text-slate-500 dark:text-slate-400">{t('settingsDiseaseFocus')}:</span>
              <select
                value={diseaseFocus}
                onChange={(e) => setDiseaseFocus(e.target.value)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs"
              >
                <option value="all">All Chronic Domains</option>
                <option value="cardiovascular">Cardiovascular</option>
                <option value="respiratory">Respiratory / Asthma / COPD</option>
                <option value="metabolic">Metabolic / Diabetes</option>
                <option value="renal">Chronic Kidney Disease</option>
                <option value="neurological">Neurological</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map((cat) => {
              const active = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {active ? '✓ ' : ''}{getLocalizedCategoryLabel(cat, language)}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/60">
            <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={includeComparison}
                onChange={(e) => setIncludeComparison(e.target.checked)}
                className="rounded text-teal-600"
              />
              <span>{t('reportIncludeComparison')}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={includeMethodology}
                onChange={(e) => setIncludeMethodology(e.target.checked)}
                className="rounded text-teal-600"
              />
              <span>{t('reportIncludeMethodology')}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={includeBibliography}
                onChange={(e) => setIncludeBibliography(e.target.checked)}
                className="rounded text-teal-600"
              />
              <span>{t('reportIncludeBibliography')}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={includeDemoWarning}
                onChange={(e) => setIncludeDemoWarning(e.target.checked)}
                className="rounded text-teal-600"
              />
              <span>{t('reportIncludeDemoWarning')}</span>
            </label>
          </div>
        </div>

        {/* Missing Data Notice */}
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <span>{t('reportMissingDataNote')}</span>
        </div>

        {/* Export Action Buttons (Real PDF, Real DOCX, UTF-8 CSV, APA 7, BibTeX) */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
            {t('exportFormatLabel')}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {(
              [
                { id: 'pdf' as FormatId, label: t('exportPdfLabel'), sub: t('exportPdfSub'), icon: FileText, accent: 'bg-teal-600 hover:bg-teal-700 text-white' },
                { id: 'docx' as FormatId, label: t('exportDocxLabel'), sub: t('exportDocxSub'), icon: FileText, accent: 'bg-blue-600 hover:bg-blue-700 text-white' },
                { id: 'csv' as FormatId, label: t('exportCsvLabel'), sub: t('exportCsvSub'), icon: FileSpreadsheet, accent: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
                { id: 'apa7' as FormatId, label: t('exportApaLabel'), sub: t('exportApaSub'), icon: BookOpen, accent: 'bg-slate-700 hover:bg-slate-800 text-white' },
                { id: 'bibtex' as FormatId, label: t('exportBibtexLabel'), sub: t('exportBibtexSub'), icon: GraduationCap, accent: 'bg-indigo-600 hover:bg-indigo-700 text-white' }
              ]
            ).map((btn) => {
              const Icon = btn.icon;
              const isBusy = exportingFormat === btn.id;
              const isDone = successFormat === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  disabled={exportingFormat !== null}
                  onClick={() => handleExport(btn.id)}
                  className={`min-h-[54px] px-3 py-2.5 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-0.5 shadow-sm transition cursor-pointer disabled:opacity-60 ${btn.accent}`}
                >
                  <span className="flex items-center gap-1.5">
                    {isDone ? <Check className="w-4 h-4" /> : isBusy ? <Download className="w-4 h-4 animate-bounce" /> : <Icon className="w-4 h-4" />}
                    <span>{btn.label}</span>
                  </span>
                  <span className="text-[10px] opacity-85 font-normal">
                    {isBusy ? t('exportButtonWorking') : isDone ? t('exportButtonSuccess') : btn.sub}
                  </span>
                </button>
              );
            })}
          </div>
          {errorMsg && (
            <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold">{errorMsg}</p>
          )}
        </div>

        {/* Live 17-Section Structured Preview */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-2">
          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-teal-600" />
            <span>{t('reportPreviewHeading')} (17/17)</span>
          </button>

          {showPreview && (
            <div className="max-h-72 overflow-y-auto rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-3 text-xs">
              <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
                <div className="font-black text-slate-900 dark:text-white">{structuredReport.title}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {structuredReport.academicSupervisor} • {structuredReport.researchTeam} • {structuredReport.generatedDisplay}
                </div>
              </div>
              {structuredReport.sections.map((sec) => (
                <div key={sec.number} className="space-y-0.5">
                  <div className="font-bold text-teal-700 dark:text-teal-400">{sec.title}</div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
