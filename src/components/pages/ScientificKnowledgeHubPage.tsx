import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { SCIENTIFIC_KNOWLEDGE_TOPICS, TURKEY_REGION_PROFILES } from '../../data/scientificKnowledgeBase';
import { KnowledgeTopic, TurkeyRegionProfile } from '../../types';
import {
  BookOpen,
  Search,
  Filter,
  Flame,
  Wind,
  Droplets,
  Layers,
  Heart,
  Apple,
  MapPin,
  ExternalLink,
  ShieldAlert,
  ChevronRight,
  Info,
  Activity,
  CheckCircle2,
  GraduationCap
} from 'lucide-react';

export const ScientificKnowledgeHubPage: React.FC = () => {
  const { selectedProvince } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<KnowledgeTopic | null>(SCIENTIFIC_KNOWLEDGE_TOPICS[0]);
  const [selectedRegionId, setSelectedRegionId] = useState<string>('all');
  const [activeViewMode, setActiveViewMode] = useState<'topics' | 'regions'>('topics');

  const categories = [
    { id: 'all', label: 'Tüm Konular', icon: BookOpen },
    { id: 'climate', label: 'İklim & Aşırı Sıcaklık', icon: Flame },
    { id: 'air_pollution', label: 'Hava Kirliliği & Gazlar', icon: Wind },
    { id: 'toxicology', label: 'Toksikoloji & Ağır Metaller', icon: Layers },
    { id: 'nutrition', label: 'Beslenme & Çevre', icon: Apple },
    { id: 'disease_epidemiology', label: 'Bölgesel Hastalıklar', icon: Heart },
  ];

  const filteredTopics = SCIENTIFIC_KNOWLEDGE_TOPICS.filter((t) => {
    const matchCat = activeCategory === 'all' || t.category === activeCategory;
    const matchSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.healthOutcomes.some(h => h.toLowerCase().includes(searchTerm.toLowerCase())) ||
      t.environmentalDeterminants.some(e => e.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchCat && matchSearch;
  });

  const selectedRegionProfile = TURKEY_REGION_PROFILES.find(r => r.id === selectedRegionId) || TURKEY_REGION_PROFILES[0];

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-teal-600" />
              Bilimsel Bilgi Tabanı & Bölgesel İklim-Sağlık Ansiklopedisi
            </h1>
            <DemoBadge variant="compact" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">
            Çevresel maruziyetler, biyolojik etki mekanizmaları, toksikoloji, beslenme ve Türkiye’nin 7 coğrafi bölgesinin epidemiyolojik profilleri.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold">
            <button
              onClick={() => setActiveViewMode('topics')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeViewMode === 'topics'
                  ? 'bg-teal-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Bilimsel Konular ({SCIENTIFIC_KNOWLEDGE_TOPICS.length})
            </button>
            <button
              onClick={() => setActiveViewMode('regions')}
              className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                activeViewMode === 'regions'
                  ? 'bg-teal-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              Türkiye 7 Coğrafi Bölge
            </button>
          </div>
        </div>
      </div>

      {activeViewMode === 'topics' ? (
        /* ==================================================== */
        /* TOPIC KNOWLEDGE BASE VIEW                            */
        /* ==================================================== */
        <div className="space-y-5">
          {/* Category Filter Pills & Search */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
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
                placeholder="Konu başlığı, mekanizma, kirletici (PM2.5, kurşun, mikroplastik) veya hastalık ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Master-Detail Layout: Left topic list, Right full scientific dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Column: Topics List */}
            <div className="lg:col-span-5 space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
              {filteredTopics.map((topic) => {
                const isSelected = selectedTopic?.id === topic.id;
                return (
                  <div
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-teal-50/80 dark:bg-teal-950/40 border-teal-500 shadow-md'
                        : 'bg-white dark:bg-[#17263D] border-slate-200/80 dark:border-slate-800 hover:border-teal-500/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase font-bold text-teal-600 dark:text-teal-400 block">
                          {topic.category.toUpperCase().replace('_', ' ')}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                          {topic.title}
                        </h3>
                        <span className="text-[11px] text-slate-400 italic block">
                          {topic.titleEn}
                        </span>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'rotate-90 text-teal-600' : 'text-slate-300'}`} />
                    </div>

                    <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                      {topic.definition}
                    </p>

                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {topic.relevantIndicators.slice(0, 3).map((ind, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-300">
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Detailed Scientific Dossier */}
            <div className="lg:col-span-7">
              {selectedTopic ? (
                <div className="p-6 rounded-3xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-md space-y-5">
                  {/* Topic Title Header */}
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[10px] font-bold uppercase font-mono">
                        {selectedTopic.category.replace('_', ' ')}
                      </span>
                      {selectedTopic.officialGuidelineThreshold && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-medium">
                          Standart Mevcut
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-black text-slate-900 dark:text-white">
                      {selectedTopic.title}
                    </h2>
                    <span className="text-xs text-slate-400 italic block mt-0.5">
                      {selectedTopic.titleEn}
                    </span>
                  </div>

                  {/* 1. Definition */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-teal-600" />
                      1. Bilimsel Tanım & Kapsam
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      {selectedTopic.definition}
                    </p>
                  </div>

                  {/* 2. Biological Mechanism */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-rose-500" />
                      2. Biyolojik Etki Mekanizması & Patofizyoloji
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-rose-50/40 dark:bg-rose-950/20 p-3 rounded-xl border border-rose-200/50 dark:border-rose-900/30">
                      {selectedTopic.biologicalMechanism}
                    </p>
                  </div>

                  {/* 3. Determinants & Health Outcomes Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                        Çevresel Belirleyiciler:
                      </span>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {selectedTopic.environmentalDeterminants.map((det, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-teal-600 font-bold">•</span>
                            <span>{det}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                        İlişkili Sağlık Çıktıları:
                      </span>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {selectedTopic.healthOutcomes.map((out, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-rose-500 font-bold">•</span>
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* 4. Vulnerable Groups & Geographic Relevance */}
                  <div className="p-3.5 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-800/40 text-xs space-y-2">
                    <div>
                      <strong className="text-amber-900 dark:text-amber-200 block mb-0.5">
                        Kırılgan Popülasyon Grupları:
                      </strong>
                      <p className="text-slate-600 dark:text-slate-300">
                        {selectedTopic.vulnerableGroups.join(' • ')}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-amber-200/50 dark:border-amber-800/40">
                      <strong className="text-amber-900 dark:text-amber-200 block mb-0.5">
                        Coğrafi Relevans:
                      </strong>
                      <p className="text-slate-600 dark:text-slate-300">
                        {selectedTopic.geographicRelevance}
                      </p>
                    </div>
                  </div>

                  {/* 5. Standards & Limitations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {selectedTopic.officialGuidelineThreshold && (
                      <div className="p-3 rounded-xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200/50 dark:border-teal-800/40">
                        <span className="text-[10px] font-bold text-teal-800 dark:text-teal-300 uppercase block">Resmî Kılavuz Eşiği:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedTopic.officialGuidelineThreshold}</span>
                      </div>
                    )}
                    {selectedTopic.measurementMethod && (
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">Ölçüm Metodolojisi:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedTopic.measurementMethod}</span>
                      </div>
                    )}
                  </div>

                  {/* Scientific Citations */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Hakemli Literatür Kaynakları:
                    </span>
                    <ul className="space-y-1 text-[11.5px] text-teal-700 dark:text-teal-300 font-mono">
                      {selectedTopic.scientificReferences.map((ref, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <span>→</span>
                          <span>{ref}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center bg-white dark:bg-[#17263D] rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400">
                  İncelemek için sol listeden bir konu seçiniz.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ==================================================== */
        /* TURKEY 7 GEOGRAPHICAL REGIONS PROFILES VIEW          */
        /* ==================================================== */
        <div className="space-y-6">
          {/* Region Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {TURKEY_REGION_PROFILES.map((reg) => (
              <button
                key={reg.id}
                onClick={() => setSelectedRegionId(reg.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  selectedRegionId === reg.id
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {reg.name} ({reg.provincesCount} İl)
              </button>
            ))}
          </div>

          {/* Region Profile Detailed Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-teal-600 uppercase">
                  Coğrafi Bölge Epidemiyolojik Profili
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                  {selectedRegionProfile.name}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Kapsam: <strong>{selectedRegionProfile.provinces.join(', ')}</strong>
                </p>
              </div>

              {/* Quick Metrics Bar */}
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/80 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-700/60 text-xs">
                {Object.entries(selectedRegionProfile.keyIndicatorsSummary).map(([key, val]) => (
                  <div key={key} className="px-2 border-r last:border-r-0 border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-400 block font-mono uppercase">{key.replace('_', ' ')}</span>
                    <strong className="text-slate-900 dark:text-white">{val}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Climate & Environmental Pressures */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2 p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200/50 dark:border-teal-800/40">
                <h4 className="text-xs font-bold text-teal-900 dark:text-teal-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-teal-600" />
                  İklim & Biyoklimatoloji Karakteristiği
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedRegionProfile.climateCharacteristics}
                </p>
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-teal-600" />
                  Başlıca Çevresel Baskılar & Emisyon Odakları
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {selectedRegionProfile.environmentalPressures.map((press, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-teal-600 font-bold">•</span>
                      <span>{press}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Health Concerns & Socioeconomic Vulnerability */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2 p-4 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/40">
                <h4 className="text-xs font-bold text-rose-900 dark:text-rose-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-600" />
                  Öne Çıkan Halk Sağlığı Sorunları & Hastalık Yükü
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {selectedRegionProfile.majorHealthConcerns.map((conc, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{conc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-indigo-600" />
                  Sosyoekonomik Bağlam & Kırılgan Gruplar
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2">
                  {selectedRegionProfile.socioeconomicContext}
                </p>
                <div className="text-xs text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <strong>Risk Altındaki Gruplar:</strong> {selectedRegionProfile.vulnerableGroups.join(', ')}
                </div>
              </div>
            </div>

            {/* Scientific Synthesis */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-1.5">
              <div className="flex items-center gap-1.5 text-teal-400 font-bold text-xs">
                <GraduationCap className="w-4 h-4" />
                <span>CLIMED Araştırma Grubu Bölgesel Sentezi:</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedRegionProfile.scientificSummary}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
