import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { getKnowledgeTopicById } from '../../data/scientificKnowledgeBase';
import {
  Heart,
  Wind,
  Droplets,
  Activity,
  Apple,
  Brain,
  ShieldAlert,
  HelpCircle,
  BookOpen,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

export const NutritionDiseasesPage: React.FC = () => {
  const { selectedProvince, openKnowledgeTopic, askAiTopic } = useApp();
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('cardio');

  const diseaseCategories = [
    {
      id: 'cardio',
      topicId: 'topic-ischemic-heart-disease',
      secondaryTopicIds: ['topic-stroke-hypertension', 'topic-heat-morbidity-mortality'],
      name: 'Kardiyovasküler Hastalıklar',
      sub: 'İskemik Kalp, İnme, Hipertansiyon, Kalp Yetersizliği',
      icon: Heart,
      color: 'text-rose-500',
      prevalenceEst: selectedProvince.indicators?.cardio_disease ?? 16.5,
      environmentalDrivers: ['Sıcak hava dalgaları (vazodilatasyon ve ortostatik stres)', 'PM2.5 partikül maddesi (vasküler endotel inflamasyonu)', 'Aşırı sodyum ve tuz tüketimi'],
      correlationNotes: 'Yüksek sıcaklık günlerinde acil servise kardiyovasküler başvuru artışı gözlemsel kohortlarda güçlü ilişki (association) göstermektedir.',
      scientificRef: 'Lancet Planetary Health 2024 & ESC Environmental Guidelines'
    },
    {
      id: 'resp',
      topicId: 'topic-copd-asthma',
      secondaryTopicIds: ['topic-respiratory-infections', 'topic-lung-cancer-oncology'],
      name: 'Solunum Sistemi Hastalıkları',
      sub: 'KOAH, Astım, Solunum Enfeksiyonları, Akciğer Kanseri',
      icon: Wind,
      color: 'text-teal-500',
      prevalenceEst: selectedProvince.indicators?.asthma_copd ?? 9.5,
      environmentalDrivers: ['İnce partikül madde PM2.5 ve kaba partikül PM10', 'Troposferik ozon (O3) tepe konsantrasyonları', 'Ev içi biyokütle dumanı ve endüstriyel SO2'],
      correlationNotes: 'Hava kirliliği krizlerinde bronşiyal inflamasyonun şiddetlenmesi mekanistik olarak kanıtlanmıştır (biyolojik nedensellik kanıtı yüksek).',
      scientificRef: 'GOLD 2024 Report & WHO Global Air Quality Guidelines'
    },
    {
      id: 'renal',
      topicId: 'topic-chronic-kidney-disease',
      secondaryTopicIds: ['topic-occupational-heat-diseases', 'topic-cadmium-cd'],
      name: 'Kronik Böbrek Hastalıkları (KBH)',
      sub: 'Nefropati, Prerenal Azotemi, Isı Nefropatisi, Taş Hastalığı',
      icon: Droplets,
      color: 'text-blue-500',
      prevalenceEst: selectedProvince.indicators?.kidney_disease ?? 9.2,
      environmentalDrivers: ['Aşırı terleme ve kronik dehidrasyon (ısı nefropatisi)', 'Ağır metaller (Kadmiyum ve Kurşun proksimal tübül birikimi)', 'Yüksek sodyum ve diyabetik/hipertansif yük'],
      correlationNotes: 'Tarım ve açık alanda çalışan popülasyonlarda sıcak dalgalarında akut ve kronik böbrek hasarı sıklığı artmaktadır.',
      scientificRef: 'WHO & Lancet Heat-Stress Nephropathy Reports; Türksoy VA et al.'
    },
    {
      id: 'diabetes',
      topicId: 'topic-diabetes-mellitus',
      secondaryTopicIds: ['topic-metabolic-syndrome-cvd-ckd', 'topic-microplastics'],
      name: 'Diyabet ve Metabolik Sendrom',
      sub: 'Tip 2 Diyabet, Gestasyonel Diyabet, İnsülin Direnci, Obezite',
      icon: Activity,
      color: 'text-amber-500',
      prevalenceEst: selectedProvince.indicators?.diabetes ?? 13.5,
      environmentalDrivers: ['Hava kirliliği (PM2.5) ve ağır metallere (Cd, Pb, Sb) bağlı oksidatif stres', 'Ultra-işlenmiş gıdalar ve düşük diyet lifi', 'İnsülin cihazı mikroplastik maruziyeti ve yaz ısı stresi'],
      correlationNotes: 'Bölgesel obezite oranı ile diyabet prevalansı korelasyon göstermekle birlikte diyet, sosyoekonomik ve çevresel faktörler birlikte etki eder.',
      scientificRef: 'TURDEP-II, Felek/Türksoy VA (Toxics 2025) & Onat/Türksoy VA (2021)'
    },
    {
      id: 'gastro',
      topicId: 'topic-gi-diseases',
      secondaryTopicIds: ['topic-infectious-food-waterborne', 'topic-water-microbiology'],
      name: 'Gastrointestinal, Gıda & Su Kaynaklı Hastalıklar',
      sub: 'Bakteriyel Gastroenteritler, Üst GİS Kanserleri, Karaciğer Steatozu',
      icon: Apple,
      color: 'text-emerald-500',
      prevalenceEst: selectedProvince.indicators?.gi_disease ?? 5.4,
      environmentalDrivers: ['Sıcak havalarda soğuk zincir kırılmaları ve gıda bozulması', 'İçme suyu rezervuarlarında E. coli / Enterokok kontaminasyonu', 'Yüksek tuz, nitrat ve düşük diyet lifi alımı'],
      correlationNotes: 'Yaz aylarında su ve gıda kaynaklı enfeksiyon sıklığında mevsimsel artış kaydedilmektedir.',
      scientificRef: 'WHO Food Safety Guidelines & DSİ Su Kalite Envanteri'
    },
    {
      id: 'neuro',
      topicId: 'topic-neurological-disorders',
      secondaryTopicIds: ['topic-mental-health-environment', 'topic-lead-pb'],
      name: 'Nörolojik & Çevresel Mental Sağlık Durumları',
      sub: 'Nörogelişimsel Risk, Demans, Afet Sonrası Mental Sağlık',
      icon: Brain,
      color: 'text-purple-500',
      prevalenceEst: selectedProvince.indicators?.neuro_disease ?? 5.2,
      environmentalDrivers: ['PM2.5 partiküllerinin nöroinflamasyon mekanizmaları', 'Ağır metal (Pb, Hg) ve organofosfat pestisit nörotoksisitesi', 'Aşırı sıcak dalgaları, sel ve iklim afetlerinin psikolojik yükü'],
      correlationNotes: 'Hava kirliliği ve kurşun/cıva maruziyeti ile nörolojik çıktılar arasında güçlü epidemiyolojik kanıt raporlanmıştır.',
      scientificRef: 'Environmental Health Perspectives & Lancet Psychiatry'
    }
  ];

  const saltVal = selectedProvince.indicators?.salt_intake ?? 13.8;
  const upfVal = selectedProvince.indicators?.ultra_processed ?? 28;
  const fiberVal = selectedProvince.indicators?.fiber_intake ?? 14.2;
  const nqVal = selectedProvince.indicators?.nutrition_quality ?? 62;

  const nutritionMetrics = [
    {
      name: `Günlük Tuz / Sodyum Tüketimi (${selectedProvince.name})`,
      topicId: 'topic-sodium-salt',
      val: `${saltVal} g / gün`,
      target: '< 5 g/gün tuz (< 2 g sodyum — DSÖ)',
      status: saltVal > 12 ? `Eşik Üstü (+%${Math.round(((saltVal - 5) / 5) * 100)})` : 'Yüksek Tüketim',
      impact: '24 saatlik idrar sodyumu altın standarttır; aşırı alım hipertansiyon, inme ve mide kanseri riskini yükseltir.'
    },
    {
      name: 'Sebze-Meyve & Beslenme Kalitesi İndeksi',
      topicId: 'topic-fruit-vegetables',
      val: `${nqVal} / 100 Puan`,
      target: '≥ 400 g/gün (5 Porsiyon — DSÖ)',
      status: nqVal >= 72 ? 'İyi Düzey' : 'Geliştirilmeli',
      impact: 'Antioksidan ve polifenol kapasitesi hava kirliliğinin yol açtığı oksidatif stresi kısmen tamponlar.'
    },
    {
      name: 'Ultra-İşlenmiş Gıda (UPF — NOVA 4) Oranı',
      topicId: 'topic-ultra-processed-foods',
      val: `Enerjinin %${upfVal}'i`,
      target: 'Mümkün Olduğunca Düşük (< %15)',
      status: upfVal > 25 ? 'Yüksek Tüketim' : 'Orta Düzey',
      impact: 'BK’da enerji payı ~%56’ya ulaşırken Türkiye’de kentsel gençlerde hızla artmaktadır.'
    },
    {
      name: 'Diyet Lifi Alımı & Gıda Erişilebilirliği',
      topicId: 'topic-dietary-fibre',
      val: `${fiberVal} g / gün`,
      target: '25 – 30 g / gün (DSÖ / SACN UK)',
      status: fiberVal < 18 ? 'Yetersiz Lif Alımı' : 'Kabul Edilebilir',
      impact: 'Kardiyometabolik inflamasyon kontrolü ve kolorektal korunma için temel koruyucu belirteçtir.'
    }
  ];

  const activeDisease = diseaseCategories.find((d) => d.id === selectedDiseaseId) || diseaseCategories[0];
  const activeDiseaseKb = getKnowledgeTopicById(activeDisease.topicId);
  const sodiumKb = getKnowledgeTopicById('topic-sodium-salt');

  return (
    <div className="space-y-6">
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
          Çevresel maruziyetler ile kardiyometabolik, solunum ve kronik hastalık göstergelerinin bilimsel epidemiyolojisi — tüm kartlar CLIMED Bilgi Tabanına bağlıdır.
        </p>
      </div>

      {/* CRITICAL SCIENTIFIC DISTINCTION CALLOUT: Correlation vs Association vs Causation */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs space-y-2">
        <div className="flex items-center gap-2 font-bold text-sm">
          <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          <span>BİLİMSEL METODOLOJİ: KORELASYON vs. İLİŞKİ vs. NEDENSELLİK</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-[11px] leading-relaxed">
          <div className="p-2.5 rounded-xl bg-white/70 dark:bg-black/20 border border-amber-300/40">
            <strong className="block text-amber-800 dark:text-amber-300 mb-1">1. İstatistiki Korelasyon (Correlation)</strong>
            İki değişkenin (örneğin bölgesel PM2.5 seviyesi ile astım başvurusu) birlikte artması tek başına nedensellik kanıtlamaz.
          </div>
          <div className="p-2.5 rounded-xl bg-white/70 dark:bg-black/20 border border-amber-300/40">
            <strong className="block text-amber-800 dark:text-amber-300 mb-1">2. Epidemiyolojik İlişki (Association)</strong>
            Karıştırıcı faktörler (yaş, sigara, sosyoekonomik yoksunluk) kontrol edildikten sonra saptanan istatistiki anlamlı risk artışıdır.
          </div>
          <div className="p-2.5 rounded-xl bg-white/70 dark:bg-black/20 border border-amber-300/40">
            <strong className="block text-amber-800 dark:text-amber-300 mb-1">3. Biyolojik Nedensellik (Causation)</strong>
            Bradford Hill kriterleri (doz-yanıt, zamansal öncelik, mekanistik tutarlılık) sağlandığında kabul edilir; ekolojik veriler bireysel tanı yerine geçmez.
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
                    <span className="text-sm font-black font-mono tabular-nums text-slate-800 dark:text-slate-200">
                      ~%{cat.prevalenceEst}
                    </span>
                    <span className="text-[9.5px] text-slate-400 block">Prevalans</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Deep Dive on Active Disease + Live KB Metric Distinction */}
        <div className="lg:col-span-7 bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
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

            <div className="flex items-center gap-2">
              <button
                onClick={() => openKnowledgeTopic(activeDisease.topicId)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Tam Dosyayı Aç
              </button>
              <button
                onClick={() =>
                  askAiTopic(
                    `${selectedProvince.name} bağlamında ${activeDisease.name} için çevresel risk faktörlerini, Türkiye ve Birleşik Krallık epidemiyolojik ölçüt farklarını özetle.`
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-500 transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                AI
              </button>
            </div>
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

          {/* Live 5-Metric Epidemiological Distinction from Structured Knowledge Base */}
          {activeDiseaseKb?.epidemiologicalMetricDistinction && (
            <div className="p-3.5 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 space-y-2 text-[11.5px]">
              <span className="font-bold text-rose-900 dark:text-rose-200 block text-xs">
                Epidemiyolojik Ölçüt Ayrımı (İnsidans · Prevalans · Mortalite · Yatış · Ölüm Payı)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="p-2 rounded-lg bg-white/80 dark:bg-slate-900/60">
                  <strong className="block text-slate-800 dark:text-slate-200">İnsidans</strong>
                  <span className="text-slate-600 dark:text-slate-300">{activeDiseaseKb.epidemiologicalMetricDistinction.incidence}</span>
                </div>
                <div className="p-2 rounded-lg bg-white/80 dark:bg-slate-900/60">
                  <strong className="block text-slate-800 dark:text-slate-200">Prevalans</strong>
                  <span className="text-slate-600 dark:text-slate-300">{activeDiseaseKb.epidemiologicalMetricDistinction.prevalence}</span>
                </div>
                <div className="p-2 rounded-lg bg-white/80 dark:bg-slate-900/60">
                  <strong className="block text-slate-800 dark:text-slate-200">Mortalite (ASMR)</strong>
                  <span className="text-slate-600 dark:text-slate-300">{activeDiseaseKb.epidemiologicalMetricDistinction.mortality}</span>
                </div>
                <div className="p-2 rounded-lg bg-white/80 dark:bg-slate-900/60">
                  <strong className="block text-slate-800 dark:text-slate-200">Hastane Yatışı & Ölüm Payı</strong>
                  <span className="text-slate-600 dark:text-slate-300">
                    {activeDiseaseKb.epidemiologicalMetricDistinction.hospitalAdmissions}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Related Disease Dossiers */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-semibold text-slate-500">Bağlantılı Hastalık Dosyaları:</span>
            {activeDisease.secondaryTopicIds.map((tid) => {
              const rel = getKnowledgeTopicById(tid);
              if (!rel) return null;
              return (
                <button
                  key={tid}
                  onClick={() => openKnowledgeTopic(rel.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/50 text-[11px] font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer"
                >
                  {rel.title}
                  <ArrowUpRight className="w-3 h-3 text-teal-600" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Section: Nutrition Indicators & 4-Tier Data Source Distinction */}
      <div className="bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Ulusal Beslenme Göstergeleri ve Veri Kaynağı Ayrımı
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Türkiye (TBSA) ve Birleşik Krallık (NDNS) karşılaştırmalı beslenme dosyaları — diyet anketi, ulusal gıda arzı, hane harcaması ve bireysel ölçüm farkları.
            </p>
          </div>
          <button
            onClick={() => openKnowledgeTopic('topic-food-insecurity-affordability')}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/50 text-xs font-semibold text-teal-700 dark:text-teal-300 transition cursor-pointer self-start sm:self-auto"
          >
            <span>Gıda Güvencesizliği Dosyası</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {nutritionMetrics.map((nm) => (
            <div key={nm.topicId} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">{nm.name}</span>
                <div className="text-xl font-black text-teal-600 dark:text-teal-400 font-mono tabular-nums">{nm.val}</div>
                <div className="text-[10.5px] text-slate-400">Hedef: {nm.target}</div>
                <span className="inline-block text-[9.5px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                  {nm.status}
                </span>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                  {nm.impact}
                </p>
              </div>
              <button
                onClick={() => openKnowledgeTopic(nm.topicId)}
                className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-[11px] font-semibold text-teal-700 dark:text-teal-300 transition cursor-pointer"
              >
                <span>Beslenme Dosyasını Aç</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* 4-Tier Nutrition Measurement Distinction Strip */}
        {sodiumKb?.dataSourceDistinction && (
          <div className="p-3.5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[11px]">
            <div>
              <strong className="text-emerald-900 dark:text-emerald-200 block mb-0.5">1. Diyet Anketleri</strong>
              <span className="text-slate-600 dark:text-slate-300">{sodiumKb.dataSourceDistinction.dietarySurveys}</span>
            </div>
            <div>
              <strong className="text-emerald-900 dark:text-emerald-200 block mb-0.5">2. Ulusal Gıda Arzı</strong>
              <span className="text-slate-600 dark:text-slate-300">{sodiumKb.dataSourceDistinction.nationalFoodSupply}</span>
            </div>
            <div>
              <strong className="text-emerald-900 dark:text-emerald-200 block mb-0.5">3. Hane Harcaması</strong>
              <span className="text-slate-600 dark:text-slate-300">{sodiumKb.dataSourceDistinction.householdExpenditure}</span>
            </div>
            <div>
              <strong className="text-emerald-900 dark:text-emerald-200 block mb-0.5">4. Bireysel Ölçüm</strong>
              <span className="text-slate-600 dark:text-slate-300">{sodiumKb.dataSourceDistinction.individualMeasurements}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
