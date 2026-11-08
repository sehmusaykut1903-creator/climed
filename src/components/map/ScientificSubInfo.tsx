import React from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import {
  BookOpen,
  ShieldAlert,
  HelpCircle,
  FileText,
  Activity,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  GraduationCap
} from 'lucide-react';

export const ScientificSubInfo: React.FC = () => {
  const { currentIndicatorMeta, selectedProvince, setActiveTab, setAnalysisSubTab, t } = useApp();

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

      {/* 4 Informational Scientific Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* 1. Göstergenin Ne Olduğu */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1.5">
          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            {t('whatIsThis')}
          </span>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
            {currentIndicatorMeta.definition}
          </p>
        </div>

        {/* 2. İnsan Sağlığıyla İlişkisi */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1.5">
          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-rose-500" />
            {t('healthRelation')}
          </span>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
            {currentIndicatorMeta.healthImpact}
          </p>
        </div>

        {/* 3. Bilimsel Olarak Bilinen Etkiler & WHO Standartları */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1.5">
          <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            {t('knownEffects')} & {t('whoGuidelines')}
          </span>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
            {currentIndicatorMeta.scientificEvidence}
          </p>
          <div className="text-[10.5px] text-teal-700 dark:text-teal-300 font-mono font-semibold pt-1">
            DSÖ / Ulusal Kılavuz Eşiği: {currentIndicatorMeta.whoStandard || 'Standart Eşik Belirtilmedi'}
          </div>
        </div>

        {/* 4. Veri Kaynağı, Çözünürlüğü ve Sınırlılıklar */}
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

      {/* Supervisor Research & Knowledge Hub Quick Action */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-500/10 via-emerald-500/10 to-transparent border border-teal-500/20 text-xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span className="font-bold text-slate-900 dark:text-white">
              Akademik Danışman Araştırmaları & İlgili Literatür
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 font-semibold">
            Prof. Dr. Vugar Ali TÜRKSOY
          </span>
        </div>
        <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
          {selectedProvince.name === 'Yozgat'
            ? 'Yozgat Bozok Üniversitesi Halk Sağlığı Anabilim Dalı bünyesinde; hava kirliliği, ağır metal maruziyeti, mikroplastikler ve kardiyovasküler/metabolik hastalıklar üzerine yürütülen hakemli çalışmalar platformun kanıt tabanına entegre edilmiştir.'
            : `${currentIndicatorMeta.name} göstergesi ile ilgili moleküler toksikoloji, biyomarkerlar (PTX3, VCAM-1) ve klinik kohort bulguları platformumuzun Bilimsel Kanıt ve Bilgi Tabanı modüllerinde ayrıntılı olarak incelenmektedir.`}
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            onClick={() => {
              setActiveTab('analysis');
              setAnalysisSubTab('evidence');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 text-white font-bold text-[11px] hover:bg-teal-700 transition shadow-xs"
          >
            <span>Doğrulanmış Yayınları İncele</span>
            <ExternalLink className="w-3 h-3" />
          </button>
          <button
            onClick={() => {
              setActiveTab('analysis');
              setAnalysisSubTab('knowledge_base');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold text-[11px] hover:bg-slate-50 dark:hover:bg-slate-700 transition"
          >
            <span>7 Coğrafi Bölge & Bilgi Tabanı</span>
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
