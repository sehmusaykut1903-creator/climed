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
  AlertTriangle,
  Info,
  Calendar,
  Flame,
  ShieldCheck,
  TrendingUp,
  MapPin
} from 'lucide-react';

export const EnvironmentPage: React.FC = () => {
  const { selectedProvince } = useApp();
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
      {/* Top Banner Notice */}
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

        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-teal-600" />
            Seçili İl: <strong className="text-teal-600 dark:text-teal-400">{selectedProvince.name}</strong>
          </span>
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
              onClick={() => setActiveCategory(cat.id as any)}
              className={`p-3 rounded-2xl border text-left transition flex items-center justify-between ${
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
                fullName: 'İnce Partikül Madde (<2.5 µm)',
                val: selectedProvince.indicators.pm25,
                unit: 'µg/m³',
                limit: '5 µg/m³ (WHO Yıllık Kılavuzu)',
                status: selectedProvince.indicators.pm25 > 25 ? 'Kritik Seviye' : 'Orta Seviye',
                source: 'UHKİA Sürekli İzleme Ağı',
                date: selectedProvince.lastUpdated,
                res: 'İlçe / İstasyon Bazlı',
                explanation: 'Alveollere kadar derinlemesine penetre olan partiküller vasküler endotel hasarına ve sistemik yangıya neden olur.'
              },
              {
                name: 'PM10',
                fullName: 'Kaba Partikül Madde (<10 µm)',
                val: selectedProvince.indicators.pm10,
                unit: 'µg/m³',
                limit: '15 µg/m³ (WHO Kılavuzu)',
                status: selectedProvince.indicators.pm10 > 50 ? 'Yüksek' : 'Kabul Edilebilir',
                source: 'ÇŞİDB Sensör İstasyonu',
                date: selectedProvince.lastUpdated,
                res: 'İstasyon Bazlı',
                explanation: 'Üst solunum yollarını irrite eder, KOAH ve astım alevlenmelerinde hastaneye acil yatışları tetikler.'
              },
              {
                name: 'NO2',
                fullName: 'Azot Dioksit',
                val: selectedProvince.indicators.no2,
                unit: 'µg/m³',
                limit: '25 µg/m³ (WHO Kılavuzu)',
                status: selectedProvince.indicators.no2 > 40 ? 'Trafik Yoğunluğu' : 'Normal',
                source: 'Trafik & Şehir İstasyonları',
                date: selectedProvince.lastUpdated,
                res: 'Kentsel Grid',
                explanation: 'Fosil yakıt ve taşıt egzozlarından kaynaklanır; bronşiyal mukozada hiperreaktiviteye yol açar.'
              },
              {
                name: 'O3',
                fullName: 'Yer Seviyesi Ozon',
                val: selectedProvince.indicators.o3,
                unit: 'µg/m³',
                limit: '60 µg/m³ (8 saatlik tepe)',
                status: selectedProvince.indicators.o3 > 50 ? 'Güneş Işığı Zirvesi' : 'Düşük',
                source: 'Fotokimyasal Ölçüm Ağı',
                date: selectedProvince.lastUpdated,
                res: 'Bölgesel Model',
                explanation: 'Güneş ışığı ve azot oksitlerin tepkimesiyle oluşur; sıcak öğle saatlerinde solunum kapasitesini kısıtlar.'
              },
              {
                name: 'SO2',
                fullName: 'Kükürt Dioksit',
                val: selectedProvince.indicators.so2,
                unit: 'µg/m³',
                limit: '40 µg/m³ (24 saatlik tepe)',
                status: selectedProvince.indicators.so2 > 20 ? 'Sanayi/Kömür Kaynaklı' : 'Düşük',
                source: 'Sanayi İzleme İstasyonları',
                date: selectedProvince.lastUpdated,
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
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold text-slate-600 dark:text-slate-300">
                      {pollutant.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{pollutant.fullName}</p>
                </div>

                <div className="my-1">
                  <div className="text-2xl font-black text-teal-600 dark:text-teal-400 font-mono">
                    {pollutant.val} <span className="text-xs font-normal text-slate-400">{pollutant.unit}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">Eşik: {pollutant.limit}</div>
                </div>

                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  {pollutant.explanation}
                </p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[9.5px] text-slate-400 space-y-0.5">
                  <div>Kaynak: <strong>{pollutant.source}</strong></div>
                  <div>Çözünürlük: {pollutant.res}</div>
                  <div>Güvenilirlik: <span className="text-emerald-500 font-bold">Yüksek</span></div>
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

      {/* Category B: Climate (Temperature, Humidity, Heatwaves, Extreme Weather) */}
      {activeCategory === 'climate' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-[#17263D] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-rose-500 font-bold text-sm">
                <Flame className="w-4 h-4" /> Sıcak Dalgası ve Ekstrem Isı İndeksi
              </div>
              <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
                {selectedProvince.indicators.heatwave_index} <span className="text-sm font-normal text-slate-400">/ 5.0 Kategori</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Gözlem periyodunda 35°C üzerindeki ardışık gün sayısı ve gece minimum sıcaklıkların 22°C altına inmemesiyle hesaplanan termal yük katsayısı.
              </p>
              <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                Kaynak: MGM & Copernicus Climate Change Service (ERA5)
              </div>
            </div>

            <div className="bg-white dark:bg-[#17263D] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-cyan-500 font-bold text-sm">
                <Droplets className="w-4 h-4" /> Meteorolojik Kuraklık İndeksi (SPI)
              </div>
              <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
                {selectedProvince.indicators.drought_spi} <span className="text-sm font-normal text-amber-500 font-sans font-bold">Kuraklık İndeksi</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Standartlaştırılmış Yağış İndeksi (SPI 12 Aylık): Tarımsal rekolte ve yeraltı su seviyelerindeki düşüşün su kaynakları üzerindeki yükü.
              </p>
              <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                Kaynak: MGM Hidrometeoroloji Dairesi Raporları
              </div>
            </div>

            <div className="bg-white dark:bg-[#17263D] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-indigo-500 font-bold text-sm">
                <Activity className="w-4 h-4" /> Termal Konfor & Evrensel İklim İndeksi (UTCI)
              </div>
              <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
                {selectedProvince.indicators.utci_thermal}°C <span className="text-xs font-normal text-slate-400">Hissedilen</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Rüzgar hızı, radyasyon ve %{selectedProvince.indicators.humidity} bağıl nem hesaba katılarak vücut çekirdek sıcaklığındaki ısı depolama oranı.
              </p>
              <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                Kaynak: ECMWF Termal Biyoklimatoloji Katmanı
              </div>
            </div>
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
              Devlet Su İşleri (DSİ) ve İl Halk Sağlığı Laboratuvarları standart numune analizleri (Gösterim Verisi).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { name: 'Arsenik (As)', val: '2.4 µg/L', limit: '< 10 µg/L (İnsani Tüketim Standartı)', status: 'Güvenli Eşikte' },
                { name: 'Kurşun (Pb)', val: '1.8 µg/L', limit: '< 10 µg/L', status: 'Düşük Düzey' },
                { name: 'Nitrat (NO3)', val: '12.6 mg/L', limit: '< 50 mg/L', status: 'Tarımsal Drenaj Normal' },
                { name: 'Koliform Bakteri', val: '0 KOB/100 mL', limit: '0 KOB (Mikrobiyolojik Sıfır)', status: 'Dezenfekte / Negatif' },
              ].map((item) => (
                <div key={item.name} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">{item.name}</span>
                  <div className="text-lg font-black text-teal-600 dark:text-teal-400 font-mono my-1">{item.val}</div>
                  <span className="text-[10px] text-slate-400 block">{item.limit}</span>
                  <span className="inline-block mt-2 text-[9.5px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    {item.status}
                  </span>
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
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Kadmiyum (Cd) & Böbrek Yükü</span>
                <p className="text-xs text-slate-500 mt-1">
                  Gübreleme ve fosfat madenciliği kaynaklı birikim; proksimal tübül fonksiyon bozukluğu riskiyle ilişkilendirilir.
                </p>
                <div className="mt-2 text-xs font-mono font-bold text-teal-600">
                  Bölgesel Risk Katsayısı: 1.8 (Orta)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Kurşun (Pb) & Nörotoksisite</span>
                <p className="text-xs text-slate-500 mt-1">
                  Eski endüstriyel tesis civarında toprak ve toz biyomonitörizasyonu; çocuk gelişiminde hassas izlem gerektirir.
                </p>
                <div className="mt-2 text-xs font-mono font-bold text-teal-600">
                  Bölgesel Risk Katsayısı: 2.1 (Hassas Gruplar)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Pestisit Kalıntıları & Endokrin</span>
                <p className="text-xs text-slate-500 mt-1">
                  Organofosfat ve triazol kalıntılarının yüzey akışıyla içme suyu rezervuarlarına taşınma riski.
                </p>
                <div className="mt-2 text-xs font-mono font-bold text-emerald-600">
                  Bölgesel Risk Katsayısı: 1.2 (Düşük)
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
