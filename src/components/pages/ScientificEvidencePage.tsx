import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { scientificArticles, climedResearchGroupMembers } from '../../data/scientificEvidence';
import { getKnowledgeTopicById } from '../../data/scientificKnowledgeBase';
import { ScientificArticle } from '../../types';
import {
  BookOpen,
  Search,
  Bookmark,
  BookmarkCheck,
  Download,
  ExternalLink,
  GraduationCap,
  Filter,
  Copy,
  Check,
  Users,
  FlaskConical,
  Link2
} from 'lucide-react';

const SUPERVISOR_SUBCATEGORIES: {
  id: 'all' | NonNullable<ScientificArticle['supervisorSubcategory']>;
  label: string;
}[] = [
  { id: 'all', label: 'Tüm Danışman Alt Alanları' },
  { id: 'drinking_water', label: 'İçme & Çeşme Suyu (Yozgat)' },
  { id: 'heavy_metals_biomonitoring', label: 'Ağır Metal & Biyomonitörizasyon' },
  { id: 'occupational_toxicology', label: 'Mesleki Toksikoloji' },
  { id: 'microplastics_food_consumer', label: 'Mikroplastik & Tüketici' },
  { id: 'nutrition_clinical', label: 'Beslenme & Klinik Çevre Tıbbı' }
];

const SUBCATEGORY_LABELS: Record<NonNullable<ScientificArticle['supervisorSubcategory']>, string> = {
  drinking_water: 'İçme & Çeşme Suyu',
  heavy_metals_biomonitoring: 'Ağır Metal & Biyomonitörizasyon',
  occupational_toxicology: 'Mesleki Toksikoloji',
  microplastics_food_consumer: 'Mikroplastik & Polimer',
  nutrition_clinical: 'Beslenme & Klinik Çevre Tıbbı'
};

export const ScientificEvidencePage: React.FC = () => {
  const { openKnowledgeTopic } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedHierarchy, setSelectedHierarchy] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<
    'all' | NonNullable<ScientificArticle['supervisorSubcategory']>
  >('all');
  const [onlySupervisor, setOnlySupervisor] = useState(false);
  const [savedArticles, setSavedArticles] = useState<string[]>(['turksoy-toxics-2025', 'turksoy-jgsi-2019', 'air-01']);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'articles' | 'research_group'>('articles');

  const supervisorArticles = scientificArticles.filter((a) => a.isSupervisorWork);

  const topics = [
    { id: 'all', label: 'Tüm Konular (All Topics)' },
    { id: 'supervisor_work', label: 'CLIMED & Danışman Yayınları' },
    { id: 'air_pollution', label: 'Hava Kirliliği & Sağlık' },
    { id: 'climate_health', label: 'İklim & Ekstrem Sıcaklık' },
    { id: 'toxicology', label: 'Toksikoloji & Ağır Metaller' },
    { id: 'nutrition', label: 'Beslenme & Kronik Hastalıklar' },
    { id: 'spatial_epidemiology', label: 'Mekansal Epidemiyoloji & CBS' }
  ];

  const hierarchies = [
    { id: 'all', label: 'Tüm Kanıt Hiyerarşisi' },
    { id: 'Sistematik Derleme & Meta-Analiz', label: 'Sistematik Derleme / Meta-Analiz' },
    { id: 'Prospektif Kohort', label: 'Prospektif Kohort' },
    { id: 'Retrospektif Kohort', label: 'Retrospektif Kohort' },
    { id: 'Vaka-Kontrol', label: 'Vaka-Kontrol' },
    { id: 'Kesitsel / Epidemiyolojik', label: 'Kesitsel / Epidemiyolojik' },
    { id: 'Ekolojik / Mekansal Analiz', label: 'Ekolojik / Mekansal Analiz' },
    { id: 'Resmî Sürveyans / DSÖ Kılavuzu', label: 'Resmî Sürveyans / DSÖ' },
    { id: 'Toksikolojik / Deneysel', label: 'Toksikolojik / Deneysel' }
  ];

  const filteredArticles = scientificArticles.filter((art) => {
    const q = searchTerm.trim().toLowerCase();
    const matchSearch =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.authors.some((a) => a.toLowerCase().includes(q)) ||
      (art.doi && art.doi.toLowerCase().includes(q)) ||
      (art.pmid && art.pmid.includes(q)) ||
      art.relatedDisease.toLowerCase().includes(q) ||
      (art.matrixType && art.matrixType.toLowerCase().includes(q)) ||
      art.tags.some((t) => t.toLowerCase().includes(q));

    const matchTopic = selectedTopic === 'all' || art.topicCategory === selectedTopic;
    const matchHierarchy = selectedHierarchy === 'all' || art.evidenceHierarchy === selectedHierarchy;
    const matchSupervisor = !onlySupervisor || art.isSupervisorWork;
    const matchSubcategory =
      selectedSubcategory === 'all' || art.supervisorSubcategory === selectedSubcategory;

    return matchSearch && matchTopic && matchHierarchy && matchSupervisor && matchSubcategory;
  });

  const toggleSave = (id: string) => {
    setSavedArticles((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyCitation = (art: ScientificArticle, format: 'apa' | 'bibtex' = 'apa') => {
    const textToCopy = format === 'apa' ? art.apaCitation : (art.bibtexCitation || art.apaCitation);
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(`${art.id}-${format}`);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleExportBibliography = () => {
    const selected = scientificArticles.filter((a) => savedArticles.includes(a.id));
    const content = selected.map((art) => art.apaCitation).join('\n\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CLIMED_Bilimsel_Bibliyografya_APA.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Main Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-teal-600" />
              Bilimsel Kanıt ve Hakemli Literatür Merkezi
            </h1>
            <DemoBadge variant="compact" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            PubMed, Crossref ve hakemli dergilerle doğrulanmış çevresel epidemiyoloji, su hidrojeokimyası ve toksikoloji kanıt arşivi.
          </p>
        </div>

        {/* Section Switcher & Export */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 text-xs">
            <button
              onClick={() => setActiveTab('articles')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                activeTab === 'articles'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Yayınlar ({filteredArticles.length})
            </button>
            <button
              onClick={() => setActiveTab('research_group')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
                activeTab === 'research_group'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              CLIMED Araştırma Grubu
            </button>
          </div>

          <button
            onClick={handleExportBibliography}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-teal-600 hover:bg-slate-800 text-white rounded-xl shadow-xs transition"
            title="Seçili Kayıtları APA Formatında İndir"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">APA Dışa Aktar</span> ({savedArticles.length})
          </button>
        </div>
      </div>

      {activeTab === 'research_group' ? (
        /* Dedicated Section: CLIMED Scientific Research Group */
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-[#101B2D] to-[#17263D] text-white border border-slate-700 shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-teal-400" />
              <span className="text-xs uppercase font-mono font-bold tracking-wider text-teal-300">
                Akademik Proje Heyeti
              </span>
            </div>
            <h2 className="text-2xl font-black">
              CLIMED Scientific Research Group
            </h2>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              Bu platform, <strong>Prof. Dr. Vugar Ali TÜRKSOY</strong> danışmanlığında; araştırmacılar <strong>Şehmus AYKUT</strong> ve <strong>Fatma Nur AYKUT</strong> tarafından yürütülen çok disiplinli akademik çevresel sağlık istihbarat sistemidir. International British Congress on Interdisciplinary Scientific Research sunumu kapsamında hazırlanmaktadır.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {climedResearchGroupMembers.map((member, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 relative overflow-hidden"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-teal-600 dark:text-teal-400 font-bold block uppercase">
                      {member.title}
                    </span>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {member.role}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 flex items-center justify-center font-bold text-sm">
                    {member.name.split(' ')[0][0]}{member.name.split(' ')[1] ? member.name.split(' ')[1][0] : ''}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {member.bio}
                </p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                  <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block">
                    Uzmanlık Alanları:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {member.expertiseAreas.map((area, aidx) => (
                      <span
                        key={aidx}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10.5px]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Scientific Articles List */
        <div className="space-y-4">
          {/* Supervisor Highlight Card */}
          <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-white p-5 rounded-3xl border border-teal-700/50 shadow-md relative overflow-hidden space-y-4">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-teal-300" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10.5px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-teal-500/20 text-teal-200 border border-teal-400/30">
                      Proje Danışmanı ve CLIMED Çalışma Grubu
                    </span>
                    <span className="text-[10.5px] font-mono tabular-nums px-2 py-0.5 rounded bg-white/10 text-slate-200 border border-white/15">
                      {supervisorArticles.length} Doğrulanmış / Arşiv Yayın
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mt-1">Prof. Dr. Vugar Ali TÜRKSOY Yayın Kataloğu</h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    İçme/çeşme suyu hidrojeokimyası (3 ayrı Yozgat çalışması), ağır metal biyomonitörizasyonu, mesleki toksikoloji, mikroplastik ve klinik çevre tıbbı.
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  const next = !onlySupervisor;
                  setOnlySupervisor(next);
                  if (!next) setSelectedSubcategory('all');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 flex-shrink-0 ${
                  onlySupervisor
                    ? 'bg-teal-400 text-slate-900 shadow-md'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>{onlySupervisor ? 'Tüm Yayınları Göster' : 'Yalnızca Danışman Yayınları'}</span>
              </button>
            </div>

            {/* 5 Prof. Dr. Türksoy Research Subcategory Filter Chips */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
              {SUPERVISOR_SUBCATEGORIES.map((sub) => {
                const count =
                  sub.id === 'all'
                    ? supervisorArticles.length
                    : supervisorArticles.filter((a) => a.supervisorSubcategory === sub.id).length;
                const active = selectedSubcategory === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setSelectedSubcategory(sub.id);
                      if (sub.id !== 'all') {
                        setOnlySupervisor(true);
                        setSelectedTopic('all');
                      }
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition flex items-center gap-1.5 border ${
                      active
                        ? 'bg-teal-400 text-slate-950 border-teal-300'
                        : 'bg-white/5 hover:bg-white/15 text-slate-200 border-white/15'
                    }`}
                  >
                    <span>{sub.label}</span>
                    <span className="font-mono tabular-nums text-[10px] opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Topic Filters */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-6 relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Başlık, yazar, DOI, PMID, matris türü veya anahtar kelime ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  value={selectedTopic}
                  onChange={(e) => {
                    setSelectedTopic(e.target.value);
                    if (e.target.value !== 'all' && e.target.value !== 'supervisor_work') {
                      setOnlySupervisor(false);
                      setSelectedSubcategory('all');
                    }
                  }}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
                >
                  {topics.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <select
                  value={selectedHierarchy}
                  onChange={(e) => setSelectedHierarchy(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
                >
                  {hierarchies.map((h) => (
                    <option key={h.id} value={h.id}>{h.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Articles Listing */}
          <div className="space-y-4">
            {filteredArticles.length === 0 ? (
              <div className="p-8 text-center bg-white dark:bg-[#17263D] rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500">
                Arama kriterlerine uygun doğrulanmış bilimsel yayın bulunamadı.
              </div>
            ) : (
              filteredArticles.map((art) => {
                const isSaved = savedArticles.includes(art.id);
                const hasVerifiedLink = Boolean(art.sourceUrl && art.sourceUrl.trim().length > 0);
                return (
                  <div
                    key={art.id}
                    className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 relative hover:border-teal-500/50 transition"
                  >
                    {/* Header Row */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {art.isSupervisorWork && (
                          <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/30 text-[10px] font-bold">
                            CLIMED Danışman Çalışması
                          </span>
                        )}
                        {art.supervisorSubcategory && (
                          <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 text-[10px] font-semibold">
                            {SUBCATEGORY_LABELS[art.supervisorSubcategory]}
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
                          {art.evidenceHierarchy}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-medium ${
                            art.fullTextAvailability === 'Akademik Arşiv / Doğrulanıyor'
                              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20'
                              : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {art.fullTextAvailability}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleSave(art.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 transition"
                          title={isSaved ? 'Koleksiyondan Çıkar' : 'Koleksiyona Ekle'}
                        >
                          {isSaved ? <BookmarkCheck className="w-4 h-4 text-teal-600" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
                      {art.title}
                    </h3>

                    {/* Author & Journal Metadata */}
                    <div className="text-xs text-slate-500 dark:text-slate-400 space-y-0.5">
                      <div>
                        <strong>Yazarlar:</strong> {art.authors.join(', ')}
                      </div>
                      <div>
                        <strong>Dergi:</strong> <span className="italic">{art.journal}</span> ({art.year})
                      </div>
                      <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums text-[11px] text-teal-600 dark:text-teal-400 pt-0.5">
                        {art.doi ? (
                          <span>DOI: {art.doi}</span>
                        ) : (
                          <span className="text-amber-600 dark:text-amber-400">
                            DOI: Akademik Arşiv Kaydı (Doğrulama Bekliyor)
                          </span>
                        )}
                        {art.pmid && <span>PMID: {art.pmid}</span>}
                        {art.pmcid && <span>PMCID: {art.pmcid}</span>}
                      </div>
                    </div>

                    {/* Structured Audit Metadata: Study Design, Matrix (Env vs Bio), Sample Size */}
                    {(art.matrixType || art.sampleSize || art.studyDesign) && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                        <div className="p-2.5 rounded-lg bg-teal-50/60 dark:bg-teal-950/25 border border-teal-200/60 dark:border-teal-800/40">
                          <span className="text-[10px] font-bold text-teal-700 dark:text-teal-300 uppercase flex items-center gap-1">
                            <FlaskConical className="w-3 h-3" />
                            Matris Türü (Çevresel / Biyolojik):
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 block mt-0.5">
                            {art.matrixType || art.studyType}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                            Çalışma Tasarımı:
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 block mt-0.5">
                            {art.studyDesign}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                            Örneklem Çerçevesi:
                          </span>
                          <span className="font-semibold font-mono tabular-nums text-slate-800 dark:text-slate-200 block mt-0.5">
                            {art.sampleSize || art.countryPopulation}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Abstract / Summary */}
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      {art.abstract}
                    </p>

                    {/* Epidemiological Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs pt-1">
                      <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">Hedef Popülasyon:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{art.countryPopulation}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">İncelenen Maruziyet:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{art.exposureInvestigated}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">Sağlık Çıktısı:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{art.healthOutcome}</span>
                      </div>
                    </div>

                    {/* Main Findings & Limitations */}
                    <div className="space-y-1.5 text-xs">
                      <div className="text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20">
                        <strong>Ana Bilimsel Bulgular:</strong> {art.mainFindings}
                      </div>
                      <div className="text-amber-800 dark:text-amber-300 bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20">
                        <strong>Metodolojik Sınırlılıklar:</strong> {art.limitations}
                      </div>
                    </div>

                    {/* CLIMED Knowledge Base Cross-Links */}
                    {art.relatedTopicIds && art.relatedTopicIds.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10.5px] font-bold text-slate-400 uppercase flex items-center gap-1 mr-1">
                          <Link2 className="w-3 h-3" />
                          İlişkili CLIMED Bilgi Kayıtları:
                        </span>
                        {art.relatedTopicIds.map((topicId) => {
                          const topic = getKnowledgeTopicById(topicId);
                          if (!topic) return null;
                          return (
                            <button
                              key={topicId}
                              type="button"
                              onClick={() => openKnowledgeTopic(topicId)}
                              className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60 text-[10.5px] font-semibold transition"
                            >
                              {topic.title}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Action Bar: Citation & Link */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopyCitation(art, 'apa')}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-1 transition"
                        >
                          {copiedId === `${art.id}-apa` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>APA Kopyala</span>
                        </button>
                        <button
                          onClick={() => handleCopyCitation(art, 'bibtex')}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-1 transition"
                        >
                          {copiedId === `${art.id}-bibtex` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>BibTeX</span>
                        </button>
                      </div>

                      {hasVerifiedLink ? (
                        <a
                          href={art.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-teal-600 dark:text-teal-400 font-bold hover:underline"
                        >
                          <span>Kaynağa Git (PubMed / DOI)</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
                          Akademik Arşiv Kaydı — Doğrudan DOI bağlantısı bekleniyor
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

