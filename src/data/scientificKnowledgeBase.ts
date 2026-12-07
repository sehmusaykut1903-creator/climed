import { KnowledgeTopic, TurkeyRegionProfile } from '../types';
import { CLIMATE_KNOWLEDGE_TOPICS } from './kb/climateKnowledge';
import { AIR_POLLUTION_KNOWLEDGE_TOPICS } from './kb/airPollutionKnowledge';
import { TOXICOLOGY_KNOWLEDGE_TOPICS } from './kb/toxicologyKnowledge';
import { NUTRITION_KNOWLEDGE_TOPICS } from './kb/nutritionKnowledge';
import { DISEASE_EPIDEMIOLOGY_TOPICS as DISEASE_EPIDEMIOLOGY_KNOWLEDGE_TOPICS } from './kb/diseaseEpidemiologyKnowledge';
import {
  TURKEY_REGION_PROFILES,
  UK_NATION_PROFILES,
  ALL_REGIONAL_PROFILES
} from './kb/regionalProfiles';

export {
  CLIMATE_KNOWLEDGE_TOPICS,
  AIR_POLLUTION_KNOWLEDGE_TOPICS,
  TOXICOLOGY_KNOWLEDGE_TOPICS,
  NUTRITION_KNOWLEDGE_TOPICS,
  DISEASE_EPIDEMIOLOGY_KNOWLEDGE_TOPICS,
  TURKEY_REGION_PROFILES,
  UK_NATION_PROFILES,
  ALL_REGIONAL_PROFILES
};

export const SCIENTIFIC_KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  ...CLIMATE_KNOWLEDGE_TOPICS,
  ...AIR_POLLUTION_KNOWLEDGE_TOPICS,
  ...TOXICOLOGY_KNOWLEDGE_TOPICS,
  ...NUTRITION_KNOWLEDGE_TOPICS,
  ...DISEASE_EPIDEMIOLOGY_KNOWLEDGE_TOPICS
];

export const KNOWLEDGE_DOMAIN_STATS = {
  totalTopics: SCIENTIFIC_KNOWLEDGE_TOPICS.length,
  climate: CLIMATE_KNOWLEDGE_TOPICS.length,
  air_pollution: AIR_POLLUTION_KNOWLEDGE_TOPICS.length,
  toxicology: TOXICOLOGY_KNOWLEDGE_TOPICS.length,
  nutrition: NUTRITION_KNOWLEDGE_TOPICS.length,
  disease_epidemiology: DISEASE_EPIDEMIOLOGY_KNOWLEDGE_TOPICS.length,
  turkeyRegions: TURKEY_REGION_PROFILES.length,
  ukNations: UK_NATION_PROFILES.length
};

const INDICATOR_TO_TOPIC_MAP: Record<string, string[]> = {
  pm25: ['topic-pm25', 'topic-traffic-industrial-air', 'topic-ischemic-heart-disease', 'topic-copd-asthma'],
  pm10: ['topic-pm10', 'topic-traffic-industrial-air', 'topic-copd-asthma'],
  no2: ['topic-no2', 'topic-traffic-industrial-air', 'topic-copd-asthma'],
  so2: ['topic-so2', 'topic-traffic-industrial-air', 'topic-copd-asthma'],
  o3: ['topic-ozone-o3', 'topic-copd-asthma', 'topic-heatwaves'],
  co: ['topic-co', 'topic-household-biomass-wildfire'],
  aqi: ['topic-pm25', 'topic-pm10', 'topic-no2', 'topic-ozone-o3'],
  avg_temp: ['topic-temperature-extremes', 'topic-heatwaves', 'topic-cold-exposure'],
  extreme_heat: ['topic-heatwaves', 'topic-thermal-stress-utci-wbgt', 'topic-heat-morbidity-mortality', 'topic-occupational-heat-diseases'],
  heatwave_index: ['topic-heatwaves', 'topic-thermal-stress-utci-wbgt', 'topic-heat-morbidity-mortality'],
  utci_max: ['topic-thermal-stress-utci-wbgt', 'topic-occupational-heat-diseases', 'topic-heatwaves'],
  frost_days: ['topic-cold-exposure', 'topic-stroke-hypertension', 'topic-respiratory-infections'],
  precipitation: ['topic-precipitation-floods-landslides', 'topic-water-microbiology', 'topic-mental-health-environment'],
  drought_spi: ['topic-drought-water-stress', 'topic-groundwater-runoff', 'topic-food-insecurity-affordability'],
  wildfire_risk: ['topic-wildfires-smoke', 'topic-household-biomass-wildfire', 'topic-pm25'],
  water_quality: ['topic-water-microbiology', 'topic-groundwater-runoff', 'topic-nitrate', 'topic-arsenic-as'],
  soil_quality: ['topic-soil-contamination', 'topic-cadmium-cd', 'topic-lead-pb', 'topic-pesticides'],
  soil_pollution: ['topic-soil-contamination', 'topic-industrial-contaminants', 'topic-pesticides'],
  arsenic: ['topic-arsenic-as', 'topic-groundwater-runoff', 'topic-lung-cancer-oncology'],
  lead: ['topic-lead-pb', 'topic-neurological-disorders', 'topic-stroke-hypertension'],
  cadmium: ['topic-cadmium-cd', 'topic-chronic-kidney-disease', 'topic-diabetes-mellitus'],
  mercury: ['topic-mercury-hg', 'topic-neurological-disorders'],
  nickel: ['topic-nickel-ni', 'topic-lung-cancer-oncology'],
  chromium: ['topic-chromium-cr', 'topic-industrial-contaminants'],
  nitrate: ['topic-nitrate', 'topic-groundwater-runoff', 'topic-gi-diseases'],
  pesticide: ['topic-pesticides', 'topic-neurological-disorders', 'topic-groundwater-runoff'],
  pfas: ['topic-pfas', 'topic-industrial-contaminants', 'topic-chronic-kidney-disease'],
  microplastics: ['topic-microplastics', 'topic-diabetes-mellitus', 'topic-ischemic-heart-disease'],
  salt_intake: ['topic-sodium-salt', 'topic-stroke-hypertension', 'topic-gi-diseases'],
  fiber_intake: ['topic-dietary-fibre', 'topic-metabolic-syndrome-cvd-ckd', 'topic-gi-diseases'],
  fruit_veg: ['topic-fruit-vegetables', 'topic-ischemic-heart-disease', 'topic-food-insecurity-affordability'],
  ultra_processed: ['topic-ultra-processed-foods', 'topic-metabolic-syndrome-cvd-ckd', 'topic-diabetes-mellitus'],
  obesity_rate: ['topic-metabolic-syndrome-cvd-ckd', 'topic-ultra-processed-foods', 'topic-diabetes-mellitus'],
  food_insecurity: ['topic-food-insecurity-affordability', 'topic-fruit-vegetables', 'topic-mental-health-environment'],
  cardio_mortality: ['topic-ischemic-heart-disease', 'topic-stroke-hypertension', 'topic-pm25', 'topic-sodium-salt'],
  ischemic_heart: ['topic-ischemic-heart-disease', 'topic-pm25', 'topic-metabolic-syndrome-cvd-ckd'],
  stroke: ['topic-stroke-hypertension', 'topic-sodium-salt', 'topic-cold-exposure'],
  hypertension: ['topic-stroke-hypertension', 'topic-sodium-salt', 'topic-lead-pb'],
  asthma_copd: ['topic-copd-asthma', 'topic-pm25', 'topic-no2', 'topic-ozone-o3'],
  respiratory_inf: ['topic-respiratory-infections', 'topic-household-biomass-wildfire', 'topic-cold-exposure'],
  lung_cancer: ['topic-lung-cancer-oncology', 'topic-pm25', 'topic-arsenic-as', 'topic-nickel-ni'],
  diabetes: ['topic-diabetes-mellitus', 'topic-metabolic-syndrome-cvd-ckd', 'topic-microplastics', 'topic-cadmium-cd'],
  ckd: ['topic-chronic-kidney-disease', 'topic-cadmium-cd', 'topic-heatwaves', 'topic-occupational-heat-diseases'],
  gi_disease: ['topic-gi-diseases', 'topic-water-microbiology', 'topic-sodium-salt'],
  neurological: ['topic-neurological-disorders', 'topic-lead-pb', 'topic-mercury-hg', 'topic-pesticides'],
  infectious: ['topic-infectious-food-waterborne', 'topic-climate-infectious-diseases', 'topic-water-microbiology'],
  mental_health: ['topic-mental-health-environment', 'topic-precipitation-floods-landslides', 'topic-heatwaves'],
  heat_mortality: ['topic-heat-morbidity-mortality', 'topic-heatwaves', 'topic-thermal-stress-utci-wbgt']
};

export function getKnowledgeTopicById(id: string): KnowledgeTopic | undefined {
  return SCIENTIFIC_KNOWLEDGE_TOPICS.find((t) => t.id === id);
}

export function getKnowledgeTopicsByCategory(category: KnowledgeTopic['category']): KnowledgeTopic[] {
  return SCIENTIFIC_KNOWLEDGE_TOPICS.filter((t) => t.category === category);
}

export function getKnowledgeTopicsByIndicator(indicatorId: string, maxCount = 4): KnowledgeTopic[] {
  const normalized = indicatorId.toLowerCase().trim();
  const seen = new Set<string>();
  const results: KnowledgeTopic[] = [];

  const pushUnique = (topic?: KnowledgeTopic) => {
    if (topic && !seen.has(topic.id)) {
      seen.add(topic.id);
      results.push(topic);
    }
  };

  // 1. Explicit curated map
  const mappedIds = INDICATOR_TO_TOPIC_MAP[normalized] || [];
  for (const id of mappedIds) {
    pushUnique(getKnowledgeTopicById(id));
  }

  // 2. Direct relevantIndicators or indicatorDefinitions match
  for (const topic of SCIENTIFIC_KNOWLEDGE_TOPICS) {
    if (
      topic.relevantIndicators.some((ind) => ind.toLowerCase() === normalized || normalized.includes(ind.toLowerCase())) ||
      topic.indicatorDefinitions.some((def) => def.indicatorId?.toLowerCase() === normalized)
    ) {
      pushUnique(topic);
    }
  }

  return results.slice(0, maxCount);
}

export function getRegionProfileByNameOrId(nameOrId: string): TurkeyRegionProfile | undefined {
  const q = nameOrId.toLocaleLowerCase('tr-TR').trim();
  return ALL_REGIONAL_PROFILES.find(
    (r) =>
      r.id.toLowerCase() === q ||
      r.name.toLocaleLowerCase('tr-TR') === q ||
      r.nameEn.toLowerCase() === q ||
      (r.regionFilterValue && r.regionFilterValue.toLocaleLowerCase('tr-TR') === q) ||
      r.name.toLocaleLowerCase('tr-TR').includes(q) ||
      r.provinces.some((p) => p.toLocaleLowerCase('tr-TR') === q)
  );
}

export function getKnowledgeTopicsByRegion(regionIdOrName: string, maxCount = 8): KnowledgeTopic[] {
  const profile = getRegionProfileByNameOrId(regionIdOrName);
  const seen = new Set<string>();
  const results: KnowledgeTopic[] = [];

  if (profile) {
    for (const tid of profile.relatedTopicIds) {
      const topic = getKnowledgeTopicById(tid);
      if (topic && !seen.has(topic.id)) {
        seen.add(topic.id);
        results.push(topic);
      }
    }
    for (const topic of SCIENTIFIC_KNOWLEDGE_TOPICS) {
      if (topic.relatedRegions?.includes(profile.id) && !seen.has(topic.id)) {
        seen.add(topic.id);
        results.push(topic);
      }
    }
  }
  return results.slice(0, maxCount);
}

export function searchKnowledgeTopics(query: string, maxCount = 6): KnowledgeTopic[] {
  const q = query.toLocaleLowerCase('tr-TR').trim();
  if (!q) return SCIENTIFIC_KNOWLEDGE_TOPICS.slice(0, maxCount);

  const tokens = q
    .split(/[\s,.;:!?()\-_/]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2);

  if (tokens.length === 0) return [];

  const scored = SCIENTIFIC_KNOWLEDGE_TOPICS.map((topic) => {
    const titleStr = `${topic.title} ${topic.titleEn}`.toLocaleLowerCase('tr-TR');
    const bodyStr = [
      topic.definition,
      topic.biologicalMechanism,
      topic.exposurePathway,
      topic.geographicRelevance,
      topic.environmentalDeterminants.join(' '),
      topic.healthOutcomes.join(' '),
      topic.relevantIndicators.join(' '),
      (topic.targetOrgans || []).join(' '),
      topic.indicatorDefinitions.map((d) => `${d.name} ${d.definition}`).join(' ')
    ]
      .join(' ')
      .toLocaleLowerCase('tr-TR');

    let score = 0;
    if (titleStr.includes(q)) score += 12;
    for (const token of tokens) {
      if (titleStr.includes(token)) score += 5;
      if (topic.relevantIndicators.some((i) => i.toLowerCase().includes(token))) score += 4;
      if (bodyStr.includes(token)) score += 1.5;
    }
    return { topic, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, maxCount).map((s) => s.topic);
}
