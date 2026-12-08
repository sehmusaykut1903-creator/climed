export * from './geography';

export type AppLanguage = 'tr' | 'en' | 'fr' | 'es' | 'de';

export type AppTheme = 'light' | 'dark' | 'system';

export type MapLayerType = 'aqi' | 'pm25' | 'pm10' | 'temperature' | 'heatwave' | 'water' | 'soil' | 'vulnerability' | 'nutrition' | 'cardio_risk';

export type UserRole = 'visitor' | 'user' | 'researcher' | 'admin';

export type IndicatorCategory = 'toxic' | 'nutrition' | 'diseases' | 'climate' | 'environment';

export interface IndicatorMeta {
  id: string;
  category: IndicatorCategory;
  name: string;
  shortName: string;
  unit: string;
  whoStandard?: string;
  source: string;
  resolution: string;
  reliability: 'Yüksek' | 'Orta' | 'Modelleme';
  definition: string;
  healthImpact: string;
  scientificEvidence: string;
  limitations: string;
  colorScale: {
    min: number;
    max: number;
    lowColor: string;
    midColor: string;
    highColor: string;
    invert?: boolean; // if higher is better (e.g. water quality, fiber)
  };
}

export type MapTileMode = 'street' | 'satellite' | 'satellite_labels' | 'topo';

export interface DistrictData {
  id: string;
  name: string;
  population?: number;
  hasReliableData: boolean;
  lat?: number;
  lng?: number;
  indicatorValues?: Record<string, number>;
  notes?: string;
  researchGroup?: string;
  dataLevelNote?: string;
}

export interface ProvinceData {
  id: number;
  name: string;
  plate: string;
  region: 'Marmara' | 'Ege' | 'Akdeniz' | 'İç Anadolu' | 'Karadeniz' | 'Doğu Anadolu' | 'Güneydoğu Anadolu';
  lat: number;
  lng: number;
  population: number;
  dataSource: string;
  observationPeriod: string;
  dataQuality: 'Yüksek' | 'Orta' | 'Sınırlı' | 'Modelleme' | 'Sentetik / Demo';
  lastUpdated: string;
  environmentalFocus?: string;
  coordinateNote?: string;
  districts: DistrictData[];
  // Dynamic map of all indicator values for this province
  indicators: Record<string, number>;
}

export interface MedicationRecord {
  id: string;
  name: string;
  genericName: string;
  drugClass: string;
  dosage: string;
  frequency: string;
  startDate: string;
  notes?: string;
}

export interface MedicationInfo {
  id: string;
  name: string;
  activeIngredient: string;
  category: string;
  commonBrands: string[];
  environmentalRisks: {
    heatExposure: string;
    airPollution: string;
    dehydrationRisk: 'Düşük' | 'Orta' | 'Yüksek' | 'Çok Yüksek';
    thermoregulationImpact: string;
    storageConditions: string;
  };
  evidenceLevel: 'Kanıt Düzeyi A (Meta-Analiz)' | 'Kanıt Düzeyi B (Klinik Çalışma)' | 'Kanıt Düzeyi C (Uzman Görüşü / Vaka)';
  officialReferences: {
    title: string;
    source: string;
    url?: string;
  }[];
  clinicalDisclaimer: string;
}

export interface ScientificArticle {
  id: string;
  title: string;
  authors: string[];
  isSupervisorWork?: boolean; // Prof. Dr. Vugar Ali TÜRKSOY / CLIMED Research Group
  isVerified?: boolean;
  journal: string;
  year: number;
  doi: string;
  pmid?: string;
  pmcid?: string;
  studyType: string;
  studyDesign: string;
  matrixType?: string;
  sampleSize?: string;
  supervisorSubcategory?: 'drinking_water' | 'heavy_metals_biomonitoring' | 'occupational_toxicology' | 'microplastics_food_consumer' | 'nutrition_clinical';
  relatedTopicIds?: string[];
  evidenceHierarchy: 'Sistematik Derleme & Meta-Analiz' | 'Prospektif Kohort' | 'Retrospektif Kohort' | 'Vaka-Kontrol' | 'Kesitsel / Epidemiyolojik' | 'Ekolojik / Mekansal Analiz' | 'Resmî Sürveyans / DSÖ Kılavuzu' | 'Toksikolojik / Deneysel';
  topicCategory: 'air_pollution' | 'climate_health' | 'toxicology' | 'nutrition' | 'spatial_epidemiology' | 'supervisor_work';
  countryPopulation: string;
  exposureInvestigated: string;
  healthOutcome: string;
  mainFindings: string;
  limitations: string;
  fullTextAvailability: 'Açık Erişim (Tam Metin)' | 'Özet Doğrulandı (Abonelik)' | 'DSÖ / Resmî Rapor' | 'Akademik Arşiv / Doğrulanıyor';
  verificationDate: string;
  apaCitation: string;
  bibtexCitation?: string;
  abstract: string;
  relatedDisease: string;
  environmentalExposure: string;
  evidenceCategory: string;
  sourceUrl: string;
  tags: string[];
}

export interface UserHealthProfile {
  id: string;
  fullName: string;
  ageGroup: string;
  province: string;
  district: string;
  biologicalSex?: 'Kadın' | 'Erkek' | 'Belirtmek İstemiyorum';
  conditions: string[];
  allergies: string[];
  medications: MedicationRecord[];
  lifestyle: {
    smokingStatus: 'Hiç İçmedi' | 'Eski İçici' | 'Aktif İçici';
    physicalActivity: 'Düşük' | 'Orta' | 'Yüksek';
    outdoorExposureHours: number;
    dietType: 'Akdeniz Tipi' | 'Standart Karışık' | 'Yüksek Tuzlu/İşlenmiş' | 'Vejetaryen';
  };
  notificationPreferences: {
    airQualityAlerts: boolean;
    heatwaveAlerts: boolean;
    pollenAlerts: boolean;
    scientificUpdates: boolean;
  };
  lastExportDate?: string;
}

export interface DatasetItem {
  id: string;
  name: string;
  sourceOrg: string;
  countryScope: 'TR' | 'UK' | 'GLOBAL';
  category: 'İklim & Meteoroloji' | 'Hava Kalitesi' | 'Su & Sanitasyon' | 'Toksikoloji & Toprak' | 'Sağlık İstatistikleri';
  dataType: 'Doğrudan Ölçüm (In-Situ)' | 'Model Tahmini' | 'Reanaliz (Grid)' | 'Uydu Türevli' | 'İstatistiki Tahmin' | 'Prototip / Gösterim';
  spatialResolution: string;
  temporalResolution: string;
  period: string;
  missingDataPercent: number;
  lastUpdated: string;
  license: string;
  endpointUrl: string;
  status: 'Aktif' | 'Doğrulanıyor' | 'Sınırlı';
  aggregationMethodology?: string;
  provenanceNotes: string;
  indicators: string[];
}

export interface KnowledgeIndicatorDef {
  indicatorId?: string;
  name: string;
  definition: string;
  unit: string;
  averagingPeriod?: string;
  guidelineThreshold?: string;
  measurementBasis?: string;
}

export interface KnowledgeReference {
  citation: string;
  doi?: string;
  pmid?: string;
  url?: string;
}

export interface ToxicologyBiomarkerMatrix {
  environmentalMatrix: string;
  humanBiomonitoring: string;
  distinctionNote: string;
}

export interface NutritionDataSourceDistinction {
  dietarySurveys: string;
  nationalFoodSupply: string;
  householdExpenditure: string;
  individualMeasurements: string;
}

export interface EpidemiologicalMetricDistinction {
  incidence: string;
  prevalence: string;
  mortality: string;
  hospitalAdmissions: string;
  causeOfDeathProportion: string;
}

export interface KnowledgeTopic {
  id: string;
  category: 'climate' | 'air_pollution' | 'toxicology' | 'nutrition' | 'disease_epidemiology' | 'spatial_epidemiology';
  title: string;
  titleEn: string;
  definition: string;
  biologicalMechanism: string;
  exposurePathway: string;
  environmentalDeterminants: string[];
  healthOutcomes: string[];
  vulnerableGroups: string[];
  geographicRelevance: string;
  relevantIndicators: string[];
  indicatorDefinitions: KnowledgeIndicatorDef[];
  measurementUnits: string[];
  targetOrgans?: string[];
  biomarkers?: ToxicologyBiomarkerMatrix;
  dataSourceDistinction?: NutritionDataSourceDistinction;
  epidemiologicalMetricDistinction?: EpidemiologicalMetricDistinction;
  relatedRegions?: string[];
  relatedTopics?: string[];
  scientificReferences: string[]; // DOIs or PubMed citations
  structuredReferences?: KnowledgeReference[];
  studyLimitations: string;
  officialGuidelineThreshold?: string;
  measurementMethod?: string;
}

export interface TurkeyRegionProfile {
  id: string;
  name: string;
  nameEn: string;
  countryCode?: 'TR' | 'GB-ENG' | 'GB-SCT' | 'GB-WLS' | 'GB-NIR';
  regionFilterValue?: string;
  provincesCount: number;
  provinces: string[];
  climateCharacteristics: string;
  environmentalPressures: string[];
  majorHealthConcerns: string[];
  socioeconomicContext: string;
  occupationalAndInequalityNotes: string;
  vulnerableGroups: string[];
  keyIndicatorsSummary: Record<string, number | string>;
  relatedTopicIds: string[];
  ukComparativeNote: string;
  scientificSummary: string;
}

