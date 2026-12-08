import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  Header as DocxHeader,
  Footer as DocxFooter,
  PageNumber
} from 'docx';
import { AppLanguage, IndicatorCategory, IndicatorMeta, ProvinceData } from '../types';
import { UniversalAdminUnit } from '../types/geography';
import { ALL_INDICATORS } from '../data/indicatorsMetadata';
import { scientificArticles } from '../data/scientificEvidence';
import { buildRegionalIntelligence } from '../data/regionalIntelligence';
import {
  getLocalizedIndicatorName,
  getLocalizedCategoryLabel,
  getLocalizedDataQuality,
  getLocaleTag
} from './i18nHelpers';

export interface StructuredReportIndicatorRow {
  indicator: string;
  value: string;
  unit: string;
  location: string;
  geographicResolution: string;
  date: string;
  dataSource: string;
  dataStatus: string;
  measurementModelType: string;
}

export interface StructuredReportSection {
  number: number;
  title: string;
  body: string;
}

export interface StructuredRegionalReport {
  title: string;
  subtitle: string;
  language: AppLanguage;
  generatedIso: string;
  generatedDisplay: string;
  academicSupervisor: string;
  researchTeam: string;
  platformFullName: string;
  countryLabel: string;
  locationName: string;
  districtName: string;
  geographicResolution: string;
  coordinates: string;
  timePeriod: string;
  diseaseFocus: string;
  includeComparison: boolean;
  includeMethodology: boolean;
  includeBibliography: boolean;
  includeDemoWarning: boolean;
  missingDataNotice: string;
  indicatorRows: StructuredReportIndicatorRow[];
  sections: StructuredReportSection[];
  apaReferences: string[];
  bibtexEntries: string[];
  safeFileSlug: string;
}

export interface BuildReportOptions {
  language: AppLanguage;
  country: 'TR' | 'GB' | 'GB-ENG' | 'GB-SCT' | 'GB-WLS' | 'GB-NIR';
  province: ProvinceData;
  districtId: string | null;
  ukUnit: UniversalAdminUnit | null;
  selectedCategories: IndicatorCategory[];
  primaryIndicator: IndicatorMeta;
  timeRange: string;
  diseaseFocus: string;
  includeComparison: boolean;
  includeMethodology: boolean;
  includeBibliography: boolean;
  includeDemoWarning: boolean;
  customTitle?: string;
}

const REPORT_SECTION_TITLES: Record<AppLanguage, string[]> = {
  tr: [
    '1. Yönetici Özeti',
    '2. Coğrafi ve Demografik Genel Bakış',
    '3. İklim ve Meteorolojik Profil',
    '4. Hava Kalitesi Profili',
    '5. Su Kalitesi Profili',
    '6. Toprak ve Çevresel Kalite',
    '7. Toksikolojik ve Ağır Metal Değerlendirmesi',
    '8. Beslenme ve Yaşam Tarzı Göstergeleri',
    '9. Kronik Hastalık Epidemiyolojisi',
    '10. Çevresel Sağlık Risk Sentezi',
    '11. Kırılgan Nüfus Değerlendirmesi',
    '12. Türkiye – Birleşik Krallık Karşılaştırmalı Bağlam',
    '13. Mevcut Veri Kaynakları ve Kapsam Tablosu',
    '14. Eksik Veriler ve Metodolojik Sınırlılıklar',
    '15. Halk Sağlığı ve Araştırma Çıkarımları',
    '16. Bilimsel Kaynakça (APA 7)',
    '17. Yasal Uyarı ve Araştırma Beyanı'
  ],
  en: [
    '1. Executive Summary',
    '2. Geographic and Demographic Overview',
    '3. Climate and Meteorological Profile',
    '4. Air Quality Profile',
    '5. Water Quality Profile',
    '6. Soil and Environmental Quality',
    '7. Toxicological and Heavy Metal Considerations',
    '8. Nutrition and Lifestyle Indicators',
    '9. Chronic Disease Epidemiology',
    '10. Environmental Health Risk Synthesis',
    '11. Vulnerable Population Considerations',
    '12. Turkey – United Kingdom Comparative Context',
    '13. Available Data Sources and Coverage Table',
    '14. Missing Data and Methodological Limitations',
    '15. Public Health and Research Implications',
    '16. Scientific References (APA 7)',
    '17. Disclaimer and Research Notice'
  ],
  fr: [
    '1. Résumé Exécutif',
    '2. Aperçu Géographique et Démographique',
    '3. Profil Climatique et Météorologique',
    '4. Profil de Qualité de l’Air',
    '5. Profil de Qualité de l’Eau',
    '6. Qualité des Sols et de l’Environnement',
    '7. Considérations Toxicologiques et Métaux Lourds',
    '8. Indicateurs de Nutrition et de Mode de Vie',
    '9. Épidémiologie des Maladies Chroniques',
    '10. Synthèse des Risques de Santé Environnementale',
    '11. Populations Vulnérables',
    '12. Contexte Comparatif Turquie – Royaume-Uni',
    '13. Sources de Données et Couverture',
    '14. Données Manquantes et Limites Méthodologiques',
    '15. Implications de Santé Publique et de Recherche',
    '16. Références Scientifiques (APA 7)',
    '17. Avertissement et Avis de Recherche'
  ],
  es: [
    '1. Resumen Ejecutivo',
    '2. Panorama Geográfico y Demográfico',
    '3. Perfil Climático y Meteorológico',
    '4. Perfil de Calidad del Aire',
    '5. Perfil de Calidad del Agua',
    '6. Calidad del Suelo y Ambiental',
    '7. Consideraciones Toxicológicas y Metales Pesados',
    '8. Indicadores de Nutrición y Estilo de Vida',
    '9. Epidemiología de Enfermedades Crónicas',
    '10. Síntesis de Riesgos de Salud Ambiental',
    '11. Poblaciones Vulnerables',
    '12. Contexto Comparativo Turquía – Reino Unido',
    '13. Fuentes de Datos y Cobertura',
    '14. Datos Faltantes y Limitaciones Metodológicas',
    '15. Implicaciones de Salud Pública e Investigación',
    '16. Referencias Científicas (APA 7)',
    '17. Descargo de Responsabilidad y Aviso de Investigación'
  ],
  de: [
    '1. Zusammenfassung',
    '2. Geografischer und Demografischer Überblick',
    '3. Klima- und Meteorologieprofil',
    '4. Luftqualitätsprofil',
    '5. Wasserqualitätsprofil',
    '6. Boden- und Umweltqualität',
    '7. Toxikologische Bewertung und Schwermetalle',
    '8. Ernährungs- und Lebensstilindikatoren',
    '9. Epidemiologie Chronischer Krankheiten',
    '10. Umweltepidemiologische Risikosynthese',
    '11. Vulnerable Bevölkerungsgruppen',
    '12. Vergleichender Kontext Türkei – Vereinigtes Königreich',
    '13. Verfügbare Datenquellen und Abdeckung',
    '14. Fehlende Daten und Methodische Einschränkungen',
    '15. Public-Health- und Forschungsimplikationen',
    '16. Wissenschaftliche Referenzen (APA 7)',
    '17. Haftungsausschluss und Forschungshinweis'
  ]
};

const REPORT_LABELS: Record<
  AppLanguage,
  {
    subtitle: string;
    supervisor: string;
    team: string;
    generated: string;
    location: string;
    resolution: string;
    period: string;
    missingNotice: string;
    disclaimer: string;
    trUkContext: string;
    implications: string;
    tableHeaders: [string, string, string, string, string];
  }
> = {
  tr: {
    subtitle: 'Bölgesel Çevresel Sağlık ve Mekânsal Epidemiyoloji Araştırma Raporu',
    supervisor: 'Proje Danışmanı',
    team: 'Araştırma Ekibi',
    generated: 'Üretim Tarihi',
    location: 'Seçili Konum',
    resolution: 'Coğrafi Çözünürlük',
    period: 'Zaman Aralığı',
    missingNotice:
      'Bu coğrafi çözünürlükte konuma özgü doğrudan ölçüm verileri şu anda mevcut değildir. Sentetik / demo model değerleri açıkça etiketlenmiştir; eksik yerel ölçümler sıfır veya uydurma değer ile doldurulmaz.',
    disclaimer:
      'BU BELGE AKADEMİK BİR ARAŞTIRMA PROTOTİPİ ÇIKTISIDIR. Klinik tanı, tıbbi reçete veya resmî istasyon ölçüm sertifikası yerine geçmez. Mekânsal korelasyon bireysel nedensellik anlamına gelmez.',
    trUkContext:
      'Türkiye (81 il, ÇŞİDB UHKİA / MGM / TÜİK / DSİ referans çerçevesi) ile Birleşik Krallık (İngiltere, İskoçya, Galler, Kuzey İrlanda; ONS / OHID / Met Office / DEFRA AURN / DWI / SEPA / NRW çerçevesi) karşılaştırması, iklim rejimleri, yaşa göre standardize ölüm hızları (ASMR) ve çevresel mevzuat farklarını birlikte değerlendirir.',
    implications:
      'Öncelikli araştırma adımları: (1) yüksek çözünürlüklü yerel istasyon verilerinin PostGIS/TimescaleDB altyapısıyla entegrasyonu, (2) ağır metal ve mikroplastik biyomonitörizasyon kohortlarının genişletilmesi, (3) kırılgan gruplar için iklime duyarlı halk sağlığı erken uyarı sistemlerinin geliştirilmesi.',
    tableHeaders: ['Gösterge', 'Değer', 'Birim', 'Kaynak', 'Veri Durumu']
  },
  en: {
    subtitle: 'Regional Environmental Health & Spatial Epidemiology Research Report',
    supervisor: 'Academic Supervisor',
    team: 'Research Team',
    generated: 'Generated On',
    location: 'Selected Location',
    resolution: 'Geographic Resolution',
    period: 'Time Period',
    missingNotice:
      'Location-specific direct measurement data are currently unavailable at this geographic resolution. Synthetic/demo model figures are explicitly labelled; missing local readings are never substituted with zero or fabricated values.',
    disclaimer:
      'THIS DOCUMENT IS AN ACADEMIC RESEARCH PROTOTYPE OUTPUT. It does not constitute clinical diagnosis, medical advice, or an official station monitoring certificate. Ecological correlation does not imply individual biological causation.',
    trUkContext:
      'Comparative framing between Türkiye (81 provinces; MGM, TÜİK, Ministry of Health, UHKİA, DSİ reference framework) and the United Kingdom (England, Scotland, Wales, Northern Ireland; ONS, OHID Fingertips, Met Office, DEFRA UK-AIR, Environment Agency, SEPA, NRW) contrasts maritime vs continental/Mediterranean climate gradients, clean-air regulatory trajectories, and age-standardised mortality patterns.',
    implications:
      'Priority next steps for translational environmental health research include integrating verified live station APIs into PostGIS/TimescaleDB, expanding biomonitoring cohorts for heavy metals and microplastics, and tailoring heat/air-quality risk communication for vulnerable sub-populations.',
    tableHeaders: ['Indicator', 'Value', 'Unit', 'Source', 'Data Status']
  },
  fr: {
    subtitle: 'Rapport de Recherche en Santé Environnementale et Épidémiologie Spatiale',
    supervisor: 'Directeur Académique',
    team: 'Équipe de Recherche',
    generated: 'Généré le',
    location: 'Localisation',
    resolution: 'Résolution Géographique',
    period: 'Période',
    missingNotice:
      'Les mesures directes spécifiques à ce lieu sont actuellement indisponibles à cette résolution géographique. Les valeurs synthétiques/démo sont clairement étiquetées ; les mesures manquantes ne sont jamais remplacées par zéro.',
    disclaimer:
      'CE DOCUMENT EST UN PROTOTYPE DE RECHERCHE ACADÉMIQUE. Il ne constitue ni un diagnostic clinique ni un certificat de mesure officiel. Une corrélation écologique n’implique pas une causalité biologique individuelle.',
    trUkContext:
      'La comparaison Turquie – Royaume-Uni met en regard les cadres nationaux (MGM, TÜİK, UHKİA, DSİ face à ONS, OHID, Met Office, DEFRA, SEPA, NRW), les régimes climatiques et les gradients d’exposition urbaine.',
    implications:
      'Priorités de recherche : intégration de capteurs vérifiés dans PostGIS/TimescaleDB, extension des cohortes de biosurveillance des métaux lourds et microplastiques, et protection ciblée des populations vulnérables.',
    tableHeaders: ['Indicateur', 'Valeur', 'Unité', 'Source', 'Statut']
  },
  es: {
    subtitle: 'Informe de Investigación en Salud Ambiental y Epidemiología Espacial',
    supervisor: 'Supervisor Académico',
    team: 'Equipo de Investigación',
    generated: 'Generado el',
    location: 'Ubicación',
    resolution: 'Resolución Geográfica',
    period: 'Período',
    missingNotice:
      'Actualmente no hay mediciones directas específicas para esta resolución geográfica. Los valores sintéticos/demo se etiquetan explícitamente; los datos faltantes nunca se reemplazan con cero.',
    disclaimer:
      'ESTE DOCUMENTO ES UN PROTOTIPO DE INVESTIGACIÓN ACADÉMICA. No sustituye el diagnóstico clínico ni constituye un certificado oficial de medición. La correlación ecológica no implica causalidad individual.',
    trUkContext:
      'El marco comparativo Turquía – Reino Unido contrasta los sistemas nacionales (MGM, TÜİK, UHKİA, DSİ frente a ONS, OHID, Met Office, DEFRA, SEPA, NRW), los perfiles climáticos y las trayectorias de calidad del aire.',
    implications:
      'Prioridades de investigación: integración de APIs de estaciones verificadas en PostGIS/TimescaleDB, ampliación de cohortes de biomonitoreo de metales pesados y microplásticos, y protección de grupos vulnerables.',
    tableHeaders: ['Indicador', 'Valor', 'Unidad', 'Fuente', 'Estado']
  },
  de: {
    subtitle: 'Forschungsbericht für Umweltgesundheit und Räumliche Epidemiologie',
    supervisor: 'Wissenschaftliche Leitung',
    team: 'Forschungsteam',
    generated: 'Erstellt am',
    location: 'Standort',
    resolution: 'Geografische Auflösung',
    period: 'Zeitraum',
    missingNotice:
      'Standortspezifische direkte Messdaten sind in dieser geografischen Auflösung derzeit nicht verfügbar. Synthetische/Demo-Werte sind eindeutig gekennzeichnet; fehlende Messwerte werden niemals durch Null ersetzt.',
    disclaimer:
      'DIESES DOKUMENT IST EIN AKADEMISCHER FORSCHUNGSPROTOTYP. Es ersetzt keine klinische Diagnose und stellt kein offizielles Messzertifikat dar. Ökologische Korrelation beweist keine individuelle Kausalität.',
    trUkContext:
      'Der Vergleich Türkei – Vereinigtes Königreich stellt nationale Datenrahmen (MGM, TÜİK, UHKİA, DSİ vs. ONS, OHID, Met Office, DEFRA, SEPA, NRW), Klimaregime und altersstandardisierte Krankheitsmuster gegenüber.',
    implications:
      'Forschungsprioritäten: Anbindung verifizierter Stations-APIs an PostGIS/TimescaleDB, Ausbau von Schwermetall- und Mikroplastik-Biomonitoring-Kohorten sowie gezielter Schutz vulnerabler Gruppen.',
    tableHeaders: ['Indikator', 'Wert', 'Einheit', 'Quelle', 'Datenstatus']
  }
};

export function buildStructuredRegionalReport(options: BuildReportOptions): StructuredRegionalReport {
  const {
    language,
    country,
    province,
    districtId,
    ukUnit,
    selectedCategories,
    primaryIndicator,
    timeRange,
    diseaseFocus,
    includeComparison,
    includeMethodology,
    includeBibliography,
    includeDemoWarning,
    customTitle
  } = options;

  const isTr = country === 'TR';
  const labels = REPORT_LABELS[language] || REPORT_LABELS.en;
  const secTitles = REPORT_SECTION_TITLES[language] || REPORT_SECTION_TITLES.en;
  const localeTag = getLocaleTag(language);

  const now = new Date();
  const generatedIso = now.toISOString();
  const datePart = generatedIso.split('T')[0];
  const generatedDisplay = `${datePart} ${now.toLocaleTimeString(localeTag)}`;

  const activeDistrict = isTr && districtId
    ? province.districts.find((d) => d.id === districtId) || null
    : null;

  const briefing = buildRegionalIntelligence({
    country,
    province,
    districtId,
    ukUnit,
    indicatorMeta: primaryIndicator,
    language
  });

  const countryLabel = isTr ? 'Türkiye' : (ukUnit?.countryName || 'United Kingdom');
  const locationName = isTr ? `${province.name} (${province.plate})` : (ukUnit?.name || 'United Kingdom');
  const districtName = isTr
    ? (activeDistrict ? activeDistrict.name : 'All / Province Scope')
    : (ukUnit?.regionName || ukUnit?.countryName || 'UK');

  const activeCategories = selectedCategories.length > 0
    ? selectedCategories
    : (['toxic', 'nutrition', 'diseases', 'climate', 'environment'] as IndicatorCategory[]);

  const filteredIndicators = ALL_INDICATORS.filter((ind) => activeCategories.includes(ind.category));
  const dataMap = isTr ? province.indicators : (ukUnit?.indicators || province.indicators);
  const dataQualityLocalized = getLocalizedDataQuality(
    isTr ? province.dataQuality : (ukUnit?.dataQuality || 'Sentetik / Demo'),
    language
  );
  const dataSourceLabel = isTr
    ? province.dataSource
    : `CLIMED Synthetic Model (UK Representative Authority: ${ukUnit?.code || 'GB'})`;
  const obsDate = isTr ? province.observationPeriod : '2025–2026 Synthetic Model';

  const indicatorRows: StructuredReportIndicatorRow[] = filteredIndicators.map((ind) => {
    const rawVal = dataMap[ind.id];
    const hasVal = typeof rawVal === 'number' && !Number.isNaN(rawVal);
    return {
      indicator: getLocalizedIndicatorName(ind.id, language, ind.name),
      value: hasVal ? String(rawVal) : 'Unavailable at this resolution',
      unit: ind.unit,
      location: `${locationName}${isTr && activeDistrict ? ` / ${activeDistrict.name}` : ''}`,
      geographicResolution: briefing.geographicResolution,
      date: obsDate,
      dataSource: dataSourceLabel,
      dataStatus: hasVal ? dataQualityLocalized : 'Unavailable',
      measurementModelType: hasVal
        ? 'Synthetic / Parametric Demonstration Model (Not In-Situ Station Reading)'
        : 'Missing / No Local Measurement'
    };
  });

  const verifiedArticles = scientificArticles.filter((a) => a.isSupervisorWork);
  const apaReferences = verifiedArticles.map((a) => a.apaCitation);
  const bibtexEntries = verifiedArticles.map((a) => a.bibtexCitation).filter(Boolean) as string[];

  const secMap = new Map(briefing.summarySections.map((s) => [s.id, s.content]));
  const title =
    customTitle ||
    `CLIMED — ${briefing.locationTitle} (${getLocalizedIndicatorName(primaryIndicator.id, language, primaryIndicator.shortName)})`;

  const selectedCatNames = activeCategories.map((c) => getLocalizedCategoryLabel(c, language)).join(', ');

  const sections: StructuredReportSection[] = [
    {
      number: 1,
      title: secTitles[0],
      body: `${labels.subtitle}. ${labels.location}: ${briefing.locationTitle} (${briefing.locationSubtitle}). ${labels.period}: ${timeRange}. Categories included: ${selectedCatNames}. ${includeDemoWarning ? labels.missingNotice : ''}`
    },
    {
      number: 2,
      title: secTitles[1],
      body: secMap.get('geo') || briefing.locationSubtitle
    },
    {
      number: 3,
      title: secTitles[2],
      body: secMap.get('climate') || ''
    },
    {
      number: 4,
      title: secTitles[3],
      body: secMap.get('air') || ''
    },
    {
      number: 5,
      title: secTitles[4],
      body: secMap.get('water_soil') || ''
    },
    {
      number: 6,
      title: secTitles[5],
      body: secMap.get('pressures') || ''
    },
    {
      number: 7,
      title: secTitles[6],
      body: briefing.expandableCards.find((c) => c.id === 'toxicology')?.summary || ''
    },
    {
      number: 8,
      title: secTitles[7],
      body: secMap.get('nutrition') || ''
    },
    {
      number: 9,
      title: secTitles[8],
      body: `${secMap.get('disease') || ''} Focus filter: ${diseaseFocus}.`
    },
    {
      number: 10,
      title: secTitles[9],
      body: `${secMap.get('concerns') || ''} ${briefing.indicatorInterpretation.howInterpret}`
    },
    {
      number: 11,
      title: secTitles[10],
      body: briefing.indicatorInterpretation.vulnerableGroups
    },
    {
      number: 12,
      title: secTitles[11],
      body: includeComparison
        ? labels.trUkContext
        : 'Comparative TR–UK section omitted per user selection.'
    },
    {
      number: 13,
      title: secTitles[12],
      body: secMap.get('stations') || ''
    },
    {
      number: 14,
      title: secTitles[13],
      body: includeMethodology
        ? `${labels.missingNotice} ${secMap.get('limits') || ''}`
        : labels.missingNotice
    },
    {
      number: 15,
      title: secTitles[14],
      body: labels.implications
    },
    {
      number: 16,
      title: secTitles[15],
      body: includeBibliography
        ? apaReferences.map((ref, idx) => `${idx + 1}. ${ref}`).join('\n')
        : 'Bibliography omitted per user selection.'
    },
    {
      number: 17,
      title: secTitles[16],
      body: labels.disclaimer
    }
  ];

  const safeFileSlug = `${isTr ? province.name : (ukUnit?.name || 'UK')}_${datePart}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');

  return {
    title,
    subtitle: labels.subtitle,
    language,
    generatedIso,
    generatedDisplay,
    academicSupervisor: 'Prof. Dr. Vugar Ali TÜRKSOY',
    researchTeam: 'Şehmus AYKUT, Fatma Nur AYKUT',
    platformFullName: 'CLIMED – Climate, Environment, Medicine & Individualized Health',
    countryLabel,
    locationName,
    districtName,
    geographicResolution: briefing.geographicResolution,
    coordinates: briefing.coordinatesLabel,
    timePeriod: timeRange,
    diseaseFocus,
    includeComparison,
    includeMethodology,
    includeBibliography,
    includeDemoWarning,
    missingDataNotice: labels.missingNotice,
    indicatorRows,
    sections,
    apaReferences,
    bibtexEntries,
    safeFileSlug
  };
}

// Utility: convert ArrayBuffer to base64 safely in browser or Node
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  if (typeof btoa === 'function') {
    return btoa(binary);
  }
  return Buffer.from(bytes).toString('base64');
}

let cachedFontBase64: { regular: string; bold: string } | null = null;

async function loadUnicodePdfFonts(
  overrideFonts?: { regular: string; bold: string } | null
): Promise<{ regular: string; bold: string } | null> {
  if (overrideFonts) return overrideFonts;
  if (cachedFontBase64) return cachedFontBase64;
  try {
    if (typeof window !== 'undefined' && typeof fetch === 'function') {
      const [regRes, boldRes] = await Promise.all([
        fetch('/fonts/NotoSans-Regular.ttf'),
        fetch('/fonts/NotoSans-Bold.ttf')
      ]);
      if (regRes.ok && boldRes.ok) {
        const [regBuf, boldBuf] = await Promise.all([
          regRes.arrayBuffer(),
          boldRes.arrayBuffer()
        ]);
        cachedFontBase64 = {
          regular: arrayBufferToBase64(regBuf),
          bold: arrayBufferToBase64(boldBuf)
        };
        return cachedFontBase64;
      }
    }
  } catch (err) {
    console.warn('Unicode PDF font loading fallback triggered:', err);
  }
  return null;
}

/**
 * Generates a REAL binary PDF (.pdf) with embedded NotoSans Unicode fonts
 * (full Turkish, French, Spanish, German diacritic support).
 */
export async function generateReportPdfBlob(
  report: StructuredRegionalReport,
  overrideFonts?: { regular: string; bold: string } | null
): Promise<Blob> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  const fonts = await loadUnicodePdfFonts(overrideFonts);
  let activeFont = 'helvetica';
  if (fonts) {
    doc.addFileToVFS('NotoSans-Regular.ttf', fonts.regular);
    doc.addFont('NotoSans-Regular.ttf', 'NotoSans', 'normal');
    doc.addFileToVFS('NotoSans-Bold.ttf', fonts.bold);
    doc.addFont('NotoSans-Bold.ttf', 'NotoSans', 'bold');
    doc.setFont('NotoSans', 'normal');
    activeFont = 'NotoSans';
  }

  const labels = REPORT_LABELS[report.language] || REPORT_LABELS.en;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;

  // Branded Top Banner
  doc.setFillColor(16, 27, 45);
  doc.rect(0, 0, pageWidth, 34, 'F');
  doc.setFillColor(13, 148, 136);
  doc.rect(0, 34, pageWidth, 2, 'F');

  doc.setFont(activeFont, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.text('CLIMED', margin, 13);

  doc.setFont(activeFont, 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(148, 226, 213);
  doc.text(report.platformFullName, margin, 19);

  doc.setFont(activeFont, 'bold');
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  const wrappedTitle = doc.splitTextToSize(report.title, contentWidth);
  doc.text(wrappedTitle.slice(0, 2), margin, 26.5);

  let y = 43;

  // Metadata Summary Table
  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: {
      font: activeFont,
      fontSize: 8.5,
      cellPadding: 2.5,
      textColor: [30, 41, 59]
    },
    columnStyles: {
      0: { fontStyle: 'bold', fillColor: [241, 245, 249], cellWidth: 46 },
      1: { cellWidth: contentWidth - 46 }
    },
    body: [
      [labels.supervisor, report.academicSupervisor],
      [labels.team, report.researchTeam],
      [labels.location, `${report.countryLabel} — ${report.locationName} (${report.districtName})`],
      [labels.resolution, report.geographicResolution],
      ['WGS84', report.coordinates],
      [labels.period, report.timePeriod],
      [labels.generated, report.generatedDisplay]
    ]
  });

  y = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 40;
  y += 6;

  // Synthetic / Missing Data Warning Callout
  if (report.includeDemoWarning) {
    const warnLines = doc.splitTextToSize(report.missingDataNotice, contentWidth - 8);
    const boxHeight = warnLines.length * 4.4 + 6;
    doc.setFillColor(255, 251, 235);
    doc.setDrawColor(245, 158, 11);
    doc.roundedRect(margin, y, contentWidth, boxHeight, 2, 2, 'FD');
    doc.setFont(activeFont, 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(120, 53, 15);
    doc.text(warnLines, margin + 4, y + 5.5);
    y += boxHeight + 6;
  }

  // Indicator Table
  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'striped',
    headStyles: {
      font: activeFont,
      fontStyle: 'bold',
      fillColor: [13, 148, 136],
      textColor: [255, 255, 255],
      fontSize: 8
    },
    styles: {
      font: activeFont,
      fontSize: 7.5,
      cellPadding: 2,
      textColor: [30, 41, 59],
      overflow: 'linebreak'
    },
    head: [labels.tableHeaders],
    body: report.indicatorRows.map((row) => [
      row.indicator,
      row.value,
      row.unit,
      row.dataSource,
      row.dataStatus
    ])
  });

  y = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 40;
  y += 8;

  // 17 Structured Scientific Sections
  for (const sec of report.sections) {
    const bodyLines = doc.splitTextToSize(sec.body || '—', contentWidth);
    const neededHeight = 8 + bodyLines.length * 4.2 + 5;
    if (y + Math.min(neededHeight, 32) > pageHeight - 18) {
      doc.addPage();
      y = 18;
    }

    doc.setFont(activeFont, 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 118, 110);
    doc.text(sec.title, margin, y);
    y += 1.5;
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, y, pageWidth - margin, y);
    y += 4.5;

    doc.setFont(activeFont, 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(51, 65, 85);

    for (const line of bodyLines) {
      if (y > pageHeight - 16) {
        doc.addPage();
        y = 18;
      }
      doc.text(line, margin, y);
      y += 4.2;
    }
    y += 3.5;
  }

  // Page numbers & footer on every page
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont(activeFont, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `CLIMED • ${report.academicSupervisor} • ${report.generatedDisplay}`,
      margin,
      pageHeight - 8
    );
    doc.text(`${i} / ${pageCount}`, pageWidth - margin, pageHeight - 8, { align: 'right' });
  }

  return doc.output('blob');
}

/**
 * Generates a REAL editable Microsoft Word OOXML (.docx) document using `docx`.
 */
export async function generateReportDocxBlob(report: StructuredRegionalReport): Promise<Blob> {
  const labels = REPORT_LABELS[report.language] || REPORT_LABELS.en;

  const borderStyle = {
    top: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    left: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    right: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' }
  };

  const makeMetaRow = (k: string, v: string) =>
    new TableRow({
      children: [
        new TableCell({
          width: { size: 32, type: WidthType.PERCENTAGE },
          borders: borderStyle,
          shading: { fill: 'F1F5F9' },
          children: [new Paragraph({ children: [new TextRun({ text: k, bold: true, size: 19 })] })]
        }),
        new TableCell({
          width: { size: 68, type: WidthType.PERCENTAGE },
          borders: borderStyle,
          children: [new Paragraph({ children: [new TextRun({ text: v, size: 19 })] })]
        })
      ]
    });

  const metadataTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      makeMetaRow(labels.supervisor, report.academicSupervisor),
      makeMetaRow(labels.team, report.researchTeam),
      makeMetaRow(labels.location, `${report.countryLabel} — ${report.locationName} (${report.districtName})`),
      makeMetaRow(labels.resolution, report.geographicResolution),
      makeMetaRow('WGS84', report.coordinates),
      makeMetaRow(labels.period, report.timePeriod),
      makeMetaRow(labels.generated, report.generatedDisplay)
    ]
  });

  const indicatorTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: labels.tableHeaders.map(
          (headText) =>
            new TableCell({
              borders: borderStyle,
              shading: { fill: '0D9488' },
              children: [
                new Paragraph({
                  children: [new TextRun({ text: headText, bold: true, color: 'FFFFFF', size: 18 })]
                })
              ]
            })
        )
      }),
      ...report.indicatorRows.map(
        (r) =>
          new TableRow({
            children: [r.indicator, r.value, r.unit, r.dataSource, r.dataStatus].map(
              (cellVal) =>
                new TableCell({
                  borders: borderStyle,
                  children: [new Paragraph({ children: [new TextRun({ text: cellVal, size: 17 })] })]
                })
            )
          })
      )
    ]
  });

  const sectionParagraphs: Paragraph[] = [];
  for (const sec of report.sections) {
    sectionParagraphs.push(
      new Paragraph({
        text: sec.title,
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 240, after: 100 }
      })
    );
    const lines = (sec.body || '—').split('\n');
    for (const line of lines) {
      sectionParagraphs.push(
        new Paragraph({
          children: [new TextRun({ text: line, size: 20 })],
          spacing: { after: 100 }
        })
      );
    }
  }

  const docxDoc = new Document({
    creator: 'CLIMED Research Platform',
    title: report.title,
    description: report.subtitle,
    sections: [
      {
        headers: {
          default: new DocxHeader({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${report.platformFullName} | ${report.locationName}`,
                    size: 16,
                    color: '64748B'
                  })
                ]
              })
            ]
          })
        },
        footers: {
          default: new DocxFooter({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: `CLIMED • ${report.academicSupervisor} • Page `,
                    size: 16,
                    color: '64748B'
                  }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '64748B' }),
                  new TextRun({ text: ' / ', size: 16, color: '64748B' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: '64748B' })
                ]
              })
            ]
          })
        },
        children: [
          new Paragraph({
            text: report.title,
            heading: HeadingLevel.TITLE,
            spacing: { after: 100 }
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${report.platformFullName} — ${report.subtitle}`,
                italics: true,
                color: '0F766E',
                size: 21
              })
            ],
            spacing: { after: 200 }
          }),
          metadataTable,
          new Paragraph({ text: '', spacing: { after: 120 } }),
          ...(report.includeDemoWarning
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: report.missingDataNotice,
                      bold: true,
                      color: '92400E',
                      size: 19
                    })
                  ],
                  spacing: { before: 100, after: 180 }
                })
              ]
            : []),
          indicatorTable,
          new Paragraph({ text: '', spacing: { after: 140 } }),
          ...sectionParagraphs
        ]
      }
    ]
  });

  if (typeof window !== 'undefined') {
    return await Packer.toBlob(docxDoc);
  }
  const buf = await Packer.toBuffer(docxDoc);
  return new Blob([new Uint8Array(buf)], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  });
}

function escapeCsvCell(value: string | number): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

/**
 * Generates clean UTF-8 CSV (with BOM for Excel) including all mandatory provenance columns.
 */
export function generateReportCsvContent(report: StructuredRegionalReport): string {
  const header = [
    'Indicator',
    'Value',
    'Unit',
    'Location',
    'Geographic Resolution',
    'Date',
    'Data Source',
    'Data Status',
    'Measurement/Model Type'
  ];

  const rows = report.indicatorRows.map((r) => [
    r.indicator,
    r.value,
    r.unit,
    r.location,
    r.geographicResolution,
    r.date,
    r.dataSource,
    r.dataStatus,
    r.measurementModelType
  ]);

  const lines = [header, ...rows].map((row) => row.map(escapeCsvCell).join(','));
  return '\uFEFF' + lines.join('\r\n');
}

export function generateApa7Content(report: StructuredRegionalReport): string {
  return [
    report.platformFullName,
    `${report.title} — Verified Scientific Bibliography (APA 7th Edition)`,
    `Academic Supervisor: ${report.academicSupervisor}`,
    `Research Team: ${report.researchTeam}`,
    `Generated: ${report.generatedDisplay}`,
    '================================================================================',
    '',
    ...report.apaReferences.map((ref, idx) => `${idx + 1}. ${ref}`)
  ].join('\n');
}

export function generateBibtexContent(report: StructuredRegionalReport): string {
  return report.bibtexEntries.join('\n\n');
}

export function triggerFileDownload(blobOrText: Blob | string, mimeType: string, filename: string): void {
  const blob = blobOrText instanceof Blob ? blobOrText : new Blob([blobOrText], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
