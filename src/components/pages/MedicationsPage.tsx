import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { medicationsData } from '../../data/medicationsData';
import { MedicationInfo } from '../../types';
import {
  Pill,
  Search,
  Thermometer,
  ShieldAlert,
  Droplets,
  Wind,
  ExternalLink,
  BookOpen,
  Info,
  AlertTriangle,
  CheckCircle,
  FileText
} from 'lucide-react';

export const MedicationsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeMed, setActiveMed] = useState<MedicationInfo | null>(medicationsData[0]);

  const categories = [
    'All',
    'Kıvrım Diüretiği (Loop Diuretic)',
    'Antihipertansif (ACE İnhibitörü)',
    'Beta Adrenerjik Reseptör Blokeri',
    'Duygudurum Dengeleyici',
    'Antidiyabetik Peptit Hormon',
    'Kısa Etkili Beta-2 Agonist (SABA)',
    'Selektif Serotonin Geri Alım İnhibitörü'
  ];

  const filteredMeds = medicationsData.filter((med) => {
    const matchSearch =
      med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.activeIngredient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.commonBrands.some((b) => b.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchCat = selectedCategory === 'All' || med.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            İlaç Güvenliği ve Çevresel Sağlık Rehberi
          </h1>
          <DemoBadge variant="compact" />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Sıcak hava dalgaları, hava kirliliği, termoregülasyon ve ilaç saklama koşullarına dair resmî kanıta dayalı bilgi merkezi.
        </p>
      </div>

      {/* Strict Medical Disclaimer Box */}
      <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-900 dark:text-rose-200 text-xs space-y-1.5">
        <div className="flex items-center gap-2 font-bold text-sm text-rose-700 dark:text-rose-300">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span>ÖNEMLİ TIBBİ UYARI VE YASAL SORUMLULUK REDDİ (DISCLAIMER)</span>
        </div>
        <p className="text-[11px] leading-relaxed">
          Bu modül yalnızca iklim ve çevresel maruziyet farkındalığı amacıyla hazırlanmıştır. Hekiminizin önerisi ve doğrudan onayı olmaksızın <strong>asla ilaç dozunuzu değiştirmeyiniz, ilacı bırakmayınız veya yeni bir tedaviye başlamayınız</strong>. Aşırı sıcaklarda veya hava kirliliği günlerinde şikayetleriniz olursa takip eden hekiminize danışınız.
        </p>
      </div>

      {/* Search and Category Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="İlaç adı, etken madde (Örn: Furosemid, Ramipril) veya marka ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-xs"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="text-xs font-semibold px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-xs"
        >
          <option value="All">Tüm İlaç Sınıfları</option>
          {categories.slice(1).map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* 2-Column Layout: Left List + Right Comprehensive Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Medication Cards List (5 Cols) */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
          {filteredMeds.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-[#17263D] rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
              Arama kriterlerinize uygun ilaç kaydı bulunamadı.
            </div>
          ) : (
            filteredMeds.map((med) => {
              const isSelected = activeMed?.id === med.id;
              return (
                <div
                  key={med.id}
                  onClick={() => setActiveMed(med)}
                  className={`p-4 rounded-2xl border transition cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-500 shadow-sm'
                      : 'bg-white dark:bg-[#17263D] border-slate-200/80 dark:border-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {med.name}
                    </span>
                    <span
                      className={`text-[9.5px] font-mono px-2 py-0.5 rounded-full font-bold ${
                        med.environmentalRisks.dehydrationRisk === 'Çok Yüksek'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                          : med.environmentalRisks.dehydrationRisk === 'Yüksek'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      }`}
                    >
                      Dehidrasyon: {med.environmentalRisks.dehydrationRisk}
                    </span>
                  </div>

                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Etken Madde: <strong className="text-slate-700 dark:text-slate-300">{med.activeIngredient}</strong>
                  </div>

                  <div className="flex flex-wrap gap-1 text-[10px]">
                    {med.commonBrands.map((b) => (
                      <span key={b} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Col: Deep Detailed Evidence Card (7 Cols) */}
        <div className="lg:col-span-7">
          {activeMed ? (
            <div className="bg-white dark:bg-[#17263D] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
              {/* Header Box */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">
                      {activeMed.name}
                    </h3>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300">
                      {activeMed.activeIngredient}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{activeMed.category}</p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-teal-700 dark:text-teal-300 border border-teal-200/50 dark:border-teal-800/50">
                    {activeMed.evidenceLevel}
                  </span>
                </div>
              </div>

              {/* Environmental Risks Grid */}
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-teal-600" /> Çevresel Maruziyet & Sıcaklık Riskleri
                </span>

                <div className="space-y-2.5 text-xs">
                  {/* Heat Exposure */}
                  <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 space-y-1">
                    <strong className="text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                      <Thermometer className="w-4 h-4 text-amber-600" /> Sıcak Hava Dalgası Etkileşimi
                    </strong>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11.5px]">
                      {activeMed.environmentalRisks.heatExposure}
                    </p>
                  </div>

                  {/* Thermoregulation */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                    <strong className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <Droplets className="w-4 h-4 text-cyan-600" /> Vücut Isı Dengesi (Termoregülasyon) ve Terleme
                    </strong>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11.5px]">
                      {activeMed.environmentalRisks.thermoregulationImpact}
                    </p>
                  </div>

                  {/* Storage Conditions */}
                  <div className="p-3.5 rounded-2xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200/60 dark:border-teal-800/40 space-y-1">
                    <strong className="text-teal-900 dark:text-teal-200 flex items-center gap-1.5">
                      <Pill className="w-4 h-4 text-teal-600" /> Doğru Saklama Koşulları ve Termal Bozulma Riski
                    </strong>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-[11.5px]">
                      {activeMed.environmentalRisks.storageConditions}
                    </p>
                  </div>
                </div>
              </div>

              {/* Official References */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-teal-600" /> Resmî Kaynaklar ve Kılavuzlar
                </span>
                <div className="space-y-1.5">
                  {activeMed.officialReferences.map((ref, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/60 text-xs flex items-center justify-between"
                    >
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{ref.title}</p>
                        <span className="text-[10.5px] text-slate-400">{ref.source}</span>
                      </div>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 text-teal-600 hover:text-teal-700"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Specific Card Disclaimer */}
              <div className="p-3 bg-slate-100 dark:bg-slate-800/80 rounded-2xl text-[10.5px] text-slate-500 dark:text-slate-400 italic">
                {activeMed.clinicalDisclaimer}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center bg-white dark:bg-[#17263D] rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
              Detayları görüntülemek için sol listeden bir ilaç seçiniz.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
