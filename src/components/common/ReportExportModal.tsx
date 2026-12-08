import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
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
import { getLocalizedIndicatorName } from '../../utils/i18nHelpers';
import {
  Download,
  FileText,
  FileSpreadsheet,
  Check,
  X,
  GraduationCap,
  Layers,
  MapPin,
  BookOpen
} from 'lucide-react';

interface ReportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportContext?: {
    title?: string;
    datasetName?: string;
    geoLevel?: string;
    year?: string;
    statsSummary?: string;
  };
}

type ExportFormat = 'pdf' | 'docx' | 'csv' | 'apa7' | 'bibtex';

export const ReportExportModal: React.FC<ReportExportModalProps> = ({
  isOpen,
  onClose,
  reportContext
}) => {
  const {
    language,
    selectedProvince,
    selectedDistrictId,
    selectedUkAuthorityId,
    currentIndicatorMeta,
    selectedTimeRange,
    selectedCountry,
    diseaseFocus,
    t
  } = useApp();

  const [exportFormat, setExportFormat] = useState<ExportFormat>('pdf');
  const [includeDemoWarning, setIncludeDemoWarning] = useState<boolean>(true);
  const [includeMethodology, setIncludeMethodology] = useState<boolean>(true);
  const [includeBibliography, setIncludeBibliography] = useState<boolean>(true);
  const [includeComparison, setIncludeComparison] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const activeUkUnit = useMemo(
    () =>
      ALL_INTERNATIONAL_ADMIN_UNITS.find((u) => u.id === selectedUkAuthorityId) ||
      ALL_INTERNATIONAL_ADMIN_UNITS.find((u) => u.countryCode.startsWith('GB')) ||
      null,
    [selectedUkAuthorityId]
  );

  if (!isOpen) return null;

  const activeDistrict = selectedProvince.districts?.find((d) => d.id === selectedDistrictId);
  const selectedDistrictName = activeDistrict ? activeDistrict.name : t('allDistricts');
  const indicatorValue =
    selectedCountry === 'TR'
      ? (selectedProvince.indicators[currentIndicatorMeta.id] ?? 0)
      : (activeUkUnit?.indicators[currentIndicatorMeta.id] ?? 0);
  const localizedInd = getLocalizedIndicatorName(
    currentIndicatorMeta.id,
    language,
    currentIndicatorMeta.name
  );

  const handleGenerateExport = async () => {
    setIsExporting(true);
    setExportError(null);
    setExportSuccess(false);

    try {
      const report = buildStructuredRegionalReport({
        language,
        country: selectedCountry,
        province: selectedProvince,
        districtId: selectedDistrictId,
        ukUnit: activeUkUnit,
        selectedCategories: ['toxic', 'nutrition', 'diseases', 'climate', 'environment'],
        primaryIndicator: currentIndicatorMeta,
        timeRange: reportContext?.year || selectedTimeRange,
        diseaseFocus,
        includeComparison,
        includeMethodology,
        includeBibliography,
        includeDemoWarning,
        customTitle: reportContext?.title
      });

      const slug = report.safeFileSlug;

      if (exportFormat === 'pdf') {
        const blob = await generateReportPdfBlob(report);
        triggerFileDownload(blob, 'application/pdf', `CLIMED_Report_${slug}.pdf`);
      } else if (exportFormat === 'docx') {
        const blob = await generateReportDocxBlob(report);
        triggerFileDownload(
          blob,
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          `CLIMED_Report_${slug}.docx`
        );
      } else if (exportFormat === 'csv') {
        const csvBody = generateReportCsvContent(report);
        triggerFileDownload(csvBody, 'text/csv;charset=utf-8', `CLIMED_Data_${slug}.csv`);
      } else if (exportFormat === 'apa7') {
        const apa = generateApa7Content(report);
        triggerFileDownload(apa, 'text/plain;charset=utf-8', `CLIMED_Bibliography_APA7_${slug}.txt`);
      } else if (exportFormat === 'bibtex') {
        const bib = generateBibtexContent(report);
        triggerFileDownload(bib, 'application/x-bibtex;charset=utf-8', `CLIMED_Verified_Bibliography_${slug}.bib`);
      }

      setExportSuccess(true);
      setTimeout(() => {
        setExportSuccess(false);
        onClose();
      }, 1400);
    } catch (err) {
      console.error('Export failed:', err);
      setExportError(t('exportErrorGeneric'));
    } finally {
      setIsExporting(false);
    }
  };

  const formatOptions: {
    id: ExportFormat;
    label: string;
    sub: string;
    extLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'pdf', label: t('exportPdfLabel'), sub: t('exportPdfSub'), extLabel: 'PDF (.pdf)', icon: FileText },
    { id: 'docx', label: t('exportDocxLabel'), sub: t('exportDocxSub'), extLabel: 'Word (.docx)', icon: FileText },
    { id: 'csv', label: t('exportCsvLabel'), sub: t('exportCsvSub'), extLabel: 'CSV (.csv)', icon: FileSpreadsheet },
    { id: 'apa7', label: t('exportApaLabel'), sub: t('exportApaSub'), extLabel: 'APA 7 (.txt)', icon: BookOpen },
    { id: 'bibtex', label: t('exportBibtexLabel'), sub: t('exportBibtexSub'), extLabel: 'BibTeX (.bib)', icon: GraduationCap }
  ];

  const activeFormatOption = formatOptions.find((f) => f.id === exportFormat) || formatOptions[0];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-[#17263D] rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 p-5 sm:p-6 safe-pb">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <ClimedLogo size="sm" showText={false} />
            <div className="min-w-0">
              <h3 className="text-base font-black text-slate-900 dark:text-white truncate">
                {t('exportModalTitle')}
              </h3>
              <span className="text-[11px] text-slate-400 block truncate">
                {t('exportModalSubtitle')}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition cursor-pointer"
            aria-label={t('close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Context Summary */}
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1.5">
          <div className="flex justify-between items-center gap-2 text-slate-700 dark:text-slate-300">
            <span className="font-semibold flex items-center gap-1 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              {t('selectedLocation')}:
            </span>
            <strong className="text-right truncate">
              {selectedCountry === 'TR'
                ? `${selectedProvince.name} (${selectedProvince.plate}) — ${selectedDistrictName}`
                : `${activeUkUnit?.name || 'UK'} (${activeUkUnit?.code || 'GB'})`}
            </strong>
          </div>
          <div className="flex justify-between items-center gap-2 text-slate-700 dark:text-slate-300">
            <span className="font-semibold flex items-center gap-1 shrink-0">
              <Layers className="w-3.5 h-3.5 text-teal-600" />
              {t('indicator')}:
            </span>
            <span className="font-mono text-teal-600 dark:text-teal-400 font-bold text-right truncate">
              {localizedInd} ({indicatorValue} {currentIndicatorMeta.unit})
            </span>
          </div>
          <div className="flex flex-wrap justify-between items-center gap-1 text-slate-500 text-[10.5px]">
            <span>{t('supervisorLabel')}: Prof. Dr. Vugar Ali TÜRKSOY</span>
            <span>Şehmus AYKUT, Fatma Nur AYKUT</span>
          </div>
        </div>

        {/* Format Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            {t('exportFormatLabel')}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
            {formatOptions.map((fmt) => {
              const Icon = fmt.icon;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setExportFormat(fmt.id)}
                  className={`min-h-[68px] p-2 rounded-xl border text-[11px] font-semibold flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
                    exportFormat === fmt.id
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-500 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-teal-400/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="leading-tight text-center">{fmt.label}</span>
                  <span className="text-[9px] opacity-70 text-center">{fmt.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Checkbox Options */}
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeDemoWarning}
              onChange={(e) => setIncludeDemoWarning(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>{t('reportIncludeDemoWarning')}</span>
          </label>
          <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeMethodology}
              onChange={(e) => setIncludeMethodology(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>{t('reportIncludeMethodology')}</span>
          </label>
          <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeComparison}
              onChange={(e) => setIncludeComparison(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>{t('reportIncludeComparison')}</span>
          </label>
          <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeBibliography}
              onChange={(e) => setIncludeBibliography(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>{t('reportIncludeBibliography')}</span>
          </label>
        </div>

        {exportError && (
          <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold">{exportError}</p>
        )}

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleGenerateExport}
            disabled={isExporting}
            className="w-full min-h-[44px] py-3 px-4 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            {isExporting ? (
              <span>{t('exportButtonWorking')}</span>
            ) : exportSuccess ? (
              <>
                <Check className="w-4 h-4" />
                <span>{t('exportButtonSuccess')}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>{activeFormatOption.extLabel} — {t('exportButtonAction')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
