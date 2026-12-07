import { KnowledgeTopic } from '../../types';

export const CLIMATE_KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'topic-temperature-extremes',
    category: 'climate',
    title: 'Ortalama, Maksimum ve Minimum Sıcaklık Dinamikleri',
    titleEn: 'Mean, Maximum and Minimum Temperature Dynamics',
    definition:
      'Yeryüzünden 2 metre yükseklikte ölçülen günlük ortalama (Tmean), gündüz tepe maksimum (Tmax) ve gece taban minimum (Tmin) hava sıcaklıklarının mevsimsel ve uzun dönemli dağılımlarıdır. Sıcaklık-mortalite ilişkisi tipik olarak U- veya J-şekilli doğrusal olmayan bir eğri izler ve yerel popülasyonun minimum mortalite sıcaklığından (MMT) her iki yöne sapma sağlık riskini artırır.',
    biologicalMechanism:
      'Tmax artışı cilt vazodilatasyonu, kardiyak debi artışı ve terleme yoluyla kardiyovasküler ve renal yükü büyütürken, Tmin yüksekliği gece termal toparlanmasını (nocturnal recovery) bozar. Düşük Tmin/Tmean ise sempatik vazokonstriksiyon, kan basıncı artışı ve trombotik eğilim yaratır. Diyabetik otonom nöropatide terleme yanıtı bozulduğu için termal dengesizlik hızlanır.',
    exposurePathway:
      'Açık ve kapalı ortam termal radyasyonu, konvektif hava sıcaklığı, kentsel yüzey ısı depolaması ve yetersiz yalıtımlı konut içi mikro-iklim maruziyeti.',
    environmentalDeterminants: [
      'Enlem, rakım ve denizellik-karasallık gradyanı (diyurnal sıcaklık genliği)',
      'Kentsel ısı adası (UHI) yoğunluğu ve geçirimsiz yüzey oranı',
      'Konut yapı kalitesi, pencere gölgeleme ve ısıtma/soğutma altyapısı',
      'Bölgesel sinoptik basınç sistemleri ve ısınma trendleri (ERA5-Land anomali serileri)'
    ],
    healthOutcomes: [
      'Kardiyovasküler mortalite ve akut koroner sendrom',
      'Solunum sistemi alevlenmeleri (KOAH, astım)',
      'Dehidrasyon ve akut böbrek hasarı (AKI)',
      'Diyabetik glisemik regülasyon bozukluğu ve acil başvurular',
      'Uyku bölünmesi ve sıcaklığa bağlı psikiyatrik alevlenmeler'
    ],
    vulnerableGroups: [
      '65 yaş ve üzeri bireyler ve yalnız yaşayan yaşlılar',
      'Diyabet, kardiyovasküler ve kronik böbrek hastalığı olanlar',
      'Açık havada çalışan tarım ve inşaat işçileri',
      'Bebekler, küçük çocuklar ve gebeler'
    ],
    geographicRelevance:
      'Türkiye’de Akdeniz ve Güneydoğu Anadolu’da yüksek Tmax/Tmin, Doğu ve İç Anadolu’da aşırı diyurnal fark ve düşük kış Tmin görülür. Birleşik Krallık’ta ılıman okyanusal iklim nedeniyle popülasyonun ısı adaptasyon eşiği daha düşüktür; Londra ve Güneydoğu İngiltere’de 30°C üzerindeki Tmax belirgin aşırı mortalite oluşturur.',
    relevantIndicators: ['avg_temp', 'extreme_heat', 'utci_thermal'],
    indicatorDefinitions: [
      {
        indicatorId: 'avg_temp',
        name: '2m Ortalama Sıcaklık (Tmean)',
        definition: 'Günlük veya yıllık ortalama 2 metre hava sıcaklığı.',
        unit: '°C',
        averagingPeriod: 'Günlük / Aylık / Yıllık Ortalama',
        guidelineThreshold: 'Yerel MMT referansı (genellikle 18–24°C)',
        measurementBasis: 'MGM sinoptik istasyonları, Met Office HadUK-Grid, Copernicus ERA5-Land'
      },
      {
        indicatorId: 'extreme_heat',
        name: 'Aşırı Sıcak Gün Sayısı (Tmax ≥ 35°C)',
        definition: 'Günlük maksimum sıcaklığın 35°C eşiğini aştığı yıllık gün sayısı.',
        unit: 'gün/yıl',
        averagingPeriod: 'Yıllık Kümülatif',
        guidelineThreshold: 'WMO/ETCCDI aşırı sıcaklık indisi (TXx, SU25/35)',
        measurementBasis: 'Günlük maksimum termometre serileri'
      },
      {
        name: 'Gece Minimum Sıcaklığı (Tmin)',
        definition: '24 saatlik dilimde kaydedilen en düşük hava sıcaklığı.',
        unit: '°C',
        averagingPeriod: 'Günlük Minimum',
        guidelineThreshold: 'Tropikal gece eşiği: Tmin ≥ 20°C (ETCCDI TR20)',
        measurementBasis: 'Gece radyasyon soğuması gözlemleri'
      }
    ],
    measurementUnits: ['°C', 'gün/yıl', '°C anomali'],
    relatedRegions: ['akdeniz', 'guneydogu', 'marmara', 'icanadolu', 'doguanadolu', 'uk-england'],
    relatedTopics: ['topic-heatwaves', 'topic-cold-exposure', 'topic-thermal-stress-utci-wbgt'],
    scientificReferences: [
      'Gasparrini A, Guo Y, Hashizume M, et al. Lancet 2015;386(9991):369-375. (DOI: 10.1016/S0140-6736(14)62114-0, PMID: 26003380)',
      'Romanello M, Walawender M, Hsu SC, et al. The Lancet 2024;404(10465):1872-1924. (DOI: 10.1016/S0140-6736(24)01822-1, PMID: 39490333)'
    ],
    structuredReferences: [
      {
        citation: 'Gasparrini A, Guo Y, Hashizume M, et al. (2015). Mortality risk attributable to high and low ambient temperature: a multicountry observational study. The Lancet, 386(9991), 369-375.',
        doi: '10.1016/S0140-6736(14)62114-0',
        pmid: '26003380',
        url: 'https://pubmed.ncbi.nlm.nih.gov/26003380'
      },
      {
        citation: 'Romanello M, et al. (2024). The 2024 report of the Lancet Countdown on health and climate change. The Lancet, 404(10465), 1872-1924.',
        doi: '10.1016/S0140-6736(24)01822-1',
        pmid: '39490333',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39490333'
      }
    ],
    studyLimitations:
      'Sabit meteoroloji istasyonları genellikle havalimanı veya kentsel çeperde konumlandığından, yoğun beton dokulu mahallelerdeki gerçek mikro-klima sıcaklığını ve kapalı mekan maruziyetini düşük tahmin edebilir.',
    officialGuidelineThreshold: 'Yerel 95. persentil (aşırı sıcak) ve 5. persentil (aşırı soğuk) eşikleri; DSÖ kapalı alan konforu ≥ 18°C.',
    measurementMethod: 'MGM Sinoptik İstasyonları, Met Office HadUK-Grid ve Copernicus ERA5-Land (0.1° grid)'
  },
  {
    id: 'topic-heatwaves',
    category: 'climate',
    title: 'Sıcak Hava Dalgaları, Tropikal Geceler ve Termal Sağlık Riski',
    titleEn: 'Heatwaves, Hot Nights and Thermal Health Vulnerability',
    definition:
      'Gündüz maksimum ve/veya gece minimum hava sıcaklıklarının yerel iklimsel eşiklerin (genellikle 95. persentil veya mevsim normallerinin ≥5°C üzeri) ardışık 3 veya daha fazla gün boyunca üzerinde seyretmesi ve gece sıcaklığının 20°C altına düşmediği tropikal gecelerle (hot nights) birleşmesi durumudur.',
    biologicalMechanism:
      'Ortam ısısı cilt sıcaklığını (>35°C) aştığında ısı kaybı yalnızca ter buharlaşmasına bağlı kalır. Kutanöz vazodilatasyon, kalp debisinde belirgin artış, intravasküler volüm kaybı, hemokonsantrasyon (tromboz eğilimi) ve renal perfüzyon azalması gelişir. Tropikal geceler kardiyovasküler ve otonom toparlanmayı engeller; antihipertansifler, diüretikler ve psikotrop ilaçlar ısı regülasyonunu daha da bozar.',
    exposurePathway:
      'Doğrudan dış ortam radyatif/termal maruziyeti, soğutmasız konut içi gece ısı birikimi ve ağır fiziksel efor sırasında endojen metabolik ısı üretimi.',
    environmentalDeterminants: [
      'Kentsel ısı adası (UHI) nedeniyle gece minimum sıcaklıklarının 22–28°C bandında kalması',
      'Yüksek bağıl nemin ter buharlaşmasını engellemesi',
      'Isı kubbesi (heat dome) ve yüksek basınç blokajları',
      'İklimlendirme (klima) ve yeşil gölge alanlarına erişim eşitsizliği'
    ],
    healthOutcomes: [
      'Isı bitkinliği ve klasik/eforlu sıcak çarpması',
      'Akut miyokard enfarktüsü, kalp yetmezliği dekompansasyonu ve iskemik inme',
      'Dehidrasyon, elektrolit bozukluğu ve prerenal akut böbrek hasarı (AKI)',
      'Diyabet hastalarında hipoglisemi/hiperglisemi ve insülin stabilite kaybı',
      'Mesleki ısı stresi, iş kazası artışı ve psikiyatrik acil başvurularında yükselme'
    ],
    vulnerableGroups: [
      '65 yaş ve üzeri bireyler, bakım evi sakinleri',
      'Kardiyovasküler, solunum, diyabet ve böbrek hastaları',
      'Tarım, sera, inşaat ve belediye açık hava işçileri',
      'Psikotrop, diüretik, antikolinerjik ve beta-bloker kullananlar',
      'Düşük gelirli, yalıtımsız üst kat dairelerde yaşayan haneler'
    ],
    geographicRelevance:
      'Türkiye’de Akdeniz (Adana, Antalya, Mersin, Hatay), Güneydoğu Anadolu (Şanlıurfa, Diyarbakır, Gaziantep), Ege kıyıları ve İstanbul kentsel ısı adaları en yüksek risk altındadır. Birleşik Krallık’ta 2022 yılında 40.3°C rekoru ile İngiltere ve Galler’de 2.985 sıcaklığa bağlı aşırı ölüm kaydedilmiştir (UKHSA/ONS).',
    relevantIndicators: ['heatwave_index', 'extreme_heat', 'avg_temp', 'utci_thermal'],
    indicatorDefinitions: [
      {
        indicatorId: 'heatwave_index',
        name: 'Sıcak Hava Dalgası Şiddet İndeksi',
        definition: 'Ardışık ≥3 gün yerel 95. persentil üzeri sıcaklık dalgalarının süre ve şiddet bileşkesi.',
        unit: 'Kategori (1–5)',
        averagingPeriod: 'Olay / Yıllık Sezon',
        guidelineThreshold: 'WMO/WHO Heat-Health Action Plan uyarı eşikleri',
        measurementBasis: 'MGM & UKHSA Heat-Health Alerting System'
      },
      {
        name: 'Tropikal Gece Sayısı (Hot Nights)',
        definition: 'Gece minimum sıcaklığının ≥20°C (Akdeniz şehirlerinde ≥25°C aşırı tropikal gece) olduğu gün sayısı.',
        unit: 'gece/yıl',
        averagingPeriod: 'Yıllık / Yaz Sezonu',
        guidelineThreshold: 'Ardışık ≥3 tropikal gece kardiyovasküler mortaliteyi katlar',
        measurementBasis: 'Günlük Tmin serileri'
      }
    ],
    measurementUnits: ['Kategori (1–5)', 'gün/yıl', 'gece/yıl', '°C'],
    relatedRegions: ['akdeniz', 'guneydogu', 'ege', 'marmara', 'uk-england'],
    relatedTopics: ['topic-temperature-extremes', 'topic-thermal-stress-utci-wbgt', 'topic-heat-morbidity-mortality', 'topic-chronic-kidney-disease'],
    scientificReferences: [
      'Romanello M, et al. The Lancet 2024;404(10465):1872-1924. (DOI: 10.1016/S0140-6736(24)01822-1, PMID: 39490333)',
      'Baccini M, et al. Environ Health Perspect 2023;131(5):057004. (DOI: 10.1289/EHP11892, PMID: 37213890)',
      'WHO-WMO Heatwaves and Health: Guidance on Warning-System Development (WMO-No. 1142).'
    ],
    structuredReferences: [
      {
        citation: 'Romanello M, et al. (2024). The 2024 report of the Lancet Countdown on health and climate change. The Lancet, 404(10465), 1872-1924.',
        doi: '10.1016/S0140-6736(24)01822-1',
        pmid: '39490333',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39490333'
      },
      {
        citation: 'Baccini M, et al. (2023). Universal Thermal Climate Index (UTCI) and excess summer cardiovascular mortality in urban heat islands. Environ Health Perspect, 131(5), 057004.',
        doi: '10.1289/EHP11892',
        pmid: '37213890',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37213890'
      },
      {
        citation: 'UK Health Security Agency (UKHSA) & ONS (2023). Heat mortality monitoring report: England 2022.',
        url: 'https://www.gov.uk/government/publications/heat-mortality-monitoring-reports'
      }
    ],
    studyLimitations:
      'Ölüm belgelerinde sıcak çarpması nadiren birincil neden olarak kodlanır; sıcaklığa atfedilen mortalitenin büyük bölümü kardiyovasküler ve solunum ölümlerindeki istatistiksel aşım (excess mortality) üzerinden kestirilir.',
    officialGuidelineThreshold: 'DSÖ/WMO: Ardışık ≥3 gün 95. persentil üzeri sıcaklık + Tmin ≥20°C; UTCI >32°C Güçlü, >38°C Çok Güçlü Isı Stresi.',
    measurementMethod: 'MGM İstasyonları, UKHSA/Met Office Heat-Health Alert, Copernicus ERA5-Land'
  },
  {
    id: 'topic-cold-exposure',
    category: 'climate',
    title: 'Soğuk Hava Dalgaları ve Aşırı Kış Mortalitesi',
    titleEn: 'Cold Waves and Excess Winter Mortality',
    definition:
      'Ortam sıcaklığının bölgesel kış eşik değerlerinin (genellikle 5. persentil altı) altına ardışık günler boyunca inmesi, rüzgar soğutması (wind chill) ve uzun süreli don olayları nedeniyle oluşan termal stres durumudur.',
    biologicalMechanism:
      'Soğuğa maruziyet sempatik sinir sistemini uyararak periferik vazokonstriksiyon, sistolik/diyastolik kan basıncında ani artış ve kalp yükünde yükselme oluşturur. Hemokonsantrasyon, fibrinojen ve faktör VII artışı koroner ve serebral tromboz riskini yükseltir. Soğuk ve kuru hava solunması bronkokonstriksiyona, mukosiliyer klirens bozulmasına ve solunum yolu viral enfeksiyonlarına duyarlılığa neden olur.',
    exposurePathway:
      'Açık havada soğuk hava/rüzgar maruziyeti ile yetersiz yalıtımlı veya yakıt yoksulluğu (fuel poverty) yaşanan soğuk (<18°C) iç mekanlarda kronik üşüme.',
    environmentalDeterminants: [
      'Yüksek rakım ve Sibirya kökenli karasal soğuk hava kütleleri',
      'Konut enerji verimsizliği, nem, küf ve yakıt yoksulluğu',
      'Kış ısınmasına bağlı katı yakıt/kömür dumanı ile soğuğun sinerjistik etkisi',
      'Kırsal ulaşımın kar ve buzlanma nedeniyle kesintiye uğraması'
    ],
    healthOutcomes: [
      'Akut miyokard enfarktüsü, kalp yetmezliği ve iskemik/hemorajik inme',
      'KOAH ve astım akut alevlenmeleri, pnömoni ve influenza mortalitesi',
      'Aksidental hipotermi, donma hasarları ve düşmeye bağlı kırıklar',
      'Kış depresyonu ve sosyal izolasyona bağlı ruh sağlığı bozulması'
    ],
    vulnerableGroups: [
      'Yakıt yoksulluğu yaşayan yaşlılar ve düşük gelirli haneler',
      'Kardiyovasküler, serebrovasküler ve KOAH hastaları',
      'Evsizler ve kırsal yüksek rakımlı yerleşim sakinleri',
      'Açık havada çalışan inşaat, enerji ve ulaştırma işçileri'
    ],
    geographicRelevance:
      'Türkiye’de Doğu Anadolu (Erzurum, Kars, Ağrı, Ardahan) ve İç Anadolu (Sivas, Yozgat, Kayseri) en sert soğuk dalgalarını yaşar. Birleşik Krallık’ta ise (özellikle İskoçya, Kuzey İngiltere ve Galler) konut yalıtım açıkları nedeniyle aşırı kış ölümleri (Excess Winter Mortality) hâlâ sıcak dalgalarından sayıca daha büyük yıllık mortalite yükü oluşturur.',
    relevantIndicators: ['avg_temp', 'pm10', 'pm25', 'cardio_disease', 'asthma_copd'],
    indicatorDefinitions: [
      {
        name: 'Donlu Gün Sayısı (FD0)',
        definition: 'Günlük minimum sıcaklığın 0°C altına düştüğü yıllık gün sayısı.',
        unit: 'gün/yıl',
        averagingPeriod: 'Yıllık / Kış Sezonu',
        guidelineThreshold: 'ETCCDI FD0 indisi',
        measurementBasis: 'Sinoptik istasyon Tmin gözlemleri'
      },
      {
        name: 'Aşırı Kış Mortalite İndeksi (EWMI)',
        definition: 'Kış aylarındaki (Aralık–Mart) ölümlerin yılın geri kalan aylarına oranla yüzdesel fazlalığı.',
        unit: '%',
        averagingPeriod: 'Mevsimsel (4 Ay vs 8 Ay)',
        guidelineThreshold: 'UK ONS / UKHSA Winter Mortality Surveillance',
        measurementBasis: 'Ulusal ölüm kayıtları (ONS, TÜİK)'
      }
    ],
    measurementUnits: ['°C', 'gün/yıl', '% EWMI', 'ölüm / 100.000'],
    relatedRegions: ['doguanadolu', 'icanadolu', 'karadeniz', 'uk-scotland', 'uk-wales', 'uk-nireland'],
    relatedTopics: ['topic-temperature-extremes', 'topic-ischemic-heart-disease', 'topic-copd-asthma', 'topic-respiratory-infections'],
    scientificReferences: [
      'Gasparrini A, et al. The Lancet 2015;386(9991):369-375. (DOI: 10.1016/S0140-6736(14)62114-0, PMID: 26003380)',
      'WHO Housing and Health Guidelines (2018) — Minimum Indoor Temperature ≥18°C.',
      'UKHSA Adverse Weather and Health Plan (2024).'
    ],
    structuredReferences: [
      {
        citation: 'Gasparrini A, et al. (2015). Mortality risk attributable to high and low ambient temperature. The Lancet, 386(9991), 369-375.',
        doi: '10.1016/S0140-6736(14)62114-0',
        pmid: '26003380',
        url: 'https://pubmed.ncbi.nlm.nih.gov/26003380'
      },
      {
        citation: 'World Health Organization (2018). WHO Housing and Health Guidelines. Geneva: WHO.',
        url: 'https://www.who.int/publications/i/item/9789241550376'
      }
    ],
    studyLimitations:
      'Soğuğa bağlı ölümler 0–21 gün gecikmeli (lagged) seyrettiği ve kış solunum yolu virüsleriyle (influenza, RSV) çakıştığı için saf soğuk etkisi dağıtılmış gecikmeli doğrusal olmayan modellerle (DLNM) ayrıştırılmalıdır.',
    officialGuidelineThreshold: 'DSÖ Konut ve Sağlık Kılavuzu: İç ortam sıcaklığı genel nüfus için ≥18°C, kırılgan gruplar için ≥20°C.',
    measurementMethod: 'MGM / Met Office Gözlemleri, DLNM Gecikmeli Risk Modellemesi, ONS/TÜİK Ölüm Serileri'
  },
  {
    id: 'topic-precipitation-floods-landslides',
    category: 'climate',
    title: 'Aşırı Yağış, Sel, Taşkın ve Heyelanların Sağlık Etkileri',
    titleEn: 'Extreme Precipitation, Flooding and Landslides',
    definition:
      'Kısa sürede yoğunlaşan ekstrem yağışların (Clausius-Clapeyron ısınma ilişkisiyle artan atmosferik nem kapasitesi) dere taşkınlarına, kentsel ani sellere ve suya doymuş dik yamaçlarda heyelanlara yol açmasıdır.',
    biologicalMechanism:
      'Doğrudan fiziksel travma ve boğulmanın ötesinde, sel suları kanalizasyon şebekeleri ve tarımsal atıklarla karışarak içme suyu kaynaklarını enterik patojenlerle (E. coli, Vibrio, Leptospira, Norovirus) kontamine eder. Su basan konutlarda nem ve küf (Aspergillus, Penicillium) üremesi kronik solunum yolu inflamasyonunu tetikler; mülk ve geçim kaybı akut stres ve travma sonrası stres bozukluğu (TSSB) oluşturur.',
    exposurePathway:
      'Doğrudan taşkın/heyelan fiziksel teması, kontamine içme/kullanma suyu yutulması, nemli-küflü konut içi spor inhalasyonu ve sel sonrası vektör üreme alanları.',
    environmentalDeterminants: [
      'Dik kıyı topoğrafyası ve orografik aşırı yağışlar (Doğu ve Batı Karadeniz)',
      'Dere yataklarında plansız yapılaşma ve geçirimsiz kentsel yüzeyler',
      'Ormansızlaşma ve yamaç stabilitesinin bozulması',
      'Atıksu ve yağmursuyu drenaj kapasitesinin yetersizliği'
    ],
    healthOutcomes: [
      'Boğulma, ezilme yaralanmaları ve elektrik çarpması',
      'Su kaynaklı gastroenterit, hepatit A ve leptospiroz salgınları',
      'Ev içi küf maruziyetine bağlı astım alevlenmesi ve alerjik rinit',
      'TSSB, depresyon, anksiyete ve kronik hastalık tedavi kesintileri'
    ],
    vulnerableGroups: [
      'Dere yatakları ve heyelan bölgelerinde yaşayan yerleşimler',
      'Hareket kısıtlılığı olan yaşlılar ve engelliler',
      'Diyaliz veya sürekli oksijen/ilaç tedavisi gerektiren kronik hastalar',
      'Arama-kurtarma ve temizlik personeli'
    ],
    geographicRelevance:
      'Türkiye’de Karadeniz Bölgesi (Kastamonu, Sinop, Bartın, Rize, Artvin, Trabzon, Ordu) ani sel ve heyelan açısından en kritik coğrafyadır. Birleşik Krallık’ta ise Galler, Kuzeybatı İngiltere, Yorkshire ve İskoçya nehir havzalarında kış taşkınları tekrarlayan halk sağlığı ve ruh sağlığı yükü yaratmaktadır.',
    relevantIndicators: ['precipitation', 'water_quality', 'gi_disease', 'env_vulnerability'],
    indicatorDefinitions: [
      {
        indicatorId: 'precipitation',
        name: 'Yıllık ve Ekstrem Yağış (Rx1day / R99p)',
        definition: 'Yıllık toplam yağış (mm/yıl) ve 24 saatlik maksimum yağış şiddeti (Rx1day, mm/24sa).',
        unit: 'mm / yıl · mm / 24sa',
        averagingPeriod: '24 Saatlik Ekstrem / Yıllık Kümülatif',
        guidelineThreshold: 'MGM Kırmızı Uyarı: >100 mm / 24 saat',
        measurementBasis: 'Plüviyograf istasyonları ve radar yağış kestirimi'
      }
    ],
    measurementUnits: ['mm/yıl', 'mm/24sa', 'olay/yıl', 'vaka / 100.000'],
    relatedRegions: ['karadeniz', 'marmara', 'akdeniz', 'uk-wales', 'uk-scotland', 'uk-england'],
    relatedTopics: ['topic-water-microbiology', 'topic-mental-health-environment', 'topic-infectious-food-waterborne'],
    scientificReferences: [
      'IPCC AR6 Working Group II (2022): Chapter 7 — Health, Wellbeing and the Changing Structure of Communities.',
      'WHO Regional Office for Europe (2021): Floods — Technical Guidance for Public Health Preparedness.',
      'UKHSA English National Study of Flooding and Health (Waite TD, et al. BMC Public Health 2017;17:129, DOI: 10.1186/s12889-016-4000-2, PMID: 28129752).'
    ],
    structuredReferences: [
      {
        citation: 'Waite TD, Chaintarli K, Beck CR, et al. (2017). The English national cohort study of flooding and health: cross-sectional analysis of mental health outcomes at year one. BMC Public Health, 17, 129.',
        doi: '10.1186/s12889-016-4000-2',
        pmid: '28129752',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28129752'
      },
      {
        citation: 'IPCC (2022). Climate Change 2022: Impacts, Adaptation and Vulnerability (AR6 WGII), Chapter 7.',
        url: 'https://www.ipcc.ch/report/ar6/wg2/'
      }
    ],
    studyLimitations:
      'Sel sonrası gecikmeli ruh sağlığı morbiditesi ve ev içi küfe bağlı solunum etkileri genellikle kısa dönemli acil afet raporlarında eksik kayda geçer.',
    officialGuidelineThreshold: 'MGM >100 mm/24sa kırmızı alarm; içme suyunda sel sonrası E. coli 0 CFU/100 mL zorunluluğu.',
    measurementMethod: 'MGM Radar & Yağış İstasyonları, AFAD Afet Arşivi, Environment Agency UK Flood Risk Maps'
  },
  {
    id: 'topic-drought-water-stress',
    category: 'climate',
    title: 'Kuraklık (SPI & SPEI), Su Güvenliği ve Gıda Güvenliği',
    titleEn: 'Drought (SPI & SPEI), Water Security and Food Security',
    definition:
      'Yağış yetersizliği (SPI) ile sıcaklık kaynaklı potansiyel evapotranspirasyon artışının (SPEI) birleşerek toprak nemini, yüzey barajlarını, yeraltı akiferlerini ve tarımsal üretimi kritik düzeyde daraltmasıdır.',
    biologicalMechanism:
      'Azalan su hacmi akiferlerde ve rezervuarlarda çözünmüş arsenik, nitrat, tuzluluk ve siyanotoksinleri konsantre eder; hijyen erişiminin azalması enterik enfeksiyonları artırır. Kuraklaşan topraklardan yükselen toz fırtınaları PM10/PM2.5 solunum yükünü yükseltir. Tarımsal rekolte düşüşü gıda fiyatlarını artırarak mikro-besin eksikliği, diyet kalitesi bozulması ve çiftçilerde kronik psikolojik stres yaratır.',
    exposurePathway:
      'Konsantre yeraltı/içme suyu tüketimi, tarımsal kuraklık kaynaklı gıda erişim daralması ve kurak yüzey toz inhalasyonu.',
    environmentalDeterminants: [
      'Ardışık kurak dönemler (SPI-12 ve SPEI-12 < -1.5)',
      'Aşırı yeraltı suyu çekimi, akifer çökmesi ve obruk oluşumu',
      'Artan buharlaşma nedeniyle baraj ve sulama rezervuarı kaybı',
      'Gıda tedarik zinciri şokları ve tarımsal gelir kaybı'
    ],
    healthOutcomes: [
      'Su kaynaklı enfeksiyonlar ve kontaminant konsantrasyonuna bağlı nefrotoksisite',
      'Gıda güvensizliği, taze sebze-meyve tüketiminde azalma ve beslenme kırılganlığı',
      'Toz fırtınalarına bağlı astım, KOAH ve kardiyopulmoner başvurular',
      'Kırsal topluluklarda kronik stres, depresyon ve anksiyete artışı'
    ],
    vulnerableGroups: [
      'Kırsal tarım ve hayvancılıkla geçinen aileler',
      'Arıtmasız yerel kuyu suyu kullanan köyler',
      'Düşük gelirli gıda güvensizliği altındaki haneler ve çocuklar'
    ],
    geographicRelevance:
      'Türkiye’de İç Anadolu (Konya Kapalı Havzası, Tuz Gölü, Ankara, Yozgat), Güneydoğu Anadolu (Şanlıurfa, Mardin) ve Ege/Akdeniz tarım havzaları şiddetli hidrolojik kuraklık altındadır. Birleşik Krallık’ta Güney ve Doğu İngiltere’de (Thames, Anglian havzaları) yaz kuraklıkları su güvenliği baskısı oluşturmaktadır.',
    relevantIndicators: ['drought_spi', 'water_quality', 'precipitation', 'nutrition_vulnerability'],
    indicatorDefinitions: [
      {
        indicatorId: 'drought_spi',
        name: 'Standartlaştırılmış Yağış İndeksi (SPI)',
        definition: 'Belirli zaman penceresinde (3, 6, 12 ay) yağışın tarihsel dağılımdan standart sapma cinsinden uzaklığı.',
        unit: 'z-skoru (boyutsuz)',
        averagingPeriod: '3 / 6 / 12 Aylık Kümülatif',
        guidelineThreshold: '≤ -1.0 Orta, ≤ -1.5 Şiddetli, ≤ -2.0 Olağanüstü Kuraklık (WMO)',
        measurementBasis: 'MGM & Copernicus European Drought Observatory'
      },
      {
        name: 'Standartlaştırılmış Yağış-Evapotranspirasyon İndeksi (SPEI)',
        definition: 'Yağış ile sıcaklığa bağlı potansiyel buharlaşma (PET) farkını birleştiren iklimsel su dengesi indisi.',
        unit: 'z-skoru (boyutsuz)',
        averagingPeriod: '3 / 6 / 12 Aylık Kümülatif',
        guidelineThreshold: '≤ -1.5 Şiddetli Termal-Hidrolojik Kuraklık',
        measurementBasis: 'ERA5-Land sıcaklık ve yağış reanalizi'
      }
    ],
    measurementUnits: ['SPI z-skoru', 'SPEI z-skoru', 'WQI (0–100)', '% baraj doluluğu'],
    relatedRegions: ['icanadolu', 'guneydogu', 'ege', 'akdeniz', 'uk-england'],
    relatedTopics: ['topic-food-insecurity-affordability', 'topic-groundwater-runoff', 'topic-arsenic-as'],
    scientificReferences: [
      'WMO (2012). Standardized Precipitation Index User Guide (WMO-No. 1090).',
      'Vicente-Serrano SM, Beguería S, López-Moreno JI. J Climate 2010;23:1696-1718. (DOI: 10.1175/2009JCLI2909.1)',
      'Romanello M, et al. The Lancet 2024;404(10465):1872-1924. (DOI: 10.1016/S0140-6736(24)01822-1, PMID: 39490333)'
    ],
    structuredReferences: [
      {
        citation: 'Vicente-Serrano SM, Beguería S, López-Moreno JI (2010). A multiscalar drought index sensitive to global warming: The Standardized Precipitation Evapotranspiration Index (SPEI). Journal of Climate, 23, 1696-1718.',
        doi: '10.1175/2009JCLI2909.1',
        url: 'https://doi.org/10.1175/2009JCLI2909.1'
      },
      {
        citation: 'World Meteorological Organization (2012). Standardized Precipitation Index User Guide (WMO-No. 1090).',
        url: 'https://library.wmo.int/records/item/39629-standardized-precipitation-index-user-guide'
      }
    ],
    studyLimitations:
      'SPI yalnızca yağışı hesaba katar, artan sıcaklık kaynaklı buharlaşmayı yakalamaz; bu nedenle ısınan Akdeniz ikliminde SPEI ile birlikte yorumlanması zorunludur. Kuraklığın dolaylı beslenme ve ruh sağlığı etkileri gecikmeli ortaya çıkar.',
    officialGuidelineThreshold: 'WMO SPI/SPEI: -1.0 ila -1.49 Orta, -1.5 ila -1.99 Şiddetli, ≤ -2.0 Aşırı Kuraklık.',
    measurementMethod: 'MGM SPI/SPEI Analizleri, DSİ Akifer Seviye Gözlemleri, Copernicus EDO'
  },
  {
    id: 'topic-wildfires-smoke',
    category: 'climate',
    title: 'Orman Yangınları ve Yangın Dumanı Sağlık Etkileri',
    titleEn: 'Wildfires and Wildfire Smoke Exposure',
    definition:
      'Yüksek sıcaklık, düşük nem, kuraklık ve kuvvetli rüzgar koşullarında büyüyen orman ve kırsal yangınların ürettiği yüksek toksisiteli ince partikül (PM2.5), karbon monoksit, polisiklik aromatik hidrokarbon (PAH) ve uçucu organik bileşik (VOC) bulutlarının bölgesel ve sınır ötesi sağlık etkileridir.',
    biologicalMechanism:
      'Orman yangını kaynaklı PM2.5, kentsel trafik partiküllerine kıyasla daha yüksek oksidatif potansiyel, polar organik bileşikler ve serbest radikal içeriğine sahiptir. Alveoler makrofaj aktivasyonu, akut havayolu epiteli hasarı, sistemik inflamasyon (IL-6, CRP), endotel disfonksiyonu ve protrombotik yanıt üzerinden solunum ve kardiyovasküler acil olayları hızla tetikler.',
    exposurePathway:
      'Açık hava ve yetersiz filtreli iç mekan duman inhalasyonu; yangın söndürme ekiplerinde yoğun termal ve toksik gaz maruziyeti; yanmış kül akışıyla yüzey suyu kontaminasyonu.',
    environmentalDeterminants: [
      'Akdeniz tipi kuru yaz iklimi ve Fire Weather Index (FWI) artışı',
      'Orman-kent arayüzü (WUI) yerleşim genişlemesi',
      'Kuvvetli rüzgarlarla yüzlerce kilometre taşınan duman bulutları',
      'Yangın sonrası kül ve ağır metal akışıyla baraj/dere su kalitesinin bozulması'
    ],
    healthOutcomes: [
      'Akut astım ve KOAH alevlenmeleri, acil servis ve hastane yatışları',
      'Akut miyokard enfarktüsü, aritmi ve kardiyovasküler mortalite artışı',
      'Göz ve üst solunum yolu irritasyonu, akut bronşit',
      'Gebelerde erken doğum ve düşük doğum ağırlığı riski',
      'Tahliye ve ekolojik kayba bağlı akut anksiyete ve TSSB'
    ],
    vulnerableGroups: [
      'Astım, KOAH ve koroner arter hastaları',
      'Orman yangını söndürme işçileri ve gönüllüler',
      'Çocuklar, gebeler ve yaşlılar',
      'Yangın-kent arayüzünde yaşayan kırsal ve turizm yerleşimleri'
    ],
    geographicRelevance:
      'Türkiye’de Akdeniz (Antalya, Muğla, Mersin, Adana, Hatay) ve Ege (İzmir, Aydın, Çanakkale) bölgeleri 2021 ve sonrası mega-yangın dönemlerinde yüksek duman PM2.5 pikleri yaşamıştır. Birleşik Krallık’ta ise yaz kurak dönemlerinde moorland (funda/turbalık) yangınları Kuzey İngiltere, İskoçya ve Galler’de yerel PM2.5 krizleri oluşturmaktadır.',
    relevantIndicators: ['pm25', 'pm10', 'air_quality_aqi', 'extreme_heat', 'drought_spi'],
    indicatorDefinitions: [
      {
        name: 'Yangın Hava İndeksi (Canadian FWI)',
        definition: 'Sıcaklık, bağıl nem, rüzgar ve yağışa dayalı orman yangını yayılım potansiyeli indisi.',
        unit: 'FWI Skoru (0–100+)',
        averagingPeriod: 'Günlük',
        guidelineThreshold: 'EFFIS: >38 Çok Yüksek, >50 Ekstrem Yangın Tehlikesi',
        measurementBasis: 'Copernicus EFFIS & MGM Yangın Meteorolojisi'
      },
      {
        indicatorId: 'pm25',
        name: 'Yangın Dumanı PM2.5 (24 Saatlik)',
        definition: 'Biyokütle yanması kaynaklı 24 saatlik ortalama ince partikül konsantrasyonu.',
        unit: 'µg/m³',
        averagingPeriod: '24 Saatlik Ortalama',
        guidelineThreshold: 'DSÖ 2021 24-saatlik kılavuz: 15 µg/m³ (duman olaylarında >150 µg/m³ aşılabilir)',
        measurementBasis: 'Yer istasyonları + MODIS/VIIRS uydu aerosol optik derinliği (AOD)'
      }
    ],
    measurementUnits: ['µg/m³ (24sa)', 'FWI skoru', 'ha yanmış alan'],
    relatedRegions: ['akdeniz', 'ege', 'marmara', 'uk-scotland', 'uk-wales'],
    relatedTopics: ['topic-pm25', 'topic-household-biomass-wildfire', 'topic-copd-asthma', 'topic-mental-health-environment'],
    scientificReferences: [
      'Xu R, Yu P, Abramson MJ, et al. N Engl J Med 2020;383(22):2173-2181. (DOI: 10.1056/NEJMsr2028985, PMID: 33034960)',
      'Romanello M, et al. The Lancet 2024;404(10465):1872-1924. (DOI: 10.1016/S0140-6736(24)01822-1, PMID: 39490333)'
    ],
    structuredReferences: [
      {
        citation: 'Xu R, Yu P, Abramson MJ, et al. (2020). Wildfires, Global Climate Change, and Human Health. New England Journal of Medicine, 383(22), 2173-2181.',
        doi: '10.1056/NEJMsr2028985',
        pmid: '33034960',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33034960'
      }
    ],
    studyLimitations:
      'Kentsel hava kalitesi istasyonları yangın dumanı PM2.5’ini arka plan kentsel PM2.5’ten kimyasal olarak (levoglukozan, potasyum) ayrıştırmadığından uydu duman maskeleriyle (HMS/CAMS) birleştirilmesi gerekir.',
    officialGuidelineThreshold: 'DSÖ 24 saatlik PM2.5: 15 µg/m³; yangın dumanı dönemlerinde HEPA filtrasyon ve N95/FFP2 koruma önerilir.',
    measurementMethod: 'Copernicus EFFIS/CAMS, MODIS/VIIRS Uydu AOD ve UHKİA / AURN İstasyonları'
  },
  {
    id: 'topic-thermal-stress-utci-wbgt',
    category: 'climate',
    title: 'Termal Stres İndeksleri (UTCI & WBGT) ve Mesleki Isı Yükü',
    titleEn: 'Thermal Stress Indices (UTCI & WBGT) and Occupational Heat Stress',
    definition:
      'İnsan vücudunun ısı dengesini yalnızca hava sıcaklığına değil; bağıl nem, güneş radyasyonu ve rüzgar hızına göre birlikte modelleyen Evrensel Termal İklim İndeksi (UTCI) ve Islak Hazne Küre Sıcaklığı (WBGT) metrikleridir.',
    biologicalMechanism:
      'Yüksek WBGT (>28–30°C) veya UTCI (>38°C) altında ter buharlaşması sınırlanır; metabolik ısı üretiminin yüksek olduğu tarım, inşaat ve dökümhane işlerinde çekirdek vücut sıcaklığı >38.5°C üzerine tırmanır. Tekrarlayan subklinik dehidrasyon, hiperürisemi, rabdomiyoliz ve renal tübüler iskemi kronik interstisyel nefropatiye (sıcak stresine bağlı KBH) ilerleyebilir.',
    exposurePathway:
      'Açık güneş altında (radyatif yük), nemli kıyı ovalarında, seralarda ve sıcak endüstriyel iç mekanlarda fiziksel eforla birleşen çevresel termal maruziyet.',
    environmentalDeterminants: [
      'Hava sıcaklığı, bağıl nem, ortalama ışınım sıcaklığı (MRT) ve rüzgar hızı',
      'Fiziksel iş yükü şiddeti (hafif, orta, ağır metabolik hız - Watt)',
      'Koruyucu iş kıyafetlerinin buhar geçirgenlik direnci',
      'Gölge dinlenme alanı, soğuk içme suyu ve çalışma/dinlenme döngüsü eksikliği'
    ],
    healthOutcomes: [
      'Mesleki ısı bitkinliği, ısı krampları ve ölümcül eforlu sıcak çarpması',
      'Akut böbrek hasarı (AKI) ve ısı stresine bağlı kronik böbrek hastalığı',
      'Kardiyovasküler zorlanma, aritmi ve ortostatik senkop',
      'Bilişsel performans düşüşü ve iş kazalarında belirgin artış'
    ],
    vulnerableGroups: [
      'Mevsimlik tarım ve sera işçileri (özellikle Çukurova, Ege, Güneydoğu)',
      'İnşaat, yol yapımı, liman ve metal/döküm sanayi işçileri',
      'Diyabet, hipertansiyon veya böbrek hastalığı bulunan çalışanlar'
    ],
    geographicRelevance:
      'Akdeniz (Adana, Mersin, Antalya, Hatay) ve Güneydoğu Anadolu (Şanlıurfa, Diyarbakır) yaz aylarında ISO 7243 WBGT çalışma sınırlarını sıkça aşar; Marmara sanayi tesisleri ve kentsel inşaat alanları yüksek UTCI baskısı yaşar. Birleşik Krallık’ta ise ısıya alışık olmayan işgücü ve kapalı mekan/sera çalışanları sıcak dalgalarında yüksek risk taşır.',
    relevantIndicators: ['utci_thermal', 'humidity', 'extreme_heat', 'heatwave_index'],
    indicatorDefinitions: [
      {
        indicatorId: 'utci_thermal',
        name: 'Evrensel Termal İklim İndeksi (UTCI)',
        definition: 'Fiala çok-düğümlü insan termoregülasyon modeline dayalı eşdeğer sıcaklık.',
        unit: '°C',
        averagingPeriod: 'Saatlik / Günlük Maksimum',
        guidelineThreshold: '+9..+26°C Termal Stres Yok; >+32°C Güçlü; >+38°C Çok Güçlü; >+46°C Aşırı Isı Stresi',
        measurementBasis: 'ECMWF ERA5-HEAT (0.25° grid)'
      },
      {
        name: 'Islak Hazne Küre Sıcaklığı (WBGT)',
        definition: 'Doğal ıslak termometre, siyah küre (radyasyon) ve kuru termometrenin ağırlıklı toplamı (ISO 7243).',
        unit: '°C',
        averagingPeriod: 'Saatlik İş Vardiyası Ortalaması',
        guidelineThreshold: 'ISO 7243: Ağır işte >25–28°C (iklime alışık olmayan/olan) dinlenme zorunluluğu',
        measurementBasis: 'İşyeri WBGT ölçüm cihazı veya meteorolojik kestirim'
      }
    ],
    measurementUnits: ['°C UTCI', '°C WBGT', '% bağıl nem', 'm/s rüzgar'],
    relatedRegions: ['akdeniz', 'guneydogu', 'ege', 'marmara', 'uk-england'],
    relatedTopics: ['topic-heatwaves', 'topic-chronic-kidney-disease', 'topic-occupational-heat-diseases'],
    scientificReferences: [
      'ISO 7243:2017 Ergonomics of the thermal environment — Assessment of heat stress using the WBGT index.',
      'Di Napoli C, Pappenberger F, Cloke HL. Int J Biometeorol 2018;62:1155-1165. (DOI: 10.1007/s00484-018-1518-2, PMID: 29546489)',
      'Glaser J, Lemery J, Rajagopalan B, et al. Clin J Am Soc Nephrol 2016;11(8):1472-1483. (DOI: 10.2215/CJN.13841215, PMID: 27151892)'
    ],
    structuredReferences: [
      {
        citation: 'Di Napoli C, Pappenberger F, Cloke HL (2018). Assessing heat-related health risk in Europe via the Universal Thermal Climate Index (UTCI). Int J Biometeorol, 62, 1155-1165.',
        doi: '10.1007/s00484-018-1518-2',
        pmid: '29546489',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29546489'
      },
      {
        citation: 'Glaser J, Lemery J, Rajagopalan B, et al. (2016). Climate Change and the Emergent Epidemic of CKD from Heat Stress in Rural Communities. Clin J Am Soc Nephrol, 11(8), 1472-1483.',
        doi: '10.2215/CJN.13841215',
        pmid: '27151892',
        url: 'https://pubmed.ncbi.nlm.nih.gov/27151892'
      }
    ],
    studyLimitations:
      'Grid tabanlı ERA5-HEAT UTCI verileri açık alan referans kıyafeti (yürüyüş hızı) varsayar; kapalı sera içi, ağır iş ekipmanı ve bireysel hidrasyon farklarını doğrudan ölçemez.',
    officialGuidelineThreshold: 'UTCI >32°C Güçlü / >38°C Çok Güçlü Isı Stresi; ISO 7243 WBGT ağır iş eşiği 25–28°C.',
    measurementMethod: 'Copernicus ERA5-HEAT Reanalizi ve ISO 7243 Saha WBGT Sensörleri'
  },
  {
    id: 'topic-climate-infectious-diseases',
    category: 'climate',
    title: 'İklime Duyarlı Bulaşıcı Hastalıklar ve Vektör Ekolojisi',
    titleEn: 'Climate-Sensitive Infectious Diseases and Vector Ecology',
    definition:
      'Sıcaklık artışı, yağış rejimi değişiklikleri, sulama altyapısı ve taşkınların; sivrisinek, kene, tatarcık (Phlebotomus) gibi vektörlerin ile su/gıda kaynaklı patojenlerin üreme sezonu ve coğrafi yayılımını genişletmesidir.',
    biologicalMechanism:
      'Artan ortam sıcaklığı vektörlerin yaşam döngüsünü hızlandırır ve patojenlerin vektör içindeki dışsal kuluçka süresini (extrinsic incubation period) kısaltır. Ilık kışlar kene (Hyalomma, Ixodes) ve sivrisinek (Aedes albopictus, Culex) sağkalımını artırırken, yüksek yaz sıcaklıkları gıda ve yüzey sularında Salmonella, Campylobacter ve Vibrio çoğalmasını hızlandırır.',
    exposurePathway:
      'Vektör ısırığı (kene, tatarcık, sivrisinek), sıcak hava dalgalarında soğuk zinciri bozulmuş gıda tüketimi ve taşkın/kuraklık sonrası kontamine su teması.',
    environmentalDeterminants: [
      'Yükselen ortalama sıcaklık ve uzayan vektör aktif mevsimi',
      'Sulama drenaj kanalları, durgun sular ve kentsel su birikintileri',
      'Arazi kullanım değişikliği, hayvancılık ve yaban hayatı arayüzü',
      'Sıcak yaz günlerinde gıda depolama ve su dezenfeksiyon açıkları'
    ],
    healthOutcomes: [
      'Kırım-Kongo Kanamalı Ateşi (KKKA — Hyalomma keneleri)',
      'Kutanöz ve visseral Leishmaniasis (tatarcık sinekleri)',
      'Batı Nil Virüsü ensefaliti (Culex sivrisinekleri) ve Aedes albopictus yayılımı',
      'Lyme hastalığı (Ixodes ricinus — özellikle BK ve Karadeniz/Marmara ormanları)',
      'Salmonelloz, kampilobakteriyoz ve Vibrio enfeksiyonları'
    ],
    vulnerableGroups: [
      'Tarım ve hayvancılıkla uğraşan kırsal nüfus',
      'Mevsimlik tarım işçileri ve açık hava çalışanları',
      'Yaşlılar, bağışıklık sistemi baskılanmış bireyler ve çocuklar'
    ],
    geographicRelevance:
      'Türkiye’de İç Anadolu–Karadeniz geçiş kuşağı (Tokat, Sivas, Yozgat, Çorum, Erzurum) KKKA açısından; Güneydoğu Anadolu ve Çukurova Leishmaniasis açısından; Marmara/Karadeniz kıyıları ise istilacı Aedes albopictus açısından kritik öneme sahiptir. Birleşik Krallık’ta UKHSA verileri ısınma ile Güney İngiltere’de Ixodes kenelerine bağlı Lyme hastalığı ve Aedes/Culex vektör uygunluğunda artışa dikkat çekmektedir.',
    relevantIndicators: ['avg_temp', 'precipitation', 'humidity', 'gi_disease', 'eco_risk'],
    indicatorDefinitions: [
      {
        name: 'Vektör İklimsel Uygunluk İndeksi (R0 İklim Potansiyeli)',
        definition: 'Sıcaklık ve nemin vektör sağkalımı ve patojen transmisyonu için uygun olduğu yıllık ay sayısı.',
        unit: 'uygun ay / yıl',
        averagingPeriod: 'Yıllık',
        guidelineThreshold: 'Lancet Countdown / ECDC VectorNet eşikleri',
        measurementBasis: 'ECDC VectorNet, Sağlık Bakanlığı İBYS, UKHSA Vector Surveillance'
      },
      {
        indicatorId: 'gi_disease',
        name: 'Su ve Gıda Kaynaklı Enterik İnsidans',
        definition: 'Bildirimi zorunlu akut gastroenterit ve enterik patojen olgu hızı.',
        unit: 'vaka / 100.000 kişi-yıl',
        averagingPeriod: 'Aylık / Yıllık İnsidans',
        guidelineThreshold: 'Mevsimsel salgın eşiği',
        measurementBasis: 'T.C. Sağlık Bakanlığı İBYS & UKHSA SGSS'
      }
    ],
    measurementUnits: ['vaka / 100.000', 'uygun ay / yıl', '°C', '% bağıl nem'],
    relatedRegions: ['guneydogu', 'akdeniz', 'icanadolu', 'karadeniz', 'marmara', 'uk-england', 'uk-scotland'],
    relatedTopics: ['topic-infectious-food-waterborne', 'topic-water-microbiology', 'topic-precipitation-floods-landslides'],
    scientificReferences: [
      'Romanello M, et al. The Lancet 2024;404(10465):1872-1924. (DOI: 10.1016/S0140-6736(24)01822-1, PMID: 39490333)',
      'UKHSA (2023). Health Effects of Climate Change (HECC) in the UK — Chapter 8: Vector-borne diseases.'
    ],
    structuredReferences: [
      {
        citation: 'Romanello M, et al. (2024). The 2024 report of the Lancet Countdown on health and climate change. The Lancet, 404(10465), 1872-1924.',
        doi: '10.1016/S0140-6736(24)01822-1',
        pmid: '39490333',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39490333'
      },
      {
        citation: 'UK Health Security Agency (2023). Health Effects of Climate Change (HECC) in the UK: State of the Evidence 2023.',
        url: 'https://www.gov.uk/government/publications/climate-change-health-effects-in-the-uk'
      }
    ],
    studyLimitations:
      'İklimsel vektör uygunluğu tek başına hastalık salgınını belirlemez; sağlık sürveyansı, aşılama, vektör kontrolü, arazi kullanımı ve sosyoekonomik altyapı gerçek insidansı güçlü biçimde modüle eder.',
    officialGuidelineThreshold: 'ECDC & Sağlık Bakanlığı erken uyarı eşikleri; içme sularında enterik patojen sıfır tolerans.',
    measurementMethod: 'İBYS/UKHSA Sürveyans Kayıtları, ECDC VectorNet ve İklim Uygunluk Modelleri'
  }
];
