import React, { useEffect } from 'react';
import {
  X,
  BookOpen,
  Activity,
  ShieldAlert,
  Globe2,
  MapPin,
  Sparkles,
  ExternalLink,
  FlaskConical,
  Apple,
  HeartPulse,
  Thermometer,
  Wind,
  AlertTriangle,
  ArrowUpRight,
  Microscope
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getKnowledgeTopicById,
  getRegionProfileByNameOrId
} from '../../data/scientificKnowledgeBase';
import { KnowledgeTopic } from '../../types';

const CATEGORY_META: Record<
  KnowledgeTopic['category'],
  { label: string; labelEn: string; accent: string; icon: React.ComponentType<{ className?: string }> }
> = {
  climate: {
    label: 'İklim ve Sağlık',
    labelEn: 'Climate & Health',
    accent: 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/60',
    icon: Thermometer
  },
  air_pollution: {
    label: 'Hava Kirliliği',
    labelEn: 'Air Pollution',
    accent: 'text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800/60',
    icon: Wind
  },
  toxicology: {
    label: 'Su & Çevresel Toksikoloji',
    labelEn: 'Water & Toxicology',
    accent: 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800/60',
    icon: FlaskConical
  },
  nutrition: {
    label: 'Beslenme ve Metabolik Sağlık',
    labelEn: 'Nutrition & Metabolic Health',
    accent: 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60',
    icon: Apple
  },
  disease_epidemiology: {
    label: 'Bölgesel Hastalık Epidemiyolojisi',
    labelEn: 'Disease Epidemiology',
    accent: 'text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60',
    icon: HeartPulse
  },
  spatial_epidemiology: {
    label: 'Mekânsal Epidemiyoloji',
    labelEn: 'Spatial Epidemiology',
    accent: 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800/60',
    icon: Globe2
  }
};

export const KnowledgeRecordModal: React.FC = () => {
  const {
    activeKnowledgeTopicId,
    closeKnowledgeTopic,
    openKnowledgeTopic,
    openRegionProfile,
    askAiTopic,
    setActiveTab,
    setAnalysisSubTab,
    setSelectedCountry,
    setSelectedRegion
  } = useApp();

  const topic = activeKnowledgeTopicId ? getKnowledgeTopicById(activeKnowledgeTopicId) : undefined;

  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeKnowledgeTopic();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, closeKnowledgeTopic]);

  if (!topic) return null;

  const meta = CATEGORY_META[topic.category] || CATEGORY_META.spatial_epidemiology;
  const CategoryIcon = meta.icon;

  const handleOpenInMap = (regionId?: string) => {
    if (regionId) {
      const reg = getRegionProfileByNameOrId(regionId);
      if (reg) {
        if (reg.countryCode && reg.countryCode.startsWith('GB')) {
          setSelectedCountry(reg.countryCode);
        } else {
          setSelectedCountry('TR');
          if (reg.regionFilterValue) setSelectedRegion(reg.regionFilterValue);
        }
      }
    }
    closeKnowledgeTopic();
    setActiveTab('map');
  };

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-end bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kb-modal-title"
      onClick={closeKnowledgeTopic}
    >
      <div
        className="relative w-full max-w-4xl h-full bg-white dark:bg-[#0D1726] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Bar */}
        <div className="px-5 sm:px-7 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#101C2E]/95 flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${meta.accent}`}>
                <CategoryIcon className="w-3.5 h-3.5" />
                {meta.label}
              </span>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                ID: {topic.id}
              </span>
              {topic.measurementUnits.length > 0 && (
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  • Birimler: {topic.measurementUnits.slice(0, 3).join(', ')}
                </span>
              )}
            </div>
            <h2
              id="kb-modal-title"
              className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug"
            >
              {topic.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {topic.titleEn}
            </p>
          </div>
          <button
            onClick={closeKnowledgeTopic}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex-shrink-0"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Scientific Dossier Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
          {/* Quick Action Ribbon */}
          <div className="flex flex-wrap items-center gap-2.5 pb-4 border-b border-slate-200/80 dark:border-slate-800">
            <button
              onClick={() =>
                askAiTopic(
                  `${topic.title} (${topic.titleEn}) konusunu Türkiye ve Birleşik Krallık karşılaştırmalı çevresel epidemiyoloji, maruziyet yolu, gösterge eşikleri ve kırılgan gruplar açısından bilimsel olarak özetle.`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              CLIMED AI ile Analiz Et
            </button>
            <button
              onClick={() => {
                closeKnowledgeTopic();
                setActiveTab('analysis');
                setAnalysisSubTab('knowledge_base');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-500 text-xs font-semibold transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Bilimsel Bilgi Merkezi
            </button>
            <button
              onClick={() => handleOpenInMap(topic.relatedRegions?.[0])}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-teal-500 text-xs font-semibold transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5" />
              Haritada İncele
            </button>
          </div>

          {/* 1. Definition & Exposure Pathway */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Bilimsel Tanım
              </h3>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {topic.definition}
              </p>
            </section>
            <section className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Maruziyet Yolu (Exposure Pathway)
              </h3>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {topic.exposurePathway}
              </p>
            </section>
          </div>

          {/* 2. Biological / Environmental Mechanism */}
          <section className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-2 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Biyolojik ve Çevresel Mekanizma
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {topic.biologicalMechanism}
            </p>
          </section>

          {/* 3. Indicator Definitions & Guideline Thresholds (with Averaging Period & Units) */}
          {topic.indicatorDefinitions && topic.indicatorDefinitions.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Gösterge Tanımları, Ölçüm Birimleri ve Kılavuz Eşikleri
                </h3>
                {topic.officialGuidelineThreshold && (
                  <span className="text-[11px] font-mono text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 px-2 py-0.5 rounded border border-teal-200 dark:border-teal-800/60">
                    {topic.officialGuidelineThreshold}
                  </span>
                )}
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
                      <th className="py-2.5 px-3 font-semibold">Gösterge</th>
                      <th className="py-2.5 px-3 font-semibold">Birim & Ort. Süresi</th>
                      <th className="py-2.5 px-3 font-semibold">Kılavuz / Eşik</th>
                      <th className="py-2.5 px-3 font-semibold">Ölçüm Temeli</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70 bg-white dark:bg-[#0D1726]">
                    {topic.indicatorDefinitions.map((ind, idx) => (
                      <tr key={idx} className="align-top">
                        <td className="py-2.5 px-3">
                          <div className="font-semibold text-slate-900 dark:text-white">{ind.name}</div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{ind.definition}</div>
                        </td>
                        <td className="py-2.5 px-3 font-mono tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
                          <div>{ind.unit}</div>
                          {ind.averagingPeriod && (
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {ind.averagingPeriod}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono tabular-nums text-teal-700 dark:text-teal-300">
                          {ind.guidelineThreshold || '—'}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">
                          {ind.measurementBasis || topic.measurementMethod || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 4A. Toxicology-Specific: Target Organs & Environmental vs. Human Biomonitoring Matrix */}
          {topic.biomarkers && (
            <section className="p-4 sm:p-5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200/80 dark:border-indigo-900/60 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 flex items-center gap-2">
                <Microscope className="w-4 h-4" />
                Toksikolojik Matris Ayrımı: Çevresel Analiz vs. İnsan Biyomonitörizasyonu
              </h3>
              {topic.targetOrgans && topic.targetOrgans.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mr-1">
                    Hedef Organlar:
                  </span>
                  {topic.targetOrgans.map((organ, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200"
                    >
                      {organ}
                    </span>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                    Çevresel Matris (İçme Suyu / Toprak / Hava)
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {topic.biomarkers.environmentalMatrix}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                    İnsan Biyomonitörizasyonu (Kan / İdrar / Serum / Doku)
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {topic.biomarkers.humanBiomonitoring}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-indigo-900/90 dark:text-indigo-200/90 font-medium leading-relaxed">
                Metodolojik Ayrım: {topic.biomarkers.distinctionNote}
              </p>
            </section>
          )}

          {/* 4B. Nutrition-Specific: 4-Tier Data Source Distinction */}
          {topic.dataSourceDistinction && (
            <section className="p-4 sm:p-5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/60 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <Apple className="w-4 h-4" />
                Beslenme Veri Kaynağı Ayrımı (4 Düzey)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">Diyet Anketleri (TBSA / NDNS)</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.dataSourceDistinction.dietarySurveys}</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">Ulusal Gıda Arzı (FAOSTAT)</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.dataSourceDistinction.nationalFoodSupply}</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">Hane Gıda Harcamaları (TÜİK / DEFRA)</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.dataSourceDistinction.householdExpenditure}</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">Bireysel Ölçümler & Biyobelirteçler</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.dataSourceDistinction.individualMeasurements}</p>
                </div>
              </div>
            </section>
          )}

          {/* 4C. Disease Epidemiology-Specific: 5-Metric Distinction */}
          {topic.epidemiologicalMetricDistinction && (
            <section className="p-4 sm:p-5 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/60 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 flex items-center gap-2">
                <HeartPulse className="w-4 h-4" />
                Epidemiyolojik Ölçüt Ayrımı (5 Temel Metrik)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">İnsidans</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.epidemiologicalMetricDistinction.incidence}</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">Prevalans</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.epidemiologicalMetricDistinction.prevalence}</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">Mortalite (ASMR)</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.epidemiologicalMetricDistinction.mortality}</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">Hastane Yatışları</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.epidemiologicalMetricDistinction.hospitalAdmissions}</p>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 sm:col-span-2">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">Ölüm Nedeni Payı (%)</div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.epidemiologicalMetricDistinction.causeOfDeathProportion}</p>
                </div>
              </div>
            </section>
          )}

          {/* 5. Determinants, Health Outcomes, Vulnerable Groups */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Çevresel Belirleyiciler
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                {topic.environmentalDeterminants.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                İlişkili Sağlık Sonuçları
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                {topic.healthOutcomes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                Kırılgan Nüfus Grupları
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                {topic.vulnerableGroups.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6. Geographic Relevance (TR + UK) & Related Regions */}
          <section className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-teal-600" />
              Coğrafi İlişki (Türkiye ve Birleşik Krallık)
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {topic.geographicRelevance}
            </p>
            {topic.relatedRegions && topic.relatedRegions.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  İlişkili Bölge Profilleri:
                </span>
                {topic.relatedRegions.map((regId) => {
                  const reg = getRegionProfileByNameOrId(regId);
                  if (!reg) return null;
                  return (
                    <button
                      key={regId}
                      onClick={() => openRegionProfile(reg.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/50 text-slate-700 dark:text-slate-200 hover:text-teal-700 dark:hover:text-teal-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                    >
                      <MapPin className="w-3 h-3" />
                      {reg.name}
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* 7. Related Scientific Topics */}
          {topic.relatedTopics && topic.relatedTopics.length > 0 && (
            <section className="space-y-2">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Bağlantılı Bilimsel Bilgi Kayıtları
              </h3>
              <div className="flex flex-wrap gap-2">
                {topic.relatedTopics.map((relId) => {
                  const relTopic = getKnowledgeTopicById(relId);
                  if (!relTopic) return null;
                  return (
                    <button
                      key={relId}
                      onClick={() => openKnowledgeTopic(relTopic.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      {relTopic.title}
                      <ArrowUpRight className="w-3.5 h-3.5 text-teal-600" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* 8. Scientific References (Verified DOI / PMID) */}
          <section className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Doğrulanmış Bilimsel Kaynaklar
            </h3>
            {topic.structuredReferences && topic.structuredReferences.length > 0 ? (
              <ul className="space-y-2">
                {topic.structuredReferences.map((ref, idx) => (
                  <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2 border-b last:border-b-0 border-slate-200/60 dark:border-slate-800/60">
                    <span>{ref.citation}</span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {ref.doi && (
                        <a
                          href={`https://doi.org/${ref.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-teal-700 dark:text-teal-400 hover:underline"
                        >
                          DOI: {ref.doi}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {ref.pmid && (
                        <a
                          href={`https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-700 dark:text-sky-400 hover:underline"
                        >
                          PMID: {ref.pmid}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                {topic.scientificReferences.map((ref, idx) => (
                  <li key={idx}>{ref}</li>
                ))}
              </ul>
            )}
          </section>

          {/* 9. Evidence Limitations */}
          <section className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/60 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Kanıt Sınırlılıkları ve Metodolojik Not
              </h4>
              <p className="text-xs text-amber-950/85 dark:text-amber-100/85 leading-relaxed">
                {topic.studyLimitations}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
