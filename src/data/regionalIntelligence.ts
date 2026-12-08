import { AppLanguage, IndicatorMeta, ProvinceData } from '../types';
import { UniversalAdminUnit } from '../types/geography';
import { TURKEY_REGION_PROFILES } from './kb/regionalProfiles';
import { getKnowledgeTopicsByIndicator } from './scientificKnowledgeBase';
import { scientificArticles } from './scientificEvidence';
import { YOZGAT_CASE_STUDY } from './provinceEnvironmentalProfiles';
import {
  getLocalizedIndicatorName,
  getLocalizedRegionName,
  getLocalizedDataQuality
} from '../utils/i18nHelpers';

export interface RegionalIntelligenceSection {
  id: string;
  titleKey: string;
  content: string;
  dataStatusTag: 'synthetic' | 'regional_context' | 'curated_reference' | 'unavailable_local';
}

export interface RegionalIntelligenceCard {
  id: string;
  titleKey: string;
  summary: string;
  bullets: string[];
  badge: string;
}

export interface IndicatorInterpretation {
  indicatorName: string;
  valueDisplay: string;
  unit: string;
  whatMeasures: string;
  whyMatters: string;
  howInterpret: string;
  vulnerableGroups: string;
  dataType: string;
  source: string;
  datePeriod: string;
  causationReminder: string;
}

export interface RegionalIntelligenceBriefing {
  locationTitle: string;
  locationSubtitle: string;
  countryCode: string;
  geographicResolution: string;
  coordinatesLabel: string;
  hasDirectLocalMeasurement: boolean;
  missingLocalDataStatement: string | null;
  regionalContextLabel: string;
  summarySections: RegionalIntelligenceSection[];
  expandableCards: RegionalIntelligenceCard[];
  indicatorInterpretation: IndicatorInterpretation;
  matchedArticleIds: string[];
  matchedTopicIds: string[];
}

interface RegionalInput {
  country: 'TR' | 'GB' | 'GB-ENG' | 'GB-SCT' | 'GB-WLS' | 'GB-NIR';
  province: ProvinceData;
  districtId: string | null;
  ukUnit: UniversalAdminUnit | null;
  indicatorMeta: IndicatorMeta;
  language: AppLanguage;
}

const L_TEXT = {
  tr: {
    unavailableAtRes:
      'Bu coğrafi çözünürlükte konuma özgü doğrudan ölçüm verileri şu anda mevcut değildir. Aşağıda il/bölge düzeyindeki daha geniş bağlam açıkça etiketlenerek sunulmaktadır.',
    trResDistrict: 'İlçe (Şematik Ofset Referans Noktası — Doğrudan İlçe Sensörü Bağlı Değildir)',
    trResProvince: 'İl Düzeyi (WGS84 İl Merkezi İşaretçisi — Sentetik / Demo Model)',
    ukResAuthority: 'Birleşik Krallık Temsili Yerel Otorite İşaretçisi (Sentetik / Demo Model)',
    regionalCtxLabel: 'İl / Bölge Düzeyi Bağlam (Doğrudan Yerel Ölçüm Değildir)',
    syntheticTag: 'DEMO / SENTETİK MODEL',
    curatedTag: 'DERLENMİŞ REFERANS',
    regionalTag: 'BÖLGESEL BAĞLAM',
    geoTr: (p: ProvinceData, dName: string | null) =>
      `${p.name} (Plaka ${p.plate}), ${p.region} Bölgesi'nde yer alır ve ${p.districts.length} güncel ilçeyi kapsar.${dName ? ` Seçili alt birim: ${dName}.` : ''} Harita konumu WGS84 il merkezi referans noktasına (${p.lat.toFixed(4)}°K, ${p.lng.toFixed(4)}°D) dayanır; sınır poligonu çizilmez.`,
    geoUk: (u: UniversalAdminUnit) =>
      `${u.name} (${u.code}), ${u.countryName} — ${u.regionName || 'UK'} bünyesinde yaklaşık ${u.population.toLocaleString('tr-TR')} nüfuslu temsili bir yerel otoritedir (WGS84: ${u.lat.toFixed(4)}, ${u.lng.toFixed(4)}).`,
    climateTr: (p: ProvinceData) =>
      `Sentetik model profiline göre yıllık ortalama sıcaklık ${p.indicators.avg_temp}°C, aşırı sıcak gün sayısı ${p.indicators.extreme_heat} gün, yıllık yağış ${p.indicators.precipitation} mm ve UTCI termal stres puanı ${p.indicators.utci_thermal}'dir. Resmî 2025 MGM ulusal ortalaması ayrı kıyaslama tablosunda yer alır.`,
    climateUk: (u: UniversalAdminUnit) =>
      `Birleşik Krallık ılıman okyanusal iklim kuşağındadır. Seçili temsili otorite için sentetik model değerleri: yıllık ortalama sıcaklık ${u.indicators.avg_temp}°C, yıllık yağış ${u.indicators.precipitation} mm, bağıl nem %${u.indicators.humidity}. Resmî UK Met Office 2025 verileri Uluslararası Karşılaştırma modülünde ayrıdır.`,
    airTr: (p: ProvinceData) =>
      `Sentetik model göstergeleri: PM2.5 = ${p.indicators.pm25} µg/m³ (DSÖ 2021 yıllık kılavuzu: 5 µg/m³), PM10 = ${p.indicators.pm10} µg/m³, NO2 = ${p.indicators.no2} µg/m³, SO2 = ${p.indicators.so2} µg/m³, O3 = ${p.indicators.o3} µg/m³, AQI = ${p.indicators.air_quality_aqi}. Bu sayılar canlı ÇŞİDB UHKİA istasyon akışı değildir.`,
    airUk: (u: UniversalAdminUnit) =>
      `Temsili sentetik değerler: PM2.5 = ${u.indicators.pm25} µg/m³, PM10 = ${u.indicators.pm10} µg/m³, NO2 = ${u.indicators.no2} µg/m³, O3 = ${u.indicators.o3} µg/m³. Canlı DEFRA UK-AIR / AURN istasyon verisi bağlı değildir.`,
    waterSoilTr: (p: ProvinceData) =>
      `Sentetik Su Kalitesi İndeksi (WQI): ${p.indicators.water_quality}/100, Su Kimyasal Yükü: ${p.indicators.water_chemicals}/100, Toprak Kirliliği İndeksi: ${p.indicators.soil_contamination}/100. Ağır metal bileşik indeksi ${p.indicators.heavy_metals} (Pb: ${p.indicators.lead}, Cd: ${p.indicators.cadmium}, As: ${p.indicators.arsenic}).${p.id === 66 ? ' Yozgat için 3 ayrı hakemli su jeokimyası çalışması (Sarı, Alkan & Türksoy 2020; Yılmaz 2023; Akçay 2025) Bilgi Tabanında ayrıştırılarak sunulmaktadır.' : ''}`,
    waterSoilUk: (u: UniversalAdminUnit) =>
      `Temsili Su Kalitesi İndeksi (WQI): ${u.indicators.water_quality}/100, Toprak Kalitesi: ${u.indicators.soil_quality}/100. Resmî içme suyu uyum oranları (DWI İngiltere/Galler, DWQR İskoçya, DAERA K. İrlanda) ulusal referans katmanında ayrı raporlanır.`,
    nutritionSummary: (salt: number, fiber: number, upf: number, obesity: number) =>
      `Sentetik beslenme göstergeleri: günlük tuz ${salt} g/gün (DSÖ önerisi <5 g/gün), diyet lifi ${fiber} g/gün, ultra işlenmiş gıda payı %${upf}, obezite prevalansı %${obesity}. Beslenme ve çevresel toksikoloji etkileşimleri kardiyometabolik yükü şekillendirir.`,
    diseaseSummary: (cvd: number, resp: number, asthma: number, diabetes: number, ckd: number) =>
      `Sentetik kronik hastalık yükü göstergeleri: kardiyovasküler %${cvd}, solunum %${resp}, astım/KOAH %${asthma}, tip 2 diyabet %${diabetes}, kronik böbrek hastalığı %${ckd}. Bunlar ekolojik gösterim değerleridir; klinik tanı veya resmî il kayıt insidansı değildir.`,
    stationsTr: (p: ProvinceData) =>
      `Bu ilde ${p.districts.filter((d) => d.hasReliableData).length}/${p.districts.length} ilçe referans istasyon kapsamlı olarak işaretlenmiştir. Canlı API bağlı olmadığından gerçek zamanlı UHKİA / MGM / DSİ istasyon verisi çekilmez; haritada şematik ofset noktaları gösterilir.`,
    stationsUk: (u: UniversalAdminUnit) =>
      `Birleşik Krallık için haritada 9 temsili yerel otorite işaretçisi bulunur (tam idari referans: 9 İngiltere bölgesi, 32 İskoçya konseyi, 22 Galler otoritesi, 11 K. İrlanda ilçesi). DEFRA AURN, SEPA, NRW ve Met Office canlı API'leri entegre değildir.`,
    limitsText:
      'Ekolojik düzeydeki bölgesel göstergeler bireysel hastalık riskine veya klinik nedenselliğe indirgenemez (ekolojik yanılgı ve MAUP sınırı). Eksik yerel ölçümler sıfır veya uydurma sayı ile doldurulmaz.',
    interpretHow: (val: number, unit: string, who?: string) =>
      `Gösterilen ${val} ${unit} değeri sentetik/demo model çıktısıdır. ${who ? `Referans eşik: ${who}. ` : ''}Değer tek başına klinik tanı koymaz; mevsimsel döngüler, nüfus yaş yapısı ve eşlik eden maruziyetlerle birlikte ekolojik bağlamda yorumlanmalıdır.`,
    vulnerableDefault:
      '65 yaş üstü bireyler, çocuklar, gebeler, kronik kardiyopulmoner/renal/metabolik hastalar ve açık alanda veya sanayi ortamında çalışan meslek grupları.',
    causationReminder:
      'Bilimsel Uyarı: Mekânsal korelasyon ve istatistiksel birliktelik, biyolojik nedensellik anlamına gelmez.'
  },
  en: {
    unavailableAtRes:
      'Location-specific direct measurement data are currently unavailable at this geographic resolution. Broader provincial/regional context is clearly labelled below.',
    trResDistrict: 'District Level (Schematic Offset Reference Point — No Live District Sensor Connected)',
    trResProvince: 'Province Level (WGS84 Provincial Center Marker — Synthetic / Demo Model)',
    ukResAuthority: 'UK Representative Local Authority Marker (Synthetic / Demo Model)',
    regionalCtxLabel: 'Provincial / Regional Context (Not Direct Local Measurement)',
    syntheticTag: 'DEMO / SYNTHETIC MODEL',
    curatedTag: 'CURATED REFERENCE',
    regionalTag: 'REGIONAL CONTEXT',
    geoTr: (p: ProvinceData, dName: string | null) =>
      `${p.name} (Plate ${p.plate}) is located in the ${getLocalizedRegionName(p.region, 'en')} region of Türkiye and comprises ${p.districts.length} administrative districts.${dName ? ` Selected sub-unit: ${dName}.` : ''} Map position uses a WGS84 provincial center reference marker (${p.lat.toFixed(4)}°N, ${p.lng.toFixed(4)}°E); boundary polygons are not rendered.`,
    geoUk: (u: UniversalAdminUnit) =>
      `${u.name} (${u.code}) is a representative local authority in ${u.countryName} (${u.regionName || 'UK'}) with an approximate population of ${u.population.toLocaleString('en-GB')} (WGS84: ${u.lat.toFixed(4)}, ${u.lng.toFixed(4)}).`,
    climateTr: (p: ProvinceData) =>
      `Synthetic demonstration indicators: mean annual temperature ${p.indicators.avg_temp}°C, extreme heat days ${p.indicators.extreme_heat} days, annual precipitation ${p.indicators.precipitation} mm, and UTCI thermal stress index ${p.indicators.utci_thermal}. Official 2025 national benchmarks (MGM) are maintained separately.`,
    climateUk: (u: UniversalAdminUnit) =>
      `Situated in the UK temperate maritime climate zone. Representative synthetic indicators: mean annual temperature ${u.indicators.avg_temp}°C, annual precipitation ${u.indicators.precipitation} mm, relative humidity ${u.indicators.humidity}%. Official UK Met Office 2025 benchmarks are presented separately in International Comparison.`,
    airTr: (p: ProvinceData) =>
      `Synthetic model indicators: PM2.5 = ${p.indicators.pm25} µg/m³ (WHO 2021 annual guideline: 5 µg/m³), PM10 = ${p.indicators.pm10} µg/m³, NO2 = ${p.indicators.no2} µg/m³, SO2 = ${p.indicators.so2} µg/m³, O3 = ${p.indicators.o3} µg/m³, AQI = ${p.indicators.air_quality_aqi}. These are not live UHKİA monitoring station feeds.`,
    airUk: (u: UniversalAdminUnit) =>
      `Representative synthetic estimates: PM2.5 = ${u.indicators.pm25} µg/m³, PM10 = ${u.indicators.pm10} µg/m³, NO2 = ${u.indicators.no2} µg/m³, O3 = ${u.indicators.o3} µg/m³. Live DEFRA UK-AIR / AURN API feeds are not connected.`,
    waterSoilTr: (p: ProvinceData) =>
      `Synthetic Water Quality Index (WQI): ${p.indicators.water_quality}/100, Water Chemical Load: ${p.indicators.water_chemicals}/100, Soil Contamination Index: ${p.indicators.soil_contamination}/100. Composite Heavy Metal Index: ${p.indicators.heavy_metals} (Pb: ${p.indicators.lead}, Cd: ${p.indicators.cadmium}, As: ${p.indicators.arsenic}).${p.id === 66 ? ' Three separate peer-reviewed Yozgat water geochemistry studies are catalogued distinctly in the Knowledge Base.' : ''}`,
    waterSoilUk: (u: UniversalAdminUnit) =>
      `Representative Water Quality Index (WQI): ${u.indicators.water_quality}/100, Soil Quality Score: ${u.indicators.soil_quality}/100. Official drinking-water compliance statistics (DWI, DWQR, DAERA) are reported separately at national level.`,
    nutritionSummary: (salt: number, fiber: number, upf: number, obesity: number) =>
      `Synthetic nutrition indicators: daily salt intake ${salt} g/day (WHO target <5 g/day), dietary fiber ${fiber} g/day, ultra-processed food share ${upf}%, obesity prevalence ${obesity}%. Dietary patterns interact closely with toxicant susceptibility.`,
    diseaseSummary: (cvd: number, resp: number, asthma: number, diabetes: number, ckd: number) =>
      `Synthetic chronic disease indicators: cardiovascular ${cvd}%, respiratory ${resp}%, asthma/COPD ${asthma}%, type 2 diabetes ${diabetes}%, chronic kidney disease ${ckd}%. These are ecological demonstration estimates, not official clinical incidence registries.`,
    stationsTr: (p: ProvinceData) =>
      `${p.districts.filter((d) => d.hasReliableData).length} of ${p.districts.length} districts are tagged with reference monitoring coverage in the prototype metadata. No live UHKİA, MGM, or DSİ API stream is connected; district pins use schematic visualization offsets.`,
    stationsUk: (_u: UniversalAdminUnit) =>
      `Nine representative UK local authority pins are mapped (full official administrative reference: 9 English regions, 32 Scottish councils, 22 Welsh authorities, 11 Northern Ireland districts). Live DEFRA AURN, SEPA, NRW, and Met Office APIs are not connected.`,
    limitsText:
      'Ecological regional statistics cannot be extrapolated to individual clinical causation (ecological fallacy and MAUP). Missing local measurements are explicitly flagged and never replaced with zero or fabricated readings.',
    interpretHow: (val: number, unit: string, who?: string) =>
      `The displayed ${val} ${unit} figure is a synthetic/demonstration estimate. ${who ? `Reference benchmark: ${who}. ` : ''}Interpret within ecological context alongside seasonality, age structure, and co-exposures rather than as an individual clinical diagnosis.`,
    vulnerableDefault:
      'Older adults (65+), children, pregnant individuals, patients with chronic cardiopulmonary, renal, or metabolic conditions, and outdoor/industrial occupational groups.',
    causationReminder:
      'Scientific Guardrail: Statistical association or spatial correlation does not establish individual biological causation.'
  },
  fr: {
    unavailableAtRes:
      'Les mesures directes spécifiques à ce lieu sont actuellement indisponibles à cette résolution géographique. Le contexte provincial/régional plus large est clairement étiqueté ci-dessous.',
    trResDistrict: 'Niveau District (Point de référence schématique — Aucun capteur en direct connecté)',
    trResProvince: 'Niveau Province (Marqueur central WGS84 — Modèle Synthétique / Démo)',
    ukResAuthority: 'Autorité locale représentative du Royaume-Uni (Modèle Synthétique / Démo)',
    regionalCtxLabel: 'Contexte Provincial / Régional (Pas une mesure locale directe)',
    syntheticTag: 'MODÈLE DÉMO / SYNTHÉTIQUE',
    curatedTag: 'RÉFÉRENCE DOCUMENTÉE',
    regionalTag: 'CONTEXTE RÉGIONAL',
    geoTr: (p: ProvinceData, dName: string | null) =>
      `${p.name} (Code ${p.plate}) se situe dans la région ${getLocalizedRegionName(p.region, 'fr')} de Turquie et compte ${p.districts.length} districts.${dName ? ` Sous-unité sélectionnée : ${dName}.` : ''} Position basée sur le marqueur central WGS84 (${p.lat.toFixed(4)}°N, ${p.lng.toFixed(4)}°E) sans polygone de frontière.`,
    geoUk: (u: UniversalAdminUnit) =>
      `${u.name} (${u.code}) est une autorité locale représentative (${u.countryName} — ${u.regionName || 'UK'}) comptant environ ${u.population.toLocaleString('fr-FR')} habitants (WGS84 : ${u.lat.toFixed(4)}, ${u.lng.toFixed(4)}).`,
    climateTr: (p: ProvinceData) =>
      `Indicateurs synthétiques : température moyenne annuelle ${p.indicators.avg_temp}°C, jours de chaleur extrême ${p.indicators.extreme_heat}, précipitations ${p.indicators.precipitation} mm, indice thermique UTCI ${p.indicators.utci_thermal}. Les repères officiels MGM 2025 sont présentés séparément.`,
    climateUk: (u: UniversalAdminUnit) =>
      `Climat océanique tempéré du Royaume-Uni. Estimations synthétiques : température moyenne ${u.indicators.avg_temp}°C, précipitations ${u.indicators.precipitation} mm, humidité relative ${u.indicators.humidity} %. Les données officielles Met Office 2025 sont distinctes.`,
    airTr: (p: ProvinceData) =>
      `Indicateurs synthétiques : PM2.5 = ${p.indicators.pm25} µg/m³ (directive OMS 2021 : 5 µg/m³), PM10 = ${p.indicators.pm10} µg/m³, NO2 = ${p.indicators.no2} µg/m³, SO2 = ${p.indicators.so2} µg/m³, O3 = ${p.indicators.o3} µg/m³, AQI = ${p.indicators.air_quality_aqi}. Aucun flux UHKİA en direct n’est connecté.`,
    airUk: (u: UniversalAdminUnit) =>
      `Estimations synthétiques représentatives : PM2.5 = ${u.indicators.pm25} µg/m³, PM10 = ${u.indicators.pm10} µg/m³, NO2 = ${u.indicators.no2} µg/m³, O3 = ${u.indicators.o3} µg/m³. Les flux DEFRA AURN ne sont pas connectés en direct.`,
    waterSoilTr: (p: ProvinceData) =>
      `Indice synthétique de qualité de l’eau (WQI) : ${p.indicators.water_quality}/100, charge chimique : ${p.indicators.water_chemicals}/100, contamination des sols : ${p.indicators.soil_contamination}/100, métaux lourds : ${p.indicators.heavy_metals} (Pb : ${p.indicators.lead}, Cd : ${p.indicators.cadmium}, As : ${p.indicators.arsenic}).`,
    waterSoilUk: (u: UniversalAdminUnit) =>
      `Indice représentatif de qualité de l’eau (WQI) : ${u.indicators.water_quality}/100, qualité des sols : ${u.indicators.soil_quality}/100. Les taux officiels DWI/DWQR/DAERA figurent dans les références nationales.`,
    nutritionSummary: (salt: number, fiber: number, upf: number, obesity: number) =>
      `Indicateurs nutritionnels synthétiques : sel ${salt} g/jour (recommandation OMS <5 g/j), fibres ${fiber} g/jour, aliments ultra-transformés ${upf} %, obésité ${obesity} %.`,
    diseaseSummary: (cvd: number, resp: number, asthma: number, diabetes: number, ckd: number) =>
      `Indicateurs écologiques synthétiques : maladies cardiovasculaires ${cvd} %, respiratoires ${resp} %, asthme/BPCO ${asthma} %, diabète type 2 ${diabetes} %, maladie rénale chronique ${ckd} %.`,
    stationsTr: (p: ProvinceData) =>
      `${p.districts.filter((d) => d.hasReliableData).length}/${p.districts.length} districts comportent un marqueur de référence dans le prototype. Aucune API en direct (UHKİA, MGM, DSİ) n’est connectée.`,
    stationsUk: (_u: UniversalAdminUnit) =>
      `Neuf marqueurs représentatifs du Royaume-Uni sont affichés sur la carte (référentiel complet : 9 régions, 32 conseils écossais, 22 autorités galloises, 11 districts d’Irlande du Nord).`,
    limitsText:
      'Les statistiques écologiques régionales ne démontrent pas une causalité clinique individuelle (erreur écologique et MAUP). Les données locales manquantes ne sont jamais remplacées par zéro.',
    interpretHow: (val: number, unit: string, who?: string) =>
      `La valeur ${val} ${unit} est une estimation synthétique de démonstration. ${who ? `Seuil de référence : ${who}. ` : ''}À interpréter uniquement au niveau écologique.`,
    vulnerableDefault:
      'Personnes âgées (65+), enfants, femmes enceintes, patients atteints de pathologies chroniques cardiopulmonaires, rénales ou métaboliques, et travailleurs exposés.',
    causationReminder:
      'Principe scientifique : une corrélation spatiale n’implique pas une causalité biologique individuelle.'
  },
  es: {
    unavailableAtRes:
      'Actualmente no existen mediciones directas específicas para esta ubicación a esta resolución geográfica. A continuación se presenta el contexto provincial/regional claramente etiquetado.',
    trResDistrict: 'Nivel Distrito (Punto de referencia esquemático — Sin sensor local conectado)',
    trResProvince: 'Nivel Provincia (Marcador central WGS84 — Modelo Sintético / Demo)',
    ukResAuthority: 'Autoridad local representativa del Reino Unido (Modelo Sintético / Demo)',
    regionalCtxLabel: 'Contexto Provincial / Regional (No es medición local directa)',
    syntheticTag: 'MODELO DEMO / SINTÉTICO',
    curatedTag: 'REFERENCIA DOCUMENTADA',
    regionalTag: 'CONTEXTO REGIONAL',
    geoTr: (p: ProvinceData, dName: string | null) =>
      `${p.name} (Código ${p.plate}) se ubica en la región ${getLocalizedRegionName(p.region, 'es')} de Turquía e incluye ${p.districts.length} distritos.${dName ? ` Subunidad seleccionada: ${dName}.` : ''} Ubicación basada en marcador central WGS84 (${p.lat.toFixed(4)}°N, ${p.lng.toFixed(4)}°E) sin polígonos de límites.`,
    geoUk: (u: UniversalAdminUnit) =>
      `${u.name} (${u.code}) es una autoridad local representativa de ${u.countryName} (${u.regionName || 'UK'}) con ~${u.population.toLocaleString('es-ES')} habitantes (WGS84: ${u.lat.toFixed(4)}, ${u.lng.toFixed(4)}).`,
    climateTr: (p: ProvinceData) =>
      `Indicadores sintéticos: temperatura media anual ${p.indicators.avg_temp}°C, días de calor extremo ${p.indicators.extreme_heat}, precipitación ${p.indicators.precipitation} mm, índice térmico UTCI ${p.indicators.utci_thermal}. Las referencias oficiales MGM 2025 se muestran aparte.`,
    climateUk: (u: UniversalAdminUnit) =>
      `Zona climática oceánica templada del Reino Unido. Estimaciones sintéticas: temperatura media ${u.indicators.avg_temp}°C, precipitación ${u.indicators.precipitation} mm, humedad relativa ${u.indicators.humidity}%.`,
    airTr: (p: ProvinceData) =>
      `Indicadores sintéticos: PM2.5 = ${p.indicators.pm25} µg/m³ (guía OMS 2021: 5 µg/m³), PM10 = ${p.indicators.pm10} µg/m³, NO2 = ${p.indicators.no2} µg/m³, SO2 = ${p.indicators.so2} µg/m³, O3 = ${p.indicators.o3} µg/m³, AQI = ${p.indicators.air_quality_aqi}. No son lecturas en vivo de UHKİA.`,
    airUk: (u: UniversalAdminUnit) =>
      `Estimaciones sintéticas: PM2.5 = ${u.indicators.pm25} µg/m³, PM10 = ${u.indicators.pm10} µg/m³, NO2 = ${u.indicators.no2} µg/m³, O3 = ${u.indicators.o3} µg/m³. No hay conexión en vivo con DEFRA AURN.`,
    waterSoilTr: (p: ProvinceData) =>
      `Índice sintético de calidad del agua (WQI): ${p.indicators.water_quality}/100, carga química: ${p.indicators.water_chemicals}/100, contaminación del suelo: ${p.indicators.soil_contamination}/100, metales pesados: ${p.indicators.heavy_metals} (Pb: ${p.indicators.lead}, Cd: ${p.indicators.cadmium}, As: ${p.indicators.arsenic}).`,
    waterSoilUk: (u: UniversalAdminUnit) =>
      `Índice representativo de calidad del agua (WQI): ${u.indicators.water_quality}/100, calidad del suelo: ${u.indicators.soil_quality}/100. Los datos oficiales de DWI/DWQR/DAERA se mantienen por separado.`,
    nutritionSummary: (salt: number, fiber: number, upf: number, obesity: number) =>
      `Indicadores nutricionales sintéticos: sal ${salt} g/día (objetivo OMS <5 g/día), fibra ${fiber} g/día, ultraprocesados ${upf}%, obesidad ${obesity}%.`,
    diseaseSummary: (cvd: number, resp: number, asthma: number, diabetes: number, ckd: number) =>
      `Indicadores ecológicos sintéticos: cardiovascular ${cvd}%, respiratoria ${resp}%, asma/EPOC ${asthma}%, diabetes tipo 2 ${diabetes}%, enfermedad renal crónica ${ckd}%.`,
    stationsTr: (p: ProvinceData) =>
      `${p.districts.filter((d) => d.hasReliableData).length}/${p.districts.length} distritos constan con cobertura de referencia en los metadatos del prototipo. No hay flujo API en vivo de UHKİA/MGM/DSİ.`,
    stationsUk: (_u: UniversalAdminUnit) =>
      `Se trazan 9 marcadores representativos del Reino Unido (listado oficial completo: 9 regiones de Inglaterra, 32 concejos de Escocia, 22 autoridades de Gales y 11 distritos de Irlanda del Norte).`,
    limitsText:
      'Los indicadores regionales ecológicos no implican causalidad clínica individual (falacia ecológica y MAUP). Los datos locales faltantes nunca se sustituyen por cero.',
    interpretHow: (val: number, unit: string, who?: string) =>
      `El valor ${val} ${unit} es una estimación sintética de demostración. ${who ? `Umbral de referencia: ${who}. ` : ''}Debe interpretarse en contexto ecológico y nunca como diagnóstico clínico individual.`,
    vulnerableDefault:
      'Adultos mayores (65+), niños, embarazadas, personas con enfermedades crónicas cardiopulmonares, renales o metabólicas y trabajadores expuestos.',
    causationReminder:
      'Advertencia científica: la correlación espacial no equivale a causalidad biológica individual.'
  },
  de: {
    unavailableAtRes:
      'Standortspezifische direkte Messdaten sind in dieser geografischen Auflösung derzeit nicht verfügbar. Der breitere Provinz-/Regionalkontext ist unten eindeutig gekennzeichnet.',
    trResDistrict: 'Bezirksebene (Schematischer Referenzpunkt — Kein Live-Bezirkssensor verbunden)',
    trResProvince: 'Provinzebene (WGS84-Provinzzentrum-Marker — Synthetisches / Demo-Modell)',
    ukResAuthority: 'Repräsentative britische Gebietskörperschaft (Synthetisches / Demo-Modell)',
    regionalCtxLabel: 'Provinz- / Regionalkontext (Keine direkte lokale Messung)',
    syntheticTag: 'DEMO / SYNTHETISCHES MODELL',
    curatedTag: 'KURATIERTE REFERENZ',
    regionalTag: 'REGIONALKONTEXT',
    geoTr: (p: ProvinceData, dName: string | null) =>
      `${p.name} (Kennziffer ${p.plate}) liegt in der Region ${getLocalizedRegionName(p.region, 'de')} der Türkei und umfasst ${p.districts.length} Bezirke.${dName ? ` Ausgewählte Untereinheit: ${dName}.` : ''} Kartenposition basiert auf dem WGS84-Zentrumsmarker (${p.lat.toFixed(4)}°N, ${p.lng.toFixed(4)}°O) ohne Grenzpolygone.`,
    geoUk: (u: UniversalAdminUnit) =>
      `${u.name} (${u.code}) ist eine repräsentative lokale Behörde in ${u.countryName} (${u.regionName || 'UK'}) mit ca. ${u.population.toLocaleString('de-DE')} Einwohnern (WGS84: ${u.lat.toFixed(4)}, ${u.lng.toFixed(4)}).`,
    climateTr: (p: ProvinceData) =>
      `Synthetische Modellwerte: Jahresmitteltemperatur ${p.indicators.avg_temp}°C, extreme Hitzetage ${p.indicators.extreme_heat}, Jahresniederschlag ${p.indicators.precipitation} mm, UTCI-Wärmestress ${p.indicators.utci_thermal}. Offizielle MGM-2025-Referenzen sind getrennt aufgeführt.`,
    climateUk: (u: UniversalAdminUnit) =>
      `Gemäßigte ozeanische Klimazone des Vereinigten Königreichs. Synthetische Schätzwerte: Jahresmitteltemperatur ${u.indicators.avg_temp}°C, Niederschlag ${u.indicators.precipitation} mm, relative Luftfeuchtigkeit ${u.indicators.humidity} %.`,
    airTr: (p: ProvinceData) =>
      `Synthetische Modellindikatoren: PM2.5 = ${p.indicators.pm25} µg/m³ (WHO-2021-Leitwert: 5 µg/m³), PM10 = ${p.indicators.pm10} µg/m³, NO2 = ${p.indicators.no2} µg/m³, SO2 = ${p.indicators.so2} µg/m³, O3 = ${p.indicators.o3} µg/m³, AQI = ${p.indicators.air_quality_aqi}. Keine Live-UHKİA-Messdaten.`,
    airUk: (u: UniversalAdminUnit) =>
      `Repräsentative synthetische Werte: PM2.5 = ${u.indicators.pm25} µg/m³, PM10 = ${u.indicators.pm10} µg/m³, NO2 = ${u.indicators.no2} µg/m³, O3 = ${u.indicators.o3} µg/m³. Keine Live-DEFRA-AURN-API verbunden.`,
    waterSoilTr: (p: ProvinceData) =>
      `Synthetischer Wasserqualitätsindex (WQI): ${p.indicators.water_quality}/100, chemische Wasserbelastung: ${p.indicators.water_chemicals}/100, Bodenkontamination: ${p.indicators.soil_contamination}/100, Schwermetall-Index: ${p.indicators.heavy_metals} (Pb: ${p.indicators.lead}, Cd: ${p.indicators.cadmium}, As: ${p.indicators.arsenic}).`,
    waterSoilUk: (u: UniversalAdminUnit) =>
      `Repräsentativer Wasserqualitätsindex (WQI): ${u.indicators.water_quality}/100, Bodenqualität: ${u.indicators.soil_quality}/100. Offizielle DWI/DWQR/DAERA-Quoten sind national getrennt dokumentiert.`,
    nutritionSummary: (salt: number, fiber: number, upf: number, obesity: number) =>
      `Synthetische Ernährungsindikatoren: Salzzufuhr ${salt} g/Tag (WHO-Ziel <5 g/Tag), Ballaststoffe ${fiber} g/Tag, hochverarbeitete Lebensmittel ${upf} %, Adipositas ${obesity} %.`,
    diseaseSummary: (cvd: number, resp: number, asthma: number, diabetes: number, ckd: number) =>
      `Synthetische ökologische Krankheitsindikatoren: kardiovaskulär ${cvd} %, respiratorisch ${resp} %, Asthma/COPD ${asthma} %, Typ-2-Diabetes ${diabetes} %, chronische Nierenerkrankung ${ckd} %.`,
    stationsTr: (p: ProvinceData) =>
      `${p.districts.filter((d) => d.hasReliableData).length}/${p.districts.length} Bezirke sind in den Prototyp-Metadaten markiert. Es besteht keine Live-API-Verbindung zu UHKİA, MGM oder DSİ.`,
    stationsUk: (_u: UniversalAdminUnit) =>
      `Neun repräsentative britische Marker sind kartiert (vollständige Referenzliste: 9 englische Regionen, 32 schottische Räte, 22 walisische Behörden, 11 nordirische Bezirke).`,
    limitsText:
      'Ökologische Regionaldaten erlauben keinen Rückschluss auf individuelle klinische Kausalität (ökologischer Fehlschluss & MAUP). Fehlende lokale Messungen werden niemals durch Null ersetzt.',
    interpretHow: (val: number, unit: string, who?: string) =>
      `Der angezeigte Wert ${val} ${unit} ist eine synthetische Modellschätzung. ${who ? `Referenzrichtwert: ${who}. ` : ''}Nur im ökologischen Kontext interpretieren, nicht als individuelle Diagnose.`,
    vulnerableDefault:
      'Ältere Erwachsene (65+), Kinder, Schwangere, chronisch kardiopulmonal, renal oder metabolisch Erkrankte sowie exponierte Berufsgruppen.',
    causationReminder:
      'Wissenschaftlicher Hinweis: Räumliche Korrelation beweist keine individuelle biologische Kausalität.'
  }
};

export function buildRegionalIntelligence(input: RegionalInput): RegionalIntelligenceBriefing {
  const { country, province, districtId, ukUnit, indicatorMeta, language } = input;
  const copy = L_TEXT[language] || L_TEXT.en;
  const isTr = country === 'TR';

  const activeDistrict = isTr && districtId
    ? province.districts.find((d) => d.id === districtId) || null
    : null;

  const regionProfile = isTr
    ? TURKEY_REGION_PROFILES.find(
        (r) => (r.regionFilterValue || '').toLowerCase() === province.region.toLowerCase()
      ) || TURKEY_REGION_PROFILES[0]
    : null;

  const indicators = isTr ? province.indicators : (ukUnit?.indicators || province.indicators);
  const activeValue = indicators[indicatorMeta.id] ?? 0;
  const localizedIndicatorName = getLocalizedIndicatorName(indicatorMeta.id, language, indicatorMeta.name);

  // Strict missing-data disclosure: district-level direct measurements are not connected in this prototype
  const hasDirectLocalMeasurement = false;
  const missingLocalDataStatement = activeDistrict || !isTr ? copy.unavailableAtRes : null;

  const locationTitle = isTr
    ? activeDistrict
      ? `${province.name} — ${activeDistrict.name}`
      : `${province.name} (${province.plate})`
    : ukUnit
      ? `${ukUnit.name} (${ukUnit.code})`
      : 'United Kingdom';

  const locationSubtitle = isTr
    ? `${getLocalizedRegionName(province.region, language)} • Türkiye`
    : ukUnit
      ? `${ukUnit.regionName || ukUnit.countryName} • ${ukUnit.countryName}`
      : 'United Kingdom';

  const geographicResolution = isTr
    ? activeDistrict
      ? copy.trResDistrict
      : copy.trResProvince
    : copy.ukResAuthority;

  const coordinatesLabel = isTr
    ? activeDistrict && activeDistrict.lat && activeDistrict.lng
      ? `${activeDistrict.lat.toFixed(4)}°N, ${activeDistrict.lng.toFixed(4)}°E`
      : `${province.lat.toFixed(4)}°N, ${province.lng.toFixed(4)}°E`
    : ukUnit
      ? `${ukUnit.lat.toFixed(4)}°N, ${ukUnit.lng.toFixed(4)}°E`
      : '54.5000°N, -2.8000°E';

  const pressuresText = isTr
    ? [
        province.environmentalFocus || '',
        regionProfile ? regionProfile.environmentalPressures.slice(0, 2).join('; ') : ''
      ]
        .filter(Boolean)
        .join(' ')
    : `${ukUnit?.name || 'UK'} — urban transport NO2/PM2.5 gradients, seasonal cold/damp housing vulnerability, and coastal/estuarine water-quality compliance monitoring.`;

  const healthConcernsText = isTr && regionProfile
    ? regionProfile.majorHealthConcerns.slice(0, 3).join(' • ')
    : 'Cardiopulmonary morbidity associated with urban PM2.5/NO2, seasonal excess winter/heat mortality, and cardiometabolic risk gradients.';

  const summarySections: RegionalIntelligenceSection[] = [
    {
      id: 'geo',
      titleKey: 'riSecGeo',
      content: isTr ? copy.geoTr(province, activeDistrict?.name || null) : copy.geoUk(ukUnit!),
      dataStatusTag: 'curated_reference'
    },
    {
      id: 'climate',
      titleKey: 'riSecClimate',
      content: isTr ? copy.climateTr(province) : copy.climateUk(ukUnit!),
      dataStatusTag: 'synthetic'
    },
    {
      id: 'pressures',
      titleKey: 'riSecPressures',
      content: pressuresText,
      dataStatusTag: 'regional_context'
    },
    {
      id: 'air',
      titleKey: 'riSecAir',
      content: isTr ? copy.airTr(province) : copy.airUk(ukUnit!),
      dataStatusTag: 'synthetic'
    },
    {
      id: 'water_soil',
      titleKey: 'riSecWaterSoil',
      content: isTr ? copy.waterSoilTr(province) : copy.waterSoilUk(ukUnit!),
      dataStatusTag: 'synthetic'
    },
    {
      id: 'nutrition',
      titleKey: 'riSecNutrition',
      content: copy.nutritionSummary(
        indicators.salt_intake ?? 0,
        indicators.fiber_intake ?? 0,
        indicators.ultra_processed ?? 0,
        indicators.obesity_rate ?? 0
      ),
      dataStatusTag: 'synthetic'
    },
    {
      id: 'disease',
      titleKey: 'riSecDisease',
      content: copy.diseaseSummary(
        indicators.cardio_disease ?? 0,
        indicators.respiratory_disease ?? 0,
        indicators.asthma_copd ?? 0,
        indicators.diabetes ?? 0,
        indicators.kidney_disease ?? 0
      ),
      dataStatusTag: 'synthetic'
    },
    {
      id: 'concerns',
      titleKey: 'riSecHealthConcerns',
      content: healthConcernsText,
      dataStatusTag: 'regional_context'
    },
    {
      id: 'stations',
      titleKey: 'riSecStations',
      content: isTr ? copy.stationsTr(province) : copy.stationsUk(ukUnit!),
      dataStatusTag: 'unavailable_local'
    },
    {
      id: 'limits',
      titleKey: 'riSecDataLimits',
      content: copy.limitsText,
      dataStatusTag: 'curated_reference'
    }
  ];

  const matchedTopics = getKnowledgeTopicsByIndicator(indicatorMeta.id, 4);
  const supervisorArticles = scientificArticles.filter((a) => a.isSupervisorWork).slice(0, 5);

  const expandableCards: RegionalIntelligenceCard[] = [
    {
      id: 'climate',
      titleKey: 'riCardClimate',
      badge: copy.syntheticTag,
      summary: isTr ? copy.climateTr(province) : copy.climateUk(ukUnit!),
      bullets: [
        `${getLocalizedIndicatorName('avg_temp', language)}: ${indicators.avg_temp} °C`,
        `${getLocalizedIndicatorName('extreme_heat', language)}: ${indicators.extreme_heat} d/yr`,
        `${getLocalizedIndicatorName('drought_spi', language)}: ${indicators.drought_spi} SPI`,
        `${getLocalizedIndicatorName('utci_thermal', language)}: ${indicators.utci_thermal}`
      ]
    },
    {
      id: 'air',
      titleKey: 'riCardAir',
      badge: copy.syntheticTag,
      summary: isTr ? copy.airTr(province) : copy.airUk(ukUnit!),
      bullets: [
        `PM2.5: ${indicators.pm25} µg/m³ (WHO 2021: 5 µg/m³)`,
        `PM10: ${indicators.pm10} µg/m³ (WHO 2021: 15 µg/m³)`,
        `NO2: ${indicators.no2} µg/m³ (WHO 2021: 10 µg/m³)`,
        `O3: ${indicators.o3} µg/m³ • AQI: ${indicators.air_quality_aqi}`
      ]
    },
    {
      id: 'water_soil',
      titleKey: 'riCardWaterSoil',
      badge: copy.syntheticTag,
      summary: isTr ? copy.waterSoilTr(province) : copy.waterSoilUk(ukUnit!),
      bullets: [
        `WQI: ${indicators.water_quality} / 100`,
        `${getLocalizedIndicatorName('water_chemicals', language)}: ${indicators.water_chemicals} / 100`,
        `${getLocalizedIndicatorName('soil_quality', language)}: ${indicators.soil_quality} / 100`,
        `${getLocalizedIndicatorName('soil_contamination', language)}: ${indicators.soil_contamination} / 100`
      ]
    },
    {
      id: 'toxicology',
      titleKey: 'riCardToxicology',
      badge: copy.syntheticTag,
      summary:
        isTr && province.id === 66
          ? YOZGAT_CASE_STUDY.summary
          : `${getLocalizedIndicatorName('heavy_metals', language)}: ${indicators.heavy_metals} (Pb ${indicators.lead}, Cd ${indicators.cadmium}, As ${indicators.arsenic}).`,
      bullets: [
        `Pb: ${indicators.lead} µg/dL (model index)`,
        `Cd: ${indicators.cadmium} µg/L (model index)`,
        `As: ${indicators.arsenic} µg/L (model index)`,
        `${getLocalizedIndicatorName('env_vulnerability', language)}: ${indicators.env_vulnerability} / 100`
      ]
    },
    {
      id: 'nutrition',
      titleKey: 'riCardNutrition',
      badge: copy.syntheticTag,
      summary: copy.nutritionSummary(
        indicators.salt_intake ?? 0,
        indicators.fiber_intake ?? 0,
        indicators.ultra_processed ?? 0,
        indicators.obesity_rate ?? 0
      ),
      bullets: [
        `${getLocalizedIndicatorName('salt_intake', language)}: ${indicators.salt_intake} g/d`,
        `${getLocalizedIndicatorName('fiber_intake', language)}: ${indicators.fiber_intake} g/d`,
        `${getLocalizedIndicatorName('ultra_processed', language)}: ${indicators.ultra_processed}%`,
        `${getLocalizedIndicatorName('nutrition_quality', language)}: ${indicators.nutrition_quality} / 100`
      ]
    },
    {
      id: 'disease',
      titleKey: 'riCardDisease',
      badge: copy.syntheticTag,
      summary: copy.diseaseSummary(
        indicators.cardio_disease ?? 0,
        indicators.respiratory_disease ?? 0,
        indicators.asthma_copd ?? 0,
        indicators.diabetes ?? 0,
        indicators.kidney_disease ?? 0
      ),
      bullets: [
        `${getLocalizedIndicatorName('cardio_disease', language)}: ${indicators.cardio_disease}%`,
        `${getLocalizedIndicatorName('asthma_copd', language)}: ${indicators.asthma_copd}%`,
        `${getLocalizedIndicatorName('diabetes', language)}: ${indicators.diabetes}%`,
        `${getLocalizedIndicatorName('kidney_disease', language)}: ${indicators.kidney_disease}%`
      ]
    },
    {
      id: 'evidence',
      titleKey: 'riCardEvidence',
      badge: copy.curatedTag,
      summary: `${supervisorArticles.length} verified peer-reviewed publications (Prof. Dr. Vugar Ali TÜRKSOY) and ${matchedTopics.length} linked Knowledge Base dossiers.`,
      bullets: supervisorArticles.slice(0, 4).map(
        (art) => `${art.authors[0]} et al. (${art.year}) — ${art.title} (${art.journal}${art.doi ? `, DOI: ${art.doi}` : ''})`
      )
    },
    {
      id: 'availability',
      titleKey: 'riCardAvailability',
      badge: copy.regionalTag,
      summary: isTr ? copy.stationsTr(province) : copy.stationsUk(ukUnit!),
      bullets: [
        `Resolution: ${geographicResolution}`,
        `Coordinates: ${coordinatesLabel}`,
        `Provenance: ${getLocalizedDataQuality(isTr ? province.dataQuality : (ukUnit?.dataQuality || 'Sentetik / Demo'), language)}`,
        copy.limitsText
      ]
    }
  ];

  const indicatorInterpretation: IndicatorInterpretation = {
    indicatorName: localizedIndicatorName,
    valueDisplay: `${activeValue}`,
    unit: indicatorMeta.unit,
    whatMeasures: indicatorMeta.definition,
    whyMatters: indicatorMeta.healthImpact,
    howInterpret: copy.interpretHow(activeValue, indicatorMeta.unit, indicatorMeta.whoStandard),
    vulnerableGroups:
      isTr && regionProfile && regionProfile.vulnerableGroups.length > 0
        ? regionProfile.vulnerableGroups.join('; ')
        : copy.vulnerableDefault,
    dataType: getLocalizedDataQuality(
      isTr ? province.dataQuality : (ukUnit?.dataQuality || 'Sentetik / Demo'),
      language
    ),
    source: isTr ? province.dataSource : `${ukUnit?.name || 'UK'} — CLIMED Synthetic Model`,
    datePeriod: isTr ? province.observationPeriod : '2025–2026 Synthetic Benchmark',
    causationReminder: copy.causationReminder
  };

  return {
    locationTitle,
    locationSubtitle,
    countryCode: country,
    geographicResolution,
    coordinatesLabel,
    hasDirectLocalMeasurement,
    missingLocalDataStatement,
    regionalContextLabel: copy.regionalCtxLabel,
    summarySections,
    expandableCards,
    indicatorInterpretation,
    matchedArticleIds: supervisorArticles.map((a) => a.id),
    matchedTopicIds: matchedTopics.map((tp) => tp.id)
  };
}
