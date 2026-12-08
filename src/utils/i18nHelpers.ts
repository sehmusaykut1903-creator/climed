import { AppLanguage, IndicatorCategory } from '../types';
import { translations } from '../data/translations';

const INDICATOR_NAMES: Record<string, Record<AppLanguage, string>> = {
  pm25: {
    tr: 'Partikül Madde (PM2.5)',
    en: 'Fine Particulate Matter (PM2.5)',
    fr: 'Particules Fines (PM2.5)',
    es: 'Material Particulado Fino (PM2.5)',
    de: 'Feinstaub (PM2.5)'
  },
  pm10: {
    tr: 'Partikül Madde (PM10)',
    en: 'Coarse Particulate Matter (PM10)',
    fr: 'Particules en Suspension (PM10)',
    es: 'Material Particulado (PM10)',
    de: 'Feinstaub (PM10)'
  },
  no2: {
    tr: 'Azot Dioksit (NO2)',
    en: 'Nitrogen Dioxide (NO2)',
    fr: 'Dioxyde d’Azote (NO2)',
    es: 'Dióxido de Nitrógeno (NO2)',
    de: 'Stickstoffdioxid (NO2)'
  },
  so2: {
    tr: 'Kükürt Dioksit (SO2)',
    en: 'Sulfur Dioxide (SO2)',
    fr: 'Dioxyde de Soufre (SO2)',
    es: 'Dióxido de Azufre (SO2)',
    de: 'Schwefeldioxid (SO2)'
  },
  o3: {
    tr: 'Troposferik Ozon (O3)',
    en: 'Ground-Level Ozone (O3)',
    fr: 'Ozone Troposphérique (O3)',
    es: 'Ozono Troposférico (O3)',
    de: 'Bodennahes Ozon (O3)'
  },
  heavy_metals: {
    tr: 'Ağır Metaller Bileşik İndeksi',
    en: 'Heavy Metals Composite Index',
    fr: 'Indice Composite de Métaux Lourds',
    es: 'Índice Compuesto de Metales Pesados',
    de: 'Schwermetall-Verbundindex'
  },
  lead: {
    tr: 'Kurşun (Pb) Maruziyeti',
    en: 'Lead (Pb) Exposure',
    fr: 'Exposition au Plomb (Pb)',
    es: 'Exposición al Plomo (Pb)',
    de: 'Blei-Exposition (Pb)'
  },
  cadmium: {
    tr: 'Kadmiyum (Cd) Maruziyeti',
    en: 'Cadmium (Cd) Exposure',
    fr: 'Exposition au Cadmium (Cd)',
    es: 'Exposición al Cadmio (Cd)',
    de: 'Cadmium-Exposition (Cd)'
  },
  arsenic: {
    tr: 'Arsenik (As) Maruziyeti',
    en: 'Arsenic (As) Exposure',
    fr: 'Exposition à l’Arsenic (As)',
    es: 'Exposición al Arsénico (As)',
    de: 'Arsen-Exposition (As)'
  },
  water_chemicals: {
    tr: 'Su Kimyasal Yükü',
    en: 'Water Chemical Load',
    fr: 'Charge Chimique de l’Eau',
    es: 'Carga Química del Agua',
    de: 'Chemische Wasserbelastung'
  },
  soil_contamination: {
    tr: 'Toprak Kirliliği İndeksi',
    en: 'Soil Contamination Index',
    fr: 'Indice de Contamination des Sols',
    es: 'Índice de Contaminación del Suelo',
    de: 'Bodenkontaminationsindex'
  },
  salt_intake: {
    tr: 'Günlük Tuz Tüketimi',
    en: 'Daily Salt Intake',
    fr: 'Apport Quotidien en Sel',
    es: 'Ingesta Diaria de Sal',
    de: 'Tägliche Salzzufuhr'
  },
  fiber_intake: {
    tr: 'Günlük Diyet Lifi Tüketimi',
    en: 'Daily Dietary Fiber Intake',
    fr: 'Apport Quotidien en Fibres',
    es: 'Ingesta Diaria de Fibra',
    de: 'Tägliche Ballaststoffzufuhr'
  },
  ultra_processed: {
    tr: 'Ultra İşlenmiş Gıda Payı',
    en: 'Ultra-Processed Food Share',
    fr: 'Part d’Aliments Ultra-Transformés',
    es: 'Consumo de Alimentos Ultraprocesados',
    de: 'Anteil Hochverarbeiteter Lebensmittel'
  },
  nutrition_quality: {
    tr: 'Beslenme Kalite İndeksi',
    en: 'Diet Quality Index',
    fr: 'Indice de Qualité Nutritionnelle',
    es: 'Índice de Calidad Nutricional',
    de: 'Ernährungsqualitätsindex'
  },
  obesity_rate: {
    tr: 'Obezite Prevalansı',
    en: 'Obesity Prevalence',
    fr: 'Prévalence de l’Obésité',
    es: 'Prevalencia de Obesidad',
    de: 'Adipositas-Prävalenz'
  },
  nutrition_vulnerability: {
    tr: 'Beslenme Kırılganlığı',
    en: 'Nutritional Vulnerability',
    fr: 'Vulnérabilité Nutritionnelle',
    es: 'Vulnerabilidad Nutricional',
    de: 'Ernährungsvulnerabilität'
  },
  cardio_disease: {
    tr: 'Kardiyovasküler Hastalık Yükü',
    en: 'Cardiovascular Disease Burden',
    fr: 'Charge des Maladies Cardiovasculaires',
    es: 'Carga de Enfermedad Cardiovascular',
    de: 'Kardiovaskuläre Krankheitslast'
  },
  respiratory_disease: {
    tr: 'Solunum Sistemi Hastalıkları',
    en: 'Respiratory Disease Burden',
    fr: 'Maladies Respiratoires',
    es: 'Enfermedades Respiratorias',
    de: 'Atemwegserkrankungen'
  },
  asthma_copd: {
    tr: 'Astım / KOAH (COPD) Prevalansı',
    en: 'Asthma / COPD Prevalence',
    fr: 'Prévalence Asthme / BPCO (COPD)',
    es: 'Prevalencia Asma / EPOC (COPD)',
    de: 'Asthma- / COPD-Prävalenz'
  },
  kidney_disease: {
    tr: 'Kronik Böbrek Hastalığı (KBH / CKD)',
    en: 'Chronic Kidney Disease (CKD)',
    fr: 'Maladie Rénale Chronique (CKD)',
    es: 'Enfermedad Renal Crónica (ERC / CKD)',
    de: 'Chronische Nierenerkrankung (CKD)'
  },
  diabetes: {
    tr: 'Tip 2 Diyabet Prevalansı',
    en: 'Type 2 Diabetes Prevalence',
    fr: 'Prévalence du Diabète de Type 2',
    es: 'Prevalencia de Diabetes Tipo 2',
    de: 'Typ-2-Diabetes-Prävalenz'
  },
  gi_disease: {
    tr: 'Gastrointestinal Hastalık Yükü',
    en: 'Gastrointestinal Disease Burden',
    fr: 'Charge Gastro-Intestinale',
    es: 'Carga Gastrointestinal',
    de: 'Gastrointestinale Krankheitslast'
  },
  neuro_disease: {
    tr: 'Nörolojik Hastalık Yükü',
    en: 'Neurological Disease Burden',
    fr: 'Charge Neurologique',
    es: 'Carga Neurológica',
    de: 'Neurologische Krankheitslast'
  },
  avg_temp: {
    tr: 'Yıllık Ortalama Sıcaklık',
    en: 'Mean Annual Temperature',
    fr: 'Température Moyenne Annuelle',
    es: 'Temperatura Media Anual',
    de: 'Jahresmitteltemperatur'
  },
  extreme_heat: {
    tr: 'Aşırı Sıcak Gün Sayısı',
    en: 'Extreme Heat Days',
    fr: 'Jours de Chaleur Extrême',
    es: 'Días de Calor Extremo',
    de: 'Tage mit Extremer Hitze'
  },
  heatwave_index: {
    tr: 'Sıcak Hava Dalgası İndeksi',
    en: 'Heatwave Intensity Index',
    fr: 'Indice de Canicule',
    es: 'Índice de Ola de Calor',
    de: 'Hitzewellen-Index'
  },
  drought_spi: {
    tr: 'Kuraklık İndeksi (SPI)',
    en: 'Drought Index (SPI)',
    fr: 'Indice de Sécheresse (SPI)',
    es: 'Índice de Sequía (SPI)',
    de: 'Dürreindex (SPI)'
  },
  humidity: {
    tr: 'Bağıl Nem Oranı',
    en: 'Relative Humidity',
    fr: 'Humidité Relative',
    es: 'Humedad Relativa',
    de: 'Relative Luftfeuchtigkeit'
  },
  precipitation: {
    tr: 'Yıllık Yağış Miktarı',
    en: 'Annual Precipitation',
    fr: 'Précipitations Annuelles',
    es: 'Precipitación Anual',
    de: 'Jahresniederschlag'
  },
  utci_thermal: {
    tr: 'UTCI Termal Konfor İndeksi',
    en: 'UTCI Thermal Stress Index',
    fr: 'Indice Thermique UTCI',
    es: 'Índice Térmico UTCI',
    de: 'UTCI-Wärmestressindex'
  },
  water_quality: {
    tr: 'Su Kalitesi İndeksi (WQI)',
    en: 'Water Quality Index (WQI)',
    fr: 'Indice de Qualité de l’Eau (WQI)',
    es: 'Índice de Calidad del Agua (WQI)',
    de: 'Wasserqualitätsindex (WQI)'
  },
  soil_quality: {
    tr: 'Toprak Kalitesi Skoru',
    en: 'Soil Quality Score',
    fr: 'Score de Qualité des Sols',
    es: 'Puntuación de Calidad del Suelo',
    de: 'Bodenqualitätswert'
  },
  air_quality_aqi: {
    tr: 'Hava Kalitesi İndeksi (AQI)',
    en: 'Air Quality Index (AQI)',
    fr: 'Indice de Qualité de l’Air (AQI)',
    es: 'Índice de Calidad del Aire (AQI)',
    de: 'Luftqualitätsindex (AQI)'
  },
  env_vulnerability: {
    tr: 'Çevresel Kırılganlık İndeksi',
    en: 'Environmental Vulnerability Index',
    fr: 'Indice de Vulnérabilité Environnementale',
    es: 'Índice de Vulnerabilidad Ambiental',
    de: 'Umweltvulnerabilitätsindex'
  },
  eco_risk: {
    tr: 'Ekolojik Sağlık Risk Skoru',
    en: 'Ecological Health Risk Score',
    fr: 'Score de Risque Écologique',
    es: 'Puntuación de Riesgo Ecológico',
    de: 'Ökologischer Gesundheitsrisikowert'
  }
};

const REGION_NAMES: Record<string, Record<AppLanguage, string>> = {
  Marmara: { tr: 'Marmara', en: 'Marmara', fr: 'Marmara', es: 'Mármara', de: 'Marmara' },
  Ege: { tr: 'Ege', en: 'Aegean', fr: 'Égée', es: 'Egeo', de: 'Ägäis' },
  Akdeniz: { tr: 'Akdeniz', en: 'Mediterranean', fr: 'Méditerranée', es: 'Mediterráneo', de: 'Mittelmeer' },
  'İç Anadolu': { tr: 'İç Anadolu', en: 'Central Anatolia', fr: 'Anatolie Centrale', es: 'Anatolia Central', de: 'Zentralanatolien' },
  Karadeniz: { tr: 'Karadeniz', en: 'Black Sea', fr: 'Mer Noire', es: 'Mar Negro', de: 'Schwarzmeer' },
  'Doğu Anadolu': { tr: 'Doğu Anadolu', en: 'Eastern Anatolia', fr: 'Anatolie Orientale', es: 'Anatolia Oriental', de: 'Ostanatolien' },
  'Güneydoğu Anadolu': { tr: 'Güneydoğu Anadolu', en: 'Southeastern Anatolia', fr: 'Anatolie du Sud-Est', es: 'Anatolia Suroriental', de: 'Südostanatolien' }
};

const MONTHS_BY_LANG: Record<AppLanguage, string[]> = {
  tr: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  de: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']
};

export function getLocalizedIndicatorName(id: string, lang: AppLanguage, fallbackName?: string): string {
  return INDICATOR_NAMES[id]?.[lang] || INDICATOR_NAMES[id]?.en || fallbackName || id;
}

export function getLocalizedCategoryLabel(category: IndicatorCategory, lang: AppLanguage): string {
  const keyMap: Record<IndicatorCategory, string> = {
    toxic: 'catToxic',
    nutrition: 'catNutrition',
    diseases: 'catDiseases',
    climate: 'catClimate',
    environment: 'catEnvironment'
  };
  const key = keyMap[category];
  return translations[lang]?.[key] || translations.en[key] || category;
}

export function getLocalizedRegionName(region: string, lang: AppLanguage): string {
  return REGION_NAMES[region]?.[lang] || region;
}

export function getLocalizedMonths(lang: AppLanguage): string[] {
  return MONTHS_BY_LANG[lang] || MONTHS_BY_LANG.en;
}

export function getLocalizedDataQuality(rawQuality: string, lang: AppLanguage): string {
  const lower = rawQuality.toLowerCase();
  if (lower.includes('sentetik') || lower.includes('demo') || lower.includes('synthetic')) {
    return {
      tr: 'Sentetik / Demo',
      en: 'Synthetic / Demo',
      fr: 'Synthétique / Démo',
      es: 'Sintético / Demo',
      de: 'Synthetisch / Demo'
    }[lang];
  }
  if (lower.includes('model')) {
    return {
      tr: 'Modelleme',
      en: 'Modeled Estimate',
      fr: 'Estimation Modélisée',
      es: 'Estimación Modelada',
      de: 'Modellschätzung'
    }[lang];
  }
  return rawQuality;
}

export function getLocaleTag(lang: AppLanguage): string {
  const map: Record<AppLanguage, string> = {
    tr: 'tr-TR',
    en: 'en-GB',
    fr: 'fr-FR',
    es: 'es-ES',
    de: 'de-DE'
  };
  return map[lang] || 'en-GB';
}

export function verifyTranslationCompleteness(): {
  complete: boolean;
  totalKeys: number;
  missingByLang: Record<AppLanguage, string[]>;
} {
  const langs: AppLanguage[] = ['tr', 'en', 'fr', 'es', 'de'];
  const allKeySet = new Set<string>();
  for (const lang of langs) {
    Object.keys(translations[lang]).forEach((k) => allKeySet.add(k));
  }
  const allKeys = Array.from(allKeySet);
  const missingByLang: Record<AppLanguage, string[]> = {
    tr: [],
    en: [],
    fr: [],
    es: [],
    de: []
  };
  for (const lang of langs) {
    for (const k of allKeys) {
      if (!translations[lang][k] || translations[lang][k].trim().length === 0) {
        missingByLang[lang].push(k);
      }
    }
  }
  const complete = langs.every((l) => missingByLang[l].length === 0);
  return { complete, totalKeys: allKeys.length, missingByLang };
}
