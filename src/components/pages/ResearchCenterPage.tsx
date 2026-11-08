import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { researchDatasets } from '../../data/researchDatasets';
import { DatasetItem } from '../../types';
import { TrendChart } from '../common/Charts';
import { ReportExportModal } from '../common/ReportExportModal';
import {
  FlaskConical,
  GraduationCap,
  Users,
  Database,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Play,
  Download,
  FileSpreadsheet,
  Layers,
  Calendar,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Sliders,
  ChevronRight
} from 'lucide-react';

export const ResearchCenterPage: React.FC = () => {
  const { role, allProvincesList } = useApp();

  const [selectedDatasetId, setSelectedDatasetId] = useState<string>(researchDatasets[0].id);
  const [geoLevel, setGeoLevel] = useState<'province' | 'district' | 'basin' | 'grid'>('province');
  const [selectedYear, setSelectedYear] = useState<string>('2024');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisCompleted, setAnalysisCompleted] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [researchNotes, setResearchNotes] = useState(
    'Not: Doğu ve Güneydoğu Anadolu illerinde PM2.5 sensör eksiklikleri model tabanlı imputasyonla tamamlanmaktadır. 2026 yılı saha numuneleri Prof. Dr. Vugar Ali TÜRKSOY gözetiminde doğrulanacaktır.'
  );

  const selectedDataset = researchDatasets.find((d) => d.id === selectedDatasetId) || researchDatasets[0];

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisCompleted(false);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisCompleted(true);
    }, 1200);
  };

  const simulatedAnalysisTrend = [
    { label: 'Q1', value: 34.2 },
    { label: 'Q2', value: 28.5 },
    { label: 'Q3', value: 41.8 },
    { label: 'Q4', value: 38.6 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <FlaskConical className="w-6 h-6 text-teal-600" />
              CLIMED Araştırma ve Bilimsel Analitik Merkezi
            </h1>
            <DemoBadge variant="compact" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Yetkili araştırmacılar ve veri bilimciler için çok merkezli çevresel epidemiyoloji analitik ortamı.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="text-xs px-3 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60 font-semibold font-mono">
            ROL: {role.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Academic Project Team Credentials Card */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-slate-950 text-white p-6 rounded-3xl border border-teal-800/50 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-teal-300" />
              <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                Akademik Proje Yürütücüleri
              </span>
            </div>
            <h2 className="text-xl font-black">
              Proje Danışmanı: Prof. Dr. Vugar Ali TÜRKSOY
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Users className="w-4 h-4 text-teal-400" />
              <span>
                <strong>Araştırma Ekibi:</strong> Şehmus AYKUT, Fatma Nur AYKUT, Muhammet DOĞAN
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
              <span className="text-[10px] text-slate-300 block">Kapsam</span>
              <strong className="text-teal-300">81 İl & Alt Havzalar</strong>
            </div>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
              <span className="text-[10px] text-slate-300 block">Kayıtlı Veri Seti</span>
              <strong className="text-teal-300">6 Entegre Veri Tabanı</strong>
            </div>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
              <span className="text-[10px] text-slate-300 block">Analiz Durumu</span>
              <strong className="text-emerald-300">Doğrulanmış Prototip</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Step Interactive Research Workflow Engine */}
      <div className="bg-white dark:bg-[#17263D] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-teal-600" />
              İnteraktif Araştırma ve Modelleme İş Akışı
            </h3>
            <p className="text-xs text-slate-400">
              Veri seti seçimi, kalite incelemesi, coğrafi düzey filtresi ve analitik simülasyon
            </p>
          </div>
          <DemoBadge variant="compact" />
        </div>

        {/* Workflow Steps Indicator Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-xs font-semibold">
          {[
            '1. Veri Seti',
            '2. Kalite İncele',
            '3. Coğrafi Düzey',
            '4. Zaman Periyodu',
            '5. Analizi Çalıştır',
            '6. Grafik/Harita',
            '7. Rapor Çıkar'
          ].map((st, i) => (
            <div
              key={i}
              className={`p-2 rounded-xl border text-[11px] font-mono ${
                i < 4 || analysisCompleted
                  ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-500/50 text-teal-800 dark:text-teal-300'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-400'
              }`}
            >
              {st}
            </div>
          ))}
        </div>

        {/* Controls Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          {/* Step 1: Dataset Select */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              1. Veri Seti Seçimi:
            </label>
            <select
              value={selectedDatasetId}
              onChange={(e) => setSelectedDatasetId(e.target.value)}
              className="w-full text-xs font-semibold p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              {researchDatasets.map((ds) => (
                <option key={ds.id} value={ds.id}>{ds.name}</option>
              ))}
            </select>
          </div>

          {/* Step 3: Geographic Level */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              2. Coğrafi Çözünürlük:
            </label>
            <select
              value={geoLevel}
              onChange={(e) => setGeoLevel(e.target.value as any)}
              className="w-full text-xs font-semibold p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              <option value="province">İl Düzeyi (81 İl)</option>
              <option value="district">İlçe Düzeyi (Sensörlü İlçeler)</option>
              <option value="basin">Su Havzası (25 Havza)</option>
              <option value="grid">0.1° ERA5 Grid (~9 km)</option>
            </select>
          </div>

          {/* Step 4: Time Period */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              3. Zaman Periyodu:
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full text-xs font-semibold p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              <option value="2026">2026 (Son Çeyrek)</option>
              <option value="2025">2025 (Yıllık)</option>
              <option value="2024">2024 (Akademik Yıl)</option>
              <option value="2020-2024">2020-2024 (5 Yıllık Trend)</option>
            </select>
          </div>

          {/* Step 5: Run Button */}
          <div className="flex flex-col justify-end">
            <button
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
              className="w-full py-2.5 px-4 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-xs"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Modelleniyor...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Analizi Çalıştır</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Selected Dataset Quality & Metadata Panel (Phase 3 Provenance) */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-3 text-xs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <span className="text-slate-400 block text-[10.5px]">Kaynak Kurum</span>
              <strong className="text-slate-800 dark:text-slate-200">{selectedDataset.sourceOrg}</strong>
              <span className="text-[10px] text-teal-600 dark:text-teal-400 block font-mono">[{selectedDataset.countryScope}]</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10.5px]">Veri Tipi & Çözünürlük</span>
              <strong className="text-slate-800 dark:text-slate-200">{selectedDataset.dataType}</strong>
              <span className="text-[10px] text-slate-500 block">{selectedDataset.spatialResolution}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10.5px]">Eksik Veri / Lisans</span>
              <strong className={`${selectedDataset.missingDataPercent > 15 ? 'text-amber-500' : 'text-emerald-500'}`}>
                %{selectedDataset.missingDataPercent} Eksik Veri
              </strong>
              <span className="text-[10px] text-slate-500 block truncate">{selectedDataset.license}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10.5px]">Resmî Portal / Endpoint</span>
              <a
                href={selectedDataset.endpointUrl}
                target="_blank"
                rel="noreferrer"
                className="text-teal-600 dark:text-teal-400 hover:underline font-bold text-[11px] block truncate"
              >
                {selectedDataset.endpointUrl} ↗
              </a>
              <span className="text-[10px] text-slate-400 block">Güncelleme: {selectedDataset.lastUpdated}</span>
            </div>
          </div>

          {selectedDataset.aggregationMethodology && (
            <div className="p-2.5 rounded-xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/50 dark:border-teal-800/40 text-[11px] text-teal-900 dark:text-teal-200">
              <strong>Mekansal Agregasyon Metodolojisi:</strong> {selectedDataset.aggregationMethodology}
            </div>
          )}

          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            <strong>Doğrulama Notu:</strong> {selectedDataset.provenanceNotes}
          </div>
        </div>

        {/* Analysis Output Section (when executed) */}
        {analysisCompleted && (
          <div className="p-5 rounded-2xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-300 dark:border-teal-800 space-y-4 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-teal-200/60 dark:border-teal-800/60">
              <span className="font-bold text-sm text-teal-900 dark:text-teal-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Simülasyon Analiz Çıktısı ({selectedDataset.name} - {selectedYear})
              </span>
              <DemoBadge variant="compact" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <TrendChart
                  data={simulatedAnalysisTrend}
                  color="#0D9488"
                  unit="Puan / İndeks"
                  height={150}
                  label="Dönemsel Epidemiyolojik Maruziyet Endeksi"
                />
              </div>

              <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-teal-200/50 dark:border-teal-800/50 text-xs space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Özet İstatistiği</span>
                  <div className="text-lg font-black text-slate-900 dark:text-white mt-1">
                    R² = 0.68 (p &lt; 0.01)
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Ortam kirliliği ile kardiyovasküler poliklinik başvuruları arasında pozitif yönlü anlamlı ilişki saptandı (Gösterim çıktısı).
                  </p>
                </div>

                <button
                  onClick={() => setIsExportModalOpen(true)}
                  className="w-full py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Bilimsel Raporu İndir (PDF/DOCX/CSV)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Research Notes & Bibliography Manager */}
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Araştırma Grubu Notları & Metodoloji Kayıtları:
          </label>
          <textarea
            rows={3}
            value={researchNotes}
            onChange={(e) => setResearchNotes(e.target.value)}
            className="w-full text-xs p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
          />
        </div>
      </div>

      {/* Structured Report Export Modal */}
      <ReportExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        reportContext={{
          title: `CLIMED ${selectedDataset.name} Epidemiyolojik Analizi`,
          datasetName: selectedDataset.name,
          geoLevel: geoLevel,
          year: selectedYear,
          statsSummary: 'R² = 0.68 (p < 0.01)'
        }}
      />
    </div>
  );
};

