import { KnowledgeTopic, ScientificArticle } from '../types';
import {
  searchKnowledgeTopics,
  getRegionProfileByNameOrId
} from '../data/scientificKnowledgeBase';
import { scientificArticles } from '../data/scientificEvidence';
import { YOZGAT_CASE_STUDY } from '../data/provinceEnvironmentalProfiles';
import { TR_UK_2025_2026_BENCHMARKS } from '../data/internationalDataset';

export interface ChatCitation {
  title: string;
  source: string;
  url?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  citations?: ChatCitation[];
  matchedTopics?: KnowledgeTopic[];
  evidenceLevel?: string;
  disclaimer?: string;
  isApiError?: boolean;
}

export interface AskClimedContext {
  selectedProvince?: string;
  selectedRegion?: string;
  provinceEnvironmentalFocus?: string;
  temp?: number;
  aqi?: number;
  pm25?: number;
  conditions?: string[];
  medications?: string[];
}

export interface AskClimedResult {
  content: string;
  citations: ChatCitation[];
  matchedTopics: KnowledgeTopic[];
  evidenceLevel: string;
  disclaimer: string;
  isApiError?: boolean;
}

function matchSupervisorPublications(query: string, limit = 3): ScientificArticle[] {
  const tokens = query
    .toLocaleLowerCase('tr-TR')
    .split(/[^a-zçğıöşü0-9]+/i)
    .filter((t) => t.length >= 3);

  if (tokens.length === 0) return [];

  const scored = scientificArticles
    .filter((a) => a.isSupervisorWork)
    .map((art) => {
      const haystack = [
        art.title,
        art.journal,
        art.exposureInvestigated,
        art.healthOutcome,
        art.relatedDisease,
        art.matrixType || '',
        art.tags.join(' ')
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR');

      let score = 0;
      for (const tok of tokens) {
        if (haystack.includes(tok)) score += 1;
      }
      return { art, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.art);
}

function buildVerifiedCitationsFromTopics(
  topics: KnowledgeTopic[],
  matchedPubs: ScientificArticle[]
): ChatCitation[] {
  const citations: ChatCitation[] = [];
  const seen = new Set<string>();

  for (const pub of matchedPubs) {
    const key = pub.doi || pub.pmid || pub.id;
    if (seen.has(key)) continue;
    seen.add(key);
    citations.push({
      title: `${pub.authors.slice(0, 3).join(', ')} (${pub.year}). ${pub.title}`,
      source: [
        pub.journal,
        pub.doi ? `DOI: ${pub.doi}` : 'Arşiv Kaydı',
        pub.pmid ? `PMID: ${pub.pmid}` : null
      ]
        .filter(Boolean)
        .join(' • '),
      url: pub.sourceUrl || undefined
    });
    if (citations.length >= 2) break;
  }

  for (const topic of topics) {
    if (topic.structuredReferences && topic.structuredReferences.length > 0) {
      for (const ref of topic.structuredReferences) {
        const key = ref.doi || ref.pmid || ref.citation;
        if (seen.has(key)) continue;
        seen.add(key);
        const url =
          ref.url ||
          (ref.doi
            ? `https://doi.org/${ref.doi}`
            : ref.pmid
              ? `https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}`
              : undefined);
        citations.push({
          title: ref.citation,
          source:
            [ref.doi ? `DOI: ${ref.doi}` : null, ref.pmid ? `PMID: ${ref.pmid}` : null]
              .filter(Boolean)
              .join(' • ') || topic.title,
          url
        });
        if (citations.length >= 5) return citations;
      }
    }
  }

  return citations;
}

export async function askClimedAi(
  query: string,
  contextData?: AskClimedContext
): Promise<AskClimedResult> {
  // 1. Retrieve directly matched records from CLIMED's 5-domain structured Knowledge Base & verified supervisor papers
  const matchedTopics = searchKnowledgeTopics(query, 4);
  const matchedPubs = matchSupervisorPublications(query, 3);
  const verifiedCitations = buildVerifiedCitationsFromTopics(matchedTopics, matchedPubs);

  const regionProfile = contextData?.selectedRegion
    ? getRegionProfileByNameOrId(contextData.selectedRegion)
    : contextData?.selectedProvince
      ? getRegionProfileByNameOrId(contextData.selectedProvince)
      : undefined;

  const matchedKnowledgeExcerpts = matchedTopics.map((topic) => ({
    id: topic.id,
    title: topic.title,
    category: topic.category,
    definition: topic.definition,
    biologicalMechanism: topic.biologicalMechanism,
    officialGuidelineThreshold: topic.officialGuidelineThreshold,
    geographicRelevance: topic.geographicRelevance,
    references: topic.scientificReferences
  }));

  const matchedPublications = matchedPubs.map((pub) => ({
    title: pub.title,
    authors: pub.authors.join(', '),
    journal: pub.journal,
    year: pub.year,
    doi: pub.doi || undefined,
    pmid: pub.pmid || undefined,
    matrixType: pub.matrixType,
    mainFindings: pub.mainFindings,
    limitations: pub.limitations
  }));

  const regionProfileSummary = regionProfile
    ? `${regionProfile.name} (${regionProfile.nameEn}): ${regionProfile.scientificSummary} BK Karşılaştırma: ${regionProfile.ukComparativeNote}`
    : undefined;

  const qLower = query.toLocaleLowerCase('tr-TR');
  const needsYozgat =
    contextData?.selectedProvince === 'Yozgat' ||
    /yozgat|çeşme|kayaç|sorgun|sarıkaya|akdağmadeni|boğazlıyan|çekerek/.test(qLower);

  const yozgatSummary = needsYozgat
    ? `${YOZGAT_CASE_STUDY.summary}\n${YOZGAT_CASE_STUDY.representativenessCaveat}\n` +
      YOZGAT_CASE_STUDY.waterStudies
        .map(
          (w, idx) =>
            `(${idx + 1}) ${w.citation} [${w.journal}${w.doi ? `, DOI: ${w.doi}` : ''}]: ${w.matrixAndSampleFrame} — ${w.keyFindings}`
        )
        .join('\n')
    : undefined;

  const needsBenchmarks =
    /ingiltere|iskoçya|galler|irlanda|birleşik krallık|uk|dsö|who|tüik|mgm|met office|karşılaştır|mortalite|ölüm|su|iklim|sıcak|pm2|upf|ultra/.test(
      qLower
    );

  const benchmarkSummary = needsBenchmarks
    ? [
        `İklim 2025: Türkiye MGM ${TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.meanTempC}°C (${TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.anomalyC}), yağış ${TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.annualRainfallMm} mm (${TR_UK_2025_2026_BENCHMARKS.climate2025.turkey.rainfallChangePct}); BK Met Office: ${TR_UK_2025_2026_BENCHMARKS.climate2025.uk.headline} (${TR_UK_2025_2026_BENCHMARKS.climate2025.uk.decadeAnomaly}).`,
        `Hastalık Yükü: TÜİK 2025 toplam ${TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.totalDeaths} ölüm (dolaşım %${TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.circulatoryPct}, tümör %${TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.neoplasmsPct}, solunum %${TR_UK_2025_2026_BENCHMARKS.burdenOfDisease.turkey2025.respiratoryPct} — ham ölüm payı); BK OHID (26 Kasım 2026) İngiltere'de ASMR, yaşam süresi ve yoksunluk metrikleri.`,
        `BK 2025 İçme Suyu Uyumu: Galler DWI kamusal %99,97 / özel %96,07; Kuzey İrlanda DAERA kamusal %99,91 / özel %99,33; İskoçya DWQR ve İngiltere DWI kamusal vs. özel kaynak ayrımı.`,
        `Meta-Analizler: Aşırı sıcak RR=1,24 (I²=%99,8, 21 çalışma ~126,9M kişi); LMIC +1°C CVD mortalite +%2,1, solunum mortalite +%4,1, CVD morbidite +%6,7; UPF 2026 (51 kohort, 8.819.894 erişkin, düşük-orta kesinlik).`
      ].join('\n')
    : undefined;

  // 2. Call CLIMED server-side Gemini endpoint (/api/ai/ask)
  const response = await fetch('/api/ai/ask', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      query,
      contextData,
      matchedKnowledgeExcerpts,
      matchedPublications,
      regionProfileSummary,
      yozgatSummary,
      benchmarkSummary
    })
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errMsg =
      typeof payload?.error === 'string'
        ? payload.error
        : `Sunucu yanıt hatası (HTTP ${response.status}).`;

    return {
      content: errMsg,
      citations: verifiedCitations,
      matchedTopics,
      evidenceLevel:
        matchedTopics.length > 0
          ? 'Doğrudan Eşleşen CLIMED Bilgi Tabanı Kayıtları (Canlı AI Bağlantısı Yok)'
          : 'Canlı AI Bağlantı Hatası',
      disclaimer:
        'UYARI: Canlı yapay zeka yanıtı alınamadı. Aşağıda listelenen CLIMED Bilimsel Bilgi Tabanı dosyalarına tıklayarak doğrulanmış kayıtları inceleyebilirsiniz.',
      isApiError: true
    };
  }

  return {
    content: payload.content || 'Yanıt metni alınamadı.',
    citations: verifiedCitations,
    matchedTopics,
    evidenceLevel:
      payload.evidenceLevel ||
      'Kanıt Düzeyi A / B (CLIMED Bilimsel Bilgi Tabanı & Hakemli Kılavuz Sentezi)',
    disclaimer:
      payload.disclaimer ||
      'UYARI: Bu yanıt yalnızca bilimsel bilgilendirme amacı taşır; klinik teşhis veya tedavi önerisi değildir.',
    isApiError: false
  };
}

