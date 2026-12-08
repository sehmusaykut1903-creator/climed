import { CountryProfile, UniversalAdminUnit } from '../types/geography';
import { allProvinces } from './provincesData';
import { UK_COUNTRY_PROFILES, UK_LOCAL_AUTHORITIES } from './ukGeographyData';

export const TURKEY_COUNTRY_PROFILE: CountryProfile = {
  code: 'TR',
  name: 'Türkiye',
  nativeName: 'Türkiye Cumhuriyeti',
  capital: 'Ankara',
  population: 85372377,
  areaKm2: 783562,
  centerLat: 39.1667,
  centerLng: 35.6667,
  defaultZoom: 6,
  adminLevel1Label: 'İl (Province)',
  adminLevel2Label: 'İlçe (District)',
  currency: 'TRY (₺)',
  primaryLanguage: 'Türkçe',
  officialAirNetwork: 'ÇŞİDB Ulusal Hava Kalitesi İzleme Ağı (UHKİA)',
  officialHealthAgency: 'T.C. Sağlık Bakanlığı',
  officialStatsAgency: 'Türkiye İstatistik Kurumu (TÜİK)',
  officialMetAgency: 'Meteoroloji Genel Müdürlüğü (MGM)',
  metadata: {
    boundarySource: 'Harita Genel Müdürlüğü (HGM) & TÜİK İdari Mülki Sınır Veri Tabanı',
    boundaryVersion: 'İl ve İlçe İdari Taksimatı v2024.2',
    validityDate: '2024-2026',
    crs: 'EPSG:4326 (WGS84)',
    license: 'T.C. Resmî İstatistiki Veri Kullanım Lisansı',
    officialSourceUrl: 'https://www.harita.gov.tr'
  },
  indicators: {
    pm25: 32.4,
    pm10: 54.8,
    no2: 32.5,
    so2: 7.2,
    o3: 52.0,
    heavy_metals: 2.8,
    lead: 1.8,
    cadmium: 0.45,
    arsenic: 0.95,
    water_chemicals: 28.5,
    soil_contamination: 24.2,

    salt_intake: 14.2,
    fiber_intake: 14.5,
    ultra_processed: 28.5,
    nutrition_quality: 52.8,
    obesity_rate: 32.1,
    nutrition_vulnerability: 36.4,

    cardio_disease: 21.4,
    respiratory_disease: 15.6,
    asthma_copd: 14.2,
    kidney_disease: 8.8,
    diabetes: 14.1,
    gi_disease: 6.5,
    neuro_disease: 5.1,

    avg_temp: 15.1,
    extreme_heat: 22,
    heatwave_index: 3.4,
    drought_spi: -0.68,
    humidity: 58,
    precipitation: 414.9,
    utci_thermal: 23.4,

    water_quality: 71,
    soil_quality: 68,
    air_quality_aqi: 72,
    env_vulnerability: 46,
    eco_risk: 48
  }
};

export const ALL_COUNTRY_PROFILES: CountryProfile[] = [
  TURKEY_COUNTRY_PROFILE,
  UK_COUNTRY_PROFILES['GB-ENG'],
  UK_COUNTRY_PROFILES['GB-SCT'],
  UK_COUNTRY_PROFILES['GB-WLS'],
  UK_COUNTRY_PROFILES['GB-NIR']
];

// Transform Turkish provinces into UniversalAdminUnit format (marker-based synthetic demo indicators)
export const TURKEY_ADMIN_UNITS: UniversalAdminUnit[] = allProvinces.map((p) => ({
  id: `TR-${p.plate}`,
  countryCode: 'TR',
  countryName: 'Türkiye',
  adminLevel: 1,
  code: p.plate,
  name: p.name,
  nativeName: p.name,
  parentIdentifier: 'TR',
  regionName: p.region,
  lat: p.lat,
  lng: p.lng,
  population: p.population,
  hasReliableData: false,
  dataQuality: p.dataQuality,
  notes: `81 İl Referans Noktası (${p.region}) — Sayısal il göstergeleri sentetik/demo modelidir; sınır poligonu içermez.`,
  monitoringStationsCount: p.districts.filter((d) => d.hasReliableData).length,
  indicators: p.indicators,
  metadata: {
    boundarySource: 'CLIMED İşaretçi Tabanlı Gösterim (TÜİK / HGM İl Referans Listesi — Poligon İçermez)',
    boundaryVersion: 'İl Merkezi Nokta Koordinatları (WGS84)',
    validityDate: '2024-2026',
    crs: 'EPSG:4326',
    license: 'TÜİK Açık Veri (Referans Kodları)',
    officialSourceUrl: 'https://tuik.gov.tr'
  }
}));

// Map marker collection: 81 Turkey provincial marker units + 9 representative UK local-authority marker points.
// NOTE: Full UK administrative reference lists (9 + 32 + 22 + 11 units) are maintained separately in UK_ADMIN_HIERARCHY.
export const ALL_INTERNATIONAL_ADMIN_UNITS: UniversalAdminUnit[] = [
  ...TURKEY_ADMIN_UNITS,
  ...UK_LOCAL_AUTHORITIES
];

// Helper search function across both countries, provinces, councils, and districts
export function searchAdminUnits(query: string, countryFilter?: string): UniversalAdminUnit[] {
  if (!query || query.trim().length === 0) {
    if (!countryFilter || countryFilter === 'ALL') return ALL_INTERNATIONAL_ADMIN_UNITS;
    return ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode === countryFilter);
  }

  const q = query.toLowerCase().trim();
  return ALL_INTERNATIONAL_ADMIN_UNITS.filter((unit) => {
    const matchesCountry = !countryFilter || countryFilter === 'ALL' || unit.countryCode === countryFilter;
    const matchesName = unit.name.toLowerCase().includes(q) ||
                        (unit.nativeName && unit.nativeName.toLowerCase().includes(q)) ||
                        unit.code.toLowerCase().includes(q) ||
                        (unit.regionName && unit.regionName.toLowerCase().includes(q));
    return matchesCountry && matchesName;
  });
}

// ============================================================================
// VERIFIED 2025–2026 TURKEY–UK COMPARATIVE BENCHMARKS (CLIMED AUDIT SYNC)
// ============================================================================

export interface WhoAqgRow {
  pollutant: string;
  symbol: string;
  annualWho: string;
  shortTermWho: string;
  averagingPeriodNote: string;
  statutoryComparisonNote: string;
  topicId: string;
}

export interface UkWaterComplianceRow {
  nation: string;
  regulator: string;
  year: number;
  publicCompliance: string;
  privateCompliance: string;
  keyIncidentsAndFindings: string;
}

export interface MetaAnalyticBenchmark {
  id: string;
  domain: string;
  title: string;
  scope: string;
  effectMetrics: string[];
  certaintyAndHeterogeneity: string;
  topicId: string;
}

export const TR_UK_2025_2026_BENCHMARKS = {
  climate2025: {
    turkey: {
      source: 'Meteoroloji Genel Müdürlüğü (MGM) 2025 Yılı İklim Değerlendirmesi',
      meanTempC: 15.1,
      normal1991_2020C: 13.9,
      anomalyC: '+1.2°C',
      historicalRank: '1971\'den bu yana en sıcak 5. yıl',
      annualRainfallMm: 414.9,
      normalRainfallMm: 573.4,
      rainfallChangePct: '-27.6%',
      stationsAboveNormal: '219 / 220 istasyon normalin üzerinde sıcaklık kaydetti',
      extremeEventsTotal: 1011,
      extremeEventsBreakdown: 'Fırtına %27 • Şiddetli yağış / sel %23 • Dolu %17 (diğer ekstrem olaylar %33)',
      limitation: 'Ulusal ortalamalar il/havza bazındaki ekstrem sıcaklık ve lokal taşkın şiddetini gizleyebilir.'
    },
    uk: {
      source: 'UK Met Office State of the UK Climate & 2025 Annual Assessment',
      headline: '1884\'ten bu yana kayıtlardaki en sıcak yıl (2025)',
      decadeAnomaly: '2016–2025 on yıllık ortalaması, 1991–2020 normalinin +0.51°C üzerinde',
      greaterLondonHeat: 'Büyük Londra\'da >30°C gün sayısı ve >18°C sıcak gece sayısı 1961–1990 dönemine göre >4 kat artış gösterdi',
      healthImplication: 'Yüksek enlem konut stokunun ısınma odaklı tasarımı nedeniyle sıcak dalgalarında aşırı kentsel iç ortam ısınması riski artmaktadır.',
      limitation: 'Ulusal ortalama anomali, Güney-Doğu İngiltere kentsel ısı adası ile İskoçya/Kuzey İrlanda serin kıyı rejimleri arasındaki farkı birleştirir.'
    }
  },
  who2021AqgTable: [
    {
      pollutant: 'İnce Partikül Madde',
      symbol: 'PM2.5',
      annualWho: '5 µg/m³',
      shortTermWho: '15 µg/m³ (24 saat, 99. persentil)',
      averagingPeriodNote: 'Yıllık kronik ortalama ile 24 saatlik akut eşik asla birbiriyle karıştırılmamalıdır.',
      statutoryComparisonNote: 'Yasal sınırlar (İngiltere 2040 hedefi 10 µg/m³; AB 2030 revizyonu 10 µg/m³; TR geçiş süreci) DSÖ sağlık temelli kılavuzundan daha gevşektir.',
      topicId: 'topic-pm25'
    },
    {
      pollutant: 'Kaba Partikül Madde',
      symbol: 'PM10',
      annualWho: '15 µg/m³',
      shortTermWho: '45 µg/m³ (24 saat, 99. persentil)',
      averagingPeriodNote: 'Yıllık ortalama (15) ile günlük toz/inversiyon piki (45) ayrı izlenmelidir.',
      statutoryComparisonNote: 'TR ve BK mevcut yasal yıllık sınırı 40 µg/m³ olup DSÖ 2021 kılavuzunun 2,67 katıdır.',
      topicId: 'topic-pm10'
    },
    {
      pollutant: 'Azot Dioksit',
      symbol: 'NO2',
      annualWho: '10 µg/m³',
      shortTermWho: '25 µg/m³ (24 saat, 99. persentil)',
      averagingPeriodNote: 'Trafik koridorlarında yıllık ortalama ile 24 saatlik/1 saatlik pikler farklı mekanizmaları yansıtır.',
      statutoryComparisonNote: 'Mevcut yasal yıllık sınır (TR/BK: 40 µg/m³) DSÖ 2021 eşiğinin 4 katıdır.',
      topicId: 'topic-no2'
    },
    {
      pollutant: 'Kükürt Dioksit',
      symbol: 'SO2',
      annualWho: 'Yıllık kılavuz yok',
      shortTermWho: '40 µg/m³ (24 saat, 99. persentil)',
      averagingPeriodNote: 'DSÖ 2021 yalnızca 24 saatlik (40 µg/m³) eşik tanımlar; yıllık DSÖ SO2 eşiği bulunmaz.',
      statutoryComparisonNote: 'Kömür/termik santral ve kış ısınma dönemlerinde 24 saatlik aşım günleri kritik takip parametresidir.',
      topicId: 'topic-so2'
    },
    {
      pollutant: 'Troposferik Ozon',
      symbol: 'O3',
      annualWho: '60 µg/m³ (Zirve sezon ort.)',
      shortTermWho: '100 µg/m³ (8 saatlik günlük maks.)',
      averagingPeriodNote: 'Zirve sezon (en yüksek 6 ardışık ayın günlük maks. 8 saatlik ortalaması) ile 8 saatlik akut eşik ayrıdır.',
      statutoryComparisonNote: 'Sıcak dalgalarıyla fotokimyasal ozon üretimi eşzamanlı arttığından yaz aylarında sinerjik solunum yükü oluşur.',
      topicId: 'topic-ozone-o3'
    },
    {
      pollutant: 'Karbon Monoksit',
      symbol: 'CO',
      annualWho: 'Yıllık kılavuz yok',
      shortTermWho: '4 mg/m³ (24 saat, 99. persentil)',
      averagingPeriodNote: 'Birim µg/m³ değil mg/m³\'tür; 24 saatlik ortalama 4 mg/m³ olarak tanımlanmıştır.',
      statutoryComparisonNote: 'Biyokütle/katı yakıt ısınması, kapalı ortam sobaları ve orman yangını dumanında akut toksisite riski taşır.',
      topicId: 'topic-co'
    }
  ] as WhoAqgRow[],
  drinkingWater2025: {
    comparisonRule:
      'EŞDEĞER SU KAYNAĞI KIYASLAMA KURALI: Uluslararası su kalitesi karşılaştırmalarında yalnızca eşdeğer kaynak tipleri kıyaslanmalıdır (kamusal arıtılmış şebeke suyu ↔ kamusal şebeke suyu; özel kuyu/çeşme/kırsal kaynak ↔ özel kaynaklar). Halka açık çeşme veya ham yeraltı suyu serileri kamusal şebeke uyum yüzdeleriyle birleştirilemez.',
    ukNations: [
      {
        nation: 'Galler (Wales)',
        regulator: 'DWI (Drinking Water Inspectorate)',
        year: 2025,
        publicCompliance: '%99.97',
        privateCompliance: '%96.07',
        keyIncidentsAndFindings: 'Özel su kaynaklarında belirgin mikrobiyolojik uyum farkı: E. coli 145 / 2.041 özel örnekte; Enterococci 114 / 1.906 özel örnekte tespit edilmiştir.'
      },
      {
        nation: 'Kuzey İrlanda (Northern Ireland)',
        regulator: 'DAERA / DWI NI',
        year: 2025,
        publicCompliance: '%99.91 (2024: %99.88)',
        privateCompliance: '%99.33 (2024: %99.12)',
        keyIncidentsAndFindings: 'Donma–çözülme ana hat patlamaları, Storm Éowyn kaynaklı altyapı/enerji kesintileri ve Lough Neagh mavi-yeşil alg (siyanobakteri) patlamaları öne çıkan risklerdir.'
      },
      {
        nation: 'İskoçya (Scotland)',
        regulator: 'DWQR (Drinking Water Quality Regulator)',
        year: 2025,
        publicCompliance: 'Kamusal şebeke (Scottish Water) ayrı izlenir',
        privateCompliance: 'Kırsal özel su kaynakları (Type A / Type B) ayrı düzenlenir',
        keyIncidentsAndFindings: 'Yüksek kırsal özel kaynak payı nedeniyle kamusal arıtma tesisleri ile bireysel/kırsal kaynakların mikrobiyolojik ve metal (Pb/Mn/Fe) izlemi ayrı raporlanır.'
      },
      {
        nation: 'İngiltere (England)',
        regulator: 'DWI (Drinking Water Inspectorate)',
        year: 2025,
        publicCompliance: 'Kamusal su şirketleri yasal uyum çerçevesi',
        privateCompliance: 'Yerel otorite denetimindeki özel su kaynakları',
        keyIncidentsAndFindings: 'Kamusal şebekede yüksek mikrobiyolojik uyum korunurken, PFAS, kurşun boru mirası, tarımsal nitrat ve yaz kuraklığı–taşkın sonrası bulanıklık yönetimi izlenir.'
      }
    ] as UkWaterComplianceRow[]
  },
  burdenOfDisease: {
    turkey2025: {
      source: 'TÜİK 2025 Ölüm ve Ölüm Nedeni İstatistikleri',
      totalDeaths: 491684,
      circulatoryPct: 34.7,
      circulatoryBreakdown: 'Dolaşım sistemi ölümleri içinde: %42.3 İskemik Kalp Hastalığı • %24.6 Diğer Kalp Hastalıkları • %18.2 Serebrovasküler Hastalıklar',
      neoplasmsPct: 16.1,
      respiratoryPct: 15.1,
      methodologicalNote: 'Ölüm nedeni payı (%), toplam ölümler içindeki oransal dağılımı gösterir; yaşa göre standardize mortalite hızı (ASMR / 100.000) ile karıştırılmamalıdır.'
    },
    uk2026: {
      source: 'OHID Health of the Region Data Explorer (Güncelleme: 26 Kasım 2026) • PHS • PHW • PHA NI',
      coreMetrics: 'Doğuşta beklenen yaşam süresi, sağlıklı yaşam süresi, yaşa göre standardize mortalite hızı (ASMR), hastalık yükü, risk faktörleri ve sosyoekonomik yoksunluk (IMD/SIMD/WIMD/NIMDM)',
      methodologicalNote: 'BK dört kurucu ülkesi ayrı halk sağlığı kurumları ve yoksunluk indeksleri kullanır; Türkiye TÜİK ölüm nedeni yüzdeleriyle doğrudan ham sayı kıyası yerine ASMR ve standart ICD-10 sınıflaması gereklidir.'
    }
  },
  metaAnalyticBenchmarks: [
    {
      id: 'meta-heat-allcause',
      domain: 'Ekstrem Sıcaklık & Mortalite',
      title: 'Aşırı Sıcaklık Maruziyeti ve Tüm Nedenli Mortalite Meta-Analizi',
      scope: '21 çalışma • ~126,9 milyon kişi',
      effectMetrics: ['Tüm nedenli mortalite RR = 1.24'],
      certaintyAndHeterogeneity: 'Çok yüksek heterojenlik (I² = %99.8); iklim kuşağı, konut adaptasyonu, yaş dağılımı ve maruziyet tanımı farklılıkları etki büyüklüğünü belirler.',
      topicId: 'topic-heat-morbidity-mortality'
    },
    {
      id: 'meta-lmic-heat',
      domain: 'Sıcaklık Artışı (+1°C) & Kardiyorespiratuar Yük',
      title: 'Düşük–Orta Gelirli Ülkelerde (LMIC) Her +1°C Artışın Sağlık Etkisi',
      scope: 'Çok merkezli iklim–sağlık meta-analizi (+1°C artış başına)',
      effectMetrics: [
        'Kardiyovasküler mortalite: +%2.1',
        'Solunum sistemi mortalitesi: +%4.1',
        'Kardiyovasküler morbidite: +%6.7'
      ],
      certaintyAndHeterogeneity: 'Kırılgan sosyoekonomik gruplar ve soğutma altyapısı kısıtlı bölgelerde etki daha belirgindir; bölgesel genelleme yapılırken konut/sağlık sistemi farkları dikkate alınmalıdır.',
      topicId: 'topic-heatwaves'
    },
    {
      id: 'meta-upf-2026',
      domain: 'Beslenme & Ultra-İşlenmiş Gıdalar (UPF)',
      title: 'Ultra-İşlenmiş Gıda Tüketimi ve Kronik Hastalık Riskleri (2026)',
      scope: '51 prospektif kohort • 8.819.894 yetişkin',
      effectMetrics: [
        'KVH HR = 1.24',
        'Kanser HR = 1.12',
        'Obezite HR = 1.23',
        'Metabolik Sendrom / Diyabet HR = 1.24',
        'Depresyon / Anksiyete HR = 1.27',
        'Sindirim Sistemi HR = 1.31',
        'Tüm Nedenli Mortalite HR = 1.18'
      ],
      certaintyAndHeterogeneity: 'Kanıt kesinliği: Düşük–Orta (low-to-moderate certainty). Gözlemsel kohortlarda öz-bildirimli diyet anketleri ve artık sosyoekonomik karıştırıcılar (residual confounding) nedeniyle doğrudan tekil nedensellik iddiası kurulmamalıdır.',
      topicId: 'topic-ultra-processed-foods'
    }
  ] as MetaAnalyticBenchmark[]
};

