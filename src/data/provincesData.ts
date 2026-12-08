import { ProvinceData } from '../types';
import { getCompleteDistrictsForProvince } from './turkeyDistrictsData';
import { PROVINCE_ENVIRONMENTAL_FOCUS } from './provinceEnvironmentalProfiles';

// Baseline coordinates and regions for all 81 provinces of Türkiye
export const PROVINCES_BASE = [
  { id: 1, name: 'Adana', plate: '01', region: 'Akdeniz' as const, lat: 37.0, lng: 35.3213, population: 2274106 },
  { id: 2, name: 'Adıyaman', plate: '02', region: 'Güneydoğu Anadolu' as const, lat: 37.7648, lng: 38.2786, population: 635169 },
  { id: 3, name: 'Afyonkarahisar', plate: '03', region: 'Ege' as const, lat: 38.7507, lng: 30.5567, population: 747555 },
  { id: 4, name: 'Ağrı', plate: '04', region: 'Doğu Anadolu' as const, lat: 39.7191, lng: 43.0503, population: 510626 },
  { id: 5, name: 'Amasya', plate: '05', region: 'Karadeniz' as const, lat: 40.6533, lng: 35.8331, population: 338267 },
  { id: 6, name: 'Ankara', plate: '06', region: 'İç Anadolu' as const, lat: 39.9334, lng: 32.8597, population: 5803482 },
  { id: 7, name: 'Antalya', plate: '07', region: 'Akdeniz' as const, lat: 36.8969, lng: 30.7133, population: 2696249 },
  { id: 8, name: 'Artvin', plate: '08', region: 'Karadeniz' as const, lat: 41.1828, lng: 41.8183, population: 172356 },
  { id: 9, name: 'Aydın', plate: '09', region: 'Ege' as const, lat: 37.856, lng: 27.8416, population: 1148241 },
  { id: 10, name: 'Balıkesir', plate: '10', region: 'Marmara' as const, lat: 39.6484, lng: 27.8826, population: 1257590 },
  { id: 11, name: 'Bilecik', plate: '11', region: 'Marmara' as const, lat: 40.1451, lng: 29.9799, population: 228058 },
  { id: 12, name: 'Bingöl', plate: '12', region: 'Doğu Anadolu' as const, lat: 38.8854, lng: 40.4983, population: 285655 },
  { id: 13, name: 'Bitlis', plate: '13', region: 'Doğu Anadolu' as const, lat: 38.4006, lng: 42.1095, population: 359059 },
  { id: 14, name: 'Bolu', plate: '14', region: 'Karadeniz' as const, lat: 40.735, lng: 31.6061, population: 320824 },
  { id: 15, name: 'Burdur', plate: '15', region: 'Akdeniz' as const, lat: 37.7203, lng: 30.2908, population: 273799 },
  { id: 16, name: 'Bursa', plate: '16', region: 'Marmara' as const, lat: 40.1885, lng: 29.061, population: 3194720 },
  { id: 17, name: 'Çanakkale', plate: '17', region: 'Marmara' as const, lat: 40.1553, lng: 26.4142, population: 559383 },
  { id: 18, name: 'Çankırı', plate: '18', region: 'İç Anadolu' as const, lat: 40.6013, lng: 33.6134, population: 195766 },
  { id: 19, name: 'Çorum', plate: '19', region: 'Karadeniz' as const, lat: 40.5506, lng: 34.9556, population: 524130 },
  { id: 20, name: 'Denizli', plate: '20', region: 'Ege' as const, lat: 37.7765, lng: 29.0864, population: 1056332 },
  { id: 21, name: 'Diyarbakır', plate: '21', region: 'Güneydoğu Anadolu' as const, lat: 37.9144, lng: 40.2306, population: 1804880 },
  { id: 22, name: 'Edirne', plate: '22', region: 'Marmara' as const, lat: 41.6772, lng: 26.5557, population: 414714 },
  { id: 23, name: 'Elazığ', plate: '23', region: 'Doğu Anadolu' as const, lat: 38.681, lng: 39.2264, population: 591497 },
  { id: 24, name: 'Erzincan', plate: '24', region: 'Doğu Anadolu' as const, lat: 39.75, lng: 39.5, population: 239223 },
  { id: 25, name: 'Erzurum', plate: '25', region: 'Doğu Anadolu' as const, lat: 39.9043, lng: 41.2679, population: 749993 },
  { id: 26, name: 'Eskişehir', plate: '26', region: 'İç Anadolu' as const, lat: 39.7767, lng: 30.5206, population: 906617 },
  { id: 27, name: 'Gaziantep', plate: '27', region: 'Güneydoğu Anadolu' as const, lat: 37.0662, lng: 37.3833, population: 2154051 },
  { id: 28, name: 'Giresun', plate: '28', region: 'Karadeniz' as const, lat: 40.9128, lng: 38.3895, population: 450862 },
  { id: 29, name: 'Gümüşhane', plate: '29', region: 'Karadeniz' as const, lat: 40.4608, lng: 39.4817, population: 148539 },
  { id: 30, name: 'Hakkâri', plate: '30', region: 'Doğu Anadolu' as const, lat: 37.5833, lng: 43.7333, population: 287215 },
  { id: 31, name: 'Hatay', plate: '31', region: 'Akdeniz' as const, lat: 36.2023, lng: 36.1606, population: 1544640 },
  { id: 32, name: 'Isparta', plate: '32', region: 'Akdeniz' as const, lat: 37.7648, lng: 30.5566, population: 445325 },
  { id: 33, name: 'Mersin', plate: '33', region: 'Akdeniz' as const, lat: 36.8121, lng: 34.6415, population: 1916432 },
  { id: 34, name: 'İstanbul', plate: '34', region: 'Marmara' as const, lat: 41.0082, lng: 28.9784, population: 15655924 },
  { id: 35, name: 'İzmir', plate: '35', region: 'Ege' as const, lat: 38.4192, lng: 27.1287, population: 4462056 },
  { id: 36, name: 'Kars', plate: '36', region: 'Doğu Anadolu' as const, lat: 40.6167, lng: 43.1, population: 278335 },
  { id: 37, name: 'Kastamonu', plate: '37', region: 'Karadeniz' as const, lat: 41.3887, lng: 33.7827, population: 388990 },
  { id: 38, name: 'Kayseri', plate: '38', region: 'İç Anadolu' as const, lat: 38.7312, lng: 35.4787, population: 1441523 },
  { id: 39, name: 'Kırklareli', plate: '39', region: 'Marmara' as const, lat: 41.7333, lng: 27.2167, population: 373118 },
  { id: 40, name: 'Kırşehir', plate: '40', region: 'İç Anadolu' as const, lat: 39.1425, lng: 34.1709, population: 247179 },
  { id: 41, name: 'Kocaeli', plate: '41', region: 'Marmara' as const, lat: 40.7654, lng: 29.9406, population: 2079072 },
  { id: 42, name: 'Konya', plate: '42', region: 'İç Anadolu' as const, lat: 37.8667, lng: 32.4833, population: 2296347 },
  { id: 43, name: 'Kütahya', plate: '43', region: 'Ege' as const, lat: 39.4167, lng: 29.9833, population: 575670 },
  { id: 44, name: 'Malatya', plate: '44', region: 'Doğu Anadolu' as const, lat: 38.3552, lng: 38.3095, population: 742725 },
  { id: 45, name: 'Manisa', plate: '45', region: 'Ege' as const, lat: 38.6191, lng: 27.4289, population: 1468279 },
  { id: 46, name: 'Kahramanmaraş', plate: '46', region: 'Akdeniz' as const, lat: 37.5858, lng: 36.9371, population: 1116618 },
  { id: 47, name: 'Mardin', plate: '47', region: 'Güneydoğu Anadolu' as const, lat: 37.3212, lng: 40.7245, population: 870374 },
  { id: 48, name: 'Muğla', plate: '48', region: 'Ege' as const, lat: 37.2153, lng: 28.3636, population: 1048185 },
  { id: 49, name: 'Muş', plate: '49', region: 'Doğu Anadolu' as const, lat: 38.7432, lng: 41.5064, population: 399202 },
  { id: 50, name: 'Nevşehir', plate: '50', region: 'İç Anadolu' as const, lat: 38.6244, lng: 34.7144, population: 310011 },
  { id: 51, name: 'Niğde', plate: '51', region: 'İç Anadolu' as const, lat: 37.9667, lng: 34.6833, population: 365409 },
  { id: 52, name: 'Ordu', plate: '52', region: 'Karadeniz' as const, lat: 40.9839, lng: 37.8764, population: 771402 },
  { id: 53, name: 'Rize', plate: '53', region: 'Karadeniz' as const, lat: 41.0201, lng: 40.5234, population: 344016 },
  { id: 54, name: 'Sakarya', plate: '54', region: 'Marmara' as const, lat: 40.7569, lng: 30.3783, population: 1080080 },
  { id: 55, name: 'Samsun', plate: '55', region: 'Karadeniz' as const, lat: 41.2867, lng: 36.33, population: 1368488 },
  { id: 56, name: 'Siirt', plate: '56', region: 'Güneydoğu Anadolu' as const, lat: 37.9333, lng: 41.95, population: 331311 },
  { id: 57, name: 'Sinop', plate: '57', region: 'Karadeniz' as const, lat: 42.0231, lng: 35.1531, population: 220799 },
  { id: 58, name: 'Sivas', plate: '58', region: 'İç Anadolu' as const, lat: 39.7477, lng: 37.0179, population: 650401 },
  { id: 59, name: 'Tekirdağ', plate: '59', region: 'Marmara' as const, lat: 40.9833, lng: 27.5167, population: 1142451 },
  { id: 60, name: 'Tokat', plate: '60', region: 'Karadeniz' as const, lat: 40.3167, lng: 36.55, population: 602567 },
  { id: 61, name: 'Trabzon', plate: '61', region: 'Karadeniz' as const, lat: 41.0027, lng: 39.7168, population: 818023 },
  { id: 62, name: 'Tunceli', plate: '62', region: 'Doğu Anadolu' as const, lat: 39.1079, lng: 39.5401, population: 89317 },
  { id: 63, name: 'Şanlıurfa', plate: '63', region: 'Güneydoğu Anadolu' as const, lat: 37.1674, lng: 38.7955, population: 2170110 },
  { id: 64, name: 'Uşak', plate: '64', region: 'Ege' as const, lat: 38.6823, lng: 29.4082, population: 375454 },
  { id: 65, name: 'Van', plate: '65', region: 'Doğu Anadolu' as const, lat: 38.5012, lng: 43.373, population: 1128749 },
  { id: 66, name: 'Yozgat', plate: '66', region: 'İç Anadolu' as const, lat: 39.8181, lng: 34.8147, population: 418442 },
  { id: 67, name: 'Zonguldak', plate: '67', region: 'Karadeniz' as const, lat: 41.4564, lng: 31.7987, population: 588510 },
  { id: 68, name: 'Aksaray', plate: '68', region: 'İç Anadolu' as const, lat: 38.3687, lng: 34.037, population: 433055 },
  { id: 69, name: 'Bayburt', plate: '69', region: 'Karadeniz' as const, lat: 40.2552, lng: 40.2249, population: 86047 },
  { id: 70, name: 'Karaman', plate: '70', region: 'İç Anadolu' as const, lat: 37.1759, lng: 33.2287, population: 260040 },
  { id: 71, name: 'Kırıkkale', plate: '71', region: 'İç Anadolu' as const, lat: 39.8468, lng: 33.5153, population: 285331 },
  { id: 72, name: 'Batman', plate: '72', region: 'Güneydoğu Anadolu' as const, lat: 37.8812, lng: 41.1351, population: 634491 },
  { id: 73, name: 'Şırnak', plate: '73', region: 'Güneydoğu Anadolu' as const, lat: 37.5164, lng: 42.4611, population: 557605 },
  { id: 74, name: 'Bartın', plate: '74', region: 'Karadeniz' as const, lat: 41.6344, lng: 32.3375, population: 203351 },
  { id: 75, name: 'Ardahan', plate: '75', region: 'Doğu Anadolu' as const, lat: 41.1105, lng: 42.7022, population: 92481 },
  { id: 76, name: 'Iğdır', plate: '76', region: 'Doğu Anadolu' as const, lat: 39.9196, lng: 44.045, population: 204592 },
  { id: 77, name: 'Yalova', plate: '77', region: 'Marmara' as const, lat: 40.65, lng: 29.2667, population: 296333 },
  { id: 78, name: 'Karabük', plate: '78', region: 'Karadeniz' as const, lat: 41.2061, lng: 32.6204, population: 252058 },
  { id: 79, name: 'Kilis', plate: '79', region: 'Güneydoğu Anadolu' as const, lat: 36.7184, lng: 37.1212, population: 147919 },
  { id: 80, name: 'Osmaniye', plate: '80', region: 'Akdeniz' as const, lat: 37.0742, lng: 36.2472, population: 559405 },
  { id: 81, name: 'Düzce', plate: '81', region: 'Karadeniz' as const, lat: 40.8438, lng: 31.1565, population: 405131 }
];



// Parametric synthetic / demonstration indicator values generated by regional & plate-ID formulas.
// IMPORTANT: These province-level numeric values are NOT direct measurements from UHKİA, MGM, DSİ, or TÜİK.
// Official 2025–2026 national benchmarks are maintained separately in src/data/internationalDataset.ts.
export const allProvinces: ProvinceData[] = PROVINCES_BASE.map((p) => {
  const isSouth = p.region === 'Akdeniz' || p.region === 'Güneydoğu Anadolu';
  const isEast = p.region === 'Doğu Anadolu';
  const isBlackSea = p.region === 'Karadeniz';
  const isMarmara = p.region === 'Marmara';
  const isAegean = p.region === 'Ege';

  // Regional parametric demonstration formulas (synthetic prototype model)
  const avg_temp = isSouth ? 27.4 + (p.id % 4) : isEast ? 9.8 + (p.id % 3) : isBlackSea ? 16.8 + (p.id % 2) : 19.5 + (p.id % 3);
  const humidity = isBlackSea ? 78 + (p.id % 6) : isSouth ? 38 + (p.id % 8) : isEast ? 44 + (p.id % 6) : 56 + (p.id % 6);
  const pm25 = isMarmara ? 42.5 + (p.id % 12) : isSouth ? 38.0 + (p.id % 14) : isBlackSea ? 18.5 + (p.id % 6) : 34.0 + (p.id % 8);
  const pm10 = +(pm25 * 1.82).toFixed(1);
  const no2 = isMarmara || p.id === 6 || p.id === 35 ? 44.5 + (p.id % 8) : 26.0 + (p.id % 10);
  const so2 = isMarmara || p.plate === '41' || p.plate === '48' || p.plate === '67' ? 26.5 + (p.id % 10) : 12.0 + (p.id % 8);
  const o3 = isSouth || isAegean ? 46.0 + (p.id % 8) : 32.0 + (p.id % 6);

  const water_quality = isBlackSea ? 89 + (p.id % 6) : isMarmara ? 71 + (p.id % 8) : 78 + (p.id % 10);
  const heatwave_index = isSouth ? 4.6 + (p.id % 5) * 0.08 : isEast ? 1.8 + (p.id % 5) * 0.1 : 3.2;
  const drought_spi = isSouth ? -1.65 : isEast ? -0.85 : isBlackSea ? 0.95 : -1.15;
  const precipitation = isBlackSea ? 1450 + (p.id % 600) : isSouth ? 680 + (p.id % 200) : isEast ? 520 + (p.id % 150) : 410 + (p.id % 80);
  const utci_thermal = +(avg_temp + (humidity > 60 ? 4.5 : 1.2)).toFixed(1);

  // Toxic and Heavy Metals (synthetic prototype model)
  const heavy_metals = isMarmara || p.plate === '41' || p.plate === '16' ? 3.6 : isSouth ? 2.8 : 1.9;
  const lead = isMarmara || p.plate === '41' ? 4.8 + (p.id % 2) : 2.1 + (p.id % 2);
  const cadmium = isMarmara || p.plate === '59' ? 2.4 : 1.1;
  const arsenic = isAegean || p.plate === '43' || p.plate === '09' ? 8.4 : 2.6;
  const water_chemicals = isMarmara ? 46 : isBlackSea ? 18 : 29;
  const soil_contamination = isMarmara ? 3.6 : isBlackSea ? 1.8 : 2.4;

  // Nutrition (synthetic prototype model)
  const salt_intake = isSouth ? 15.6 + (p.id % 3) * 0.4 : 13.2 + (p.id % 3) * 0.3;
  const fiber_intake = isAegean ? 21.5 : isBlackSea ? 18.2 : 14.0;
  const ultra_processed = isMarmara || p.id === 34 || p.id === 6 ? 34.0 : 22.0;
  const nutrition_quality = isAegean ? 78 : isBlackSea ? 72 : 58;
  const obesity_rate = 28.5 + (p.id % 8);
  const nutrition_vulnerability = isSouth ? 68 : isAegean ? 42 : 55;

  // Diseases (synthetic prototype model)
  const cardio_disease = isSouth ? 17.5 + (p.id % 3) * 0.3 : 15.2 + (p.id % 3) * 0.3;
  const respiratory_disease = isMarmara || isEast ? 16.8 : 13.4;
  const asthma_copd = isMarmara ? 11.2 : 8.4;
  const kidney_disease = 9.2 + (p.id % 3) * 0.4;
  const diabetes = isSouth ? 16.2 : 13.5;
  const gi_disease = isSouth ? 7.8 : 5.4;
  const neuro_disease = 5.2 + (p.id % 2) * 0.3;

  // Environment (synthetic prototype model)
  const soil_quality = isBlackSea ? 84 : isMarmara ? 62 : 69;
  const air_quality_aqi = +(pm25 * 2.8).toFixed(0);
  const env_vulnerability = +(pm25 * 0.8 + (heatwave_index * 8)).toFixed(0);
  const eco_risk = isMarmara ? 68 : isBlackSea ? 32 : 50;
  const extreme_heat = isSouth ? 34 + (p.id % 8) : isEast ? 6 : 16;

  const rawDistricts = getCompleteDistrictsForProvince(p.id, p.name, p.plate, p.lat, p.lng);

  return {
    id: p.id,
    name: p.name,
    plate: p.plate,
    region: p.region,
    lat: p.lat,
    lng: p.lng,
    population: p.population,
    dataSource: 'CLIMED Sentetik / Demo Modeli (Bölgesel Parametrik Gösterim — Resmî İstasyon Ölçümü Değildir)',
    observationPeriod: 'Sentetik Gösterim Serisi (Resmî Ölçüm Dönemi Değildir)',
    dataQuality: 'Sentetik / Demo',
    lastUpdated: 'Prototip Modeli (Canlı İstasyon Akışı Değildir)',
    environmentalFocus:
      PROVINCE_ENVIRONMENTAL_FOCUS[p.id] ||
      `${p.name} (${p.region}) bölgesel iklim, hava kalitesi ve çevresel sağlık izlem profili.`,
    coordinateNote:
      'İşaretçi tabanlı (marker-based) görselleştirme: İl noktaları WGS84 il merkezi referans koordinatıdır; ilçe noktaları şematik ofset ile yerleştirilmiş yaklaşık görselleştirme koordinatlarıdır (doğrulanmış ilçe sentroidi veya idari sınır poligonu değildir).',
    districts: rawDistricts.map((d) => ({
      ...d,
      // Do not fabricate unique district-level disease or environmental measurements by copying province figures
      indicatorValues: undefined
    })),
    indicators: {
      pm25: +pm25.toFixed(1),
      pm10,
      no2: +no2.toFixed(1),
      so2: +so2.toFixed(1),
      o3: +o3.toFixed(1),
      heavy_metals: +heavy_metals.toFixed(1),
      lead: +lead.toFixed(1),
      cadmium: +cadmium.toFixed(1),
      arsenic: +arsenic.toFixed(1),
      water_chemicals,
      soil_contamination,

      salt_intake: +salt_intake.toFixed(1),
      fiber_intake: +fiber_intake.toFixed(1),
      ultra_processed: +ultra_processed.toFixed(1),
      nutrition_quality,
      obesity_rate: +obesity_rate.toFixed(1),
      nutrition_vulnerability,

      cardio_disease: +cardio_disease.toFixed(1),
      respiratory_disease: +respiratory_disease.toFixed(1),
      asthma_copd: +asthma_copd.toFixed(1),
      kidney_disease: +kidney_disease.toFixed(1),
      diabetes: +diabetes.toFixed(1),
      gi_disease: +gi_disease.toFixed(1),
      neuro_disease: +neuro_disease.toFixed(1),

      avg_temp: +avg_temp.toFixed(1),
      extreme_heat,
      heatwave_index: +heatwave_index.toFixed(1),
      drought_spi: +drought_spi.toFixed(2),
      humidity,
      precipitation,
      utci_thermal,

      water_quality,
      soil_quality,
      air_quality_aqi,
      env_vulnerability,
      eco_risk
    }
  };
});
