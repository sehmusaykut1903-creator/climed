export type CountryCode = 'TR' | 'GB-ENG' | 'GB-SCT' | 'GB-WLS' | 'GB-NIR' | 'GB';

export type AdminLevel = 0 | 1 | 2; // 0: Country, 1: Level 1 (Province/Constituent Country/Region), 2: Level 2 (District/Local Authority/Council Area)

export interface GeographicMetadata {
  boundarySource: string;
  boundaryVersion: string;
  validityDate: string;
  crs: string; // e.g. EPSG:4326 (WGS84)
  license: string;
  officialSourceUrl: string;
}

export interface UniversalAdminUnit {
  id: string; // Unique global ID e.g. 'TR-06', 'TR-66-01', 'GB-ENG-E09000033'
  countryCode: CountryCode;
  countryName: string;
  adminLevel: AdminLevel;
  code: string; // Plate number '06' or ONS Code 'E09000033'
  name: string;
  nativeName?: string;
  parentIdentifier: string | null;
  regionName?: string;
  lat: number;
  lng: number;
  population: number;
  areaKm2?: number;
  hasReliableData: boolean;
  dataQuality: 'Yüksek' | 'Orta' | 'Sınırlı' | 'Modelleme' | 'Sentetik / Demo';
  notes?: string;
  monitoringStationsCount?: number;
  indicators: Record<string, number>;
  metadata: GeographicMetadata;
}

export interface CountryProfile {
  code: CountryCode;
  name: string;
  nativeName: string;
  capital: string;
  population: number;
  areaKm2: number;
  centerLat: number;
  centerLng: number;
  defaultZoom: number;
  adminLevel1Label: string; // e.g. "İl (Province)" in TR, "Region / Council" in UK
  adminLevel2Label: string; // e.g. "İlçe (District)" in TR, "Local Authority District" in UK
  currency: string;
  primaryLanguage: string;
  officialAirNetwork: string;
  officialHealthAgency: string;
  officialStatsAgency: string;
  officialMetAgency: string;
  metadata: GeographicMetadata;
  indicators: Record<string, number>;
}
