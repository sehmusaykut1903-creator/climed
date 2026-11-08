import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { scientificArticles } from '../../data/scientificEvidence';
import {
  Download,
  FileText,
  FileSpreadsheet,
  Check,
  X,
  AlertTriangle,
  GraduationCap,
  Calendar,
  Layers,
  MapPin,
  ShieldAlert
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
    selectedCountry
  } = useApp();

  const [exportFormat, setExportFormat] = useState<'pdf' | 'docx' | 'csv' | 'bibtex'>('pdf');
  const [includeDemoWarning, setIncludeDemoWarning] = useState<boolean>(true);
  const [includeMethodology, setIncludeMethodology] = useState<boolean>(true);
  const [includeBibliography, setIncludeBibliography] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const activeDistrict = selectedProvince.districts?.find(d => d.id === selectedDistrictId);
  const selectedDistrictName = activeDistrict ? activeDistrict.name : 'Tüm İl Geneli';
  const indicatorValue = selectedProvince.indicators[currentIndicatorMeta.id] ?? 0;

  const handleGenerateExport = () => {
    setIsExporting(true);

    setTimeout(() => {
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0];
      const timeStr = now.toLocaleTimeString('tr-TR');

      if (exportFormat === 'csv') {
        // Generate structured CSV
        const csvRows = [
          ['CLIMED Academic Platform - Environmental & Health Intelligence Export'],
          ['Project Supervisor', 'Prof. Dr. Vugar Ali TÜRKSOY'],
          ['Research Team', 'Şehmus AYKUT, Fatma Nur AYKUT, Muhammet DOĞAN'],
          ['Export Date', `${dateStr} ${timeStr}`],
          ['Demonstration Warning', 'PROTOTYPE DEMONSTRATION DATA ONLY - NOT FOR CLINICAL DIAGNOSIS'],
          [],
          ['Country', selectedCountry === 'TR' ? 'Türkiye' : 'United Kingdom'],
          ['Province/Authority', selectedProvince.name],
          ['Plate/Code', selectedProvince.plate],
          ['District/Area', selectedDistrictName],
          ['Indicator ID', currentIndicatorMeta.id],
          ['Indicator Name', currentIndicatorMeta.name],
          ['Observed Value', indicatorValue],
          ['Unit', currentIndicatorMeta.unit],
          ['Category', currentIndicatorMeta.category],
          ['WHO Reference Threshold', currentIndicatorMeta.whoStandard || 'N/A'],
          ['Data Source', selectedProvince.dataSource],
          ['Data Quality Tier', selectedProvince.dataQuality],
          ['Observation Period', selectedProvince.observationPeriod || '2023 - 2026'],
        ];

        const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + csvRows.map(e => e.map(cell => `"${cell}"`).join(',')).join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `CLIMED_${selectedProvince.name}_${currentIndicatorMeta.shortName}_${dateStr}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else if (exportFormat === 'bibtex') {
        // Generate BibTeX file from verified supervisor & landmark articles
        const bibtexEntries = scientificArticles
          .filter(a => a.bibtexCitation)
          .map(a => a.bibtexCitation)
          .join('\n\n');

        const blob = new Blob([bibtexEntries], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `CLIMED_Verified_Bibliography_${dateStr}.bib`;
        link.click();
        URL.revokeObjectURL(url);
      } else {
        // Generate structured Markdown / DOCX report
        const reportContent = `================================================================================
CLIMED – ENVIRONMENTAL & PERSONAL HEALTH INTELLIGENCE PLATFORM
ACADEMIC RESEARCH & SPATIAL EPIDEMIOLOGY EXPORT REPORT
================================================================================

PROJECT LEADERSHIP:
* Academic Supervisor: Prof. Dr. Vugar Ali TÜRKSOY (Department of Public Health)
* Research Team: Şehmus AYKUT, Fatma Nur AYKUT, Muhammet DOĞAN
* Academic Presentation: International British Congress on Interdisciplinary Scientific Research

EXPORT METADATA:
* Report Generated: ${dateStr} ${timeStr}
* Geographical Scope: ${selectedCountry === 'TR' ? 'Türkiye' : 'United Kingdom'} - ${selectedProvince.name} (${selectedProvince.plate})
* Target District/Sub-area: ${selectedDistrictName}
* Primary Indicator: ${currentIndicatorMeta.name} [${currentIndicatorMeta.shortName}]
* Metric Value: ${indicatorValue} ${currentIndicatorMeta.unit}
* Target WHO Standard: ${currentIndicatorMeta.whoStandard || 'Belirtilmedi'}
* Official Data Source: ${selectedProvince.dataSource}
* Data Quality: ${selectedProvince.dataQuality} Güvenilirlik
* Observation Period: ${selectedProvince.observationPeriod || '2023 - 2026'}

${includeDemoWarning ? `--------------------------------------------------------------------------------
ACADEMIC DEMONSTRATION & DISCLAIMER NOTICE:
This report is generated for academic research, spatial epidemiology modeling,
and public health policy analysis. It is NOT a clinically validated individual
diagnostic tool or treatment directive. Population-level indicators must not be
used to infer individual diagnostic causality without clinical examinations.
--------------------------------------------------------------------------------` : ''}

${includeMethodology ? `METHODOLOGICAL NOTES:
1. Spatial Aggregation: Ground monitoring stations (MoEUCC UHKİA, DEFRA AURN)
   fused with reanalysis models (Copernicus ERA5-Land).
2. Stations vs Missing Sensor Imputation: Districts without dedicated in-situ
   sensors rely on provincial background averages and grid models.
3. Statistical Inferences: Evaluated using spatial autocorrelation (Moran's I)
   and distributed lag non-linear models (DLNM) to circumvent the ecological fallacy.` : ''}

${includeBibliography ? `VERIFIED SCIENTIFIC REFERENCES:
1. Felek D, Erkoç MF, Yaylacı M, Turksoy VA. Assessment of Microplastic Exposure in Diabetic Patients Using Insulin. Toxics 2025;13(11):926. DOI: 10.3390/toxics13110926 (PMID: 41304478).
2. Aydogan Kirmizi D, Baser E, Turksoy VA, et al. Are Heavy Metal Exposure and Trace Element Levels Related to Metabolic and Endocrine Problems in Polycystic Ovary Syndrome? Biol Trace Elem Res 2020;198(1):77-86. DOI: 10.1007/s12011-020-02220-w (PMID: 32504400).
3. Onat T, Demir Caltekin M, Turksoy VA, et al. The Relationship Between Heavy Metal Exposure, Trace Element Level, and Monocyte to HDL Cholesterol Ratio with Gestational Diabetes Mellitus. Biol Trace Elem Res 2021;199(4):1306-1315. DOI: 10.1007/s12011-020-02499-9 (PMID: 33219922).
4. Romanello M, et al. The 2024 Report of the Lancet Countdown on Health and Climate Change. The Lancet 2024;404(10465):1872-1924. DOI: 10.1016/S0140-6736(24)01822-1.` : ''}

================================================================================
Generated by CLIMED Scientific Intelligence Engine
================================================================================`;

        const mimeType = exportFormat === 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'text/plain';
        const fileExt = exportFormat === 'docx' ? 'doc' : 'txt';
        const blob = new Blob([reportContent], { type: `${mimeType};charset=utf-8` });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `CLIMED_Arastirma_Raporu_${selectedProvince.name}_${dateStr}.${fileExt}`;
        link.click();
        URL.revokeObjectURL(url);
      }

      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => {
        setExportSuccess(false);
        onClose();
      }, 1800);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-[#17263D] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden space-y-4 p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Bilimsel Analiz & Araştırma Raporu İndir
              </h3>
              <span className="text-[11px] text-slate-400">
                CLIMED Çok Disiplinli Epidemiyolojik Çıktı Motoru
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Context Summary */}
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs space-y-1.5">
          <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
            <span className="font-semibold flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              Bölge & İl:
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
            <span>Kongre: International British Congress</span>
          </div>
        </div>

        {/* Format Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Dışa Aktarma Formatı:
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[
              { id: 'pdf', label: 'PDF Rapor', icon: FileText },
              { id: 'docx', label: 'DOCX / Word', icon: FileText },
              { id: 'csv', label: 'CSV Tablo', icon: FileSpreadsheet },
              { id: 'bibtex', label: 'BibTeX', icon: GraduationCap }
            ].map(fmt => (
              <button
                key={fmt.id}
                onClick={() => setExportFormat(fmt.id as any)}
                className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition ${
                  exportFormat === fmt.id
                    ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-500 text-teal-800 dark:text-teal-300 shadow-xs'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <fmt.icon className="w-4 h-4" />
                <span>{fmt.label}</span>
              </button>
            ))}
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
              <span>Rapor Hazırlanıyor ve İndiriliyor...</span>
            ) : exportSuccess ? (
              <>
                <Check className="w-4 h-4" />
                <span>Rapor Başarıyla İndirildi</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>{exportFormat.toUpperCase()} Raporunu Şimdi Üret ve İndir</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
