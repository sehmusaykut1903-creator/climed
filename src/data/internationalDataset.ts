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

    avg_temp: 18.2,
    extreme_heat: 22,
    heatwave_index: 3.4,
    drought_spi: -0.68,
    humidity: 58,
    precipitation: 574,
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

// Transform Turkish provinces into UniversalAdminUnit format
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
  hasReliableData: true,
  dataQuality: p.dataQuality,
  notes: `81 İl Mülki İdari Birimi: ${p.region} Bölgesi`,
  monitoringStationsCount: p.districts.filter((d) => d.hasReliableData).length,
  indicators: p.indicators,
  metadata: {
    boundarySource: 'TÜİK / HGM İdari Mülki Sınır Veri Tabanı',
    boundaryVersion: 'v2024.2',
    validityDate: '2024-2026',
    crs: 'EPSG:4326',
    license: 'TÜİK Açık Veri',
    officialSourceUrl: 'https://tuik.gov.tr'
  }
}));

// Complete collection of all international administrative units (Level 1 + Level 2)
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
