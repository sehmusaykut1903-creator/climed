import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { TrendChart } from '../common/Charts';
import {
  CloudSun,
  Wind,
  Droplets,
  Layers,
  Activity,
  Flame,
  MapPin,
  BookOpen,
  ArrowUpRight
} from 'lucide-react';

export const EnvironmentPage: React.FC = () => {
  const { selectedProvince, openKnowledgeTopic, openRegionProfile } = useApp();
  const [activeCategory, setActiveCategory] = useState<'climate' | 'air' | 'water' | 'soil'>('air');

  // Synthetic trend arrays
  const airTrends = [
    { label: '00:00', value: +(selectedProvince.indicators.pm25 * 0.9).toFixed(1) },
    { label: '04:00', value: +(selectedProvince.indicators.pm25 * 0.8).toFixed(1) },
    { label: '08:00', value: +(selectedProvince.indicators.pm25 * 1.3).toFixed(1) },
    { label: '12:00', value: +(selectedProvince.indicators.pm25 * 1.1).toFixed(1) },
    { label: '16:00', value: +(selectedProvince.indicators.pm25 * 1.0).toFixed(1) },
    { label: '20:00', value: +(selectedProvince.indicators.pm25 * 1.4).toFixed(1) },
  ];

  const categories = [
    { id: 'air', label: 'Hava Kalitesi & Gazlar', icon: Wind, badge: '5 Kirletici' },
    { id: 'climate', label: 'İklim & Aşırı Hava', icon: CloudSun, badge: 'MGM & ERA5' },
    { id: 'water', label: 'Su Kalitesi & Havza', icon: Droplets, badge: 'DSİ Analizi' },
    { id: 'soil', label: 'Toprak & Toksikoloji', icon: Layers, badge: 'Ağır Metal' },
  ];

  return (
    <div className="space-y-6">
      <DemoBadge variant="banner" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Çevresel İstihbarat & Biyo-Maruziyet Takibi
            </h1>
            <DemoBadge variant="compact" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {selectedProvince.name} ili çevresel kirleticileri, iklim değişkenleri ve toksikolojik parametre analizi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-teal-600" />
            Seçili İl: <strong className="text-teal-600 dark:text-teal-400">{selectedProvince.name}</strong>
          </span>
          <button
            onClick={() => openRegionProfile(selectedProvince.region)}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 border border-teal-500/40 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition flex items-center gap-1.5 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            {selectedProvince.region} Bölge Profili
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as 'climate' | 'air' | 'water' | 'soil')}
              className={`p-3 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white border-transparent shadow-md shadow-teal-500/20'
                  : 'bg-white dark:bg-[#17263D] border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-teal-600'}`} />
                <span className="text-xs font-bold">{cat.label}</span>
              </div>
              <span
                className={`text-[9.5px] font-mono px-1.5 py-0.5 rounded ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                }`}
              >
                {cat.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category A: Air Quality (PM2.5, PM10, NO2, O3, SO2) */}
      {activeCategory === 'air' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                name: 'PM2.5',
                topicId: 'topic-pm25',
                fullName: 'İnce Partikül Madde (<2.5 µm)',
                val: selectedProvince.indicators.pm25,
                unit: 'µg/m³',
                limit: '5 µg/m³ yıllık · 15 µg/m³ 24-saat (DSÖ 2021)',
                status: selectedProvince.indicators.pm25 > 25 ? 'Kritik Seviye' : 'Orta Seviye',
                source: 'UHKİA Sürekli İzleme Ağı',
                res: 'İlçe / İstasyon Bazlı',
                explanation: 'Alveollere kadar derinlemesine penetre olan partiküller vasküler endotel hasarına ve sistemik yangıya neden olur.'
              },
              {
                name: 'PM10',
                topicId: 'topic-pm10',
                fullName: 'Kaba Partikül Madde (<10 µm)',
                val: selectedProvince.indicators.pm10,
                unit: 'µg/m³',
                limit: '15 µg/m³ yıllık · 45 µg/m³ 24-saat (DSÖ 2021)',
                status: selectedProvince.indicators.pm10 > 50 ? 'Yüksek' : 'Kabul Edilebilir',
                source: 'ÇŞİDB Sensör İstasyonu',
                res: 'İstasyon Bazlı',
                explanation: 'Üst solunum yollarını irrite eder, KOAH ve astım alevlenmelerinde hastaneye acil yatışları tetikler.'
              },
              {
                name: 'NO2',
                topicId: 'topic-no2',
                fullName: 'Azot Dioksit',
                val: selectedProvince.indicators.no2,
                unit: 'µg/m³',
                limit: '10 µg/m³ yıllık · 25 µg/m³ 24-saat (DSÖ 2021)',
                status: selectedProvince.indicators.no2 > 40 ? 'Trafik Yoğunluğu' : 'Normal',
                source: 'Trafik & Şehir İstasyonları',
                res: 'Kentsel Grid',
                explanation: 'Fosil yakıt ve taşıt egzozlarından kaynaklanır; bronşiyal mukozada hiperreaktiviteye yol açar.'
              },
              {
                name: 'O3',
                topicId: 'topic-ozone-o3',
                fullName: 'Yer Seviyesi Ozon',
                val: selectedProvince.indicators.o3,
                unit: 'µg/m³',
                limit: '60 µg/m³ zirve mevsim · 100 µg/m³ 8-saat (DSÖ 2021)',
                status: selectedProvince.indicators.o3 > 50 ? 'Güneş Işığı Zirvesi' : 'Düşük',
                source: 'Fotokimyasal Ölçüm Ağı',
                res: 'Bölgesel Model',
                explanation: 'Güneş ışığı ve azot oksitlerin tepkimesiyle oluşur; sıcak öğle saatlerinde solunum kapasitesini kısıtlar.'
              },
              {
                name: 'SO2',
                topicId: 'topic-so2',
                fullName: 'Kükürt Dioksit',
                val: selectedProvince.indicators.so2,
                unit: 'µg/m³',
                limit: '40 µg/m³ 24-saat · 500 µg/m³ 10-dk (DSÖ 2021)',
                status: selectedProvince.indicators.so2 > 20 ? 'Sanayi/Kömür Kaynaklı' : 'Düşük',
                source: 'Sanayi İzleme İstasyonları',
                res: 'Noktasal Sensör',
                explanation: 'Kömürlü termik santraller ve kalitesiz ısınma yakıtlarından kaynaklanır; asit yağmuru ve mukozal tahriş yapar.'
              }
            ].map((pollutant) => (
              <div
                key={pollutant.name}
                className="bg-white dark:bg-[#17263D] p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-black text-slate-900 dark:text-white">
                      {pollutant.name}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300">
                      {pollutant.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{pollutant.fullName}</p>
                </div>

                <div className="my-1">
                  <div className="text-2xl font-black text-teal-600 dark:text-teal-400 font-mono tabular-nums">
                    {pollutant.val} <span className="text-xs font-normal text-slate-400">{pollutant.unit}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">Eşik: {pollutant.limit}</div>
                </div>

                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  {pollutant.explanation}
                </p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="text-[9.5px] text-slate-400 space-y-0.5">
                    <div>Kaynak: <strong>{pollutant.source}</strong></div>
                    <div>Çözünürlük: {pollutant.res}</div>
                  </div>
                  <button
                    onClick={() => openKnowledgeTopic(pollutant.topicId)}
                    className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/50 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-[11px] font-semibold text-teal-700 dark:text-teal-300 transition cursor-pointer"
                  >
                    <span>Bilimsel Dosyayı Aç</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Diurnal Trend Chart */}
          <div className="bg-white dark:bg-[#17263D] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-3">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                  {selectedProvince.name} - 24 Saatlik PM2.5 Seyri (Trafik & Sanayi Zirveleri)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sabah 08:00 ve Akşam 20:00 trafik/ısınma piklerinin simülasyonu
                </p>
              </div>
              <DemoBadge variant="compact" />
            </div>

            <TrendChart
              data={airTrends}
              color="#0D9488"
              unit="µg/m³"
              height={160}
              label="Saatlik PM2.5 Seyri"
            />
          </div>
        </div>
      )}

      {/* Category B: Climate */}
      {activeCategory === 'climate' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: 'Sıcak Dalgası ve Ekstrem Isı İndeksi',
                topicId: 'topic-heatwaves',
                icon: Flame,
                iconClass: 'text-rose-500',
                val: `${selectedProvince.indicators.heatwave_index}`,
                unit: '/ 5.0 Kategori',
                desc: 'Gözlem periyodunda 35°C üzerindeki ardışık gün sayısı ve gece minimum sıcaklıkların 22°C altına inmemesiyle hesaplanan termal yük katsayısı.',
                src: 'MGM & Copernicus Climate Change Service (ERA5)'
              },
              {
                title: 'Meteorolojik Kuraklık İndeksi (SPI)',
                topicId: 'topic-drought-water-stress',
                icon: Droplets,
                iconClass: 'text-cyan-500',
                val: `${selectedProvince.indicators.drought_spi}`,
                unit: 'SPI-12',
                desc: 'Standartlaştırılmış Yağış İndeksi (SPI 12 Aylık): Tarımsal rekolte ve yeraltı su seviyelerindeki düşüşün su kaynakları üzerindeki yükü.',
                src: 'MGM Hidrometeoroloji Dairesi Raporları'
              },
              {
                title: 'Termal Konfor & Evrensel İklim İndeksi (UTCI)',
                topicId: 'topic-thermal-stress-utci-wbgt',
                icon: Activity,
                iconClass: 'text-indigo-500',
                val: `${selectedProvince.indicators.utci_thermal}°C`,
                unit: 'Hissedilen',
                desc: `Rüzgar hızı, radyasyon ve %${selectedProvince.indicators.humidity} bağıl nem hesaba katılarak vücut çekirdek sıcaklığındaki ısı depolama oranı.`,
                src: 'ECMWF Termal Biyoklimatoloji Katmanı'
              }
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.topicId}
                  className="bg-white dark:bg-[#17263D] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2.5">
                    <div className={`flex items-center gap-2 font-bold text-sm ${card.iconClass}`}>
                      <Icon className="w-4 h-4" /> {card.title}
                    </div>
                    <div className="text-3xl font-black text-slate-900 dark:text-white font-mono tabular-nums">
                      {card.val} <span className="text-xs font-normal text-slate-400">{card.unit}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{card.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="text-[10px] text-slate-400">Kaynak: {card.src}</div>
                    <button
                      onClick={() => openKnowledgeTopic(card.topicId)}
                      className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/50 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-xs font-semibold text-teal-700 dark:text-teal-300 transition cursor-pointer"
                    >
                      <span>Bilimsel Mekanizma & Eşikler</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Category C: Water Quality */}
      {activeCategory === 'water' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#17263D] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2">
              İçme Suyu, Havza Parametreleri ve Ağır Metal İzleme
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Devlet Su İşleri (DSİ) ve İl Halk Sağlığı Laboratuvarları standart numune analizleri — çevresel su matrisi ile insan biyomonitörizasyonu ayrımlı bilgi dosyalarına bağlıdır.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                {
                  name: 'Arsenik (As)',
                  topicId: 'topic-arsenic-as',
                  val: `${selectedProvince.indicators.arsenic ?? 2.6} µg/L`,
                  limit: '< 10 µg/L (DSÖ / İnsani Tüketim)',
                  status: (selectedProvince.indicators.arsenic ?? 2.6) > 7 ? 'İzleme Gerekli' : 'Güvenli Eşikte'
                },
                {
                  name: 'Kurşun (Pb)',
                  topicId: 'topic-lead-pb',
                  val: `${selectedProvince.indicators.lead ?? 2.1} µg/L`,
                  limit: '< 10 µg/L (İçme Suyu)',
                  status: (selectedProvince.indicators.lead ?? 2.1) > 4.5 ? 'Orta Düzey' : 'Düşük Düzey'
                },
                {
                  name: 'Yeraltı Suyu & Nitrat / PFAS',
                  topicId: 'topic-groundwater-runoff',
                  val: `${selectedProvince.indicators.water_chemicals ?? 29} / 100`,
                  limit: '< 40 İndeks · NO3 < 50 mg/L',
                  status: (selectedProvince.indicators.water_chemicals ?? 29) > 40 ? 'Sanayi Baskısı' : 'Normal Aralık'
                },
                {
                  name: 'İçme Suyu Mikrobiyolojisi (WQI)',
                  topicId: 'topic-water-microbiology',
                  val: `${selectedProvince.indicators.water_quality ?? 78} / 100`,
                  limit: 'E. coli: 0 CFU / 100 mL',
                  status: (selectedProvince.indicators.water_quality ?? 78) >= 80 ? 'Yüksek Kalite' : 'Orta-İyi Düzey'
                },
              ].map((item) => (
                <div key={item.name} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex flex-col justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">{item.name}</span>
                    <div className="text-lg font-black text-teal-600 dark:text-teal-400 font-mono tabular-nums my-1">{item.val}</div>
                    <span className="text-[10px] text-slate-400 block">{item.limit}</span>
                    <span className="inline-block mt-2 text-[9.5px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                      {item.status}
                    </span>
                  </div>
                  <button
                    onClick={() => openKnowledgeTopic(item.topicId)}
                    className="w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-[11px] font-semibold text-teal-700 dark:text-teal-300 transition cursor-pointer"
                  >
                    <span>Toksikoloji Dosyası</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Category D: Soil & Toxicological Exposure */}
      {activeCategory === 'soil' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#17263D] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                  Toprak Kirliliği, Sanayi Toksikolojisi ve Biyobirikim Riski
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Prof. Dr. Vugar Ali TÜRKSOY ve araştırma grubunun biyolojik monitörizasyon modelleri referans alınmıştır.
                </p>
              </div>
              <DemoBadge variant="compact" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: 'Kadmiyum (Cd) & Böbrek Yükü',
                  topicId: 'topic-cadmium-cd',
                  desc: 'Gübreleme ve fosfat madenciliği kaynaklı birikim; proksimal tübül fonksiyon bozukluğu riskiyle ilişkilendirilir.',
                  metric: `${selectedProvince.name} Kadmiyum: ${selectedProvince.indicators.cadmium ?? 1.1} µg/L (${(selectedProvince.indicators.cadmium ?? 1.1) > 2 ? 'Yüksek İzlem' : 'Orta'})`
                },
                {
                  title: 'Kurşun (Pb) & Nörotoksisite',
                  topicId: 'topic-lead-pb',
                  desc: 'Eski endüstriyel tesis civarında toprak ve toz biyomonitörizasyonu; çocuk gelişiminde hassas izlem gerektirir.',
                  metric: `${selectedProvince.name} Kurşun: ${selectedProvince.indicators.lead ?? 2.1} µg/dL (${(selectedProvince.indicators.lead ?? 2.1) > 4 ? 'Hassas Gruplar' : 'Düşük-Orta'})`
                },
                {
                  title: 'Toprak Kontaminasyonu, Pestisit & Mikroplastik',
                  topicId: 'topic-soil-contamination',
                  desc: 'Organofosfat ve endüstriyel kalıntıların yüzey akışıyla tarım topraklarına ve içme suyu rezervuarlarına taşınma riski.',
                  metric: `Toprak Yükü: ${selectedProvince.indicators.soil_contamination ?? 2.4} / 5 • Kalite: ${selectedProvince.indicators.soil_quality ?? 69}/100`
                }
              ].map((card) => (
                <div key={card.topicId} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{card.title}</span>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{card.desc}</p>
                    <div className="mt-2 text-xs font-mono font-bold text-teal-600 dark:text-teal-400">
                      {card.metric}
                    </div>
                  </div>
                  <button
                    onClick={() => openKnowledgeTopic(card.topicId)}
                    className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-xs font-semibold text-teal-700 dark:text-teal-300 transition cursor-pointer"
                  >
                    <span>Biyobelirteç & Toksikoloji Dosyası</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Extra Quick Links to Emerging Toxicology Records */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-slate-500">Diğer Toksikoloji Dosyaları:</span>
              {[
                { id: 'topic-mercury-hg', label: 'Cıva (Hg)' },
                { id: 'topic-nickel-ni', label: 'Nikel (Ni)' },
                { id: 'topic-chromium-cr', label: 'Krom (Cr VI)' },
                { id: 'topic-pesticides', label: 'Pestisitler' },
                { id: 'topic-pfas', label: 'PFAS' },
                { id: 'topic-microplastics', label: 'Mikroplastikler' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => openKnowledgeTopic(item.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/50 text-[11px] font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer"
                >
                  {item.label}
                  <ArrowUpRight className="w-3 h-3 text-teal-600" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
