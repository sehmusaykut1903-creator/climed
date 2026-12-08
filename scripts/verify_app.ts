import fs from 'node:fs';
import path from 'node:path';
import { allProvinces } from '../src/data/provincesData';
import {
  UK_COUNTRY_PROFILES,
  UK_LOCAL_AUTHORITIES,
  UK_ENGLAND_REGIONS,
  UK_SCOTLAND_COUNCIL_AREAS,
  UK_WALES_PRINCIPAL_AREAS,
  UK_NORTHERN_IRELAND_DISTRICTS
} from '../src/data/ukGeographyData';
import { TR_UK_2025_2026_BENCHMARKS } from '../src/data/internationalDataset';
import { ALL_INDICATORS } from '../src/data/indicatorsMetadata';
import { scientificArticles } from '../src/data/scientificEvidence';
import { SCIENTIFIC_KNOWLEDGE_TOPICS } from '../src/data/scientificKnowledgeBase';
import { YOZGAT_CASE_STUDY } from '../src/data/provinceEnvironmentalProfiles';
import { translations } from '../src/data/translations';

let failures = 0;
function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failures++;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

console.log('=== TEST 1: TURKEY 81 PROVINCES, INDIVIDUALIZED PROFILES & DISTRICTS ===');
assert(allProvinces.length === 81, `All 81 provinces present (got ${allProvinces.length})`);
const missingProvinces: number[] = [];
for (let i = 1; i <= 81; i++) {
  if (!allProvinces.some((p) => p.id === i)) missingProvinces.push(i);
}
assert(missingProvinces.length === 0, 'Plate IDs 1–81 all present with zero gaps');
const missingFocus = allProvinces.filter((p) => !p.environmentalFocus || p.environmentalFocus.trim().length < 20);
assert(missingFocus.length === 0, 'All 81 provinces have individualized environmentalFocus profiles');

const konya = allProvinces.find((p) => p.id === 42);
assert(
  Boolean(konya?.districts.some((d) => d.name === 'Çumra')) &&
    !konya?.districts.some((d) => d.name.toLowerCase() === 'chumra'),
  'Konya district spelling verified as "Çumra" (not "Chumra")'
);

const districtsWithFakeIndicators = allProvinces.flatMap((p) =>
  p.districts.filter((d) => d.indicatorValues !== undefined)
);
assert(
  districtsWithFakeIndicators.length === 0,
  'Zero districts carry fabricated copied province indicatorValues'
);

const mislabeledHighQualityProvinces = allProvinces.filter((p) => p.dataQuality === 'Yüksek');
assert(
  mislabeledHighQualityProvinces.length === 0,
  'Zero synthetic Turkey provinces are assigned "Yüksek" dataQuality'
);
const mislabeledOfficialSources = allProvinces.filter(
  (p) => !p.dataSource.toLowerCase().includes('sentetik') && !p.dataSource.toLowerCase().includes('demo')
);
assert(
  mislabeledOfficialSources.length === 0,
  'All 81 Turkey provinces explicitly label dataSource as synthetic/demo model'
);

console.log('\n=== TEST 2: YOZGAT REFERENCE CASE STUDY ===');
const yozgat = allProvinces.find((p) => p.id === 66);
assert(yozgat?.districts.length === 14, `Yozgat has 14 districts (got ${yozgat?.districts.length})`);
assert(YOZGAT_CASE_STUDY.districtResearchGroups.length === 6, 'Yozgat has 6 research groups');
const groupedDistricts = YOZGAT_CASE_STUDY.districtResearchGroups.flatMap((g) => g.districts);
assert(groupedDistricts.length === 14, `All 14 Yozgat districts covered across 6 groups (got ${groupedDistricts.length})`);
assert(YOZGAT_CASE_STUDY.waterStudies.length === 3, 'Yozgat maintains 3 explicitly separated water studies');

console.log('\n=== TEST 3: UK 4-NATION GEOGRAPHIES & TR-UK 2025-2026 BENCHMARKS ===');
assert(Object.keys(UK_COUNTRY_PROFILES).length === 4, '4 UK nations defined');
assert(UK_ENGLAND_REGIONS.length === 9, `England has 9 ONS regions (got ${UK_ENGLAND_REGIONS.length})`);
assert(UK_SCOTLAND_COUNCIL_AREAS.length === 32, `Scotland has 32 council areas (got ${UK_SCOTLAND_COUNCIL_AREAS.length})`);
assert(UK_WALES_PRINCIPAL_AREAS.length === 22, `Wales has 22 principal areas (got ${UK_WALES_PRINCIPAL_AREAS.length})`);
assert(
  UK_NORTHERN_IRELAND_DISTRICTS.length === 11,
  `Northern Ireland has 11 LGDs (got ${UK_NORTHERN_IRELAND_DISTRICTS.length})`
);
assert(
  UK_LOCAL_AUTHORITIES.length === 9,
  `UK map has exactly 9 representative local-authority markers (got ${UK_LOCAL_AUTHORITIES.length}; separate from 9+32+22+11 reference lists)`
);
assert(
  UK_LOCAL_AUTHORITIES.every((u) => u.dataQuality === 'Sentetik / Demo'),
  'All 9 representative UK map markers are honestly labeled "Sentetik / Demo"'
);
assert(
  TR_UK_2025_2026_BENCHMARKS.who2021AqgTable.length === 6,
  'WHO 2021 AQG table contains all 6 core pollutants with averaging periods'
);

console.log('\n=== TEST 4: INDICATORS & PROF. DR. TÜRKSOY PUBLICATIONS ===');
const invalidIndicators = ALL_INDICATORS.filter((ind) => !ind.source || !ind.unit);
assert(invalidIndicators.length === 0, `All ${ALL_INDICATORS.length} indicators have source and unit`);

const supervisorArticles = scientificArticles.filter((a) => a.isSupervisorWork);
assert(supervisorArticles.length >= 15, `Prof. Dr. Türksoy catalog has ${supervisorArticles.length} verified/archive publications`);
const validTopicIds = new Set(SCIENTIFIC_KNOWLEDGE_TOPICS.map((t) => t.id));
const brokenTopicLinks: string[] = [];
for (const art of scientificArticles) {
  for (const tid of art.relatedTopicIds || []) {
    if (!validTopicIds.has(tid)) brokenTopicLinks.push(`${art.id} -> ${tid}`);
  }
}
assert(brokenTopicLinks.length === 0, 'All publication relatedTopicIds resolve in SCIENTIFIC_KNOWLEDGE_TOPICS');

console.log('\n=== TEST 5: ATTRIBUTION HYGIENE & SECURITY BOUNDARIES ===');
function walkFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(ts|tsx|html|json)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const codeFiles = [...walkFiles(path.resolve('src')), ...walkFiles(path.resolve('scripts')), path.resolve('server.ts')];
const forbiddenNameMatches: string[] = [];
const clientGenAiMatches: string[] = [];
for (const file of codeFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (file.endsWith('verify_app.ts')) continue;
  if (/muhamme[dt]/i.test(content)) forbiddenNameMatches.push(path.relative(process.cwd(), file));
  if (file.includes(`${path.sep}src${path.sep}`) && content.includes('@google/genai')) {
    clientGenAiMatches.push(path.relative(process.cwd(), file));
  }
}
assert(
  forbiddenNameMatches.length === 0,
  `Zero occurrences of removed team name across src/, scripts/, and server.ts (${forbiddenNameMatches.join(', ')})`
);
assert(
  clientGenAiMatches.length === 0,
  `Zero client-side @google/genai imports in src/ (${clientGenAiMatches.join(', ')})`
);

console.log('\n=== TEST 6: TRANSLATIONS PARITY (5 LANGUAGES) ===');
const langs = ['tr', 'en', 'fr', 'es', 'de'] as const;
const trKeys = Object.keys(translations.tr);
for (const lang of langs) {
  const currentKeys = Object.keys(translations[lang]);
  const missing = trKeys.filter((k) => !currentKeys.includes(k));
  assert(missing.length === 0, `Language [${lang.toUpperCase()}] parity (${currentKeys.length}/${trKeys.length})`);
}

if (failures > 0) {
  console.error(`\nVerification completed with ${failures} failure(s).`);
  process.exit(1);
} else {
  console.log('\nALL CLIMED SCIENTIFIC AUDIT & INTEGRITY CHECKS PASSED.');
}

