import React from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { CLIMED_LOGO_SRC, CLIMED_LOGO_ALT } from '../common/ClimedLogo';
import {
  Globe,
  Map,
  Activity,
  HeartPulse,
  Flame,
  Droplets,
  Apple,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  BookOpen,
  Scale,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const OverviewPage: React.FC = () => {
  const { setActiveTab, selectedProvince, allProvincesList, setAnalysisSubTab, t } = useApp();

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Academic Congress Hero Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-[#101B2D] via-[#17263D] to-[#0D9488]/40 text-white border border-slate-700/80 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
          {/* Official CLIMED Emblem Showcase */}
          <div className="flex-shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-3xl overflow-hidden bg-[#081523] p-1.5 flex items-center justify-center ring-1 ring-cyan-400/40 shadow-2xl shadow-teal-950/60">
            <img
              src={CLIMED_LOGO_SRC}
              alt={CLIMED_LOGO_ALT}
              width={512}
              height={512}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-mono font-bold border border-teal-400/30">
                International British Congress Special Edition
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 text-xs font-medium border border-slate-700">
                Akademik Çevresel Sağlık İstihbaratı
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                CLIMED – Bütünleşik Çevresel Sağlık ve Mekansal Epidemiyoloji Platformu
              </h1>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                İklim değişikliği, hava ve su kirliliği, toksikolojik maruziyet ve beslenme faktörlerinin
                kronik hastalıklar üzerindeki etkilerini Türkiye’nin 81 ili ve Birleşik Krallık genelinde analiz eden
                uluslararası araştırma ve halk sağlığı istihbarat sistemi.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="text-slate-300">
                <span className="text-slate-400 block text-[11px]">Proje Danışmanı:</span>
                <strong className="text-teal-300 font-bold">Prof. Dr. Vugar Ali TÜRKSOY</strong>
              </div>
              <div className="text-slate-300">
                <span className="text-slate-400 block text-[11px]">Araştırma Ekibi:</span>
                <span className="font-medium text-slate-200">Şehmus AYKUT • Fatma Nur AYKUT</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('map')}
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition transform active:scale-95"
                >
                  <Map className="w-4 h-4" />
                  İnteraktif Haritayı Başlat
                </button>
                <button
                  onClick={() => {
                    setActiveTab('analysis');
                    setAnalysisSubTab('comparison');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center gap-1.5 border border-white/20 transition"
                >
                  <Globe className="w-4 h-4 text-teal-300" />
                  Uluslararası Karşılaştırma
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Key Analysis Pillars Executive Overview */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-600" />
              5 Temel Çevresel Sağlık Sütunu
            </h2>
            <DemoBadge variant="compact" />
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t('selectedLocation')}: <strong>{selectedProvince.name}</strong> ({selectedProvince.region}) • {selectedProvince.dataQuality}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {/* Pillar 1: Toxic Exposure */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center font-bold text-sm">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Toksik Maruziyet
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white">
                {selectedProvince.indicators.pm25} <span className="text-xs font-normal text-slate-500">µg/m³ PM2.5</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              DSÖ Kılavuz Değeri: 5 µg/m³. {selectedProvince.indicators.pm25 > 25 ? '⚠️ Eşik üstü partikül yükü.' : '✓ Makul seviye.'}
            </p>
          </div>

          {/* Pillar 2: Nutrition */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-sm">
              <Apple className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Beslenme Riski
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white">
                {selectedProvince.indicators.salt_intake} <span className="text-xs font-normal text-slate-500">g/gün Tuz</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              DSÖ önerisi &lt;5g. Türkiye ortalaması 14.2g ile yüksek vasküler yük oluşturmaktadır.
            </p>
          </div>

          {/* Pillar 3: Chronic Diseases */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center font-bold text-sm">
              <HeartPulse className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Kardiyorespiratuar
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white">
                %{selectedProvince.indicators.cardio_disease} <span className="text-xs font-normal text-slate-500">Kardiyo</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              Astım/KOAH: %{selectedProvince.indicators.asthma_copd}. Hava kirliliğiyle pozitif korelasyon.
            </p>
          </div>

          {/* Pillar 4: Climate & Weather */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-sm">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                İklim & Sıcaklık
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white">
                {selectedProvince.indicators.avg_temp}°C <span className="text-xs font-normal text-slate-500">Ortalama</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              Aşırı sıcak gün sayısı: {selectedProvince.indicators.extreme_heat} gün. UTCI Termal Konfor: {selectedProvince.indicators.utci_thermal}.
            </p>
          </div>

          {/* Pillar 5: Environment Quality */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-2 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold text-sm">
              <Droplets className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Su & Çevre Skoru
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white">
                {selectedProvince.indicators.water_quality} <span className="text-xs font-normal text-slate-500">/ 100 WQI</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              Çevresel kırılganlık indeksi: {selectedProvince.indicators.env_vulnerability}/100.
            </p>
          </div>
        </div>
      </div>

      {/* Two Direct Action Feature Portals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Portal 1: Interactive Spatial Map */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-teal-900/10 to-teal-900/20 dark:from-teal-950/40 dark:to-teal-900/40 border border-teal-200 dark:border-teal-800/80 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-teal-700 dark:text-teal-300 font-bold text-xs uppercase tracking-wider">
              <Map className="w-4 h-4" />
              <span>Harita Bölümü (Dedicated Map Section)</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Türkiye 81 İl ve İlçe Düzeyi Mekansal Analiz Haritası
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              OpenStreetMap ve Leaflet altyapısıyla hazırlanan işaretçi tabanlı (marker-based) haritada 81 il ve şematik ilçe referans noktalarını,
              nitel il profillerini ve sentetik/demo gösterge zaman serilerini inceleyebilirsiniz (doğrulanmış sınır poligonu veya koroplet içermez).
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {allProvincesList.length} İl • {allProvincesList.reduce((acc, p) => acc + p.districts.length, 0)} İlçe (Şematik Nokta) • 36 Gösterge
            </span>
            <button
              onClick={() => setActiveTab('map')}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition"
            >
              <span>Haritayı Aç</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Portal 2: International Comparison */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-900/10 to-indigo-900/20 dark:from-indigo-950/40 dark:to-indigo-900/40 border border-indigo-200 dark:border-indigo-800/80 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-xs uppercase tracking-wider">
              <Globe className="w-4 h-4" />
              <span>Uluslararası Karşılaştırma Modülü</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Türkiye vs Birleşik Krallık (İngiltere, İskoçya, Galler, K. İrlanda)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              İki ülkenin ulusal izleme ağları (ÇŞİDB UHKİA ve DEFRA AURN), yaşa göre standardize ölüm hızları (ASMR),
              ve ERA5-Land biyometeorolojik parametreleri ile çok yönlü epidemiyolojik kıyaslama yapın.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              ASMR Standardizasyonu • 67M UK vs 85M TR
            </span>
            <button
              onClick={() => {
                setActiveTab('analysis');
                setAnalysisSubTab('comparison');
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition"
            >
              <span>Karşılaştırmaya Git</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sentinel Health Alerts & Methodological Guardrails */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Scale className="w-4 h-4 text-teal-600" />
          Epidemiyolojik İlkeler ve Bilimsel Sorumluluk Beyanı
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60">
            <strong className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
              • Korelasyon ve Nedensellik (Causation vs Correlation):
            </strong>
            Çevresel maruziyet haritalarında gözlenen istatistiksel birliktelikler (associations) doğrudan bireysel klinik neden-sonuç ilişkisi olarak yorumlanamaz. Ekolojik yanılgıdan (ecological fallacy) kaçınmak için popülasyon verileri ile bireysel sağlık kayıtları ayrıştırılmalıdır.
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60">
            <strong className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
              • Tıbbi Teşhis ve Tedavi Sınırı:
            </strong>
            CLIMED, akademik bir araştırma prototipidir; klinik tanı veya reçeteleme sistemi değildir. Bireysel tıbbi kararlarınız ve ilaç kullanımınız için daima uzman hekiminize danışınız.
          </div>
        </div>
      </div>
    </div>
  );
};
