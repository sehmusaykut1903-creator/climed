import { KnowledgeTopic } from '../../types';

const makeEpiDistinction = (diseaseTr: string, icd: string) => ({
  incidence: `İnsidans (${diseaseTr}): Belirli bir yılda daha önce tanı almamış risk altındaki nüfusta yeni gelişen ${icd} olgu hızı (vaka / 100.000 kişi-yıl). Yeni risk faktörü trendlerini en iyi gösterir.`,
  prevalence: `Prevalans (${diseaseTr}): Belirli bir anda veya yılda toplumda mevcut (yeni + eski) tüm ${icd} tanılı bireylerin oranı (% veya / 100.000). Sağlık sistemi kronik bakım yükünü yansıtır.`,
  mortality: `Mortalite / ASMR (${diseaseTr}): Avrupa Standart Nüfusuna göre yaşa standardize ölüm hızı (ölüm / 100.000 nüfus, ${icd}). Ülkeler (TR–BK) arası kıyaslama için ham sayılar yerine ASMR zorunludur.`,
  hospitalAdmissions: `Hastane Yatışları (${diseaseTr}): Akut alevlenme veya müdahale nedeniyle yatan hasta/acil başvuru hızı (yatış / 100.000 — SGK Medula / NHS HES). Sıcak dalgası ve PM2.5 piklerine kısa gecikmeyle (lag 0–3 gün) yanıt verir.`,
  causeOfDeathProportion: `Ölüm Nedeni Payı (%): Toplam tüm-nedenli ölümler içinde ${icd} grubunun yüzdesel payı. Nüfus yaş yapısı ve rakip ölüm nedenlerinden (competing risks) etkilendiği için tek başına risk hızı yerine kullanılmamalıdır.`
});

export const DISEASE_EPIDEMIOLOGY_TOPICS: KnowledgeTopic[] = [
  {
    id: 'topic-ischemic-heart-disease',
    category: 'disease_epidemiology',
    title: 'İskemik Kalp Hastalığı ve Kalp Yetmezliği Epidemiyolojisi',
    titleEn: 'Ischemic Heart Disease and Heart Failure Epidemiology',
    definition:
      'Koroner arterlerin aterosklerotik daralması/tıkanmasına bağlı akut ve kronik miyokard iskemisi (ICD-10 I20–I25) ile miyokardın pompa fonksiyonunun yetersiz kaldığı kalp yetmezliği (ICD-10 I50) sendromunun mekansal ve çevresel epidemiyolojisidir.',
    biologicalMechanism:
      'Kronik PM2.5, NO2 ve ağır metal (Pb, Cd, Ni) maruziyeti endotel disfonksiyonu, Pentraxin-3 ve CRP yükselmesi ile aterosklerotik plak kararsızlığı oluşturur. Aşırı sıcak hava dalgalarında vazodilatasyon/dehidrasyon ve diüretik etkileşimi kalp yetmezliği dekompansasyonunu; kış soğuğunda sempatik vazokonstriksiyon ve hiperkoagülabilite ise akut koroner trombozu tetikler.',
    exposurePathway:
      'Çok faktörlü: uzun dönemli hava kirliliği (PM2.5), aşırı sıcak/soğuk dalgaları, yüksek sodyumlu/UPF diyet, ağır metaller ve çevresel gürültü (>55 dB Lden).',
    environmentalDeterminants: [
      'Yıllık yüksek PM2.5 (>20 µg/m³) ve trafik NO2 yoğunluğu',
      'Sıcak hava dalgaları (UTCI >38°C), tropikal geceler ve soğuk kış dalgaları',
      'Yüksek tuzlu diyet ve düşük zeytinyağı/posa alımı',
      'Kurşun, kadmiyum ve nikel biyobirikimi'
    ],
    healthOutcomes: [
      'Akut miyokard enfarktüsü (STEMI/NSTEMI) ve anjina pektoris',
      'Akut dekompanse kalp yetmezliği hastane yatışları',
      'Ani kardiyak ölüm ve erken kardiyovasküler mortalite'
    ],
    vulnerableGroups: ['65 yaş üstü bireyler', 'Diyabet, hipertansiyon ve KBH komorbiditesi olanlar', 'Sosyoekonomik yoksunluk bölgeleri'],
    geographicRelevance:
      'Türkiye’de TÜİK ölüm nedeni istatistiklerine göre dolaşım sistemi hastalıkları tüm ölümlerin ~%33–36’sını oluşturur; Karadeniz ve Marmara illerinde yüksek yaş yapısı ve endüstriyel/beslenme yüküyle belirgindir. Birleşik Krallık’ta İskoçya (özellikle Greater Glasgow), Kuzey İngiltere ve Galler’de İKH yaşa göre standardize mortalite (ASMR) Güney İngiltere’den belirgin biçimde yüksektir.',
    relevantIndicators: ['cardio_disease', 'pm25', 'extreme_heat', 'lead', 'salt_intake'],
    indicatorDefinitions: [
      {
        indicatorId: 'cardio_disease',
        name: 'İskemik Kalp Hastalığı & Kalp Yetmezliği Göstergeleri',
        definition: 'Yaşa standardize ölüm hızı (ASMR), erişkin prevalans (%) ve acil hastane yatış hızı.',
        unit: '% prevalans · ölüm / 100.000 ASMR · yatış / 100.000',
        averagingPeriod: 'Yıllık (Mortalite/Prevalans) · Günlük (Yatış)',
        guidelineThreshold: 'DSÖ BOH Eylem Planı: Erken KVH mortalitesinde %25 azaltım',
        measurementBasis: 'TÜİK Ölüm Nedeni, SGK Medula, UK ONS ASMR & NHS HES'
      }
    ],
    measurementUnits: ['% prevalans', 'ASMR / 100.000', 'yatış / 100.000', '% ölüm payı'],
    epidemiologicalMetricDistinction: makeEpiDistinction('İskemik Kalp Hastalığı & Kalp Yetmezliği', 'ICD-10 I20–I25, I50'),
    relatedRegions: ['marmara', 'karadeniz', 'icanadolu', 'akdeniz', 'uk-scotland', 'uk-england', 'uk-wales'],
    relatedTopics: ['topic-pm25', 'topic-heatwaves', 'topic-cold-exposure', 'topic-lead-pb', 'topic-sodium-salt'],
    scientificReferences: [
      'Gökçen E, Güçlü HE, Türksoy VA, et al. Toxics 2026;14(10):881. (DOI: 10.3390/toxics14100881)',
      'Zekey FS, Sahin S, Er ZC, Uyar Zekey K, Türksoy VA. Healthcare 2026;14(4):412. (DOI: 10.3390/healthcare14040412)',
      'Burnett R, et al. Lancet Planet Health 2024;8(2):e84-e94. (DOI: 10.1016/S2542-5196(24)00084-2, PMID: 38341951)'
    ],
    structuredReferences: [
      {
        citation: 'Gökçen E, Güçlü HE, Türksoy VA, et al. (2026). Evaluation of Serum Pentraxin-3 and Heavy Metal Levels in Patients with Acute Coronary Syndrome. Toxics, 14(10), 881.',
        doi: '10.3390/toxics14100881',
        url: 'https://doi.org/10.3390/toxics14100881'
      },
      {
        citation: 'Burnett R, et al. (2024). Long-term exposure to ambient PM2.5 and mortality. The Lancet Planetary Health, 8(2), e84-e94.',
        doi: '10.1016/S2542-5196(24)00084-2',
        pmid: '38341951',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38341951'
      }
    ],
    studyLimitations:
      'Ölüm belgelerinde "kardiyak arrest" gibi non-spesifik terminal (garbage) kodların kullanımı gerçek İKH mortalite hızını ülkeler arasında çarpıtabilir.',
    officialGuidelineThreshold: 'ICD-10 I20–I25 & I50; Avrupa Standart Nüfusu (ESP 2013) ASMR kıyaslaması.',
    measurementMethod: 'TÜİK / ONS Ölüm Kayıtları (ESP 2013 ASMR) ve SGK Medula / NHS HES'
  },
  {
    id: 'topic-stroke-hypertension',
    category: 'disease_epidemiology',
    title: 'İnme (Serebrovasküler Hastalıklar) ve Hipertansiyon Epidemiyolojisi',
    titleEn: 'Stroke (Cerebrovascular Disease) and Hypertension Epidemiology',
    definition:
      'Kalıcı sistemik arteriyel kan basıncı yüksekliği (Hipertansiyon, ICD-10 I10–I15) ile serebral damar tıkanıklığı veya kanamasına bağlı gelişen akut nörolojik kayıp tablosunun (İnme, ICD-10 I60–I69) çevresel ve mekansal dağılımıdır.',
    biologicalMechanism:
      'Yüksek sodyum alımı, kurşun/kadmiyum toksisitesi, kronik PM2.5 maruziyeti ve soğuk hava dalgaları sempatik tonusu ve arteriyel sertliği artırarak kan basıncını yükseltir. Akut soğukta kan basıncı pikleri hemorajik inmeyi, sıcak dalgalarında hemokonsantrasyon ve PM2.5 kaynaklı endotel inflamasyonu iskemik inmeyi tetikler.',
    exposurePathway:
      'Diyetle aşırı tuz, çevresel PM2.5/NO2 inhalasyonu, kurşun birikimi, ani mevsimsel sıcaklık düşüşleri ve sıcak dalgaları.',
    environmentalDeterminants: [
      'Aşırı günlük tuz tüketimi (>10–15 g/gün) ve düşük potasyum alımı',
      'Kısa ve uzun dönemli PM2.5 maruziyeti',
      'Ani soğuk dalgaları ve yüksek diyurnal sıcaklık değişimleri',
      'Hipertansiyon farkındalık, tedavi ve kontrol oranlarındaki bölgesel eşitsizlikler'
    ],
    healthOutcomes: [
      'İskemik inme, intraserebral kanama ve geçici iskemik atak (GİA)',
      'Kalıcı nörolojik özürlülük (DALY yükü) ve vasküler demans',
      'Hipertansif kalp ve böbrek hastalığı'
    ],
    vulnerableGroups: ['Kontrolsüz hipertansiyon hastaları', 'Atriyal fibrilasyon ve diyabet hastaları', '65 yaş üstü ve kırsal acil inme merkezine uzak topluluklar'],
    geographicRelevance:
      'Türkiye’de erişkin hipertansiyon prevalansı ~%30–31 düzeyindedir (PatenT2); Karadeniz, İç ve Doğu Anadolu’da yüksek tuz ve soğuk kış faktörleriyle serebrovasküler mortalite önemlidir. Birleşik Krallık’ta inme ASMR’si son 20 yılda belirgin düşmekle birlikte Galler, İskoçya ve Kuzey İngiltere’de bölgesel fazlalık sürmektedir.',
    relevantIndicators: ['cardio_disease', 'salt_intake', 'pm25', 'lead', 'avg_temp'],
    indicatorDefinitions: [
      {
        name: 'Hipertansiyon Prevalansı & İnme ASMR / Yatış Hızı',
        definition: 'Erişkinlerde ≥140/90 mmHg veya antihipertansif kullanım prevalansı (%) ve ICD-10 I60–I69 inme ölüm/yatış hızları.',
        unit: '% prevalans · / 100.000 ASMR',
        averagingPeriod: 'Yıllık',
        guidelineThreshold: 'ESC/ESH 2024: <140/90 mmHg (hedef 120–129/70–79 mmHg tolere edilirse)',
        measurementBasis: 'PatenT2, Sağlık Bakanlığı, UK QOF & SSNAP İnme Kayıt Sistemi'
      }
    ],
    measurementUnits: ['% prevalans', 'ASMR / 100.000', 'yatış / 100.000', 'mmHg'],
    epidemiologicalMetricDistinction: makeEpiDistinction('İnme & Hipertansiyon', 'ICD-10 I10–I15, I60–I69'),
    relatedRegions: ['karadeniz', 'icanadolu', 'doguanadolu', 'marmara', 'uk-wales', 'uk-scotland', 'uk-england'],
    relatedTopics: ['topic-sodium-salt', 'topic-cold-exposure', 'topic-pm25', 'topic-lead-pb'],
    scientificReferences: [
      'GBD 2021 Stroke Risk Factor Collaborators. Lancet Neurol 2024;23(10):973-1003. (DOI: 10.1016/S1474-4422(24)00369-7, PMID: 39304265)',
      'WHO Global Report on Hypertension (2023).'
    ],
    structuredReferences: [
      {
        citation: 'GBD 2021 Stroke Risk Factor Collaborators (2024). Global, regional, and national burden of stroke and its risk factors, 1990–2021. The Lancet Neurology, 23(10), 973-1003.',
        doi: '10.1016/S1474-4422(24)00369-7',
        pmid: '39304265',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39304265'
      }
    ],
    studyLimitations:
      'Tanı konmamış hipertansiyon ("sessiz katil") nedeniyle yalnızca sağlık kurumu kayıtlarına dayalı prevalans gerçek toplumsal yaygınlığı önemli ölçüde düşük gösterir.',
    officialGuidelineThreshold: 'ICD-10 I10–I15 & I60–I69; ESC/WHO hipertansiyon kontrol hedefi.',
    measurementMethod: 'Ulusal Kan Basıncı Taramaları, TÜİK/ONS Ölüm İstatistikleri, UK SSNAP'
  },
  {
    id: 'topic-copd-asthma',
    category: 'disease_epidemiology',
    title: 'Astım ve KOAH Mekansal Epidemiyolojisi',
    titleEn: 'Asthma and COPD Spatial Epidemiology',
    definition:
      'Değişken ve geri dönüşümlü havayolu obstrüksiyonu ile karakterize astım (ICD-10 J45–J46) ile kalıcı havayolu kısıtlılığı ve parankim yıkımıyla seyreden Kronik Obstrüktif Akciğer Hastalığının (KOAH, ICD-10 J44) çevresel belirleyicileri ve yüküdür.',
    biologicalMechanism:
      'PM2.5, PM10, NO2, SO2, troposferik O3 ve ev içi biyokütle dumanı havayolu epitelinde oksidatif stres, nötrofilik/eozinofilik inflamasyon, mukus hipersekresyonu ve bronşiyal yeniden şekillenme (remodeling) oluşturur. Polen mevsiminin iklimle uzaması ve gök gürültülü fırtına astımı (thunderstorm asthma) akut atakları tetikler.',
    exposurePathway:
      'Trafik NO2/PM2.5, kış kömür/biyokütle dumanı, çöl tozu PM10, yaz ozonu, ev içi nem/küf ve mesleki toz/gaz inhalasyonu.',
    environmentalDeterminants: [
      'Kentsel trafik NO2 (çocukluk çağı astım insidansı)',
      'Kış kömür/biyokütle dumanı ve enverziyon (KOAH alevlenmeleri)',
      'Çöl tozu fırtınaları ve orman yangını dumanı',
      'Konut nemi, küf ve yüksek tütün maruziyeti'
    ],
    healthOutcomes: [
      'Çocukluk çağı astım başlangıcı ve acil bronkodilatör/yatış başvuruları',
      'KOAH akut alevlenmesi, solunum yetmezliği ve yoğun bakım yatışı',
      'Kronik akciğer fonksiyon kaybı (FEV1) ve erken solunum mortalitesi'
    ],
    vulnerableGroups: ['Atopik çocuklar ve ana cadde yakını okullar', 'Sigara/biyokütle maruziyeti olan yetişkinler', 'Maden, inşaat, tekstil ve tarım işçileri'],
    geographicRelevance:
      'Türkiye’de kış inversiyon havzaları (İç ve Doğu Anadolu), toz fırtınalı Güneydoğu, maden/termik havzaları (Zonguldak) ve Marmara trafik aksları öne çıkar. Birleşik Krallık Avrupa’da en yüksek astım prevalanslarından birine (~%10–12) sahip olup KOAH hastane yatışları Kuzey İngiltere, İskoçya ve Galler’in eski kömür/sanayi havzalarında yoğunlaşır.',
    relevantIndicators: ['asthma_copd', 'respiratory_disease', 'pm25', 'pm10', 'no2', 'o3'],
    indicatorDefinitions: [
      {
        indicatorId: 'asthma_copd',
        name: 'Astım & KOAH Prevalansı, Yatış ve Mortalite',
        definition: 'GOLD spirometrik tanı prevalansı (FEV1/FVC <0.70), doktor tanılı astım prevalansı (%) ve acil yatış hızı.',
        unit: '% prevalans · yatış / 100.000 · ASMR / 100.000',
        averagingPeriod: 'Yıllık / Mevsimsel',
        guidelineThreshold: 'GOLD: Post-BD FEV1/FVC <0.70 | GINA Astım Kontrol Kılavuzu',
        measurementBasis: 'Sağlık Bakanlığı GARD, TÜİK, UK QOF & NHS HES'
      }
    ],
    measurementUnits: ['% prevalans', 'yatış / 100.000', 'ASMR / 100.000', 'mL/yıl FEV1 kaybı'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Astım & KOAH', 'ICD-10 J44–J46'),
    relatedRegions: ['marmara', 'icanadolu', 'doguanadolu', 'guneydogu', 'karadeniz', 'uk-scotland', 'uk-wales', 'uk-england'],
    relatedTopics: ['topic-pm25', 'topic-no2', 'topic-ozone-o3', 'topic-household-biomass-wildfire'],
    scientificReferences: [
      'Samoli E, et al. Eur Respir J 2023;61(4):2201824. (DOI: 10.1183/13993003.01824-2022, PMID: 36863640)',
      'GOLD Global Strategy for the Diagnosis, Management, and Prevention of COPD (2024 Report).'
    ],
    structuredReferences: [
      {
        citation: 'Samoli E, et al. (2023). Short-term NO2 and O3 exposure and asthma hospitalizations in European urban areas. Eur Respir J, 61(4), 2201824.',
        doi: '10.1183/13993003.01824-2022',
        pmid: '36863640',
        url: 'https://pubmed.ncbi.nlm.nih.gov/36863640'
      }
    ],
    studyLimitations:
      'Spirometri olmadan konulan KOAH tanıları yanlış sınıflandırmaya yol açar; ayrıca tütün kullanımı çevresel hava kirliliğinin etkisini değerlendirirken mutlaka kontrol edilmelidir.',
    officialGuidelineThreshold: 'GOLD: FEV1/FVC <0.70; DSÖ 2021 hava kalitesi hedefleri.',
    measurementMethod: 'Spirometrik Saha Taramaları (BOLD/GARD), SGK Medula, UK NHS HES & QOF'
  },
  {
    id: 'topic-respiratory-infections',
    category: 'disease_epidemiology',
    title: 'Alt ve Üst Solunum Yolu Enfeksiyonları (Pnömoni, İnfluenza, RSV)',
    titleEn: 'Respiratory Infections (Pneumonia, Influenza and RSV)',
    definition:
      'Bakteriyel ve viral alt solunum yolu enfeksiyonlarının (ICD-10 J09–J22) soğuk hava dalgaları, iç mekan kalabalıklığı, ev içi nem/duman ve ortam PM2.5/NO2 kirliliğiyle etkileşen mevsimsel ve bölgesel epidemiyolojisidir.',
    biologicalMechanism:
      'Soğuk ve kuru hava nazal/bronşiyal mukosiliyer klirensi ve lokal interferona bağlı antiviral savunmayı zayıflatır; PM2.5 ve biyokütle dumanı alveoler makrofajların fagositoz kapasitesini bozarak pnömokok ve solunum virüslerinin (influenza, RSV, SARS-CoV-2) alt havayollarına yerleşmesini kolaylaştırır.',
    exposurePathway:
      'Kış aylarında yetersiz havalandırılan kapalı ortamlarda damlacık/aerosol bulaşı, soğuk/nemli konut stresi ve yüksek kış PM2.5/NO2 ko-maruziyeti.',
    environmentalDeterminants: [
      'Düşük kış sıcaklıkları ve düşük mutlak nem',
      'Yakıt yoksulluğu, soğuk/nemli konutlar ve hane içi kalabalıklık',
      'Kış PM2.5, NO2 ve ev içi katı yakıt dumanı',
      'Mevsimsel aşılama (influenza, pnömokok, RSV) kapsayıcılığı'
    ],
    healthOutcomes: [
      'Toplum kökenli pnömoni ve akut bronşiyolit (bebeklerde RSV)',
      'Yaşlılarda aşırı kış hastane yatışları ve mortalitesi',
      'Kronik kardiyopulmoner hastalıkların enfeksiyon kaynaklı dekompansasyonu'
    ],
    vulnerableGroups: ['65 yaş üstü yaşlılar', '2 yaş altı bebekler', 'KOAH, kalp yetmezliği ve immün yetmezlik hastaları', 'Soğuk/nemli konutlarda yaşayan dar gelirliler'],
    geographicRelevance:
      'Hem Türkiye’de (Doğu/İç Anadolu sert kışları ve yoğun kentler) hem Birleşik Krallık’ta (NHS kış krizi — özellikle İskoçya, Kuzey İngiltere ve Galler) solunum yolu enfeksiyonları aşırı kış mortalitesinin ve hastane doluluk krizlerinin başlıca itici gücüdür.',
    relevantIndicators: ['respiratory_disease', 'pm25', 'avg_temp', 'humidity'],
    indicatorDefinitions: [
      {
        name: 'Alt Solunum Yolu Enfeksiyonu İnsidansı & Kış Yatış Hızı',
        definition: 'Haftalık sentinel influenza-benzeri hastalık (ILI) insidansı ve pnömoni/RSV hastane yatış hızı.',
        unit: 'vaka / 100.000 · yatış / 100.000 · ASMR / 100.000',
        averagingPeriod: 'Haftalık (Sentinel) / Mevsimsel Kış',
        guidelineThreshold: 'ECDC / UKHSA / Sağlık Bakanlığı haftalık epidemik eşikler',
        measurementBasis: 'Sağlık Bakanlığı Sentinel Sürveyansı & UKHSA Respiratory Surveillance'
      }
    ],
    measurementUnits: ['vaka / 100.000/hafta', 'yatış / 100.000', 'ASMR / 100.000'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Solunum Yolu Enfeksiyonları', 'ICD-10 J09–J22'),
    relatedRegions: ['doguanadolu', 'icanadolu', 'marmara', 'karadeniz', 'uk-scotland', 'uk-england', 'uk-wales', 'uk-nireland'],
    relatedTopics: ['topic-cold-exposure', 'topic-household-biomass-wildfire', 'topic-pm25'],
    scientificReferences: [
      'GBD 2021 Lower Respiratory Infections Collaborators. Lancet Infect Dis 2024. (DOI: 10.1016/S1473-3099(24)00176-2)',
      'UKHSA National Flu and COVID-19 Surveillance Reports (2024/25).'
    ],
    structuredReferences: [
      {
        citation: 'UK Health Security Agency (2024). National flu and COVID-19 surveillance reports.',
        url: 'https://www.gov.uk/government/statistics/national-flu-and-covid-19-surveillance-reports'
      }
    ],
    studyLimitations:
      'Hafif olguların laboratuvar doğrulaması yapılmadığından gerçek toplumsal insidans sentinel bildirimlerin üzerindedir; test politikalarındaki değişimler zaman serisini etkiler.',
    officialGuidelineThreshold: 'DSÖ 65+ yaş influenza aşılama hedefi: ≥%75; iç ortam sıcaklığı ≥18°C.',
    measurementMethod: 'Sentinel Birinci Basamak Sürveyansı, Hastane Yatış Kayıtları ve Mortalite Serileri'
  },
  {
    id: 'topic-lung-cancer-oncology',
    category: 'disease_epidemiology',
    title: 'Akciğer Kanseri ve Çevresel Onkoloji Epidemiyolojisi',
    titleEn: 'Lung Cancer and Environmental Oncology Epidemiology',
    definition:
      'Trakea, bronş ve akciğer kanseri (ICD-10 C33–C34) ile çevresel/mesleki kanserojenlere (PM2.5, radon, asbest, eriyonit, arsenik, Cr(VI), kadmiyum, nikel, benzen, PAH) atfedilebilir kanser yükünün (ICD-10 C00–C97) mekansal epidemiyolojisidir.',
    biologicalMechanism:
      'IARC Grup 1 çevresel kanserojenler (dış ortam hava kirliliği/PM2.5, arsenik, Cr(VI), kadmiyum, nikel, asbest/eriyonit, radon) doğrudan DNA eklentileri, kromozomal instabilite veya — PM2.5 için son dönemde kanıtlandığı üzere — önceden var olan EGFR/KRAS mutant akciğer hücrelerinin IL-1β aracılı klonal çoğalmasını (tümör promosyonu) tetikler.',
    exposurePathway:
      'Kronik dış ortam PM2.5, ev içi radon gazı, doğal asbest/eriyonit lifleri (Anadolu’nun bazı kırsal bölgeleri), mesleki metal/PAH dumanı ve içme suyunda arsenik maruziyeti.',
    environmentalDeterminants: [
      'Uzun dönemli yüksek PM2.5 (>15–30 µg/m³) ve endüstriyel PAH/metal emisyonları',
      'Bina içi radon gazı (granitik/jeolojik kuşaklar — ör. Güneybatı İngiltere, Galler, bazı Anadolu illeri)',
      'Doğal lifli mineraller (Kapadokya eriyonit, kırsal tremolit asbest) ve eski yapı asbesti',
      'Aktif/pasif tütün kullanımı ile çevresel kanserojenlerin çarpımsal sinerjisi'
    ],
    healthOutcomes: [
      'Akciğer adenokarsinomu ve skuamöz hücreli karsinom (hiç sigara içmeyenlerde PM2.5 ilişkisi dahil)',
      'Malign plevral mezotelyoma (asbest/eriyonit)',
      'Mesane, cilt, böbrek, karaciğer, mide ve hematolojik kanserler'
    ],
    vulnerableGroups: ['Ağır sanayi, maden, tersane ve inşaat işçileri', 'Yüksek PM2.5/radon havzası sakinleri', 'Tütün kullanıcıları'],
    geographicRelevance:
      'Türkiye’de Sağlık Bakanlığı Kanser İstatistikleri akciğer kanserinin erkeklerde 1. sırada olduğunu göstermektedir; Marmara–Ege sanayi havzaları ile doğal asbest/eriyonit tarihçesine sahip kırsal İç/Güneydoğu Anadolu odakları izlenmektedir. Birleşik Krallık’ta akciğer kanseri kanser ölümlerinin 1. nedenidir ve İskoçya (Glasgow) ile Kuzey İngiltere’de belirgin mekansal kümelenme sergiler.',
    relevantIndicators: ['pm25', 'arsenic', 'cadmium', 'heavy_metals', 'respiratory_disease'],
    indicatorDefinitions: [
      {
        name: 'Kanser Yaşa Standardize İnsidans (ASR) & Mortalite (ASMR)',
        definition: '100.000 nüfus başına yıllık yeni tanı (ASR) ve ölüm (ASMR) hızı; 5 yıllık sağkalım (%).',
        unit: 'vaka / 100.000 ASR · ölüm / 100.000 ASMR',
        averagingPeriod: 'Yıllık / 5 Yıllık Kanser Kayıt Dönemi',
        guidelineThreshold: 'IARC Grup 1 kanserojenlerde ALARA (mümkün olan en düşük maruziyet) ilkesi; Radon ≤100–200 Bq/m³',
        measurementBasis: 'T.C. Sağlık Bakanlığı Kanser Kayıt Merkezleri, IARC GLOBOCAN, UK NCRAS'
      }
    ],
    measurementUnits: ['ASR / 100.000', 'ASMR / 100.000', '% 5-yıllık sağkalım', 'Bq/m³ (radon)'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Akciğer Kanseri & Çevresel Kanserler', 'ICD-10 C33–C34, C00–C97'),
    relatedRegions: ['marmara', 'ege', 'icanadolu', 'karadeniz', 'uk-scotland', 'uk-england', 'uk-wales'],
    relatedTopics: ['topic-pm25', 'topic-arsenic-as', 'topic-chromium-cr', 'topic-cadmium-cd', 'topic-industrial-contaminants'],
    scientificReferences: [
      'Hill W, Lim EL, Weeden CE, et al. Nature 2023;616(7955):159-167. (DOI: 10.1038/s41586-023-05874-3, PMID: 37020004)',
      'Burnett R, et al. Lancet Planet Health 2024;8(2):e84-e94. (DOI: 10.1016/S2542-5196(24)00084-2, PMID: 38341951)',
      'IARC Monographs Vol. 109 (2016): Outdoor Air Pollution.'
    ],
    structuredReferences: [
      {
        citation: 'Hill W, Lim EL, Weeden CE, et al. (2023). Lung adenocarcinoma promotion by air pollutants. Nature, 616(7955), 159-167.',
        doi: '10.1038/s41586-023-05874-3',
        pmid: '37020004',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37020004'
      }
    ],
    studyLimitations:
      'Kanser gelişiminin 15–30 yıllık latent süresi nedeniyle güncel çevresel haritalar geçmişteki maruziyetleri ve nüfus göçünü doğrudan yansıtamaz; tütün maruziyeti en güçlü karıştırıcıdır.',
    officialGuidelineThreshold: 'IARC Grup 1 kanserojen azaltımı; DSÖ PM2.5 yıllık 5 µg/m³; DSÖ Radon referansı 100 Bq/m³.',
    measurementMethod: 'Nüfus Tabanlı Kanser Kayıtları (IARC/NCRAS/HSGM), Çevresel Radon ve PM2.5 İzleme'
  },
  {
    id: 'topic-diabetes-mellitus',
    category: 'disease_epidemiology',
    title: 'Diabetes Mellitus: Çevresel, Toksikolojik ve İklimsel Etkileşimler',
    titleEn: 'Diabetes Mellitus: Environmental, Toxicological and Climate Interactions',
    definition:
      'Kronik hiperglisemi ile seyreden Tip 1, Tip 2 ve gestasyonel diyabetin (ICD-10 E10–E14, O24) beslenme, obezite, PM2.5, ağır metaller, mikroplastikler ve aşırı sıcaklıklarla çok yönlü epidemiyolojik etkileşimidir.',
    biologicalMechanism:
      'PM2.5 ve toksik ağır metaller (Cd, Pb, Sb, As) pankreatik beta-hücre oksidatif stresi ve adipoz doku inflamasyonu yoluyla insülin direncini (HOMA-IR) artırır. Diyabetik hastalarda gelişen otonom nöropati terleme ve kutanöz vazodilatasyon yanıtını bozduğu için sıcak hava dalgalarında ciddi ısı bitkinliği, dehidrasyon ve acil glisemik dengesizlik riski ortaya çıkar; yüksek ısı insülinin farmakolojik stabilitesini de bozar.',
    exposurePathway:
      'Obezojenik/UPF beslenme, kronik PM2.5 inhalasyonu, gıda/su kaynaklı ağır metaller, insülin cihazlarından medikal mikroplastik maruziyeti ve yaz sıcak dalgaları.',
    environmentalDeterminants: [
      'Ultra-işlenmiş gıda, düşük lif ve yüksek obezite yaygınlığı',
      'Kronik PM2.5 ve trafik hava kirliliği',
      'Maternal ve erişkin ağır metal (Cd, Pb, Sb, As) yükü',
      'Sıcak hava dalgalarında ilaç soğuk zinciri ve hidrasyon riskleri'
    ],
    healthOutcomes: [
      'Mikrovasküler komplikasyonlar: diyabetik nefropati (KBH), retinopati, nöropati',
      'Makrovasküler komplikasyonlar: koroner arter hastalığı, inme, periferik arter hastalığı',
      'Sıcak dalgalarında artmış acil servis başvuruları ve kardiyorenal olaylar',
      'Gestasyonel diyabet ve maternal-fetal komplikasyonlar'
    ],
    vulnerableGroups: ['İnsülin kullanan diyabet hastaları', 'Gestasyonel diyabet riski taşıyan gebeler', 'Otonom nöropati ve KBH gelişmiş yaşlı diyabetikler'],
    geographicRelevance:
      'Türkiye’de erişkin diyabet prevalansı ~%13.7–15.9 bandındadır (TURDEP-II / IDF) ve Avrupa’nın en yüksek oranları arasındadır; Prof. Dr. Vugar Ali Türksoy’un çalışmaları gestasyonel diyabette ağır metallerin (Biol Trace Elem Res 2021) ve insülin kullanan diyabetiklerde mikroplastiklerin (Toxics 2025) rolünü belgelemiştir. Birleşik Krallık’ta teşhisli diyabet prevalansı ~%7–8 (QOF) olup Güney Asya kökenli topluluklarda ve yoksun bölgelerde belirgin biçimde yüksektir.',
    relevantIndicators: ['diabetes', 'obesity_rate', 'ultra_processed', 'extreme_heat', 'cadmium'],
    indicatorDefinitions: [
      {
        indicatorId: 'diabetes',
        name: 'Erişkin Diyabet Prevalansı, İnsidans & Komplikasyon Yatışları',
        definition: 'HbA1c ≥%6.5 veya açlık glukozu ≥126 mg/dL ya da antidiabetik tedavi altındaki erişkin oranı.',
        unit: '% prevalans · vaka / 1000 kişi-yıl',
        averagingPeriod: 'Yıllık',
        guidelineThreshold: 'ADA/DSÖ Tanı: HbA1c ≥%6.5 veya AKŞ ≥126 mg/dL',
        measurementBasis: 'TURDEP-II, Sağlık Bakanlığı e-Nabız, UK National Diabetes Audit (NDA) & QOF'
      }
    ],
    measurementUnits: ['% prevalans', 'vaka / 1000 kişi-yıl', '% HbA1c', 'ASMR / 100.000'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Diabetes Mellitus', 'ICD-10 E10–E14'),
    relatedRegions: ['icanadolu', 'akdeniz', 'marmara', 'guneydogu', 'uk-england', 'uk-wales', 'uk-scotland'],
    relatedTopics: ['topic-metabolic-syndrome-cvd-ckd', 'topic-microplastics', 'topic-cadmium-cd', 'topic-heatwaves'],
    scientificReferences: [
      'Felek D, Erkoç MF, Yaylacı M, Turksoy VA. Toxics 2025;13(11):926. (DOI: 10.3390/toxics13110926, PMID: 41304478)',
      'Onat T, Demir Caltekin M, Turksoy VA, et al. Biol Trace Elem Res 2021;199(4):1306-1315. (DOI: 10.1007/s12011-020-02499-9, PMID: 33219922)',
      'Satman I, et al. (TURDEP-II). Eur J Epidemiol 2013;28(2):169-180. (DOI: 10.1007/s10654-013-9771-5, PMID: 23407904)'
    ],
    structuredReferences: [
      {
        citation: 'Felek D, Erkoç MF, Yaylacı M, Turksoy VA (2025). Assessment of Microplastic Exposure in Diabetic Patients Using Insulin. Toxics, 13(11), 926.',
        doi: '10.3390/toxics13110926',
        pmid: '41304478',
        url: 'https://pubmed.ncbi.nlm.nih.gov/41304478'
      },
      {
        citation: 'Onat T, et al. (2021). Heavy metal exposure and gestational diabetes mellitus. Biol Trace Elem Res, 199(4), 1306-1315.',
        doi: '10.1007/s12011-020-02499-9',
        pmid: '33219922',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33219922'
      }
    ],
    studyLimitations:
      'Tanı konmamış diyabet oranı (yaklaşık %30–40) nedeniyle yalnızca klinik kayıt prevalansı ile nüfus taraması (OGTT/HbA1c) prevalansı doğrudan kıyaslanmamalıdır.',
    officialGuidelineThreshold: 'DSÖ/ADA: HbA1c ≥%6.5; İnsülin açılmamış 2–8°C, kullanımda <25–30°C saklama.',
    measurementMethod: 'Nüfus Biyokimya Taramaları (TURDEP), UK NDA/QOF ve Ölüm Kayıtları'
  },
  {
    id: 'topic-chronic-kidney-disease',
    category: 'disease_epidemiology',
    title: 'Kronik Böbrek Hastalığı (KBH), Isı Nefropatisi ve Ağır Metal Toksisitesi',
    titleEn: 'Chronic Kidney Disease (CKD), Heat-Stress Nephropathy and Toxic Metals',
    definition:
      'En az 3 ay süreyle eGFR <60 mL/dk/1.73m² veya kalıcı albüminüri/yapısal böbrek hasarıyla karakterize (ICD-10 N18), diyabet, hipertansiyon, ağır metal toksisitesi ve tekrarlayan termal dehidrasyonun kesiştiği kronik hastalıktır.',
    biologicalMechanism:
      'Böbrekler kalp debisinin %20–25’ini aldığından dolaşımdaki kadmiyum, kurşun, arsenik ve cıvaya en yüksek düzeyde maruz kalır; proksimal tübüler mitokondriyal hasar ve fibrozis gelişir. Aşırı sıcakta çalışan tarım işçilerinde tekrarlayan subklinik dehidrasyon, vazopressin artışı, ürik asit kristalleşmesi ve renal iskemi kronik tübülointerstisyel nefrite (CKDu / ısı nefropatisi) ilerler.',
    exposurePathway:
      'Tütün/gıda/su kaynaklı Cd ve Pb alımı, yüksek sıcaklıkta açık hava ağır eforuyla kronik dehidrasyon, yüksek tuzlu diyet ve nefrotoksik ilaç/pestisit etkileşimleri.',
    environmentalDeterminants: [
      'Aşırı sıcak ve yüksek WBGT/UTCI altında çalışan tarım ve inşaat sektörleri',
      'Kadmiyum, kurşun ve arsenik biyobirikimi',
      'Yüksek tuz tüketimi, diyabet ve hipertansiyon yükü',
      'Kuraklık dönemlerinde mineral/metal yoğunlaşmış içme suyu'
    ],
    healthOutcomes: [
      'Akut böbrek hasarı (AKI — sıcak dalgalarında prerenal azotemi)',
      'Evre 3–5 KBH ilerlemesi ve son dönem böbrek yetmezliği (hemodiyaliz/transplantasyon)',
      'Hızlanmış kardiyorenal mortalite ve renal anemi/kemik hastalığı'
    ],
    vulnerableGroups: ['Açık hava tarım ve sera işçileri', 'Diyabet, hipertansiyon ve diüretik/NSAID kullanan yaşlılar', 'Ağır metal sanayi çalışanları'],
    geographicRelevance:
      'Türkiye’de CREDIT çalışması erişkinlerde toplam KBH prevalansını %15.7 olarak bildirmiştir; Çukurova, Güneydoğu ve İç Anadolu tarım havzalarında ısı stresi ve ağır metal kombinasyonu kritiktir. Birleşik Krallık’ta Evre 3–5 KBH erişkin prevalansı ~%6–7 (UK Renal Registry / QOF) olup yoksun bölgelerde renal replasman tedavisi (RRT) insidansı daha yüksektir.',
    relevantIndicators: ['kidney_disease', 'cadmium', 'lead', 'extreme_heat', 'salt_intake'],
    indicatorDefinitions: [
      {
        indicatorId: 'kidney_disease',
        name: 'KBH Prevalansı (Evre 3–5), AKI Yatış & RRT İnsidansı',
        definition: 'KDIGO kriterlerine göre eGFR <60 veya UACR ≥30 mg/g oranı ile diyaliz/nakil yıllık yeni hasta hızı.',
        unit: '% prevalans · pmp (milyon nüfus başına RRT)',
        averagingPeriod: 'Yıllık',
        guidelineThreshold: 'KDIGO: eGFR <60 mL/dk/1.73m² veya UACR ≥30 mg/g ≥3 ay',
        measurementBasis: 'Türk Nefroloji Derneği CREDIT / Ulusal Kayıt, UK Renal Registry'
      }
    ],
    measurementUnits: ['% prevalans', 'pmp (RRT insidansı)', 'mL/dk/1.73m²', 'mg/g UACR'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Kronik Böbrek Hastalığı (KBH)', 'ICD-10 N18, N17'),
    relatedRegions: ['akdeniz', 'guneydogu', 'icanadolu', 'ege', 'uk-england', 'uk-wales', 'uk-scotland'],
    relatedTopics: ['topic-cadmium-cd', 'topic-lead-pb', 'topic-thermal-stress-utci-wbgt', 'topic-heatwaves'],
    scientificReferences: [
      'Süleymanlar G, Utaş C, Arinsoy T, et al. (CREDIT Study). Nephrol Dial Transplant 2011;26(6):1862-1871. (DOI: 10.1093/ndt/gfq656, PMID: 21051501)',
      'Glaser J, et al. Clin J Am Soc Nephrol 2016;11(8):1472-1483. (DOI: 10.2215/CJN.13841215, PMID: 27151892)'
    ],
    structuredReferences: [
      {
        citation: 'Süleymanlar G, et al. (2011). A population-based survey of Chronic REnal Disease In Turkey—the CREDIT study. Nephrol Dial Transplant, 26(6), 1862-1871.',
        doi: '10.1093/ndt/gfq656',
        pmid: '21051501',
        url: 'https://pubmed.ncbi.nlm.nih.gov/21051501'
      }
    ],
    studyLimitations:
      'Erken evre KBH asemptomatik olduğundan farkındalık %10’un altındadır; serum kreatinin kas kütlesinden etkilendiği için erken toksik tübüler hasarda sistatin-C, β2-mikroglobülin ve KIM-1 gereklidir.',
    officialGuidelineThreshold: 'KDIGO eGFR <60 veya UACR ≥30 mg/g; İdrar Cd ≤1 µg/g kreatinin.',
    measurementMethod: 'eGFR/UACR Nüfus Taraması (CREDIT), Ulusal Diyaliz Kayıtları ve UK Renal Registry'
  },
  {
    id: 'topic-gi-diseases',
    category: 'disease_epidemiology',
    title: 'Gastrointestinal Hastalıklar: Mide Mukozası, Toksik Metaller ve Enterik Yük',
    titleEn: 'Gastrointestinal Diseases: Gastric Mucosa, Toxic Metals and Enteric Burden',
    definition:
      'Akut enfeksiyöz gastroenteritler, kronik gastrit/H. pylori ilişkili peptik hastalıklar, inflamatuar bağırsak hastalıkları, karaciğer yağlanması (MASLD) ve mide/kolorektal kanserlerin çevresel ve beslenme epidemiyolojisidir.',
    biologicalMechanism:
      'Prof. Dr. Vugar Ali Türksoy’un antral mide biyopsi biyomonitörizasyon çalışmasının (Toxics, 2026; PMID: 42797727) ortaya koyduğu üzere, H. pylori enfeksiyonu ile mide dokusundaki alüminyum, arsenik ve eser element profilleri arasında kompartman-spesifik etkileşim bulunur. Aşırı tuzlu/tütsülenmiş gıdalar, yüksek nitratlı içme suyu, mikroplastikler ve yaz sıcaklarında bozulan gıda/su hijyeni mukozal bariyeri zedeler.',
    exposurePathway:
      'İçme suyu ve gıdalarla ağır metal, nitrat, mikroplastik ve enterik patojen alımı; yüksek tuzlu/salamura ve düşük lifli diyet.',
    environmentalDeterminants: [
      'İçme suyu mikrobiyolojik güvenliği ve yaz sıcaklıklarında gıda soğuk zinciri',
      'Yüksek tuzlu, salamura, tütsülenmiş/tandır ağırlıklı geleneksel beslenme',
      'İçme suyunda nitrat, arsenik ve tarım/sanayi kimyasalları',
      'Ultra-işlenmiş gıdaların bağırsak mikrobiyomu üzerindeki bozucu etkisi'
    ],
    healthOutcomes: [
      'Akut bakteriyel/viral gastroenterit salgınları ve hastane başvuruları',
      'H. pylori gastriti, peptik ülser ve mide kanseri (özellikle Doğu Anadolu’da yüksek insidans)',
      'Kolorektal kanser ve non-alkolik karaciğer yağlanması (MASLD)'
    ],
    vulnerableGroups: ['5 yaş altı çocuklar ve yaşlılar (dehidrasyon riski)', 'Yüksek tuzlu diyet ve H. pylori prevalansı yüksek bölgeler', 'Arıtmasız su tüketen kırsal haneler'],
    geographicRelevance:
      'Türkiye’de Doğu Anadolu (Van, Erzurum, Kars) tarihsel olarak yüksek mide kanseri insidansıyla bilinir; yaz aylarında Güneydoğu ve Akdeniz’de akut gastroenterit başvuruları pik yapar. Birleşik Krallık’ta Campylobacter ve Norovirus gıda/su kaynaklı enterik yükün başını çekerken kolorektal kanser ve alkol/metabolik karaciğer hastalığı önemli bölgesel (İskoçya, Kuzey İngiltere) yük oluşturur.',
    relevantIndicators: ['gi_disease', 'water_quality', 'salt_intake', 'arsenic', 'fiber_intake'],
    indicatorDefinitions: [
      {
        indicatorId: 'gi_disease',
        name: 'Akut Gastroenterit İnsidansı & Gİ Kanser ASR',
        definition: 'Yıllık akut enfeksiyöz gastroenterit bildirim hızı ile mide/kolorektal kanser yaşa standardize insidansı.',
        unit: '% yıllık insidans · vaka / 100.000',
        averagingPeriod: 'Mevsimsel / Yıllık',
        guidelineThreshold: 'İçme suyunda E. coli 0 CFU/100 mL; DSÖ tuz <5 g/gün',
        measurementBasis: 'İBYS, HSGM Kanser Kayıtları, UKHSA SGSS & NHS HES'
      }
    ],
    measurementUnits: ['% yıllık insidans', 'vaka / 100.000', 'ASR / 100.000'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Gastrointestinal Hastalıklar', 'ICD-10 A00–A09, K20–K93, C16–C20'),
    relatedRegions: ['doguanadolu', 'guneydogu', 'karadeniz', 'icanadolu', 'uk-scotland', 'uk-england'],
    relatedTopics: ['topic-water-microbiology', 'topic-arsenic-as', 'topic-sodium-salt', 'topic-microplastics'],
    scientificReferences: [
      'Aydin T, Turksoy VA. Toxics 2026;14(9):808. (DOI: 10.3390/toxics14090808, PMID: 42797727)',
      'WHO Foodborne Disease Burden Epidemiology Reference Group (FERG).'
    ],
    structuredReferences: [
      {
        citation: 'Aydin T, Turksoy VA (2026). Gastric Tissue Biomonitoring Identifies Tissue-Specific Metal Profiles Associated with Helicobacter pylori Infection. Toxics, 14(9), 808.',
        doi: '10.3390/toxics14090808',
        pmid: '42797727',
        url: 'https://pubmed.ncbi.nlm.nih.gov/42797727'
      }
    ],
    studyLimitations:
      'Hafif gastroenterit olgularının çoğu sağlık kurumuna başvurmadığı için resmî sürveyans verilerinde ciddi eksik bildirim (under-ascertainment) bulunur.',
    officialGuidelineThreshold: 'DSÖ içme suyu ve gıda güvenliği HACCP standartları.',
    measurementMethod: 'İBYS/UKHSA Enterik Sürveyans, Endoskopik Biyomonitörizasyon ve Kanser Kayıtları'
  },
  {
    id: 'topic-neurological-disorders',
    category: 'disease_epidemiology',
    title: 'Nörolojik Bozukluklar: Hava Kirliliği, Ağır Metaller ve Nörosensoryal Risk',
    titleEn: 'Neurological Disorders: Air Pollution, Heavy Metals and Neurosensory Risk',
    definition:
      'Demans/Alzheimer (ICD-10 F00–F03, G30), Parkinson hastalığı (G20), çocukluk çağı nörogelişimsel bozukluklar, migren ve ani sensörinöral işitme kaybının (SSHL) çevresel nörotoksikanlar ve iklimle ilişkili epidemiyolojisidir.',
    biologicalMechanism:
      'Ultra-ince PM2.5 partikülleri olfaktör sinir üzerinden veya sistemik sitokin/endotel hasarı yoluyla merkezi sinir sisteminde mikroglial aktivasyon ve nöroinflamasyon başlatır. Kurşun, metilcıva, manganez ve organofosfat pestisitler nöronal sinaptogenezi, dopaminerjik nöronları ve mitokondriyal solunumu bozar. Ayrıca PM2.5 ve SO2’nin koklear mikrosirkülasyonda iskemiye yol açarak ani işitme kaybını tetiklediği Prof. Dr. Vugar Ali Türksoy’un 9 yıllık çalışmasında (J Clin Med 2026) gösterilmiştir.',
    exposurePathway:
      'Uzun dönemli kentsel PM2.5/NO2 inhalasyonu, kurşun/cıva/manganez mesleki ve diyet maruziyeti, tarımsal pestisit teması ve sıcak dalgalarında termoregülasyon bozulması.',
    environmentalDeterminants: [
      'Uzun dönemli yüksek PM2.5 ve trafik kaynaklı siyah karbon',
      'Kurşun, metilcıva ve kaynak dumanı manganez (Mn) maruziyeti',
      'Tarımsal pestisitler (Parkinsonizm epidemiyolojik ilişkisi)',
      'Sıcak hava dalgaları (demans ve MS hastalarında akut klinik kötüleşme)'
    ],
    healthOutcomes: [
      'Demans ve Alzheimer hastalığında hızlanmış bilişsel gerileme',
      'Parkinson hastalığı ve manganezizm (mesleki kaynakçılar)',
      'Çocuklarda nörogelişimsel gerilik ve düşük IQ (kurşun/cıva)',
      'Ani idiyopatik sensörinöral işitme kaybı (SSHL) ve sıcak/basınç tetikli migren'
    ],
    vulnerableGroups: ['65 yaş üstü yaşlılar ve demans hastaları (susuzluk algısı azalır)', '0–6 yaş çocuklar ve gebeler', 'Kaynakçılar, metal ve tarım işçileri'],
    geographicRelevance:
      'Türkiye’de hızla yaşlanan Marmara, Ege ve Karadeniz illerinde demans yükü artarken; İç Anadolu 9 yıllık KBB kohortunda hava kirliliği ile SSHL ilişkisi belgelenmiştir. Birleşik Krallık’ta demans/Alzheimer (ONS) tüm ölümlerin 1. nedeni konumundadır ve UK COMEAP (2022) raporu hava kirliliği ile bilişsel gerileme/demans arasındaki kanıtları resmen değerlendirmiştir.',
    relevantIndicators: ['neuro_disease', 'pm25', 'lead', 'heavy_metals', 'extreme_heat'],
    indicatorDefinitions: [
      {
        indicatorId: 'neuro_disease',
        name: '65+ Yaş Nörodejeneratif Prevalans & Demans ASMR',
        definition: '65 yaş üstü nüfusta demans/Parkinson tahmini prevalansı (%) ve yaşa standardize ölüm hızı.',
        unit: '% (65+ yaş) · ASMR / 100.000',
        averagingPeriod: 'Yıllık',
        guidelineThreshold: 'UK COMEAP (2022) & Lancet Commission on Dementia (2024): Hava kirliliği değiştirilebilir risk faktörü',
        measurementBasis: 'Nöroloji Kayıtları, UK ONS Demans Mortalitesi, Sağlık Bakanlığı'
      }
    ],
    measurementUnits: ['% 65+ yaş prevalans', 'ASMR / 100.000', 'vaka / 100.000/yıl'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Nörolojik Bozukluklar', 'ICD-10 G20, G30, F00–F03, H91.2'),
    relatedRegions: ['marmara', 'ege', 'icanadolu', 'karadeniz', 'uk-england', 'uk-wales', 'uk-scotland'],
    relatedTopics: ['topic-pm25', 'topic-lead-pb', 'topic-mercury-hg', 'topic-pesticides'],
    scientificReferences: [
      'Livingston G, Huntley J, Liu KY, et al. The Lancet 2024;404(10452):572-628. (DOI: 10.1016/S0140-6736(24)01296-0, PMID: 39096926)',
      'Dogan Karatas T, Felek D, Al-Hazzar MKS, Yuksel Ozel V, Turksoy VA. J Clin Med 2026;15(14):5687. (DOI: 10.3390/jcm15145687, PMID: 42513601)',
      'Öztan Ö, Türksoy VA, Deniz S, et al. J Health Sci Med 2021;4(3):312-316. (DOI: 10.32322/jhsm.957953)'
    ],
    structuredReferences: [
      {
        citation: 'Livingston G, et al. (2024). Dementia prevention, intervention, and care: 2024 report of the Lancet standing Commission. The Lancet, 404(10452), 572-628.',
        doi: '10.1016/S0140-6736(24)01296-0',
        pmid: '39096926',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39096926'
      },
      {
        citation: 'Dogan Karatas T, et al. (2026). Association Between Air Pollution and Sudden Sensorineural Hearing Loss. J Clin Med, 15(14), 5687.',
        doi: '10.3390/jcm15145687',
        pmid: '42513601',
        url: 'https://pubmed.ncbi.nlm.nih.gov/42513601'
      }
    ],
    studyLimitations:
      'Demans prevalansı nüfusun ortanca yaşına ve birinci basamak tanı farkındalığına son derece duyarlıdır; çevresel maruziyet ile nörodejenerasyon arasında onlarca yıllık gecikme bulunur.',
    officialGuidelineThreshold: 'Lancet Demans Komisyonu (2024) ve UK COMEAP hava kirliliği azaltım önerileri.',
    measurementMethod: 'Klinik Kohortlar, ONS/TÜİK Ölüm Kayıtları, ICP-MS Metal Biyomonitörizasyonu'
  },
  {
    id: 'topic-infectious-food-waterborne',
    category: 'disease_epidemiology',
    title: 'Bulaşıcı Hastalıklar, Gıda ve Su Kaynaklı Enfeksiyonlar',
    titleEn: 'Infectious Diseases, Food- and Water-Borne Diseases',
    definition:
      'Su, gıda ve iklim duyarlı vektörler aracılığıyla bulaşan enterik enfeksiyonların (Campylobacter, Salmonella, STEC, Cryptosporidium, Norovirus, Hepatit A) ve vektör kaynaklı enfeksiyonların (KKKA, Leishmaniasis, Batı Nil, Lyme) mekansal sürveyansıdır.',
    biologicalMechanism:
      'Sıcaklık artışı gıda tedarik zincirinde bakteri üreme hızını logaritmik olarak artırır; aşırı yağış ve taşkınlar tarım arazilerinden hayvansal dışkı patojenlerini içme suyu havzalarına sürükler. Kuraklık ise hijyen suyunu kısıtlayarak fekal-oral bulaşı kolaylaştırır.',
    exposurePathway:
      'Kontamine içme/rekreasyon suyu, yetersiz pişmiş/soğutulmuş gıdalar, sel suları teması ve vektör ısırıkları.',
    environmentalDeterminants: [
      'Yaz sıcaklık pikleri (>30°C) ve elektrik/soğuk zincir kesintileri',
      'Sel/taşkın ve deprem sonrası su/kanalizasyon altyapı hasarı',
      'Kırsal hayvancılık ve yaban hayatı arayüzü (zoonotik bulaş)',
      'Mevsimlik turizm nüfus artışının su/atıksu sistemlerine bindirdiği yük'
    ],
    healthOutcomes: [
      'Akut gastroenterit salgınları ve hastane yatışları',
      'Kırım-Kongo Kanamalı Ateşi (KKKA), Leishmaniasis, Batı Nil ve Lyme hastalığı',
      'Hepatit A/E, tifo, bruselloz ve leptospiroz'
    ],
    vulnerableGroups: ['Küçük çocuklar, yaşlılar ve immün yetmezlikliler', 'Mevsimlik tarım işçileri ve kırsal hayvancılık toplulukları', 'Afet bölgeleri sakinleri'],
    geographicRelevance:
      'Türkiye’de İBYS verileri yaz aylarında enterik salgınları, Kelkit–İç Anadolu–Doğu Karadeniz hattında KKKA’yı ve Güneydoğu/Çukurova’da Leishmaniasis’i izler. Birleşik Krallık’ta UKHSA ve FSA yılda ~2.4 milyon gıda kaynaklı hastalık olgusu tahmin etmekte (başlıca Campylobacter, Norovirus, Salmonella) ve ısınmayla birlikte Lyme ve Vibrio risklerini izlemektedir.',
    relevantIndicators: ['gi_disease', 'water_quality', 'avg_temp', 'precipitation'],
    indicatorDefinitions: [
      {
        name: 'Bildirimi Zorunlu Enfeksiyon İnsidansı & Salgın Hızı',
        definition: 'Laboratuvar doğrulamalı olgu hızı (vaka / 100.000 kişi-yıl) ve haftalık salgın kümesi sayısı.',
        unit: 'vaka / 100.000 kişi-yıl',
        averagingPeriod: 'Haftalık / Mevsimsel / Yıllık İnsidans',
        guidelineThreshold: 'Sağlık Bakanlığı İBYS & UKHSA NOIDS erken uyarı eşikleri',
        measurementBasis: 'İBYS, UKHSA SGSS/NOIDS, ECDC TESSy'
      }
    ],
    measurementUnits: ['vaka / 100.000', 'salgın sayısı/yıl', 'yatış / 100.000'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Bulaşıcı, Gıda ve Su Kaynaklı Hastalıklar', 'ICD-10 A00–B99'),
    relatedRegions: ['guneydogu', 'karadeniz', 'akdeniz', 'icanadolu', 'uk-england', 'uk-scotland', 'uk-wales'],
    relatedTopics: ['topic-climate-infectious-diseases', 'topic-water-microbiology', 'topic-precipitation-floods-landslides'],
    scientificReferences: [
      'WHO Estimates of the Global Burden of Foodborne Diseases (FERG).',
      'UK Food Standards Agency (FSA) & UKHSA (2024). Foodborne Disease Estimates for the United Kingdom.'
    ],
    structuredReferences: [
      {
        citation: 'UK Food Standards Agency (2024). Foodborne Disease Estimates for the United Kingdom.',
        url: 'https://www.food.gov.uk/research/foodborne-disease'
      }
    ],
    studyLimitations:
      'Laboratuvar doğrulamalı olgu sayısı ("sürveyans piramidinin tepesi") gerçek toplumsal insidansın yalnızca küçük bir kesrini yansıtır; ülkeler arası test erişimi farkları kıyaslamayı etkiler.',
    officialGuidelineThreshold: 'DSÖ Uluslararası Sağlık Tüzüğü (IHR) ve içme suyu sıfır fekal indikatör kuralı.',
    measurementMethod: 'İBYS, UKHSA SGSS/NOIDS, Su/Gıda Mikrobiyolojik İzleme'
  },
  {
    id: 'topic-mental-health-environment',
    category: 'disease_epidemiology',
    title: 'Çevresel Ruh Sağlığı: Aşırı Sıcak, Afetler, Kirlilik ve Eko-Anksiyete',
    titleEn: 'Environmental Mental Health: Heat, Disasters, Air Pollution and Eco-Anxiety',
    definition:
      'Sıcak hava dalgaları, sel/deprem/orman yangını gibi aşırı olaylar, kronik hava kirliliği ve kuraklık kaynaklı geçim kaybının psikiyatrik morbidite, acil başvurular ve ruhsal iyilik hali üzerindeki etkileridir.',
    biologicalMechanism:
      'Yüksek gece sıcaklıkları uyku mimarisini ve sirkadiyen ritmi bozar; sıcaklık stresi serotonerjik/dopaminerjik nörotransmisyonu etkileyerek ajitasyon, psikoz/mani alevlenmesi ve intihar riskinde artışla ilişkilendirilir. Ayrıca lityum, antipsikotikler ve antikolinerjik antidepresanlar terlemeyi ve hipotalamik termoregülasyonu baskılayarak sıcak çarpması riskini büyütür. PM2.5 nöroinflamasyon üzerinden depresyon riskiyle ilişkilenirken, sel/yangın/kuraklık travması uzun süreli TSSB ve depresyon doğurur.',
    exposurePathway:
      'Sıcak dalgaları ve tropikal geceler, afet travması (sel, heyelan, yangın, deprem), kronik kentsel hava/gürültü kirliliği ve tarımsal kuraklık ekonomik stresi.',
    environmentalDeterminants: [
      'Ardışık sıcak dalgaları ve uyku bozan tropikal geceler',
      'Sel, heyelan, orman yangını ve afet sonrası yerinden edilme',
      'Yeşil alan eksikliği, gürültü ve yüksek kentsel PM2.5',
      'Kuraklık ve gıda/yakıt yoksulluğu kaynaklı sosyoekonomik güvencesizlik'
    ],
    healthOutcomes: [
      'Sıcak dalgalarında psikiyatrik acil servis başvuruları ve mortalite artışı',
      'Afet sonrası TSSB, majör depresyon ve yaygın anksiyete bozukluğu',
      'Gençlerde iklim kaygısı (eco-anxiety) ve uyku bozuklukları',
      'Psikotrop ilaç kullananlarda sıcak çarpması ve lityum toksisitesi'
    ],
    vulnerableGroups: ['Ciddi psikiyatrik hastalığı olup psikotrop ilaç kullananlar', 'Sel, yangın ve deprem afetzedeleri', 'Kuraklıktan etkilenen çiftçiler', 'Gençler ve yalnız yaşlılar'],
    geographicRelevance:
      'Türkiye’de Karadeniz sel/heyelan bölgeleri, Ege–Akdeniz yangın alanları, deprem sonrası iyileşme bölgeleri ve Güneydoğu sıcak/kuraklık kuşakları yüksek ruh sağlığı kırılganlığı taşır. Birleşik Krallık’ta English National Study of Flooding and Health (UKHSA) evi su basan bireylerde 1–3 yıl sonra dahi TSSB (%20–36) ve depresyon oranlarının belirgin yüksek kaldığını kanıtlamıştır.',
    relevantIndicators: ['heatwave_index', 'extreme_heat', 'drought_spi', 'pm25', 'env_vulnerability'],
    indicatorDefinitions: [
      {
        name: 'Psikiyatrik Acil Başvuru, Depresyon/TSSB Prevalansı',
        definition: 'Sıcak dalgası veya afet sonrası psikiyatrik acil başvuru hızı ve standart ölçeklerle (PHQ-9, GAD-7, PCL-5) ölçülen prevalans.',
        unit: '% prevalans · başvuru / 100.000',
        averagingPeriod: 'Olay Bazlı / Yıllık',
        guidelineThreshold: 'DSÖ Mental Health and Climate Change Policy Brief (2022)',
        measurementBasis: 'NHS Mental Health Services Data Set (MHSDS), Sağlık Bakanlığı, Afet Kohortları'
      }
    ],
    measurementUnits: ['% prevalans', 'başvuru / 100.000', 'RR / 1°C sıcaklık artışı'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Ruh Sağlığı Bozuklukları', 'ICD-10 F10–F48'),
    relatedRegions: ['karadeniz', 'akdeniz', 'ege', 'guneydogu', 'uk-england', 'uk-wales', 'uk-scotland'],
    relatedTopics: ['topic-heatwaves', 'topic-precipitation-floods-landslides', 'topic-wildfires-smoke', 'topic-drought-water-stress'],
    scientificReferences: [
      'WHO (2022). Mental Health and Climate Change: Policy Brief. Geneva: World Health Organization.',
      'Liu J, Varghese BM, Hansen A, et al. Environ Int 2021;153:106533. (DOI: 10.1016/j.envint.2021.106533, PMID: 33799230)',
      'Waite TD, et al. BMC Public Health 2017;17:129. (DOI: 10.1186/s12889-016-4000-2, PMID: 28129752)'
    ],
    structuredReferences: [
      {
        citation: 'Liu J, Varghese BM, Hansen A, et al. (2021). Is there an association between hot weather and poor mental health outcomes? A systematic review and meta-analysis. Environment International, 153, 106533.',
        doi: '10.1016/j.envint.2021.106533',
        pmid: '33799230',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33799230'
      }
    ],
    studyLimitations:
      'Ruh sağlığı damgalanması (stigma) ve hizmet erişim farklılıkları nedeniyle kayıtlı tanı verileri gerçek toplumsal yükü özellikle kırsal bölgelerde eksik yansıtır.',
    officialGuidelineThreshold: 'DSÖ (2022): İklim eylem planlarına ruh sağlığı ve psikotrop ilaç sıcak uyarılarının entegrasyonu.',
    measurementMethod: 'Klinik Acil Kayıtları, Nüfus Ruh Sağlığı Anketleri ve Afet Kohort Çalışmaları'
  },
  {
    id: 'topic-occupational-heat-diseases',
    category: 'disease_epidemiology',
    title: 'Mesleki Hastalıklar ve Çevresel-İşyeri Maruziyet Yükü',
    titleEn: 'Occupational Diseases and Workplace Environmental Burden',
    definition:
      'İş ortamında solunan tozlar (kömür, silika, asbest, inşaat tozu), ağır metal dumanları (Mn, Ni, Pb, Cd, Cr), tarımsal pestisitler ve aşırı işyeri ısısı (WBGT) sonucu gelişen mesleki solunum, vasküler, renal, nörolojik ve onkolojik hastalıklardır.',
    biologicalMechanism:
      'Kömür ve kristal silika tozları alveoler makrofaj ölümü ve progresif akciğer fibrozisi (pnömokonyoz, silikozis) oluşturur. Prof. Dr. Vugar Ali Türksoy’un mesleki biyomonitörizasyon çalışmaları (JOSE 2026, ACMJ 2021, JHSM 2021); korumasız inşaat işçilerinde 11 idrar ağır metalinin yükseldiğini ve spirometrinin bozulduğunu, nikel işçilerinde VCAM-1/TNF-α’nın, kaynakçılarda ise kan manganeziyle paralel Pentraxin-3’ün arttığını kanıtlamıştır.',
    exposurePathway:
      'İşyerinde inhalasyon (maden, kaynak, metal kaplama, inşaat, taş ocağı, tekstil), dermal temas (pestisit, krom, çözücüler) ve açık hava/sıcak sanayi ısı yükü.',
    environmentalDeterminants: [
      'İş sağlığı ve güvenliği (İSG) gözetimi, yerel havalandırma ve KKD kullanım düzeyi',
      'Kayıt dışı mevsimlik tarım ve inşaat istihdamı',
      'Kömür madenciliği, ağır metalurji, tersane ve petrokimya sanayi yoğunluğu',
      'Açık havada artan yaz WBGT termal stresi'
    ],
    healthOutcomes: [
      'Kömür işçisi pnömokonyozu, silikozis ve mesleki KOAH/astım',
      'Ağır metal nefrotoksisitesi, nörotoksisitesi (manganezizm) ve subklinik vasküler inflamasyon (PTX3, VCAM-1)',
      'Mesleki sıcak çarpması, ısı nefropatisi ve iş kazası artışı',
      'Mesleki kanserler (akciğer, mezotelyoma, mesane, cilt)'
    ],
    vulnerableGroups: ['İSG kapsamı dışındaki inşaat ve mevsimlik tarım işçileri', 'Maden, kaynak, dökümhane ve metal kaplama çalışanları', 'Sera ve açık hava belediye işçileri'],
    geographicRelevance:
      'Türkiye’de Batı Karadeniz (Zonguldak kömür havzası), Marmara/Ege/İskenderun metalurji-tersane-OSB koridorları ve Çukurova–Ege–Güneydoğu tarım havzaları başlıca odaklardır. Birleşik Krallık’ta HSE (Health and Safety Executive) verileri tarihsel asbest/kömür mirasına bağlı mezotelyoma ve mesleki KOAH’ın özellikle Kuzey İngiltere, İskoçya ve Galler’de yoğunlaştığını göstermektedir.',
    relevantIndicators: ['heavy_metals', 'pm10', 'utci_thermal', 'asthma_copd', 'kidney_disease'],
    indicatorDefinitions: [
      {
        name: 'Mesleki Biyomonitörizasyon (BEI) & İşyeri Sınırları (TLV/WEL)',
        definition: 'İşyeri havası maruziyet limitleri (OEL/WEL) ve çalışan kan/idrar biyolojik maruziyet indeksleri (BEI).',
        unit: 'mg/m³ (hava) · µg/g kreatinin (idrar) · vaka / 100.000 çalışan',
        averagingPeriod: '8 Saatlik Vardiya (TWA) / Vardiya Sonu Biyolojik Örnek',
        guidelineThreshold: 'ILO/ACGIH TLV-TWA & BEI; UK HSE EH40 WEL; TR İSG Yönetmelikleri',
        measurementBasis: 'SGK Meslek Hastalıkları İstatistikleri, UK HSE RIDDOR/THOR, İSG Biyomonitörizasyonu'
      }
    ],
    measurementUnits: ['vaka / 100.000 çalışan', 'µg/g kreatinin', 'mg/m³ (8sa TWA)', '°C WBGT'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Mesleki Hastalıklar', 'ICD-10 J60–J70, T56–T67'),
    relatedRegions: ['karadeniz', 'marmara', 'ege', 'akdeniz', 'guneydogu', 'uk-wales', 'uk-scotland', 'uk-england'],
    relatedTopics: ['topic-nickel-ni', 'topic-chromium-cr', 'topic-thermal-stress-utci-wbgt', 'topic-pesticides'],
    scientificReferences: [
      'Kılıç M, Karasu L, Türksoy VA. Int J Occup Saf Ergon 2026. (DOI: 10.1080/10803548.2026.2696144)',
      'Öztan Ö, Türksoy VA, Deniz S, et al. J Health Sci Med 2021;4(3):312-316. (DOI: 10.32322/jhsm.957953)',
      'Öztan Ö, Türksoy VA, Deniz S, Tutkun E. Anatol Curr Med J 2021;3(4):289-294. (DOI: 10.38053/acmj.959167)',
      'UK Health and Safety Executive (HSE, 2024). Work-related Ill Health and Occupational Disease Statistics in Great Britain.'
    ],
    structuredReferences: [
      {
        citation: 'Kılıç M, Karasu L, Türksoy VA (2026). Impact of occupational safety and health services on urinary heavy-metal burden and respiratory function in construction workers. JOSE.',
        doi: '10.1080/10803548.2026.2696144',
        url: 'https://doi.org/10.1080/10803548.2026.2696144'
      },
      {
        citation: 'Öztan Ö, Türksoy VA, et al. (2021). The association between PTX3 and serum manganese levels of welders in comparison with controls. JHSM, 4(3), 312-316.',
        doi: '10.32322/jhsm.957953',
        url: 'https://doi.org/10.32322/jhsm.957953'
      }
    ],
    studyLimitations:
      'Kayıt dışı istihdam ve meslek hastalığı tanı bildirimindeki eksiklikler nedeniyle resmî tazminat kayıtları gerçek mesleki hastalık insidansını büyük ölçüde düşük tahmin eder ("healthy worker effect" yanlılığı dahil).',
    officialGuidelineThreshold: 'ILO/ACGIH BEI, UK HSE EH40 WEL ve ISO 7243 WBGT işyeri sınırları.',
    measurementMethod: 'Periyodik İSG Biyomonitörizasyonu (ICP-MS), Spirometri, SGK / UK HSE THOR Kayıtları'
  },
  {
    id: 'topic-heat-morbidity-mortality',
    category: 'disease_epidemiology',
    title: 'Sıcağa Bağlı Morbidite ve Aşırı Mortalite Epidemiyolojisi',
    titleEn: 'Heat-Related Morbidity and Excess Mortality Epidemiology',
    definition:
      'Aşırı sıcak günler ve sıcak hava dalgaları sırasında doğrudan ısı sendromlarından (ICD-10 T67, X30) ve çok daha geniş ölçekte kardiyovasküler, solunum, renal ve nörolojik dekompansasyondan kaynaklanan aşırı acil başvuruları, hastane yatışları ve ölümlerin nicel epidemiyolojisidir.',
    biologicalMechanism:
      'Çekirdek sıcaklığı >40°C’ye ulaştığında hücresel protein denatürasyonu, bağırsak bariyer yıkımı (endotoksemi), yaygın damar içi pıhtılaşma (DIC) ve çoklu organ yetmezliği (sıcak çarpması) gelişir. Ancak sıcağa bağlı ölümlerin >%80’i klasik sıcak çarpmasından değil, halihazırda kırılgan olan kardiyovasküler, renal ve pulmoner sistemlerin termal stres altında çökmesinden kaynaklanır.',
    exposurePathway:
      'Kentsel ısı adalarında ardışık gündüz aşırı sıcak + tropikal gece maruziyeti, soğutmasız konutlar ve açık hava ağır iş yükü.',
    environmentalDeterminants: [
      'Yerel iklim adaptasyon eşiği (MMT) üzerindeki sıcaklık aşımının büyüklüğü ve süresi',
      'Sezonun erken dönemindeki (Mayıs–Haziran) ani sıcak dalgaları (aklimatizasyon eksikliği)',
      'Kentsel yeşil alan, su yüzeyi ve klima/serinleme merkezi erişimi',
      'Eşzamanlı troposferik ozon (O3) ve yangın dumanı PM2.5 pikleri'
    ],
    healthOutcomes: [
      'Doğrudan ısı sendromları: ısı krampları, ısı senkobu, ısı bitkinliği, sıcak çarpması',
      'Tüm-nedenli ve kardiyorespiratuar aşırı mortalite (lag 0–3 gün)',
      'Akut böbrek hasarı, dehidrasyon ve psikiyatrik acil yatışlar',
      'Erken doğum (preterm birth) ve ölü doğum riskinde artış'
    ],
    vulnerableGroups: ['75 yaş üstü yalnız yaşayan bireyler', 'Kalp, böbrek, diyabet, demans ve KOAH hastaları', 'Açık hava işçileri, bebekler ve gebeler'],
    geographicRelevance:
      'Türkiye’de Akdeniz, Güneydoğu, Ege ve İstanbul metropolü en yüksek yaz aşırı mortalite riskini taşır. Birleşik Krallık’ta UKHSA her yaz sıcak dalgası dönemleri için gerçek zamanlı aşırı mortalite izleme raporu yayımlamakta (2022’de İngiltere’de 2.985, 2023’te 2.295 sıcağa bağlı ölüm kestirimi) ve bunu Heat-Health Alerting sistemiyle yönetmektedir.',
    relevantIndicators: ['heatwave_index', 'extreme_heat', 'utci_thermal', 'cardio_disease', 'kidney_disease'],
    indicatorDefinitions: [
      {
        name: 'Sıcağa Atfedilen Aşırı Mortalite & Atfedilebilir Fraksiyon (AF%)',
        definition: 'Gözlenen günlük ölümler ile sıcaklık-mortalite DLNM modelinden beklenen bazal ölümler arasındaki fark.',
        unit: 'aşırı ölüm sayısı · ölüm / 100.000 · % AF',
        averagingPeriod: 'Olay Bazlı (Sıcak Dalgası) / Yaz Sezonu (Haz–Eyl)',
        guidelineThreshold: 'UKHSA Heat-Health Alert (Sarı / Turuncu / Kırmızı) & WHO-Europe HHAP',
        measurementBasis: 'DLNM Zaman Serisi Modelleri, UKHSA/ONS, TÜİK Günlük Ölüm Serileri'
      }
    ],
    measurementUnits: ['aşırı ölüm sayısı', 'ölüm / 100.000', '% AF', 'yatış / 100.000'],
    epidemiologicalMetricDistinction: makeEpiDistinction('Sıcağa Bağlı Morbidite & Mortalite', 'ICD-10 T67, X30 + Tüm-Nedenli Aşım'),
    relatedRegions: ['akdeniz', 'guneydogu', 'ege', 'marmara', 'uk-england'],
    relatedTopics: ['topic-heatwaves', 'topic-thermal-stress-utci-wbgt', 'topic-ischemic-heart-disease', 'topic-chronic-kidney-disease'],
    scientificReferences: [
      'Romanello M, et al. The Lancet 2024;404(10465):1872-1924. (DOI: 10.1016/S0140-6736(24)01822-1, PMID: 39490333)',
      'Ballester J, Quijal-Zamorano M, Méndez Turrubiates RF, et al. Nature Medicine 2023;29(7):1857-1864. (DOI: 10.1038/s41591-023-02419-z, PMID: 37429922)',
      'UKHSA Heat Mortality Monitoring Reports (2023/2024).'
    ],
    structuredReferences: [
      {
        citation: 'Ballester J, et al. (2023). Heat-related mortality in Europe during the summer of 2022. Nature Medicine, 29(7), 1857-1864.',
        doi: '10.1038/s41591-023-02419-z',
        pmid: '37429922',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37429922'
      }
    ],
    studyLimitations:
      'Doğrudan ICD-10 T67/X30 kodlu ölümler buzdağının yalnızca görünen kısmıdır; istatistiksel aşırı mortalite kestirimleri ise "harvesting" (ölümün birkaç gün öne çekilmesi) etkisini ayrıştırmak için 14–21 günlük gecikme penceresiyle modellenmelidir.',
    officialGuidelineThreshold: 'DSÖ Avrupa Isı-Sağlık Eylem Planı (HHAP) ve UKHSA 4 kademeli uyarı eşikleri.',
    measurementMethod: 'DLNM Aşırı Mortalite Modellemesi, Acil Servis Sendromik Sürveyansı (UKHSA/Sağlık Bakanlığı)'
  }
];
