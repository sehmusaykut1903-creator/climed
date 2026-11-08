import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import {
  Heart,
  Wind,
  Droplets,
  Activity,
  AlertCircle,
  Apple,
  Scale,
  Brain,
  ShieldAlert,
  Info,
  ChevronRight,
  Sparkles,
  HelpCircle,
  TrendingUp,
  BookOpen
} from 'lucide-react';

export const NutritionDiseasesPage: React.FC = () => {
  const { selectedProvince } = useApp();
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('cardio');

  const diseaseCategories = [
    {
      id: 'cardio',
      name: 'Kardiyovasküler Hastalıklar',
      sub: 'Hipertansiyon, Koroner Arter, Kalp Yetersizliği',
      icon: Heart,
      color: 'text-rose-500',
      prevalenceEst: selectedProvince.indicators?.cardio_prevalence ?? 19.5,
      environmentalDrivers: ['Sıcak hava dalgaları (vazodilatasyon ve ortostatik stres)', 'PM2.5 partikül maddesi (vasküler endotel inflamasyonu)', 'Aşırı sodyum ve tuz tüketimi'],
      correlationNotes: 'Yüksek sıcaklık günlerinde acil servise kardiyovasküler başvuru artışı gözlemsel kohortlarda güçlü ilişki (association) göstermektedir.',
      scientificRef: 'Lancet Planetary Health 2024 & ESC Environmental Guidelines'
    },
    {
      id: 'resp',
      name: 'Solunum Sistemi Hastalıkları',
      sub: 'KOAH, Erişkin ve Çocukluk Çağı Astımı',
      icon: Wind,
      color: 'text-teal-500',
      prevalenceEst: selectedProvince.indicators?.asthma_copd_prevalence ?? 14.8,
      environmentalDrivers: ['İnce partikül madde PM2.5 ve kaba partikül PM10', 'Troposferik ozon (O3) tepe konsantrasyonları', 'Ev içi nem ve endüstriyel kükürt dioksit'],
      correlationNotes: 'Hava kirliliği krizlerinde bronşiyal inflamasyonun şiddetlenmesi mekanistik olarak kanıtlanmıştır (biyolojik nedensellik kanıtı yüksek).',
      scientificRef: 'GOLD 2024 Report & WHO Global Air Quality Guidelines'
    },
    {
      id: 'renal',
      name: 'Kronik Böbrek Hastalıkları (KBH)',
      sub: 'Nefropati, Prerenal Azotemi, Taş Hastalığı',
      icon: Droplets,
      color: 'text-blue-500',
      prevalenceEst: selectedProvince.indicators?.chronic_kidney_prevalence ?? 8.4,
      environmentalDrivers: ['Aşırı terleme ve kronik dehidrasyon (Mesoamerican nefropatisi benzeri termal stres)', 'Ağır metaller (Kadmiyum ve Kurşun proksimal tübül birikimi)', 'Yüksek fosfat ve aşırı tuz alımı'],
      correlationNotes: 'Tarım ve açık alanda çalışan popülasyonlarda sıcak dalgalarında akut böbrek hasarı sıklığı artmaktadır.',
      scientificRef: 'Türksoy VA et al. J Trace Elem Med Biol (2024)'
    },
    {
      id: 'diabetes',
      name: 'Diyabet ve Metabolik Sendrom',
      sub: 'Tip 2 Diyabet, İnsülin Direnci, Obezite',
      icon: Activity,
      color: 'text-amber-500',
      prevalenceEst: selectedProvince.indicators?.diabetes_prevalence ?? 13.5,
      environmentalDrivers: ['Hava kirliliğine bağlı sistemik oksidatif stres', 'Ultra-işlenmiş gıdalar ve yüksek serbest fruktoz tüketimi', 'Hareketsiz yaşam ve aşırı sıcakta açık hava aktivitesinin kısıtlanması'],
      correlationNotes: 'Bölgesel obezite oranı ile diyabet prevalansı korelasyon göstermekle birlikte genetik ve diyet faktörleri ana belirleyicidir.',
      scientificRef: 'Eur J Nutrition & Türkiye Diyabet Epidemiyolojisi Çalışmaları'
    },
    {
      id: 'gastro',
      name: 'Gastrointestinal & Gıda Kaynaklı Hastalıklar',
      sub: 'Bakteriyel Gastroenteritler, Karaciğer Steatozu',
      icon: Apple,
      color: 'text-emerald-500',
      prevalenceEst: 6.2,
      environmentalDrivers: ['Sıcak havalarda soğuk zincir kırılmaları ve gıda bozulması', 'İçme suyu rezervuarlarında mikrobiyolojik üreme', 'Düşük diyet lifi alımı'],
      correlationNotes: 'Yaz aylarında su kaynaklı enfeksiyon sıklığında mevsimsel artış kaydedilmektedir.',
      scientificRef: 'WHO Food Safety Guidelines & DSİ Su Kalite Envanteri'
    },
    {
      id: 'neuro',
      name: 'Nörodejeneratif & Çevresel Nörolojik Durumlar',
      sub: 'Bilişsel Gerileme, Isı İntoleransı, Migren',
      icon: Brain,
      color: 'text-purple-500',
      prevalenceEst: 4.8,
      environmentalDrivers: ['PM2.5 partiküllerinin koku soğanı üzerinden merkezi sinir sistemine translokasyonu', 'Ağır metal nörotoksisitesi (Pb, Hg)', 'Barometrik basınç ve sıcaklık dalgalanmaları'],
      correlationNotes: 'Hava kirliliği ile nöroinflamasyon arasında epidemiyolojik birliktelik (association) raporlanmıştır.',
      scientificRef: 'Environmental Health Perspectives & Türk Nöroloji Derneği'
    }
  ];

  const nutritionMetrics = [
    {
      name: 'Günlük Kişi Başı Tuz Tüketimi',
      val: '13.8 gram / gün',
      target: '< 5 gram (WHO Önerisi)',
      status: 'Aşırı Yüksek (%176 Eşik Üstü)',
      impact: 'Damar içi hacmi ve kan basıncını yükselterek sıcak havalarda kalp krizini tetikleyebilir.'
    },
    {
      name: 'Meyve ve Sebze Tüketim Yetersizliği',
      val: 'Günde 220 gram',
      target: '≥ 400 gram (Günde 5 Porsiyon)',
      status: 'Yetersiz Alım',
      impact: 'Antioksidan kapasiteyi zayıflatarak hava kirliliğinin yol açtığı oksidatif DNA hasarını artırır.'
    },
    {
      name: 'Ultra-İşlenmiş Gıda ve İlave Şeker',
      val: 'Toplam Kalorinin %28\'i',
      target: '< %10',
      status: 'Yüksek Tüketim',
      impact: 'Mikrobiyota dengesizliği ve vasküler sertliğe yol açar.'
    },
    {
      name: 'Diyet Lifi Alımı (Fiber Intake)',
      val: '14.2 gram / gün',
      target: '25 - 30 gram / gün',
      status: 'Eksik Lif Alımı',
      impact: 'Kardiyometabolik inflamasyon kontrolünü zayıflatır.'
    }
  ];

  const activeDisease = diseaseCategories.find((d) => d.id === selectedDiseaseId) || diseaseCategories[0];

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Beslenme, Çevre ve Kronik Hastalık Analitiği
          </h1>
          <DemoBadge variant="compact" />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Çevresel maruziyetler ile kardiyometabolik, solunum ve kronik hastalık göstergelerinin bilimsel korelasyonu.
        </p>
      </div>

      {/* CRITICAL SCIENTIFIC DISTINCTION CALLOUT: Correlation vs Association vs Causation */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs space-y-2">
        <div className="flex items-center gap-2 font-bold text-sm">
          <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          <span>BİLİMSEL METODOLOJİ VE EPİDEMİYOLOJİK İLKELER: KORELASYON vs. İLİŞKİ vs. NEDENSELLİK</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-[11px] leading-relaxed">
          <div className="p-2.5 rounded-xl bg-white/70 dark:bg-black/20 border border-amber-300/40">
            <strong className="block text-amber-800 dark:text-amber-300 mb-1">1. İstatistiki Korelasyon (Correlation)</strong>
            İki değişkenin (örneğin bölgesel PM2.5 seviyesi ile astım randevu sayısı) birlikte artmasıdır. Bu artış doğrudan birinin diğerine sebep olduğunu tek başına kanıtlamaz.
          </div>
          <div className="p-2.5 rounded-xl bg-white/70 dark:bg-black/20 border border-amber-300/40">
            <strong className="block text-amber-800 dark:text-amber-300 mb-1">2. Epidemiyolojik İlişki (Association)</strong>
            Karıştırıcı faktörler (yaş, sigara, sosyoekonomik durum) kontrol edildikten sonra risk oranındaki istatistiki anlamlı artıktır.
          </div>
          <div className="p-2.5 rounded-xl bg-white/70 dark:bg-black/20 border border-amber-300/40">
            <strong className="block text-amber-800 dark:text-amber-300 mb-1">3. Biyolojik Nedensellik (Causation)</strong>
            Hill kriterleri (doz-yanıt ilişkisi, zamansal öncelik, hücresel mekanizma) sağlandığında kabul edilir. Yalnızca bölgesel istatistiklere dayanarak bireysel hastalığın çevresel maruziyetten kaynaklandığı iddia edilemez.
          </div>
        </div>
      </div>

      {/* Disease Explorer Grid & Selected Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Disease Category Cards */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Kronik Hastalık Kategorileri (6 Alan)
            </span>
            <span className="text-[11px] text-teal-600 font-mono">
              {selectedProvince.name} Tahminleri
            </span>
          </div>

          <div className="space-y-2">
            {diseaseCategories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedDiseaseId === cat.id;

              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedDiseaseId(cat.id)}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-500 shadow-sm'
                      : 'bg-white dark:bg-[#17263D] border-slate-200/80 dark:border-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl bg-slate-100 dark:bg-slate-800 ${cat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {cat.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{cat.sub}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-black font-mono text-slate-800 dark:text-slate-200">
                      ~%{cat.prevalenceEst}
                    </span>
                    <span className="text-[9.5px] text-slate-400 block">Prevalans</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Deep Dive on Active Disease & Drivers */}
        <div className="lg:col-span-7 bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className={`p-2 rounded-xl bg-slate-100 dark:bg-slate-800 ${activeDisease.color}`}>
                <activeDisease.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  {activeDisease.name}
                </h3>
                <span className="text-xs text-slate-400">{activeDisease.sub}</span>
              </div>
            </div>
            <DemoBadge variant="compact" />
          </div>

          {/* Environmental Drivers */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-teal-600" /> Tanımlanmış Çevresel Risk Faktörleri
            </span>
            <div className="space-y-1.5">
              {activeDisease.environmentalDrivers.map((driver, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-teal-500/20 text-teal-700 dark:text-teal-300 font-mono text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{driver}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scientific Interpretation */}
          <div className="p-3.5 rounded-2xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200/60 dark:border-teal-800/40 text-xs space-y-1.5">
            <span className="font-bold text-teal-900 dark:text-teal-200 block">
              Epidemiyolojik İlişki Değerlendirmesi
            </span>
            <p className="text-slate-600 dark:text-slate-300 text-[11.5px] leading-relaxed">
              {activeDisease.correlationNotes}
            </p>
            <div className="pt-1 text-[10.5px] text-teal-700 dark:text-teal-300 font-medium flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> Referans: {activeDisease.scientificRef}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Nutrition Indicators for Türkiye */}
      <div className="bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Ulusal Beslenme Göstergeleri ve Çevresel Kırılganlık
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Türkiye Beslenme ve Sağlık Araştırması (TBSA) ve DSÖ nüfus bazlı beslenme profilleri
            </p>
          </div>
          <DemoBadge variant="compact" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {nutritionMetrics.map((nm) => (
            <div key={nm.name} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">{nm.name}</span>
              <div className="text-xl font-black text-teal-600 dark:text-teal-400 font-mono">{nm.val}</div>
              <div className="text-[10.5px] text-slate-400">Hedef: {nm.target}</div>
              <span className="inline-block text-[9.5px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                {nm.status}
              </span>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                {nm.impact}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
