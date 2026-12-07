import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import {
  SCIENTIFIC_KNOWLEDGE_TOPICS,
  TURKEY_REGION_PROFILES,
  UK_NATION_PROFILES,
  KNOWLEDGE_DOMAIN_STATS,
  getKnowledgeTopicById,
  getRegionProfileByNameOrId
} from '../../data/scientificKnowledgeBase';
import { KnowledgeTopic, TurkeyRegionProfile } from '../../types';
import {
  BookOpen,
  Search,
  Flame,
  Wind,
  Layers,
  Heart,
  Apple,
  MapPin,
  ExternalLink,
  ChevronRight,
  Info,
  Activity,
  GraduationCap,
  Globe2,
  Sparkles,
  Microscope,
  AlertTriangle,
  ArrowUpRight,
  Maximize2
} from 'lucide-react';

export const ScientificKnowledgeHubPage: React.FC = () => {
  const {
    openKnowledgeTopic,
    focusedRegionProfileId,
    setFocusedRegionProfileId,
    askAiTopic,
    setActiveTab,
    setSelectedCountry,
    setSelectedRegion
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<KnowledgeTopic | null>(SCIENTIFIC_KNOWLEDGE_TOPICS[0]);
  const [selectedTrRegionId, setSelectedTrRegionId] = useState<string>(TURKEY_REGION_PROFILES[0]?.id || 'marmara');
  const [selectedUkNationId, setSelectedUkNationId] = useState<string>(UK_NATION_PROFILES[0]?.id || 'uk-england');
  const [activeViewMode, setActiveViewMode] = useState<'topics' | 'tr_regions' | 'uk_nations'>('topics');

  // Synchronize if user navigated here from a region badge elsewhere in the app
  useEffect(() => {
    if (!focusedRegionProfileId) return;
    const matched = getRegionProfileByNameOrId(focusedRegionProfileId);
    if (matched) {
      if (matched.countryCode && matched.countryCode.startsWith('GB')) {
        setActiveViewMode('uk_nations');
        setSelectedUkNationId(matched.id);
      } else {
        setActiveViewMode('tr_regions');
        setSelectedTrRegionId(matched.id);
      }
    }
    setFocusedRegionProfileId(null);
  }, [focusedRegionProfileId, setFocusedRegionProfileId]);

  const categories = [
    { id: 'all', label: `Tüm Kayıtlar (${KNOWLEDGE_DOMAIN_STATS.totalTopics})`, icon: BookOpen },
    { id: 'climate', label: `İklim & Sağlık (${KNOWLEDGE_DOMAIN_STATS.climate})`, icon: Flame },
    { id: 'air_pollution', label: `Hava Kirliliği (${KNOWLEDGE_DOMAIN_STATS.air_pollution})`, icon: Wind },
    { id: 'toxicology', label: `Su & Toksikoloji (${KNOWLEDGE_DOMAIN_STATS.toxicology})`, icon: Layers },
    { id: 'nutrition', label: `Beslenme (${KNOWLEDGE_DOMAIN_STATS.nutrition})`, icon: Apple },
    { id: 'disease_epidemiology', label: `Hastalık Epidemiyolojisi (${KNOWLEDGE_DOMAIN_STATS.disease_epidemiology})`, icon: Heart }
  ];

  const filteredTopics = useMemo(() => {
    const q = searchTerm.toLocaleLowerCase('tr-TR').trim();
    return SCIENTIFIC_KNOWLEDGE_TOPICS.filter((t) => {
      const matchCat = activeCategory === 'all' || t.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        t.title.toLocaleLowerCase('tr-TR').includes(q) ||
        t.titleEn.toLowerCase().includes(q) ||
        t.definition.toLocaleLowerCase('tr-TR').includes(q) ||
        t.exposurePathway.toLocaleLowerCase('tr-TR').includes(q) ||
        t.healthOutcomes.some((h) => h.toLocaleLowerCase('tr-TR').includes(q)) ||
        t.environmentalDeterminants.some((e) => e.toLocaleLowerCase('tr-TR').includes(q)) ||
        t.relevantIndicators.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchTerm]);

  useEffect(() => {
    if (filteredTopics.length > 0 && (!selectedTopic || !filteredTopics.some((t) => t.id === selectedTopic.id))) {
      setSelectedTopic(filteredTopics[0]);
    }
  }, [filteredTopics, selectedTopic]);

  const activeRegionProfile: TurkeyRegionProfile =
    activeViewMode === 'uk_nations'
      ? UK_NATION_PROFILES.find((r) => r.id === selectedUkNationId) || UK_NATION_PROFILES[0]
      : TURKEY_REGION_PROFILES.find((r) => r.id === selectedTrRegionId) || TURKEY_REGION_PROFILES[0];

  const handleOpenRegionOnMap = (profile: TurkeyRegionProfile) => {
    if (profile.countryCode && profile.countryCode.startsWith('GB')) {
      setSelectedCountry(profile.countryCode);
    } else {
      setSelectedCountry('TR');
      if (profile.regionFilterValue) setSelectedRegion(profile.regionFilterValue);
    }
    setActiveTab('map');
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <DemoBadge variant="banner" />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-teal-600" />
              CLIMED Uluslararası Bilimsel Bilgi Tabanı
            </h1>
            <DemoBadge variant="compact" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">
            Türkiye (7 Coğrafi Bölge) ve Birleşik Krallık (4 Kurucu Ülke) karşılaştırmalı iklim, hava kirliliği, su/toksikoloji,
            beslenme ve bölgesel hastalık epidemiyolojisi kayıtları ({KNOWLEDGE_DOMAIN_STATS.totalTopics} yapılandırılmış bilimsel dosya).
          </p>
        </div>

        {/* 3-Mode View Switcher */}
        <div className="flex flex-wrap p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold self-start lg:self-auto">
          <button
            onClick={() => setActiveViewMode('topics')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeViewMode === 'topics'
                ? 'bg-teal-600 text-white shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Bilimsel Kayıtlar ({KNOWLEDGE_DOMAIN_STATS.totalTopics})
          </button>
          <button
            onClick={() => setActiveViewMode('tr_regions')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
              activeViewMode === 'tr_regions'
                ? 'bg-teal-600 text-white shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            Türkiye 7 Bölge
          </button>
          <button
            onClick={() => setActiveViewMode('uk_nations')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
              activeViewMode === 'uk_nations'
                ? 'bg-teal-600 text-white shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            Birleşik Krallık 4 Ülke
          </button>
        </div>
      </div>

      {activeViewMode === 'topics' ? (
        /* ==================================================== */
        /* STRUCTURED 5-DOMAIN KNOWLEDGE BASE VIEW              */
        /* ==================================================== */
        <div className="space-y-5">
          {/* Category Filter Bar & Search */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Konu, biyobelirteç (Cd, Pb, PFAS, mikroplastik, PM2.5, UTCI, UPF, KBH) veya hastalık ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Master-Detail Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left List */}
            <div className="lg:col-span-5 space-y-2.5 max-h-[820px] overflow-y-auto pr-1">
              {filteredTopics.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                  Aramanızla eşleşen bilimsel kayıt bulunamadı.
                </div>
              ) : (
                filteredTopics.map((topic) => {
                  const isSelected = selectedTopic?.id === topic.id;
                  return (
                    <div
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-teal-50/80 dark:bg-teal-950/40 border-teal-500 shadow-sm'
                          : 'bg-white dark:bg-[#17263D] border-slate-200/80 dark:border-slate-800 hover:border-teal-500/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase font-bold text-teal-600 dark:text-teal-400 block">
                            {topic.category.replace('_', ' ')}
                          </span>
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                            {topic.title}
                          </h3>
                          <span className="text-[11px] text-slate-400 block">
                            {topic.titleEn}
                          </span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isSelected ? 'rotate-90 text-teal-600' : 'text-slate-300'
                          }`}
                        />
                      </div>

                      <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                        {topic.definition}
                      </p>

                      <div className="flex flex-wrap gap-1 mt-2.5">
                        {topic.relevantIndicators.slice(0, 4).map((ind, i) => (
                          <span
                            key={i}
                            className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-300"
                          >
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Full 12-Field Scientific Dossier */}
            <div className="lg:col-span-7">
              {selectedTopic ? (
                <div className="p-6 rounded-3xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-md space-y-5">
                  {/* Header + Cross-App Actions */}
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[10px] font-bold uppercase font-mono">
                          {selectedTopic.category.replace('_', ' ')}
                        </span>
                        {selectedTopic.measurementUnits.slice(0, 2).map((u, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-mono"
                          >
                            {u}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight">
                        {selectedTopic.title}
                      </h2>
                      <span className="text-xs text-slate-400 block mt-0.5">{selectedTopic.titleEn}</span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        onClick={() => openKnowledgeTopic(selectedTopic.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-500 transition cursor-pointer"
                        title="Tam Ekran Bilimsel Dosya"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Dosya</span>
                      </button>
                      <button
                        onClick={() =>
                          askAiTopic(
                            `${selectedTopic.title} (${selectedTopic.titleEn}) hakkında Türkiye ve Birleşik Krallık karşılaştırmalı bilimsel analiz yap.`
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>AI Analiz</span>
                      </button>
                    </div>
                  </div>

                  {/* 1. Definition & Exposure Pathway */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                      <h4 className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5 text-teal-600" />
                        Bilimsel Tanım
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {selectedTopic.definition}
                      </p>
                    </div>
                    <div className="space-y-1.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                      <h4 className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                        Maruziyet Yolu (Exposure Pathway)
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {selectedTopic.exposurePathway}
                      </p>
                    </div>
                  </div>

                  {/* 2. Biological / Environmental Mechanism */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-rose-500" />
                      Biyolojik ve Çevresel Etki Mekanizması
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-rose-50/40 dark:bg-rose-950/20 p-3.5 rounded-xl border border-rose-200/50 dark:border-rose-900/30">
                      {selectedTopic.biologicalMechanism}
                    </p>
                  </div>

                  {/* 3. Indicator Definitions Table (Averaging Period + Units + Threshold) */}
                  {selectedTopic.indicatorDefinitions && selectedTopic.indicatorDefinitions.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                        Gösterge Tanımları, Ortalama Süreleri & Kılavuz Eşikleri
                      </h4>
                      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/80">
                        <table className="w-full text-left border-collapse text-[11.5px]">
                          <thead>
                            <tr className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-700">
                              <th className="py-2 px-3">Gösterge</th>
                              <th className="py-2 px-3">Birim / Süre</th>
                              <th className="py-2 px-3">Kılavuz Eşiği</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {selectedTopic.indicatorDefinitions.map((ind, idx) => (
                              <tr key={idx} className="align-top">
                                <td className="py-2 px-3">
                                  <div className="font-bold text-slate-800 dark:text-slate-100">{ind.name}</div>
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{ind.definition}</div>
                                </td>
                                <td className="py-2 px-3 font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                                  <div>{ind.unit}</div>
                                  {ind.averagingPeriod && (
                                    <div className="text-[10px] text-slate-400">{ind.averagingPeriod}</div>
                                  )}
                                </td>
                                <td className="py-2 px-3 font-mono tabular-nums text-teal-700 dark:text-teal-300">
                                  {ind.guidelineThreshold || '—'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* 4A. Toxicology Matrix */}
                  {selectedTopic.biomarkers && (
                    <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-900/50 space-y-2.5 text-xs">
                      <div className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                        <Microscope className="w-4 h-4 text-indigo-600" />
                        Çevresel Analiz vs. İnsan Biyomonitörizasyonu (Hedef Organlar & Biyobelirteçler)
                      </div>
                      {selectedTopic.targetOrgans && (
                        <div className="flex flex-wrap gap-1.5">
                          {selectedTopic.targetOrgans.map((org, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-[11px] font-medium text-indigo-800 dark:text-indigo-200"
                            >
                              {org}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">Çevresel Matris</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.biomarkers.environmentalMatrix}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">İnsan Biyomonitörizasyonu</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.biomarkers.humanBiomonitoring}</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-indigo-900/85 dark:text-indigo-200/85 font-medium">
                        {selectedTopic.biomarkers.distinctionNote}
                      </p>
                    </div>
                  )}

                  {/* 4B. Nutrition 4-Tier Data Source Distinction */}
                  {selectedTopic.dataSourceDistinction && (
                    <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 space-y-2.5 text-xs">
                      <div className="font-bold text-emerald-900 dark:text-emerald-200">
                        Beslenme Veri Kaynağı Ayrımı (Anket · Gıda Arzı · Hane Harcaması · Bireysel Ölçüm)
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold block mb-0.5">Diyet Anketleri</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.dataSourceDistinction.dietarySurveys}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold block mb-0.5">Ulusal Gıda Arzı</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.dataSourceDistinction.nationalFoodSupply}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold block mb-0.5">Hane Harcaması</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.dataSourceDistinction.householdExpenditure}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold block mb-0.5">Bireysel Ölçüm / Biyobelirteç</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.dataSourceDistinction.individualMeasurements}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 4C. Disease Epidemiology 5-Metric Distinction */}
                  {selectedTopic.epidemiologicalMetricDistinction && (
                    <div className="p-4 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 space-y-2.5 text-xs">
                      <div className="font-bold text-rose-900 dark:text-rose-200">
                        Epidemiyolojik Ölçüt Ayrımı (İnsidans · Prevalans · Mortalite · Hastane Yatışı · Ölüm Nedeni Payı)
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold block mb-0.5">İnsidans</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.epidemiologicalMetricDistinction.incidence}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold block mb-0.5">Prevalans</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.epidemiologicalMetricDistinction.prevalence}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold block mb-0.5">Mortalite (ASMR)</span>
                          <span className="text-slate-600 dark:text-slate-300">{selectedTopic.epidemiologicalMetricDistinction.mortality}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                          <span className="font-bold block mb-0.5">Hastane Yatışı & Ölüm Payı</span>
                          <span className="text-slate-600 dark:text-slate-300">
                            {selectedTopic.epidemiologicalMetricDistinction.hospitalAdmissions} — {selectedTopic.epidemiologicalMetricDistinction.causeOfDeathProportion}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 5. Determinants & Health Outcomes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                        Çevresel Belirleyiciler
                      </span>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                        {selectedTopic.environmentalDeterminants.map((det, idx) => (
                          <li key={idx}>{det}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                        İlişkili Sağlık Sonuçları
                      </span>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                        {selectedTopic.healthOutcomes.map((out, idx) => (
                          <li key={idx}>{out}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* 6. Vulnerable Groups & Geographic Relevance + Clickable Regions */}
                  <div className="p-3.5 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-800/40 text-xs space-y-2.5">
                    <div>
                      <strong className="text-amber-900 dark:text-amber-200 block mb-0.5">
                        Kırılgan Nüfus Grupları:
                      </strong>
                      <p className="text-slate-600 dark:text-slate-300">{selectedTopic.vulnerableGroups.join(' • ')}</p>
                    </div>
                    <div className="pt-2 border-t border-amber-200/50 dark:border-amber-800/40 space-y-2">
                      <strong className="text-amber-900 dark:text-amber-200 block">
                        Coğrafi İlişki (Türkiye & Birleşik Krallık):
                      </strong>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {selectedTopic.geographicRelevance}
                      </p>
                      {selectedTopic.relatedRegions && selectedTopic.relatedRegions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {selectedTopic.relatedRegions.map((regId) => {
                            const reg = getRegionProfileByNameOrId(regId);
                            if (!reg) return null;
                            return (
                              <button
                                key={regId}
                                onClick={() => {
                                  if (reg.countryCode && reg.countryCode.startsWith('GB')) {
                                    setActiveViewMode('uk_nations');
                                    setSelectedUkNationId(reg.id);
                                  } else {
                                    setActiveViewMode('tr_regions');
                                    setSelectedTrRegionId(reg.id);
                                  }
                                }}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-amber-300/70 dark:border-amber-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 transition cursor-pointer"
                              >
                                <MapPin className="w-3 h-3 text-teal-600" />
                                {reg.name}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 7. Related Topics */}
                  {selectedTopic.relatedTopics && selectedTopic.relatedTopics.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-slate-500 uppercase mr-1">Bağlantılı Kayıtlar:</span>
                      {selectedTopic.relatedTopics.map((relId) => {
                        const rel = getKnowledgeTopicById(relId);
                        if (!rel) return null;
                        return (
                          <button
                            key={relId}
                            onClick={() => setSelectedTopic(rel)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/50 text-xs font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer"
                          >
                            <span>{rel.title}</span>
                            <ArrowUpRight className="w-3 h-3 text-teal-600" />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* 8. Verified References + Limitations */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      Doğrulanmış Literatür Kaynakları (DOI / PMID)
                    </span>
                    {selectedTopic.structuredReferences && selectedTopic.structuredReferences.length > 0 ? (
                      <ul className="space-y-1.5 text-[11.5px]">
                        {selectedTopic.structuredReferences.map((ref, idx) => (
                          <li key={idx} className="flex flex-wrap items-center justify-between gap-2 text-slate-700 dark:text-slate-300">
                            <span>{ref.citation}</span>
                            <span className="flex items-center gap-2 font-mono text-[11px]">
                              {ref.doi && (
                                <a
                                  href={`https://doi.org/${ref.doi}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-0.5"
                                >
                                  DOI:{ref.doi}
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              {ref.pmid && (
                                <a
                                  href={`https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-0.5"
                                >
                                  PMID:{ref.pmid}
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ul className="space-y-1 text-[11.5px] text-teal-700 dark:text-teal-300 font-mono">
                        {selectedTopic.scientificReferences.map((ref, idx) => (
                          <li key={idx}>• {ref}</li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700 flex items-start gap-2 text-[11.5px] text-slate-600 dark:text-slate-300">
                      <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-800 dark:text-slate-200">Kanıt Sınırlılığı: </strong>
                        {selectedTopic.studyLimitations}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center bg-white dark:bg-[#17263D] rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400">
                  İncelemek için sol listeden bir bilimsel kayıt seçiniz.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ==================================================== */
        /* TURKEY 7 REGIONS OR UK 4 NATIONS PROFILES VIEW       */
        /* ==================================================== */
        <div className="space-y-6">
          {/* Region / Nation Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(activeViewMode === 'uk_nations' ? UK_NATION_PROFILES : TURKEY_REGION_PROFILES).map((reg) => {
              const isSelected = activeRegionProfile.id === reg.id;
              return (
                <button
                  key={reg.id}
                  onClick={() =>
                    activeViewMode === 'uk_nations'
                      ? setSelectedUkNationId(reg.id)
                      : setSelectedTrRegionId(reg.id)
                  }
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    isSelected
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {reg.name} ({reg.provincesCount} {activeViewMode === 'uk_nations' ? 'Bölge' : 'İl'})
                </button>
              );
            })}
          </div>

          {/* Regional Profile Dossier */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-teal-600 dark:text-teal-400 uppercase">
                  {activeViewMode === 'uk_nations'
                    ? 'Birleşik Krallık Kurucu Ülke Epidemiyolojik Profili'
                    : 'Türkiye Coğrafi Bölge Çevresel Sağlık Profili'}
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                  {activeRegionProfile.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Kapsam: <strong className="text-slate-700 dark:text-slate-200">{activeRegionProfile.provinces.join(', ')}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleOpenRegionOnMap(activeRegionProfile)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-500 transition cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-teal-600" />
                  Haritada Aç
                </button>
                <button
                  onClick={() =>
                    askAiTopic(
                      `${activeRegionProfile.name} (${activeRegionProfile.nameEn}) için iklim riskleri, çevresel maruziyetler, bölgesel hastalık yükü ve Türkiye-Birleşik Krallık karşılaştırmasını özetle.`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  CLIMED AI ile Analiz Et
                </button>
              </div>
            </div>

            {/* Summary KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {Object.entries(activeRegionProfile.keyIndicatorsSummary).map(([key, val]) => (
                <div
                  key={key}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60"
                >
                  <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block font-semibold">{key}</span>
                  <strong className="text-sm font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-0.5 block">
                    {val}
                  </strong>
                </div>
              ))}
            </div>

            {/* Climate & Environmental Pressures */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2 p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200/50 dark:border-teal-800/40">
                <h4 className="text-xs font-bold text-teal-900 dark:text-teal-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-teal-600" />
                  İklim & Biyoklimatoloji Karakteristiği
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeRegionProfile.climateCharacteristics}
                </p>
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-teal-600" />
                  Başlıca Çevresel Baskılar & Emisyon Odakları
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {activeRegionProfile.environmentalPressures.map((press, idx) => (
                    <li key={idx}>{press}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Health Concerns & Socioeconomic/Occupational Inequality */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2 p-4 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/40">
                <h4 className="text-xs font-bold text-rose-900 dark:text-rose-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-600" />
                  Öne Çıkan Halk Sağlığı Sorunları & Hastalık Yükü
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {activeRegionProfile.majorHealthConcerns.map((conc, idx) => (
                    <li key={idx}>{conc}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-indigo-600" />
                  Sosyoekonomik Bağlam, Mesleki Riskler & Eşitsizlikler
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeRegionProfile.socioeconomicContext}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-800 dark:text-slate-200">Mesleki & Çevresel Eşitsizlik: </strong>
                  {activeRegionProfile.occupationalAndInequalityNotes}
                </p>
                <div className="text-xs text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-700 dark:text-slate-300">Kırılgan Gruplar:</strong>{' '}
                  {activeRegionProfile.vulnerableGroups.join(' • ')}
                </div>
              </div>
            </div>

            {/* TR-UK Comparative Note */}
            <div className="p-4 rounded-2xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-900/50 text-xs space-y-1">
              <div className="font-bold text-sky-900 dark:text-sky-200 flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-sky-600" />
                Türkiye – Birleşik Krallık Uluslararası Karşılaştırmalı Bağlam
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeRegionProfile.ukComparativeNote}
              </p>
            </div>

            {/* Interconnected Scientific Knowledge Dossiers for this Region */}
            {activeRegionProfile.relatedTopicIds.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Bu Bölgeyle Bağlantılı Bilimsel Bilgi Kayıtları (Tıklayarak Dosyayı Açın)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {activeRegionProfile.relatedTopicIds.map((tid) => {
                    const topic = getKnowledgeTopicById(tid);
                    if (!topic) return null;
                    return (
                      <button
                        key={tid}
                        onClick={() => openKnowledgeTopic(topic.id)}
                        className="p-3 rounded-xl bg-slate-50 hover:bg-teal-50/70 dark:bg-slate-800/60 dark:hover:bg-teal-950/40 border border-slate-200/80 dark:border-slate-700 hover:border-teal-500 text-left transition flex items-start justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-mono uppercase text-teal-600 dark:text-teal-400 block">
                            {topic.category.replace('_', ' ')}
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2 mt-0.5 block">
                            {topic.title}
                          </span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Scientific Synthesis */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-1.5">
              <div className="flex items-center gap-1.5 text-teal-400 font-bold text-xs">
                <GraduationCap className="w-4 h-4" />
                <span>CLIMED Araştırma Grubu Bölgesel Sentezi:</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeRegionProfile.scientificSummary}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
