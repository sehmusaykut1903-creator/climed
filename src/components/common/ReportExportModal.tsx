import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { scientificArticles } from '../../data/scientificEvidence';
import { ClimedLogo } from './ClimedLogo';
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

type ExportFormat = 'html_print' | 'word_doc' | 'csv' | 'apa7' | 'bibtex';

const escapeHtml = (value: string | number): string => {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

const escapeCsvCell = (value: string | number): string => {
  const str = String(value);
  return `"${str.replace(/"/g, '""')}"`;
};

const triggerBlobDownload = (content: string, mimeType: string, filename: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export const ReportExportModal: React.FC<ReportExportModalProps> = ({
  isOpen,
  onClose,
  reportContext
}) => {
  const {
    selectedProvince,
    selectedDistrictId,
    currentIndicatorMeta,
    selectedTimeRange,
    selectedCountry,
    t
  } = useApp();

  const [exportFormat, setExportFormat] = useState<ExportFormat>('html_print');
  const [includeDemoWarning, setIncludeDemoWarning] = useState<boolean>(true);
  const [includeMethodology, setIncludeMethodology] = useState<boolean>(true);
  const [includeBibliography, setIncludeBibliography] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const activeDistrict = selectedProvince.districts?.find((d) => d.id === selectedDistrictId);
  const selectedDistrictName = activeDistrict ? activeDistrict.name : 'Tüm İl Geneli';
  const indicatorValue = selectedProvince.indicators[currentIndicatorMeta.id] ?? 0;
  const countryLabel = selectedCountry === 'TR' ? 'Türkiye' : 'United Kingdom';

  const handleGenerateExport = () => {
    setIsExporting(true);

    setTimeout(() => {
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0];
      const timeStr = now.toLocaleTimeString('tr-TR');
      const safeProvinceSlug = selectedProvince.name.replace(/\s+/g, '_');
      const safeIndicatorSlug = currentIndicatorMeta.shortName.replace(/[^\wÇĞİÖŞÜçğıöşü-]+/g, '_');

      const reportTitle =
        reportContext?.title ||
        `CLIMED – ${selectedProvince.name} (${currentIndicatorMeta.shortName}) Çevresel Sağlık Analiz Raporu`;

      const verifiedReferences = scientificArticles.filter((a) => a.isSupervisorWork).slice(0, 6);

      if (exportFormat === 'csv') {
        const csvRows: (string | number)[][] = [
          ['CLIMED Academic Platform - Environmental & Health Intelligence Export'],
          ['Report Title', reportTitle],
          ['Project Supervisor', 'Prof. Dr. Vugar Ali TÜRKSOY'],
          ['Research Team', 'Şehmus AYKUT, Fatma Nur AYKUT'],
          ['Export Date', `${dateStr} ${timeStr}`],
          ...(includeDemoWarning
            ? [['Data Provenance Notice', 'SYNTHETIC / DEMO MODEL VALUE — NOT AN OFFICIAL STATION MEASUREMENT OR CLINICAL DIAGNOSIS']]
            : []),
          [],
          ['Field', 'Value'],
          ['Country', countryLabel],
          ['Province/Authority', selectedProvince.name],
          ['Plate/Code', selectedProvince.plate],
          ['District/Area', selectedDistrictName],
          ['Time Range', selectedTimeRange],
          ['Dataset / Model', reportContext?.datasetName || selectedProvince.dataSource],
          ['Geographic Level', reportContext?.geoLevel || 'province (marker-based reference point, no polygon)'],
          ['Observation Period', reportContext?.year || selectedProvince.observationPeriod],
          ['Indicator ID', currentIndicatorMeta.id],
          ['Indicator Name', currentIndicatorMeta.name],
          ['Modelled Demo Value', indicatorValue],
          ['Unit', currentIndicatorMeta.unit],
          ['Category', currentIndicatorMeta.category],
          ['WHO Reference Threshold', currentIndicatorMeta.whoStandard || 'N/A'],
          ['Data Source', selectedProvince.dataSource],
          ['Data Quality Tier', selectedProvince.dataQuality],
          ...(reportContext?.statsSummary ? [['Statistical Summary', reportContext.statsSummary]] : [])
        ];

        const csvBody = '\uFEFF' + csvRows.map((row) => row.map(escapeCsvCell).join(',')).join('\n');
        triggerBlobDownload(
          csvBody,
          'text/csv;charset=utf-8',
          `CLIMED_${safeProvinceSlug}_${safeIndicatorSlug}_${dateStr}.csv`
        );
      } else if (exportFormat === 'bibtex') {
        const bibtexEntries = scientificArticles
          .filter((a) => a.bibtexCitation)
          .map((a) => a.bibtexCitation)
          .join('\n\n');

        triggerBlobDownload(
          bibtexEntries,
          'application/x-bibtex;charset=utf-8',
          `CLIMED_Verified_Bibliography_${dateStr}.bib`
        );
      } else if (exportFormat === 'apa7') {
        const apaLines = [
          'CLIMED – Climate, Environment, Medicine & Individualized Health',
          'Verified Scientific Bibliography (APA 7th Edition)',
          `Academic Supervisor: Prof. Dr. Vugar Ali TÜRKSOY`,
          `Research Team: Şehmus AYKUT, Fatma Nur AYKUT`,
          `Generated: ${dateStr} ${timeStr}`,
          '================================================================================',
          '',
          ...scientificArticles.map((art, index) => `${index + 1}. ${art.apaCitation}`)
        ].join('\n');

        triggerBlobDownload(
          apaLines,
          'text/plain;charset=utf-8',
          `CLIMED_Bibliography_APA7_${dateStr}.txt`
        );
      } else {
        const isWord = exportFormat === 'word_doc';
        const formatDescriptor = isWord
          ? 'Word-Compatible .doc (HTML-based document — not native OOXML .docx)'
          : 'Printable HTML Document (use browser Print / Save as PDF)';
        const htmlDoc = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(reportTitle)}</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; line-height: 1.55; margin: 36px; max-width: 860px; }
    h1 { font-size: 20px; color: #0f766e; margin-bottom: 4px; }
    h2 { font-size: 14px; color: #1e293b; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 22px; }
    .subtitle { font-size: 12px; color: #475569; margin-bottom: 16px; }
    .meta-table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
    .meta-table th, .meta-table td { border: 1px solid #cbd5e1; padding: 7px 10px; text-align: left; }
    .meta-table th { background: #f1f5f9; width: 34%; color: #334155; }
    .notice { background: #fffbeb; border: 1px solid #f59e0b; padding: 10px 14px; border-radius: 6px; font-size: 11.5px; color: #78350f; margin: 16px 0; }
    .section-text { font-size: 12px; color: #334155; }
    ol { font-size: 11.5px; color: #334155; padding-left: 18px; }
    li { margin-bottom: 6px; }
    .footer { margin-top: 28px; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 10.5px; color: #64748b; }
    @media print { body { margin: 16px; } }
  </style>
</head>
<body>
  <h1>${escapeHtml(reportTitle)}</h1>
  <div class="subtitle">
    CLIMED – Climate, Environment, Medicine &amp; Individualized Health | ${escapeHtml(formatDescriptor)}
  </div>

  <table class="meta-table">
    <tr><th>Academic Supervisor</th><td>Prof. Dr. Vugar Ali TÜRKSOY</td></tr>
    <tr><th>Research Team</th><td>Şehmus AYKUT, Fatma Nur AYKUT</td></tr>
    <tr><th>Academic Presentation</th><td>International British Congress on Interdisciplinary Scientific Research</td></tr>
    <tr><th>Generated On</th><td>${escapeHtml(`${dateStr} ${timeStr}`)}</td></tr>
    <tr><th>Export File Format</th><td>${escapeHtml(formatDescriptor)}</td></tr>
    <tr><th>Geographical Scope</th><td>${escapeHtml(`${countryLabel} — ${selectedProvince.name} (${selectedProvince.plate}) / ${selectedDistrictName}`)}</td></tr>
    <tr><th>Primary Indicator</th><td>${escapeHtml(`${currentIndicatorMeta.name} [${currentIndicatorMeta.shortName}]`)}</td></tr>
    <tr><th>Modelled Demo Value</th><td><strong>${escapeHtml(`${indicatorValue} ${currentIndicatorMeta.unit}`)}</strong> (DEMO / SYNTHETIC MODEL)</td></tr>
    <tr><th>WHO Standard / Reference</th><td>${escapeHtml(currentIndicatorMeta.whoStandard || 'Belirtilmedi')}</td></tr>
    <tr><th>Data Source &amp; Quality</th><td>${escapeHtml(`${selectedProvince.dataSource} (${selectedProvince.dataQuality})`)}</td></tr>
    <tr><th>Observation Period</th><td>${escapeHtml(reportContext?.year || selectedProvince.observationPeriod)}</td></tr>
    ${reportContext?.statsSummary ? `<tr><th>Statistical Summary</th><td>${escapeHtml(reportContext.statsSummary)}</td></tr>` : ''}
  </table>

  ${
    includeDemoWarning
      ? `<div class="notice">
    <strong>SYNTHETIC / DEMO DATA &amp; CLINICAL DISCLAIMER:</strong>
    Province-level indicator figures in this export are generated by CLIMED's parametric demonstration model and are NOT official
    station measurements from UHKİA, MGM, DSİ, TÜİK, or DEFRA AURN. Official 2025–2026 national benchmarks are reported separately
    with their source institutions and reference dates. This document is NOT a clinical diagnostic tool or treatment directive.
  </div>`
      : ''
  }

  ${
    includeMethodology
      ? `<h2>Methodological &amp; Geographic Transparency Notes</h2>
  <p class="section-text">
    1. <strong>Data Provenance Separation:</strong> Province-level indicators shown in the prototype map/chart are synthetic demonstration values. Official 2025–2026 national benchmarks (MGM 2025, UK Met Office 2025, TÜİK 2025, DWI/DAERA/DWQR 2025, OHID 2026) are maintained separately.<br />
    2. <strong>Marker-Based Geographic Representation:</strong> Map markers represent WGS84 provincial center points and schematic offset visualization coordinates for districts — NOT verified district centroids or administrative boundary polygons. For the UK, 9 representative local-authority markers are plotted on the map while full reference lists (9+32+22+11 units) are documented in the International Comparison module.<br />
    3. <strong>Ecological Fallacy &amp; MAUP Guardrail:</strong> Aggregate regional indicators cannot be extrapolated to individual clinical causality.
  </p>`
      : ''
  }

  ${
    includeBibliography
      ? `<h2>Verified Scientific References (APA 7th Edition)</h2>
  <ol>
    ${verifiedReferences.map((ref) => `<li>${escapeHtml(ref.apaCitation)}</li>`).join('\n    ')}
  </ol>`
      : ''
  }

  <div class="footer">
    Generated by CLIMED Scientific Intelligence Engine • ${escapeHtml(dateStr)}
  </div>
</body>
</html>`;

        const mimeType = isWord ? 'application/msword;charset=utf-8' : 'text/html;charset=utf-8';
        const fileExt = isWord ? 'doc' : 'html';
        triggerBlobDownload(
          htmlDoc,
          mimeType,
          `CLIMED_Arastirma_Raporu_${safeProvinceSlug}_${dateStr}.${fileExt}`
        );
      }

      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => {
        setExportSuccess(false);
        onClose();
      }, 1500);
    }, 450);
  };

  const formatOptions: { id: ExportFormat; label: string; sub: string; extLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'html_print', label: t('exportHtmlLabel'), sub: t('exportHtmlSub'), extLabel: 'HTML (.html)', icon: FileText },
    { id: 'word_doc', label: t('exportWordLabel'), sub: t('exportWordSub'), extLabel: 'Word (.doc)', icon: FileText },
    { id: 'csv', label: t('exportCsvLabel'), sub: t('exportCsvSub'), extLabel: 'CSV (.csv)', icon: FileSpreadsheet },
    { id: 'apa7', label: t('exportApaLabel'), sub: t('exportApaSub'), extLabel: 'APA 7 (.txt)', icon: BookOpen },
    { id: 'bibtex', label: t('exportBibtexLabel'), sub: t('exportBibtexSub'), extLabel: 'BibTeX (.bib)', icon: GraduationCap }
  ];

  const activeFormatOption = formatOptions.find((f) => f.id === exportFormat) || formatOptions[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-[#17263D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <ClimedLogo size="sm" showText={false} />
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {t('exportModalTitle')}
              </h3>
              <span className="text-[11px] text-slate-400">
                {t('exportModalSubtitle')}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Context Summary */}
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1.5">
          <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
            <span className="font-semibold flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              Bölge &amp; İl:
            </span>
            <strong>{selectedProvince.name} ({selectedProvince.plate}) - {selectedDistrictName}</strong>
          </div>
          <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
            <span className="font-semibold flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-teal-600" />
              Gösterge:
            </span>
            <span className="font-mono text-teal-600 dark:text-teal-400 font-bold">
              {currentIndicatorMeta.shortName} ({indicatorValue} {currentIndicatorMeta.unit})
            </span>
          </div>
          <div className="flex justify-between items-center text-slate-500 text-[10.5px]">
            <span>Danışman: Prof. Dr. Vugar Ali TÜRKSOY</span>
            <span>Ekip: Ş. Aykut, F. N. Aykut</span>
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
                  onClick={() => setExportFormat(fmt.id)}
                  className={`p-2 rounded-xl border text-[11px] font-semibold flex flex-col items-center gap-1 transition ${
                    exportFormat === fmt.id
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-500 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-teal-400/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="leading-tight text-center">{fmt.label}</span>
                  <span className="text-[9px] opacity-70">{fmt.sub}</span>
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
            <span>Akademik Gösterim ve Tıbbi Teşhis Değildir Uyarısını Ekle</span>
          </label>
          <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeMethodology}
              onChange={(e) => setIncludeMethodology(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>Mekansal Epidemiyoloji ve MAUP Metodoloji Notunu Ekle</span>
          </label>
          <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeBibliography}
              onChange={(e) => setIncludeBibliography(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span>Doğrulanmış Hakemli Danışman Yayın Kaynakçasını Dahil Et</span>
          </label>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={handleGenerateExport}
            disabled={isExporting}
            className="w-full py-3 px-4 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-md"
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
