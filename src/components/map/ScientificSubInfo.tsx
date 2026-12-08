import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import {
  getKnowledgeTopicsByIndicator,
  getRegionProfileByNameOrId
} from '../../data/scientificKnowledgeBase';
import { YOZGAT_CASE_STUDY } from '../../data/provinceEnvironmentalProfiles';
import {
  BookOpen,
  HelpCircle,
  FileText,
  Activity,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  GraduationCap,
  MapPin,
  ArrowUpRight,
  Sparkles,
  Droplets,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const ScientificSubInfo: React.FC = () => {
  const {
    currentIndicatorMeta,
    selectedProvince,
    setSelectedProvinceId,
    setActiveTab,
    setAnalysisSubTab,
    openKnowledgeTopic,
    openRegionProfile,
    askAiTopic,
    t
  } = useApp();

  const [showYozgatPanel, setShowYozgatPanel] = useState<boolean>(false);
  const isYozgatSelected = selectedProvince.id === 66;
  const yozgatExpanded = isYozgatSelected || showYozgatPanel;

  const matchedTopics = getKnowledgeTopicsByIndicator(currentIndicatorMeta.id, 4);
  const regionProfile = getRegionProfileByNameOrId(selectedProvince.region);

  return (
    <div className="bg-white dark:bg-[#17263D] p-5 sm:p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5 transition-colors">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-600 dark:text-teal-400" />
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            {currentIndicatorMeta.name} — Bilimsel Açıklama ve Epidemiyolojik Değerlendirme
          </h3>
        </div>
        <DemoBadge variant="compact" />
      </div>

      {/* Selected Province Individualized Environmental Health Focus (Qualitative Research Profile) */}
      {selectedProvince.environmentalFocus && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              {selectedProvince.name} ({selectedProvince.plate}) — İle Özgü Çevresel Sağlık Odağı (Nitel Araştırma Profili)
            </span>
            <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
              WGS84 İl Merkezi: {selectedProvince.lat.toFixed(4)}°K, {selectedProvince.lng.toFixed(4)}°D • {selectedProvince.districts.length} İlçe
            </span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {selectedProvince.environmentalFocus}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            <strong>Veri Çözünürlüğü &amp; Kaynak Şeffaflığı:</strong> {selectedProvince.coordinateNote || 'WGS84 koordinatları yalnızca işaretçi tabanlı il merkezi referans noktasıdır; sınır poligonu içermez.'} İl bazındaki sayısal gösterge değerleri <strong>{selectedProvince.dataQuality}</strong> modelidir; resmî 2025–2026 ulusal kıyaslama verileri Uluslararası Karşılaştırma modülünde ayrı sunulmaktadır.
          </p>
        </div>
      )}

      {/* 4 Informational Scientific Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1.5">
          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            {t('whatIsThis')}
          </span>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
            {currentIndicatorMeta.definition}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1.5">
          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-rose-500" />
            {t('healthRelation')}
          </span>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
            {currentIndicatorMeta.healthImpact}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1.5">
          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            {t('knownEffects')} &amp; {t('whoGuidelines')}
          </span>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
            {currentIndicatorMeta.scientificEvidence}
          </p>
          <div className="text-[10.5px] text-teal-700 dark:text-teal-300 font-mono font-semibold pt-1">
            DSÖ / Ulusal Kılavuz Eşiği: {currentIndicatorMeta.whoStandard || 'Standart Eşik Belirtilmedi'}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1.5">
          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            {t('limitations')}
          </span>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
            {currentIndicatorMeta.limitations}
          </p>
          <div className="text-[10px] text-slate-400 pt-1">
            Kaynak: {currentIndicatorMeta.source} • Çözünürlük: {currentIndicatorMeta.resolution}
          </div>
        </div>
      </div>

      {/* Yozgat Detailed Case-Study Profile (14 Districts Grouped by Research Context + 3 Separated Water Studies) */}
      <div className="rounded-2xl border border-teal-200/80 dark:border-teal-800/60 bg-teal-50/40 dark:bg-teal-950/20 overflow-hidden">
        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-teal-200/60 dark:border-teal-800/50">
          <div className="flex items-start sm:items-center gap-2">
            <Droplets className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                Yozgat Referans Saha Vaka Çalışması — 14 İlçe Araştırma Grupları &amp; 3 Ayrı Su Çalışması
              </h4>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                {YOZGAT_CASE_STUDY.summary}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!isYozgatSelected && (
              <button
                onClick={() => setSelectedProvinceId(66)}
                className="px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-semibold transition cursor-pointer"
              >
                Haritada Yozgat'ı Seç
              </button>
            )}
            <button
              onClick={() => setShowYozgatPanel((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-500 transition cursor-pointer"
            >
              <span>{yozgatExpanded ? 'Gizle' : 'Detayları Aç'}</span>
              {yozgatExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {yozgatExpanded && (
          <div className="p-4 space-y-5 bg-white dark:bg-[#17263D]">
            {/* 14 Districts Research Context Table */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Yozgat 14 İlçe — Araştırma Bağlamına Göre 6 Mekânsal Grup
                </h5>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Veri Düzeyi: İl / Havza &amp; Saha Çalışması (Sentetik İlçe Hastalık Oranı Üretilmez)
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs min-w-[680px]">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300">
                      <th className="py-2.5 px-3 font-bold">Araştırma Grubu</th>
                      <th className="py-2.5 px-3 font-bold">İlçeler (14/14)</th>
                      <th className="py-2.5 px-3 font-bold">Çevresel &amp; Epidemiyolojik Odak</th>
                      <th className="py-2.5 px-3 font-bold">İzlem / Veri Düzeyi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[11.5px]">
                    {YOZGAT_CASE_STUDY.districtResearchGroups.map((grp) => (
                      <tr key={grp.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white align-top whitespace-nowrap">
                          {grp.groupName}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-teal-700 dark:text-teal-300 align-top">
                          {grp.districts.join(', ')}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 align-top leading-relaxed">
                          <div>{grp.primaryResearchFocus}</div>
                          <div className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1">
                            <strong>Kırılgan Gruplar:</strong> {grp.vulnerablePopulations}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-[11px] text-slate-500 dark:text-slate-400 align-top leading-relaxed">
                          {grp.monitoringStatus}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3 Explicitly Separated Yozgat Water Studies */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Yozgat Su Kalitesi Araştırmaları — 3 Ayrı Örnekleme Çerçevesi (Birleştirilmeden Sunulur)
                </h5>
                <button
                  onClick={() => openKnowledgeTopic('topic-groundwater-runoff')}
                  className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
                >
                  Yeraltı Suyu &amp; Jeokimya Bilgi Dosyası →
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs min-w-[700px]">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300">
                      <th className="py-2.5 px-3 font-bold">Çalışma &amp; Yıl</th>
                      <th className="py-2.5 px-3 font-bold">Örnekleme Çerçevesi &amp; Matris</th>
                      <th className="py-2.5 px-3 font-bold">Analitik Yöntem</th>
                      <th className="py-2.5 px-3 font-bold">Temel Bulgular &amp; Ayrım Notu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[11.5px]">
                    {YOZGAT_CASE_STUDY.waterStudies.map((st) => (
                      <tr key={st.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 align-top">
                          <div className="font-bold text-slate-900 dark:text-white">{st.citation}</div>
                          <div className="text-[10.5px] italic text-slate-500 dark:text-slate-400 mt-0.5">
                            {st.journal} (<span className="font-mono tabular-nums">{st.year}</span>)
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300 align-top">
                          {st.matrixAndSampleFrame}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 align-top">
                          {st.analyticalMethod}
                        </td>
                        <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300 align-top leading-relaxed">
                          <div>{st.keyFindings}</div>
                          <div className="text-[10.5px] text-amber-800 dark:text-amber-300 mt-1">
                            <strong>Ayrım:</strong> {st.distinctionNote}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Explicit Representativeness Caveat */}
              <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed">
                {YOZGAT_CASE_STUDY.representativenessCaveat}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Interconnected Knowledge Records & Active Regional Profile */}
      {(matchedTopics.length > 0 || regionProfile) && (
        <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-teal-600" />
              Bu Gösterge ve Bölgeyle Bağlantılı Bilimsel Bilgi Kayıtları
            </span>
            {regionProfile && (
              <button
                onClick={() => openRegionProfile(regionProfile.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-teal-500/40 text-[11px] font-semibold text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/50 transition cursor-pointer self-start sm:self-auto"
              >
                <MapPin className="w-3.5 h-3.5" />
                {regionProfile.name} Profilini Aç
              </button>
            )}
          </div>

          {matchedTopics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {matchedTopics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => openKnowledgeTopic(topic.id)}
                  className="p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 hover:border-teal-500 text-left transition flex items-start justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-teal-600 dark:text-teal-400 block">
                      {topic.category.replace('_', ' ')}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1 block mt-0.5">
                      {topic.title}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 block mt-0.5">
                      {topic.officialGuidelineThreshold || topic.definition}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Supervisor Research & Knowledge Hub Quick Action */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-500/10 via-emerald-500/10 to-transparent border border-teal-500/20 text-xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span className="font-bold text-slate-900 dark:text-white">
              Akademik Danışman Araştırmaları &amp; İlgili Literatür
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 font-semibold">
            Prof. Dr. Vugar Ali TÜRKSOY
          </span>
        </div>
        <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
          {selectedProvince.name === 'Yozgat'
            ? 'Yozgat Bozok Üniversitesi Halk Sağlığı Anabilim Dalı bünyesinde; içme/çeşme suyu jeokimyası (3 ayrı seri), ağır metal biyomonitörizasyonu, mikroplastikler ve kardiyovasküler/metabolik hastalıklar üzerine yürütülen hakemli çalışmalar platformun kanıt tabanına entegre edilmiştir.'
            : `${currentIndicatorMeta.name} göstergesi ile ilgili moleküler toksikoloji, biyomarkerlar (PTX3, VCAM-1) ve klinik kohort bulguları platformumuzun Bilimsel Kanıt ve Bilgi Tabanı modüllerinde ayrıntılı olarak incelenmektedir.`}
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            onClick={() => {
              setActiveTab('analysis');
              setAnalysisSubTab('evidence');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 text-white font-bold text-[11px] hover:bg-teal-700 transition shadow-xs cursor-pointer"
          >
            <span>Doğrulanmış Yayınları İncele</span>
            <ExternalLink className="w-3 h-3" />
          </button>
          <button
            onClick={() => {
              setActiveTab('analysis');
              setAnalysisSubTab('knowledge_base');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold text-[11px] hover:bg-slate-50 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            <span>7 Bölge &amp; BK Bilgi Tabanı</span>
          </button>
          <button
            onClick={() =>
              askAiTopic(
                `${selectedProvince.name} (${selectedProvince.region} Bölgesi) için ${currentIndicatorMeta.name} göstergesinin sağlık etkilerini, DSÖ 2021 ortalama süresi ve kılavuz eşiğini, il düzeyindeki çevresel odağını ve kırılgan grupları değerlendir.`
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 border border-teal-500/40 font-semibold text-[11px] hover:bg-teal-50 dark:hover:bg-teal-950/40 transition cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>CLIMED AI ile Yorumla</span>
          </button>
        </div>
      </div>

      {/* Critical Scientific Guardrail: Correlation vs Causation Callout */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
        <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          {t('scientificCallout')}
        </p>
      </div>
    </div>
  );
};
