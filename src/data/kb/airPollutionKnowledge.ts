import { KnowledgeTopic } from '../../types';

export const AIR_POLLUTION_KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'topic-pm25',
    category: 'air_pollution',
    title: 'İnce Partikül Madde (PM2.5) ve Kardiyopulmoner Mortalite',
    titleEn: 'Fine Particulate Matter (PM2.5) and Cardiopulmonary Mortality',
    definition:
      'Aerodinamik çapı ≤2.5 mikrometre (µm) olan, üst solunum yolu filtrelerini aşarak terminal bronşiyol ve alveollere ulaşabilen; sülfat, nitrat, organik/elementel karbon, PAH ve geçiş metalleri içeren heterojen katı/sıvı aerosol fraksiyonudur.',
    biologicalMechanism:
      'Alveoler epitele ulaşan PM2.5 partikülleri reaktif oksijen türleri (ROS) üreterek oksidatif stres başlatır ve alveoler makrofajları aktive eder. Lokal havayolu inflamasyonu IL-6, TNF-α, CRP ve Pentraxin-3 (PTX3) üzerinden sistemik inflamasyona dönüşür; vasküler endotelde nitrik oksit biyoyararlanımı azalır (endotel disfonksiyonu), aterosklerotik plak kararsızlaşır, trombosit agregasyonu ve otonom kalp hızı değişkenliğinde bozulma gelişir. Uzun dönem DNA hasarı akciğer karsinogenezine yol açar (IARC Grup 1).',
    exposurePathway:
      'Dış ortam solunması (trafik, sanayi, termik santral, katı yakıt ısınması, yangın dumanı) ve dış havanın infiltrasyonu ile iç mekan maruziyeti.',
    environmentalDeterminants: [
      'Motorlu taşıt egzozu, fren-lastik aşınması ve ikincil inorganik aerosol oluşumu',
      'Kömürlü termik santraller, ağır sanayi ve çimento tesisleri',
      'Kış aylarında kalitesiz linyit ve odun/biyokütle ısınması',
      'Çanak topoğrafyası ve kış termal inversiyonu'
    ],
    healthOutcomes: [
      'İskemik kalp hastalığı, akut miyokard enfarktüsü ve kardiyovasküler mortalite',
      'İskemik ve hemorajik inme (stroke)',
      'Astım ve KOAH alevlenmeleri, solunum yolu enfeksiyonları',
      'Akciğer kanseri (IARC Grup 1 Kanserojen)',
      'Tüm nedenli erken mortalite, düşük doğum ağırlığı ve ani sensörinöral işitme kaybı (SSHL)'
    ],
    vulnerableGroups: [
      'Koroner arter, kalp yetmezliği, astım ve KOAH hastaları',
      'Çocuklar (gelişen akciğer dokusu) ve 65 yaş üstü yaşlılar',
      'Gebeler ve yoğun trafik/sanayi koridorlarında yaşayan düşük gelirli gruplar'
    ],
    geographicRelevance:
      'Türkiye’de Marmara sanayi-trafik kuşağı (İstanbul, Kocaeli, Bursa), İç Anadolu kış inversiyon şehirleri (Ankara, Konya, Düzce, Iğdır) ve kömür havzalarında yıllık PM2.5 sıklıkla DSÖ 5 µg/m³ kılavuzunun 4–8 katıdır. Birleşik Krallık’ta ulusal ortalamalar daha düşük (8–12 µg/m³) olmakla birlikte Londra, Birmingham ve Manchester gibi yoğun kent merkezlerinde DSÖ 2021 eşiği aşılmaktadır.',
    relevantIndicators: ['pm25', 'air_quality_aqi'],
    indicatorDefinitions: [
      {
        indicatorId: 'pm25',
        name: 'PM2.5 Yıllık Ortalama (Kronik Maruziyet)',
        definition: 'Bir takvim yılı boyunca ölçülen saatlik/günlük PM2.5 konsantrasyonlarının aritmetik ortalaması.',
        unit: 'µg/m³',
        averagingPeriod: 'Yıllık Ortalama (Annual Mean)',
        guidelineThreshold: 'DSÖ 2021: 5 µg/m³ (AB 2030 hedefi: 10 µg/m³; BK 2040 hedefi: 10 µg/m³)',
        measurementBasis: 'UHKİA & DEFRA AURN gravimetrik/BAM sürekli analizörleri'
      },
      {
        name: 'PM2.5 24 Saatlik Ortalama (Akut Maruziyet)',
        definition: 'Günlük 24 saatlik ortalama kütle konsantrasyonu (yılda 3–4 gün aşım toleransı, 99. persentil).',
        unit: 'µg/m³',
        averagingPeriod: '24 Saatlik Ortalama (24-hour Mean)',
        guidelineThreshold: 'DSÖ 2021: 15 µg/m³ — Yıllık eşik (5 µg/m³) ile karıştırılmamalıdır!',
        measurementBasis: '24 saatlik sürekli ölçüm ortalaması'
      }
    ],
    measurementUnits: ['µg/m³ (Yıllık)', 'µg/m³ (24-saatlik)'],
    relatedRegions: ['marmara', 'icanadolu', 'doguanadolu', 'guneydogu', 'karadeniz', 'uk-england'],
    relatedTopics: ['topic-pm10', 'topic-traffic-industrial-air', 'topic-ischemic-heart-disease', 'topic-lung-cancer-oncology', 'topic-copd-asthma'],
    scientificReferences: [
      'WHO Global Air Quality Guidelines (2021). Geneva: World Health Organization. ISBN 978-92-4-003422-8.',
      'Burnett R, et al. Lancet Planet Health 2024;8(2):e84-e94. (DOI: 10.1016/S2542-5196(24)00084-2, PMID: 38341951)',
      'Dogan Karatas T, Felek D, Al-Hazzar MKS, Yuksel Ozel V, Turksoy VA. J Clin Med 2026;15(14):5687. (DOI: 10.3390/jcm15145687, PMID: 42513601)'
    ],
    structuredReferences: [
      {
        citation: 'World Health Organization (2021). WHO Global Air Quality Guidelines: Particulate matter (PM2.5 and PM10), ozone, nitrogen dioxide, sulfur dioxide and carbon monoxide.',
        url: 'https://www.who.int/publications/i/item/9789240034228'
      },
      {
        citation: 'Burnett R, et al. (2024). Long-term exposure to ambient fine particulate matter (PM2.5) and mortality. The Lancet Planetary Health, 8(2), e84-e94.',
        doi: '10.1016/S2542-5196(24)00084-2',
        pmid: '38341951',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38341951'
      },
      {
        citation: 'Dogan Karatas T, Felek D, Al-Hazzar MKS, Yuksel Ozel V, Turksoy VA (2026). Association Between Air Pollution and Sudden Sensorineural Hearing Loss: A Nine-Year Retrospective Study. J Clin Med, 15(14), 5687.',
        doi: '10.3390/jcm15145687',
        pmid: '42513601',
        url: 'https://pubmed.ncbi.nlm.nih.gov/42513601'
      }
    ],
    studyLimitations:
      'Kütle konsantrasyonu (µg/m³) partiküllerin kimyasal bileşimini (örneğin ağır metal, siyah karbon vs. deniz tuzu) tek başına yansıtmaz; sabit istasyonlar cadde kanyonu ve iç mekan kişisel maruziyetini eksik temsil edebilir.',
    officialGuidelineThreshold: 'DSÖ 2021: Yıllık 5 µg/m³ | 24 Saatlik 15 µg/m³ (ortalama süreleri birbirine karıştırılmamalıdır).',
    measurementMethod: 'Beta Işını Zayıflama (BAM), TEOM-FDMS ve Referans Gravimetrik Örnekleme'
  },
  {
    id: 'topic-pm10',
    category: 'air_pollution',
    title: 'Kaba ve Solunabilir Partikül Madde (PM10)',
    titleEn: 'Coarse and Inhalable Particulate Matter (PM10)',
    definition:
      'Aerodinamik çapı ≤10 µm olan tüm solunabilir partikülleri (hem PM2.5 ince fraksiyonunu hem 2.5–10 µm kaba toz fraksiyonunu) kapsayan atmosferik partikül ölçütüdür.',
    biologicalMechanism:
      'Kaba fraksiyon (PM2.5-10) nazofarenks, trakea ve büyük bronşlarda birikerek mukozal tahriş, oksidatif stres, nötrofilik havayolu inflamasyonu ve mukus hipersekresyonu oluşturur. Çöl tozlarıyla taşınan silika, endotoksin ve biyo-aerosoller bronşiyal hiperreaktiviteyi ve akut solunum/kardiyak başvuruları artırır.',
    exposurePathway:
      'İnhalasyon yoluyla dış ortam yol tozu, inşaat/madencilik tozları, endüstriyel emisyonlar ve uzun menzilli Sahra/Arap çölü toz taşınımı maruziyeti.',
    environmentalDeterminants: [
      'Sahra ve Suriye/Irak kaynaklı mevsimsel çöl tozu fırtınaları',
      'İnşaat, taş ocağı, çimento üretimi ve asfaltsız yolların yeniden süspanse tozları',
      'Kış aylarında katı yakıt yanması ve rüzgarsız inversiyon',
      'Tarımsal sürüm ve kurak toprak rüzgar erozyonu'
    ],
    healthOutcomes: [
      'KOAH ve astım akut alevlenmeleri ve acil hastane yatışları',
      'Kronik bronşit, üst solunum yolu irritasyonu ve alerjik konjonktivit',
      'Kardiyovasküler acil başvurular ve kısa dönemli mortalite artışı',
      'Mesleki akciğer fonksiyon kaybı (FEV1 azalması)'
    ],
    vulnerableGroups: [
      'KOAH, astım ve kronik bronşit hastaları',
      'Çocuklar, yaşlılar ve açık hava/inşaat işçileri',
      'Güneydoğu ve İç Anadolu toz koridorundaki yerleşimler'
    ],
    geographicRelevance:
      'Türkiye’de Güneydoğu Anadolu (Şanlıurfa, Mardin, Gaziantep, Diyarbakır), Doğu Anadolu çanak şehirleri (Iğdır, Muş, Ağrı) ve İç Anadolu (Konya, Ankara, Afyonkarahisar) yüksek PM10 epizodları yaşar. Birleşik Krallık’ta kentsel yol tozu ve inşaat kaynaklı PM10 izlenmekte olup DSÖ 15 µg/m³ yıllık eşiği yoğun kavşaklarda zorlanmaktadır.',
    relevantIndicators: ['pm10', 'air_quality_aqi'],
    indicatorDefinitions: [
      {
        indicatorId: 'pm10',
        name: 'PM10 Yıllık Ortalama',
        definition: 'Yıllık aritmetik ortalama PM10 konsantrasyonu.',
        unit: 'µg/m³',
        averagingPeriod: 'Yıllık Ortalama (Annual Mean)',
        guidelineThreshold: 'DSÖ 2021: 15 µg/m³ (AB/TR mevcut yasal sınır: 40 µg/m³)',
        measurementBasis: 'UHKİA & DEFRA AURN sürekli partikül monitörleri'
      },
      {
        name: 'PM10 24 Saatlik Ortalama',
        definition: 'Günlük 24 saatlik PM10 kütle ortalaması (99. persentil).',
        unit: 'µg/m³',
        averagingPeriod: '24 Saatlik Ortalama (24-hour Mean)',
        guidelineThreshold: 'DSÖ 2021: 45 µg/m³',
        measurementBasis: 'Günlük istasyon ortalaması'
      }
    ],
    measurementUnits: ['µg/m³ (Yıllık)', 'µg/m³ (24-saatlik)'],
    relatedRegions: ['guneydogu', 'doguanadolu', 'icanadolu', 'marmara', 'uk-england'],
    relatedTopics: ['topic-pm25', 'topic-copd-asthma', 'topic-occupational-heat-diseases'],
    scientificReferences: [
      'WHO Global Air Quality Guidelines (2021). Geneva: World Health Organization.',
      'Stafoggia M, Zauli-Sajani S, Pey J, et al. Environ Health Perspect 2016;124(4):413-419. (DOI: 10.1289/ehp.1409164, PMID: 26305852)'
    ],
    structuredReferences: [
      {
        citation: 'Stafoggia M, et al. (2016). Desert Dust Outbreaks in Southern Europe: Contribution to Daily PM10 Concentrations and Short-Term Associations with Mortality and Hospital Admissions. Environ Health Perspect, 124(4), 413-419.',
        doi: '10.1289/ehp.1409164',
        pmid: '26305852',
        url: 'https://pubmed.ncbi.nlm.nih.gov/26305852'
      }
    ],
    studyLimitations:
      'PM10 ölçümü doğal mineral çöl tozu ile antropojenik yanma partiküllerini tek toplamda birleştirir; PM2.5/PM10 oranı incelenmeden kaynak ayrıştırması yapılmamalıdır.',
    officialGuidelineThreshold: 'DSÖ 2021: Yıllık 15 µg/m³ | 24 Saatlik 45 µg/m³.',
    measurementMethod: 'BAM / TEOM Sürekli Ölçüm İstasyonları (UHKİA, AURN)'
  },
  {
    id: 'topic-no2',
    category: 'air_pollution',
    title: 'Azot Dioksit (NO2) ve Trafik Kaynaklı Havayolu İnflamasyonu',
    titleEn: 'Nitrogen Dioxide (NO2) and Traffic-Related Airway Inflammation',
    definition:
      'Başta dizel/benzinli motorlu taşıtlar, termik santraller ve endüstriyel kazanlar olmak üzere yüksek sıcaklıktaki fosil yakıt yanmasından kaynaklanan, güçlü oksidan ve ikincil ozon/nitrat öncülü reaktif gazdır.',
    biologicalMechanism:
      'NO2 suda düşük çözünürlüğü nedeniyle derin havayollarına ulaşır; epitel yüzeyindeki antioksidanları tüketerek reaktif nitrojen/oksijen türleri (RNS/ROS) oluşturur. Mukozal geçirgenlik artar, alerjenlere duyarlılık ve Th2/eozinofilik havayolu inflamasyonu güçlenir. Kronik maruziyet çocuklarda akciğer fonksiyon büyümesini (FEV1, FVC) yavaşlatır ve endotel disfonksiyonuna katkıda bulunur.',
    exposurePathway:
      'Kent içi trafik koridorları ve otoyol kenarlarında dış ortam inhalasyonu; yetersiz havalandırılan mutfaklarda doğalgaz/LPG ocaklarından iç mekan maruziyeti.',
    environmentalDeterminants: [
      'Dizel araç ve ağır vasıta yoğunluklu kent içi ana arterler',
      'Yüksek binaların oluşturduğu sokak kanyonları (street canyon)',
      'Liman gemi emisyonları ve enerji santralleri',
      'İç mekan gazlı pişirme ve bacasız ısıtma cihazları'
    ],
    healthOutcomes: [
      'Çocukluk çağı yeni astım insidansı ve akut astım hastane yatışları',
      'KOAH alevlenmeleri, alt solunum yolu enfeksiyonları ve bronşit',
      'Kardiyovasküler ve tüm nedenli mortalitede bağımsız artış',
      'Bozulmuş akciğer gelişimi'
    ],
    vulnerableGroups: [
      'Astımlı ve okul çağındaki çocuklar (ana cadde yakınındaki okullar)',
      'KOAH hastaları ve yaşlılar',
      'Trafik polisleri, kuryeler, şoförler ve yol bakım işçileri'
    ],
    geographicRelevance:
      'İstanbul, Ankara, İzmir ve Kocaeli ana ulaşım koridorlarında yüksek yıllık NO2 gözlenir. Birleşik Krallık’ta dizel araç filosu geçmişi nedeniyle Londra (ULEZ uygulaması öncesi/sonrası), Birmingham, Manchester ve Glasgow ana arterlerinde NO2 başlıca yasal uyum ve çocuk astımı önceliğidir.',
    relevantIndicators: ['no2', 'air_quality_aqi'],
    indicatorDefinitions: [
      {
        indicatorId: 'no2',
        name: 'NO2 Yıllık Ortalama',
        definition: 'Kronik trafik/kentsel maruziyeti yansıtan yıllık ortalama NO2 konsantrasyonu.',
        unit: 'µg/m³',
        averagingPeriod: 'Yıllık Ortalama (Annual Mean)',
        guidelineThreshold: 'DSÖ 2021: 10 µg/m³ (AB/BK mevcut sınır: 40 µg/m³)',
        measurementBasis: 'Kemilüminesans analizörleri ve difüzyon tüpleri'
      },
      {
        name: 'NO2 24 Saatlik Ortalama',
        definition: 'Günlük ortalama NO2 konsantrasyonu (99. persentil).',
        unit: 'µg/m³',
        averagingPeriod: '24 Saatlik Ortalama (24-hour Mean)',
        guidelineThreshold: 'DSÖ 2021: 25 µg/m³',
        measurementBasis: 'Sürekli istasyon günlük ortalaması'
      },
      {
        name: 'NO2 1 Saatlik Maksimum',
        definition: 'Akut trafik zirvesi saatlik ortalama NO2 değeri.',
        unit: 'µg/m³',
        averagingPeriod: '1 Saatlik Ortalama (1-hour Mean)',
        guidelineThreshold: 'DSÖ 2021: 200 µg/m³',
        measurementBasis: 'Saatlik sürekli ölçüm'
      }
    ],
    measurementUnits: ['µg/m³ (Yıllık)', 'µg/m³ (24-saatlik)', 'µg/m³ (1-saatlik)'],
    relatedRegions: ['marmara', 'icanadolu', 'ege', 'uk-england', 'uk-scotland'],
    relatedTopics: ['topic-traffic-industrial-air', 'topic-ozone-o3', 'topic-copd-asthma'],
    scientificReferences: [
      'WHO Global Air Quality Guidelines (2021). Geneva: World Health Organization.',
      'Samoli E, Atkinson RW, Analitis A, Katsouyanni K. Eur Respir J 2023;61(4):2201824. (DOI: 10.1183/13993003.01824-2022, PMID: 36863640)'
    ],
    structuredReferences: [
      {
        citation: 'Samoli E, Atkinson RW, Analitis A, Katsouyanni K (2023). Short-term nitrogen dioxide (NO2) and ozone (O3) exposure and asthma hospitalizations in European urban areas. Eur Respir J, 61(4), 2201824.',
        doi: '10.1183/13993003.01824-2022',
        pmid: '36863640',
        url: 'https://pubmed.ncbi.nlm.nih.gov/36863640'
      }
    ],
    studyLimitations:
      'NO2 karayolundan uzaklaştıkça ilk 100–300 metre içinde üstel olarak azalır; kentsel arka plan istasyonları yol kenarı (kerbside) maruziyetini önemli ölçüde düşük tahmin edebilir ve NO2 diğer trafik kirleticileriyle (ultra-ince partiküller, siyah karbon) yüksek kolinearite gösterir.',
    officialGuidelineThreshold: 'DSÖ 2021: Yıllık 10 µg/m³ | 24 Saatlik 25 µg/m³ | 1 Saatlik 200 µg/m³.',
    measurementMethod: 'Kemilüminesans Analizörleri (UHKİA, DEFRA AURN) ve Land-Use Regression (LUR) Modelleri'
  },
  {
    id: 'topic-so2',
    category: 'air_pollution',
    title: 'Kükürt Dioksit (SO2) ve Akut Bronkokonstriksiyon',
    titleEn: 'Sulfur Dioxide (SO2) and Acute Bronchoconstriction',
    definition:
      'Yüksek kükürtlü kömür, linyit, fuel-oil yanması, metal izabe tesisleri ve rafinerilerden açığa çıkan, suda yüksek çözünürlüklü asidik tahriş edici gazdır; atmosferde ikincil sülfat PM2.5 aerosollerine dönüşür.',
    biologicalMechanism:
      'Yüksek suda çözünürlüğü nedeniyle SO2 üst solunum yollarında ve proksimal bronşlarda hızla sülfit/bisülfit iyonlarına dönüşerek parasempatik refleks arkları uyarır ve dakikalar içinde şiddetli bronkokonstriksiyon oluşturur. Astım hastalarında çok kısa süreli (10 dakikalık) zirveler dahi nefes darlığı ve hırıltı atağını tetikler.',
    exposurePathway:
      'Kömürlü termik santral, ağır sanayi, liman/gemi yakıtı ve kalitesiz kömür ısınması çevresinde akut ve kronik dış ortam inhalasyonu.',
    environmentalDeterminants: [
      'Baca gazı desülfürizasyon (FGD) eksikliği olan kömürlü termik santraller',
      'Kışın yüksek kükürtlü linyit ile evsel ısınma',
      'Rafineri, petrokimya ve demir-çelik/metal eritme tesisleri',
      'Kıyı limanlarında yüksek kükürtlü deniz yakıtları'
    ],
    healthOutcomes: [
      'Astım hastalarında hızlı başlangıçlı bronkospazm ve acil başvurular',
      'KOAH alevlenmeleri ve kronik mukozal inflamasyon',
      'Kardiyorespiratuar hastane yatışları ve koklear mikrovasküler stres (SSHL)',
      'İkincil sülfat PM2.5 üzerinden uzun vadeli kardiyopulmoner mortalite'
    ],
    vulnerableGroups: [
      'Astım ve KOAH hastaları (özellikle açık havada egzersiz yapan astımlılar)',
      'Termik santral ve sanayi havzası yakınındaki çocuklar ve yaşlılar',
      'Maden, döküm ve petrokimya işçileri'
    ],
    geographicRelevance:
      'Türkiye’de kömür havzaları ve termik santral çevreleri (Zonguldak–Çatalağzı, Manisa–Soma, Muğla–Yatağan, Kütahya, Kahramanmaraş–Afşin-Elbistan, Aliağa) ile doğalgaza erişimi sınırlı kış şehirlerinde lokal SO2 pikleri görülür. Birleşik Krallık’ta kömürden çıkış ve Temiz Hava Yasaları (Clean Air Acts) sonrası ulusal SO2 düzeyleri %95’in üzerinde düşmüştür.',
    relevantIndicators: ['so2', 'air_quality_aqi'],
    indicatorDefinitions: [
      {
        indicatorId: 'so2',
        name: 'SO2 24 Saatlik Ortalama',
        definition: 'Günlük ortalama SO2 konsantrasyonu (99. persentil).',
        unit: 'µg/m³',
        averagingPeriod: '24 Saatlik Ortalama (24-hour Mean)',
        guidelineThreshold: 'DSÖ 2021: 40 µg/m³',
        measurementBasis: 'UV floresans sürekli analizörleri'
      },
      {
        name: 'SO2 10 Dakikalık Akut Eşik',
        definition: 'Astımlılarda akut bronkospazmı önlemeye yönelik çok kısa süreli tepe sınırı.',
        unit: 'µg/m³',
        averagingPeriod: '10 Dakikalık Ortalama (10-minute Mean)',
        guidelineThreshold: 'DSÖ 2021: 500 µg/m³ (aşılmamalı)',
        measurementBasis: 'Yüksek frekanslı sanayi çevre monitörleri'
      }
    ],
    measurementUnits: ['µg/m³ (24-saatlik)', 'µg/m³ (10-dakikalık)'],
    relatedRegions: ['karadeniz', 'ege', 'akdeniz', 'doguanadolu', 'uk-wales'],
    relatedTopics: ['topic-traffic-industrial-air', 'topic-copd-asthma', 'topic-pm25'],
    scientificReferences: [
      'WHO Global Air Quality Guidelines (2021). Geneva: World Health Organization.',
      'Dogan Karatas T, Felek D, Al-Hazzar MKS, Yuksel Ozel V, Turksoy VA. J Clin Med 2026;15(14):5687. (DOI: 10.3390/jcm15145687, PMID: 42513601)'
    ],
    structuredReferences: [
      {
        citation: 'World Health Organization (2021). WHO Global Air Quality Guidelines — Sulfur Dioxide (SO2).',
        url: 'https://www.who.int/publications/i/item/9789240034228'
      },
      {
        citation: 'Dogan Karatas T, Felek D, Al-Hazzar MKS, Yuksel Ozel V, Turksoy VA (2026). Association Between Air Pollution and Sudden Sensorineural Hearing Loss. J Clin Med, 15(14), 5687.',
        doi: '10.3390/jcm15145687',
        pmid: '42513601',
        url: 'https://pubmed.ncbi.nlm.nih.gov/42513601'
      }
    ],
    studyLimitations:
      'Kısa süreli (10 dakikalık) noktasal sanayi duman salınımları günlük veya yıllık ortalamalarda maskelenebilir; bu nedenle yalnızca yıllık ortalamalara bakılarak akut solunum riski dışlanamaz.',
    officialGuidelineThreshold: 'DSÖ 2021: 24 Saatlik 40 µg/m³ | 10 Dakikalık 500 µg/m³.',
    measurementMethod: 'UV Floresans Sürekli Ölçüm (UHKİA, DEFRA AURN)'
  },
  {
    id: 'topic-ozone-o3',
    category: 'air_pollution',
    title: 'Troposferik Ozon (O3) ve Fotokimyasal Oksidatif Stres',
    titleEn: 'Ground-Level Ozone (O3) and Photochemical Oxidative Stress',
    definition:
      'Doğrudan bacadan salınmayan; güçlü güneş radyasyonu ve yüksek sıcaklık altında azot oksitlerin (NOx) ve uçucu organik bileşiklerin (VOC) fotokimyasal tepkimesiyle oluşan güçlü ikincil oksidan kirleticidir.',
    biologicalMechanism:
      'Ozon doğrudan solunum epitel yüzey sıvısındaki doymamış yağ asitlerini oksitleyerek lipid ozonasyon ürünleri ve ROS oluşturur. Havayolu C-sinir liflerini uyararak derin inspirasyonda göğüs ağrısı, öksürük, refleks bronkokonstriksiyon ve geçici FEV1 düşüşüne yol açar. Sıcak hava dalgalarıyla eşzamanlı pik yaptığında kardiyorespiratuar mortalite üzerinde sinerjistik etki gösterir.',
    exposurePathway:
      'Özellikle ilkbahar–yaz öğle ve ikindi saatlerinde (12:00–18:00) açık hava solunumu ve yüksek ventilasyonlu dış ortam eforu.',
    environmentalDeterminants: [
      'Yüksek güneşlenme, sıcak hava dalgaları (>28°C) ve durgun yüksek basınç',
      'Trafik/sanayi kaynaklı NOx ile endüstriyel/biyojenik VOC öncülleri',
      'Kent merkezlerindeki NO titrasyonu nedeniyle banliyö ve kırsal rüzgaraltı alanlarda daha yüksek birikim'
    ],
    healthOutcomes: [
      'Akut akciğer fonksiyon kaybı, öksürük ve göğüste sıkışma',
      'Astım ve KOAH akut alevlenmeleri ve hastane yatışları',
      'Sıcak hava dalgalarında solunum ve kardiyovasküler mortalite artışı'
    ],
    vulnerableGroups: [
      'Astım ve KOAH hastaları',
      'Açık havada çalışan tarım/inşaat işçileri ve dış mekan sporcuları',
      'Çocuklar ve yaşlılar'
    ],
    geographicRelevance:
      'Güneşli Akdeniz, Ege ve Marmara kıyı/banliyö kuşakları yazın yüksek 8 saatlik O3 epizodları yaşar. Birleşik Krallık’ta Güney ve Doğu İngiltere kırsal/banliyö alanları sıcak Avrupa hava kütlelerinin taşındığı yaz dönemlerinde yüksek ozon pikleri kaydeder.',
    relevantIndicators: ['o3', 'extreme_heat', 'air_quality_aqi'],
    indicatorDefinitions: [
      {
        indicatorId: 'o3',
        name: 'O3 8 Saatlik Günlük Maksimum (Akut)',
        definition: 'Gün içindeki en yüksek hareketli 8 saatlik ortalama ozon konsantrasyonu (99. persentil).',
        unit: 'µg/m³',
        averagingPeriod: '8 Saatlik Maksimum (8-hour Daily Max)',
        guidelineThreshold: 'DSÖ 2021: 100 µg/m³',
        measurementBasis: 'UV fotometri sürekli ölçüm istasyonları'
      },
      {
        name: 'O3 Tepe Sezonu Ortalaması (Peak Season)',
        definition: 'En yüksek ardışık 6 aylık dönemdeki günlük 8 saatlik maksimum O3 değerlerinin ortalaması.',
        unit: 'µg/m³',
        averagingPeriod: 'Tepe Sezonu 6 Aylık Ortalama',
        guidelineThreshold: 'DSÖ 2021: 60 µg/m³',
        measurementBasis: 'Mevsimsel fotokimyasal izleme serileri'
      }
    ],
    measurementUnits: ['µg/m³ (8-saatlik maks)', 'µg/m³ (Tepe sezonu)'],
    relatedRegions: ['akdeniz', 'ege', 'marmara', 'uk-england'],
    relatedTopics: ['topic-no2', 'topic-heatwaves', 'topic-copd-asthma'],
    scientificReferences: [
      'WHO Global Air Quality Guidelines (2021). Geneva: World Health Organization.',
      'Samoli E, et al. Eur Respir J 2023;61(4):2201824. (DOI: 10.1183/13993003.01824-2022, PMID: 36863640)'
    ],
    structuredReferences: [
      {
        citation: 'World Health Organization (2021). WHO Global Air Quality Guidelines — Ozone (O3).',
        url: 'https://www.who.int/publications/i/item/9789240034228'
      },
      {
        citation: 'Samoli E, et al. (2023). Short-term NO2 and O3 exposure and asthma hospitalizations. Eur Respir J, 61(4), 2201824.',
        doi: '10.1183/13993003.01824-2022',
        pmid: '36863640',
        url: 'https://pubmed.ncbi.nlm.nih.gov/36863640'
      }
    ],
    studyLimitations:
      'Kent içi yoğun trafik istasyonlarında taze NO gazı ozonu kimyasal olarak tükettiğinden (NO titrasyonu), yalnızca şehir merkezi istasyonlarına bakmak banliyö ve kırsal ozon riskini gizleyebilir.',
    officialGuidelineThreshold: 'DSÖ 2021: 8 Saatlik Maksimum 100 µg/m³ | Tepe Sezonu (6 Ay) 60 µg/m³.',
    measurementMethod: 'UV Absorpsiyon Fotometrisi (UHKİA, DEFRA AURN)'
  },
  {
    id: 'topic-co',
    category: 'air_pollution',
    title: 'Karbon Monoksit (CO) ve Doku Hipoksisi',
    titleEn: 'Carbon Monoxide (CO) and Tissue Hypoxia',
    definition:
      'Karbon içeren yakıtların (kömür, doğalgaz, odun, benzin, biyokütle) yetersiz oksijen altında eksik yanmasıyla oluşan renksiz, kokusuz ve yüksek toksisiteli gazdır.',
    biologicalMechanism:
      'CO hemoglobine oksijenden yaklaşık 200–250 kat daha yüksek afiniteyle bağlanarak karboksihemoglobin (COHb) oluşturur; oksijen-hemoglobin ayrışma eğrisini sola kaydırarak miyokard ve merkezi sinir sisteminde akut hücresel hipoksiye neden olur. Ayrıca mitokondriyal sitokrom-c oksidazı inhibe ederek oksidatif fosforilasyonu bozar ve gecikmeli nörolojik sekellere yol açabilir.',
    exposurePathway:
      'Kapalı mekanlarda arızalı/tıkalı bacalı soba, şofben ve kombi gazları; kapalı otopark/tünel araç egzozları; orman yangını dumanı ve ev içi katı yakıt yanması.',
    environmentalDeterminants: [
      'Lodoslu ve rüzgarlı kış günlerinde geri tepen kömür sobası bacaları',
      'Bakımsız evsel gazlı ısıtıcılar ve havalandırmasız kapalı alanlar',
      'Yoğun kent içi trafik kavşakları, tüneller ve kapalı garajlar',
      'Yangın dumanı ve biyokütle yanması'
    ],
    healthOutcomes: [
      'Akut CO zehirlenmesi: baş ağrısı, bulantı, bilinç kaybı ve ölüm',
      'Koroner arter hastalarında düşük düzey maruziyette dahi anjina pektoris ve miyokard iskemisi',
      'Gecikmeli nöropsikiyatrik sendrom ve bilişsel bozukluk',
      'Fetal hipoksi ve düşük doğum ağırlığı'
    ],
    vulnerableGroups: [
      'Koroner arter hastalığı ve anemisi bulunan bireyler',
      'Kömür sobası ve bacalı şofben kullanan haneler',
      'Gebeler (fetal hemoglobin CO’ya erişkin hemoglobininden daha yüksek afinite gösterir)',
      'İtfaiyeciler, garaj ve tünel çalışanları'
    ],
    geographicRelevance:
      'Türkiye’de Marmara, Ege ve İç Anadolu’da lodoslu kış gecelerinde soba kaynaklı akut CO zehirlenmeleri önlenebilir başlıca çevresel acil nedenlerindendir. Birleşik Krallık’ta dış ortam CO düzeyleri katalitik konvertörlerle çok düşmüş olsa da ev içi arızalı kazan/ısıtıcı kaynaklı akut CO maruziyeti önemli bir UKHSA sürveyans konusudur.',
    relevantIndicators: ['air_quality_aqi', 'pm25'],
    indicatorDefinitions: [
      {
        name: 'CO 24 Saatlik Ortalama',
        definition: 'Günlük ortalama karbon monoksit konsantrasyonu (99. persentil).',
        unit: 'mg/m³',
        averagingPeriod: '24 Saatlik Ortalama (24-hour Mean)',
        guidelineThreshold: 'DSÖ 2021: 4 mg/m³',
        measurementBasis: 'NDIR (Non-Dispersive Infrared) analizörleri'
      },
      {
        name: 'CO 8 Saatlik / 1 Saatlik / 15 Dakikalık Akut Eşikler',
        definition: 'İç ve dış ortam akut COHb yükselmesini (≤%2 COHb) önleyen kısa süreli DSÖ eşikleri.',
        unit: 'mg/m³',
        averagingPeriod: '8sa / 1sa / 15dk',
        guidelineThreshold: 'DSÖ: 10 mg/m³ (8sa) | 35 mg/m³ (1sa) | 100 mg/m³ (15dk)',
        measurementBasis: 'Kısa süreli iç/dış ortam CO sensörleri'
      }
    ],
    measurementUnits: ['mg/m³ (24sa / 8sa / 1sa / 15dk)', '% COHb (kan biyobelirteci)'],
    relatedRegions: ['marmara', 'icanadolu', 'doguanadolu', 'ege', 'uk-england', 'uk-scotland'],
    relatedTopics: ['topic-household-biomass-wildfire', 'topic-ischemic-heart-disease', 'topic-neurological-disorders'],
    scientificReferences: [
      'WHO Global Air Quality Guidelines (2021) & WHO Guidelines for Indoor Air Quality: Selected Pollutants (2010).',
      'Rose JJ, Wang L, Xu Q, et al. Am J Respir Crit Care Med 2017;195(5):596-606. (DOI: 10.1164/rccm.201606-1275CI, PMID: 27753502)'
    ],
    structuredReferences: [
      {
        citation: 'Rose JJ, Wang L, Xu Q, et al. (2017). Carbon Monoxide Poisoning: Pathogenesis, Management, and Future Directions of Therapy. Am J Respir Crit Care Med, 195(5), 596-606.',
        doi: '10.1164/rccm.201606-1275CI',
        pmid: '27753502',
        url: 'https://pubmed.ncbi.nlm.nih.gov/27753502'
      }
    ],
    studyLimitations:
      'Dış ortam istasyonları ev içi kapalı mekan CO zehirlenmelerini yakalayamaz; klinik tanıda standart nabız oksimetresi COHb’yi oksihemoglobinden ayıramadığı için ko-oksimetri şarttır.',
    officialGuidelineThreshold: 'DSÖ 2021: 24sa 4 mg/m³ | 8sa 10 mg/m³ | 1sa 35 mg/m³ | 15dk 100 mg/m³.',
    measurementMethod: 'NDIR Gaz Analizörleri (Ortam) & Kan Gazı Ko-Oksimetrisi (% COHb)'
  },
  {
    id: 'topic-traffic-industrial-air',
    category: 'air_pollution',
    title: 'Trafik Emisyonları ve Endüstriyel Hava Kirliliği Kompleksi',
    titleEn: 'Traffic-Related and Industrial Air Pollution Mixtures',
    definition:
      'Karayolu/liman ulaşımı (egzoz + egzoz dışı fren/lastik aşınması) ile ağır sanayi, petrokimya, demir-çelik ve enerji tesislerinin ürettiği çoklu kirletici karışımıdır (PM2.5, NO2, siyah karbon, ultra-ince partiküller, SO2, VOC, ağır metaller).',
    biologicalMechanism:
      'Egzoz ve endüstriyel aerosoller yalnızca kütle değil, yüzeylerine adsorbe olmuş benzen, PAH, nikel, krom ve kurşun taşır. Bu karışım endotelde VCAM-1 ekspresyonunu, Pentraxin-3 ve TNF-α salınımını artırır; kronik oksidatif stres, aterogenez, hava yolu yeniden şekillenmesi (remodeling) ve genotoksisite yaratır.',
    exposurePathway:
      'Ana karayolları (<300 m), liman-lojistik koridorları ve organize sanayi bölgeleri çevresinde sürekli dış/iç ortam solunması ile mesleki duman/metal inhalasyonu.',
    environmentalDeterminants: [
      'Ağır ticari araç trafiği, yaşlı dizel filolar ve sıkışık kentsel arterler',
      'Liman ve deniz taşımacılığı emisyonları (İstanbul Boğazı, İzmit Körfezi, İzmir, Mersin; Londra/Southampton/Felixstowe)',
      'Demir-çelik, petrokimya, çimento ve metal kaplama sanayi kümelenmeleri',
      'Sanayi-yerleşim tampon bölgelerinin yetersizliği ve çevresel eşitsizlik'
    ],
    healthOutcomes: [
      'İskemik kalp hastalığı, inme ve erken kardiyovasküler mortalite',
      'Çocukluk çağı astımı, erişkin KOAH ve akciğer kanseri',
      'Endotel aktivasyonu (VCAM-1, PTX3 artışı) ve mesleki vasküler hasar',
      'Olumsuz gebelik sonuçları ve nörogelişimsel gecikme'
    ],
    vulnerableGroups: [
      'Organize sanayi bölgeleri ve otoyol kenarlarında yaşayan dar gelirli haneler',
      'Metal, kaynak, liman ve lojistik işçileri',
      'Ana arter kenarındaki okullarda eğitim gören çocuklar'
    ],
    geographicRelevance:
      'Türkiye’de Kocaeli (Dilovası, Gebze), İstanbul (E-5/TEM aksları), Bursa, Aliağa (İzmir), İskenderun ve Karabük–Zonguldak endüstriyel/trafik odaklarıdır. Birleşik Krallık’ta Londra ULEZ, Birmingham Clean Air Zone, Port Talbot (Galler çelik sanayisi) ve Glasgow otoyol koridorları karşılaştırmalı politika laboratuvarları sunar.',
    relevantIndicators: ['pm25', 'no2', 'so2', 'heavy_metals', 'air_quality_aqi'],
    indicatorDefinitions: [
      {
        name: 'Trafik Yakınlığı & LUR NO2 / Siyah Karbon',
        definition: 'Ana arterlere 50–300 m mesafede kara kullanım regresyonu ile kestirilen trafik kirletici maruziyeti.',
        unit: 'µg/m³ (NO2 / BC)',
        averagingPeriod: 'Yıllık Ortalama',
        guidelineThreshold: 'DSÖ 2021: NO2 10 µg/m³, PM2.5 5 µg/m³; Siyah Karbon sistematik izleme önerisi',
        measurementBasis: 'Kerbside istasyonlar + arazi kullanım regresyonu'
      }
    ],
    measurementUnits: ['µg/m³', 'partikül/cm³ (UFP)', 'ng/m³ (PAH/metaller)'],
    relatedRegions: ['marmara', 'ege', 'akdeniz', 'karadeniz', 'uk-england', 'uk-wales'],
    relatedTopics: ['topic-pm25', 'topic-no2', 'topic-nickel-ni', 'topic-industrial-contaminants'],
    scientificReferences: [
      'HEI Panel on the Health Effects of Long-Term Exposure to Traffic-Related Air Pollution (2022). Special Report 23.',
      'Öztan Ö, Türksoy VA, Deniz S, Tutkun E. Anatol Curr Med J 2021;3(4):289-294. (DOI: 10.38053/acmj.959167)',
      'Gökçen E, Güçlü HE, Türksoy VA, et al. Toxics 2026;14(10):881. (DOI: 10.3390/toxics14100881)'
    ],
    structuredReferences: [
      {
        citation: 'Öztan Ö, Türksoy VA, Deniz S, Tutkun E (2021). Investigation of the Potential Use of VCAM-1, TNF-α, IL-10 and IL-6 as Biomarkers of Nickel Exposure. Anatolian Current Medical Journal, 3(4), 289-294.',
        doi: '10.38053/acmj.959167',
        url: 'https://doi.org/10.38053/acmj.959167'
      },
      {
        citation: 'Gökçen E, Güçlü HE, Türksoy VA, et al. (2026). Evaluation of Serum Pentraxin-3 and Heavy Metal Levels in Patients with Acute Coronary Syndrome. Toxics, 14(10), 881.',
        doi: '10.3390/toxics14100881',
        url: 'https://doi.org/10.3390/toxics14100881'
      }
    ],
    studyLimitations:
      'Çoklu kirletici karışımlarında tek bir gazın veya metalin etkisini diğerlerinden izole etmek yüksek korelasyon nedeniyle güçtür; çoklu kirletici (multi-pollutant) modelleri gerekir.',
    officialGuidelineThreshold: 'DSÖ 2021 yıllık eşikleri: PM2.5 5 µg/m³, NO2 10 µg/m³; HEI trafik koridoru azaltım kılavuzu.',
    measurementMethod: 'UHKİA / AURN Trafik ve Sanayi İstasyonları, LUR Modelleri, Biyomonitörizasyon (ICP-MS)'
  },
  {
    id: 'topic-household-biomass-wildfire',
    category: 'air_pollution',
    title: 'Ev İçi Hava Kirliliği, Anız Yakma ve Biyokütle/Yangın Dumanı',
    titleEn: 'Household Air Pollution, Agricultural Burning and Biomass/Wildfire Smoke',
    definition:
      'Konutlarda ısınma veya pişirme amacıyla katı yakıt (kömür, odun, tezek/biyokütle) yakılması, tarımsal hasat sonrası anız yakma ve kırsal/orman yangınlarının oluşturduğu yoğun partikül, CO ve PAH maruziyetidir.',
    biologicalMechanism:
      'Katı biyokütle ve tarımsal artıkların düşük sıcaklıkta eksik yanması, yüksek konsantrasyonda ince partikül (PM2.5), karbon monoksit, formaldehit, benzen ve kanserojen PAH üretir. Kronik iç mekan duman inhalasyonu sigara içmeyen bireylerde dahi kronik bronşit, KOAH, kor pulmonale, katarakt, düşük doğum ağırlığı ve akciğer kanserine yol açar.',
    exposurePathway:
      'Yetersiz havalandırılan ev içi soba/tandır/şömine dumanı solunması ve tarımsal anız/orman yangını sezonunda bölgesel dış ortam duman inhalasyonu.',
    environmentalDeterminants: [
      'Kırsal bölgelerde doğalgaz altyapısı eksikliği ve kömür/odun/tezek kullanımı',
      'İngiltere ve Avrupa’da kent içi odun sobalarının (domestic wood burning) artan PM2.5 payı',
      'Güneydoğu, Çukurova ve İç Anadolu’da yasak olmasına karşın süren tarımsal anız yakımı',
      'Yaz kuraklığıyla artan orman yangını duman epizodları'
    ],
    healthOutcomes: [
      'Sigara içmeyen kırsal kadınlarda KOAH ve kronik bronşit',
      'Çocuklarda akut alt solunum yolu enfeksiyonları (pnömoni)',
      'İskemik kalp hastalığı, inme ve akciğer kanseri',
      'Akut astım krizleri ve katarakt'
    ],
    vulnerableGroups: [
      'Tandır ve katı yakıt sobası kullanan kırsal kadınlar ve küçük çocuklar',
      'Yakıt yoksulluğu nedeniyle düşük kaliteli kömür kullanan haneler',
      'Anız ve yangın dumanına maruz kalan tarım bölgelerindeki solunum hastaları'
    ],
    geographicRelevance:
      'Türkiye’de Doğu ve Güneydoğu Anadolu kırsalında tezek/biyokütle ve tandır dumanı, Çukurova–Trakya–Güneydoğu’da mevsimsel anız yakma, Ege–Akdeniz’de orman yangını dumanı öne çıkar. Birleşik Krallık’ta DEFRA envanterine göre evsel odun yakma (domestic wood burning) ulusal PM2.5 emisyonlarının en büyük tekil kaynaklarından biridir.',
    relevantIndicators: ['pm25', 'pm10', 'asthma_copd', 'respiratory_disease'],
    indicatorDefinitions: [
      {
        name: 'Ev İçi PM2.5 & CO Maruziyeti',
        definition: 'Katı yakıt veya biyokütle yakılan konut iç mekanlarında ölçülen 24 saatlik PM2.5 ve CO düzeyleri.',
        unit: 'µg/m³ (PM2.5) · mg/m³ (CO)',
        averagingPeriod: '24 Saatlik Ortalama',
        guidelineThreshold: 'DSÖ 2021 iç ve dış ortam ayrımı gözetmeksizin PM2.5 24sa: 15 µg/m³, yıllık: 5 µg/m³',
        measurementBasis: 'Kişisel/iç mekan partikül monitörleri ve ulusal emisyon envanterleri (DEFRA NAEI)'
      }
    ],
    measurementUnits: ['µg/m³', 'mg/m³', '% katı yakıt kullanan hane'],
    relatedRegions: ['doguanadolu', 'guneydogu', 'akdeniz', 'ege', 'uk-england', 'uk-scotland', 'uk-nireland'],
    relatedTopics: ['topic-wildfires-smoke', 'topic-pm25', 'topic-co', 'topic-copd-asthma'],
    scientificReferences: [
      'WHO Guidelines for Indoor Air Quality: Household Fuel Combustion (2014). Geneva: WHO.',
      'DEFRA UK National Atmospheric Emissions Inventory (NAEI) — Domestic Combustion PM2.5 Report (2024).'
    ],
    structuredReferences: [
      {
        citation: 'World Health Organization (2014). WHO Guidelines for Indoor Air Quality: Household Fuel Combustion. Geneva: WHO.',
        url: 'https://www.who.int/publications/i/item/9789241548885'
      },
      {
        citation: 'DEFRA (2024). Emissions of air pollutants in the UK — Particulate matter (PM10 and PM2.5) from domestic burning.',
        url: 'https://www.gov.uk/government/statistics/emissions-of-air-pollutants'
      }
    ],
    studyLimitations:
      'Ev içi duman maruziyeti dış ortam ağlarıyla ölçülemez; hanehalkı yakıt türü anketleri gerçek iç ortam PM2.5 konsantrasyonunu yalnızca dolaylı (proxy) olarak yansıtır.',
    officialGuidelineThreshold: 'DSÖ: Ev içi yakıt yanmasında işlenmemiş kömür kullanımının sonlandırılması; PM2.5 ≤5 µg/m³ yıllık, ≤15 µg/m³ 24 saatlik.',
    measurementMethod: 'İç Mekan Kişisel PM2.5/CO Monitörleri, Uydu Termal Anomali (Anız/Yangın) ve Hanehalkı Enerji Anketleri'
  }
];
