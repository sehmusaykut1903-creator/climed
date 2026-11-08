import { KnowledgeTopic, TurkeyRegionProfile } from '../types';

export const SCIENTIFIC_KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  // ==========================================
  // SECTION 3: CLIMATE CHANGE & REGIONAL CLIMATE SCIENCE
  // ==========================================
  {
    id: 'topic-heatwaves',
    category: 'climate',
    title: 'Sıcak Hava Dalgaları ve Termal Sağlık Riski',
    titleEn: 'Heatwaves and Thermal Health Vulnerability',
    definition: 'Gündüz maksimum ve gece minimum hava sıcaklıklarının mevsim normallerinin en az 5°C üzerinde ardışık 3 veya daha fazla gün boyunca seyretmesi durumu.',
    biologicalMechanism: 'Ortam ısısı cilt sıcaklığını (>35°C) aştığında termoregülasyon için kutanöz vazodilatasyon ve terleme aktive olur. Bu fizyolojik yanıt dehidrasyon, intravasküler volüm tükenmesi, kan vizkozitesinde artış, ortostatik hipotansiyon ve renal perfüzyonda kritik düşüşe neden olur. Kardiyovasküler ilaç (ACEi, ARB, beta-bloker, diüretik) kullanan bireylerde kompanzasyon yetersiz kalarak kardiyovasküler kollaps veya prerenal azotemi gelişir.',
    environmentalDeterminants: [
      'Kentsel Isı Adası (UHI) etkisi ve gece radyasyon soğumasının engellenmesi',
      'Yüksek bağıl nem oranı (Wet-Bulb Globe Temperature artışı)',
      'Beton ve asfalt yüzey fraksiyonu (>%65)',
      'Hava sirkülasyonunu engelleyen kentsel geometri ve rüzgar koridorlarının kaybı'
    ],
    healthOutcomes: [
      'Isı bitkinliği ve klasik / eforlu sıcak çarpması',
      'Akut miyokard enfarktüsü ve aritmik kardiyak ölümler',
      'Prerenal akut böbrek hasarı (AKI) ve elektrolit dengesizliği',
      'Kronik kardiyopulmoner dekompansasyon'
    ],
    vulnerableGroups: [
      '65 yaş ve üzeri yaşlı nüfus',
      'Kardiyovasküler ve renal komorbiditesi olan hastalar',
      'Açık havada çalışan tarım, inşaat ve belediye işçileri',
      'Bebekler ve gebeler',
      'Klima erişimi olmayan sosyoekonomik açıdan dezavantajlı kentsel haneler'
    ],
    geographicRelevance: 'Akdeniz ve Güneydoğu Anadolu Bölgeleri (Adana, Şanlıurfa, Antalya, Diyarbakır) ile Marmara kentsel ısı adaları (İstanbul). Birleşik Krallık güneyi (London, South East) 2022 rekor sıcaklıklarında artan mortalite riski göstermiştir.',
    relevantIndicators: ['extreme_heat', 'avg_temp', 'heatwave_index', 'utci_max'],
    scientificReferences: [
      'Türksoy VA, et al. Toxics 2026;14(10):881. (DOI: 10.3390/toxics14100881)',
      'Romanello M, et al. Lancet Countdown 2024;404:1872-1924. (DOI: 10.1016/S0140-6736(24)01822-1)',
      'Baccini M, et al. Environ Health Perspect 2023;131(5):057004. (DOI: 10.1289/EHP11892)'
    ],
    studyLimitations: 'Geriye dönük acil servis kayıtlarında ev içi klima kullanım durumu ve gece maruziyet süresi tam ayrıştırılamamakta, ölüm belgelerinde sıcaklık nadiren birincil neden olarak kodlanmaktadır.',
    officialGuidelineThreshold: 'DSÖ ve WMO Kılavuzları: UTCI >32°C (Güçlü Sıcak Stresi), UTCI >38°C (Çok Güçlü Sıcak Stresi), UTCI >46°C (Aşırı Sıcak Stresi)',
    measurementMethod: 'MGM Sinoptik İstasyonları + ERA5-Land Biyometeorolojik Reanaliz Gridleri'
  },
  {
    id: 'topic-cold-exposure',
    category: 'climate',
    title: 'Aşırı Soğuk Maruziyeti ve Kış Mortalitesi',
    titleEn: 'Cold Exposure, Cold Waves and Excess Winter Mortality',
    definition: 'Ortam sıcaklığının bölgesel eşik değerlerin altına inmesi, dondurucu rüzgar soğutması (wind chill) ve ardışık don günlerinin ortaya çıkardığı termal stres.',
    biologicalMechanism: 'Soğuk hava uyarısıyla sempatik sinir sistemi aktive olur, periferik vazokonstriksiyon, taşikardi ve sistemik kan basıncında akut yükselme gerçekleşir. Fibrinojen ve trombosit agregasyonu artarak tromboz eğilimi tetiklenir. Soğuk ve kuru hava solunması havayolu mukozasında kuruma, siliyer klirens bozulması ve bronkokonstriksiyona neden olur.',
    environmentalDeterminants: [
      'Yüksek rakım ve karasal soğuk hava kütleleri (Sibirya antisiklonu)',
      'Yetersiz konut yalıtımı ve yakıt yoksulluğu (fuel poverty)',
      'Kömür ve katı biyokütle ısınmasına bağlı iç ve dış ortam duman birikimi'
    ],
    healthOutcomes: [
      'Akut koroner sendrom ve iskemik inme',
      'KOAH ve astım akut alevlenmeleri',
      'Aksidental hipotermi ve donma hasarları',
      'Viral solunum yolu enfeksiyonlarına duyarlılık artışı'
    ],
    vulnerableGroups: [
      'Düşük gelirli, yalıtımsız konutlarda yaşayan yaşlılar',
      'Raynaud fenomeni veya periferik arter hastalığı olanlar',
      'Serebrovasküler hastalık öyküsü bulunan bireyler'
    ],
    geographicRelevance: 'Doğu Anadolu (Erzurum, Kars, Ağrı), İç Anadolu platoları (Sivas, Yozgat) ile İskoçya (Highland) ve Kuzey İngiltere.',
    relevantIndicators: ['avg_temp', 'frost_days', 'pm10_heating'],
    scientificReferences: [
      'Gasparrini A, et al. Lancet 2015;386:369-375.',
      'UKHSA Cold Weather Plan for England 2024.'
    ],
    studyLimitations: 'Soğuğa bağlı ölümler genellikle maruziyetten 2 ila 3 hafta sonrasına kadar gecikmeli (lag 0-21) dağılım gösterdiğinden doğrudan nedensellik ilişkisi istatistiksel gecikmeli modellerle (DLNM) çözümlenmelidir.',
    officialGuidelineThreshold: 'İç ortam sıcaklığı minimum 18°C (DSÖ Konut ve Sağlık Kılavuzu).',
    measurementMethod: 'MGM İstasyonları, Copernicus ERA5 2m Sıcaklık'
  },
  {
    id: 'topic-drought-water-stress',
    category: 'climate',
    title: 'Kuraklık, Hidrolojik Stres ve İçme Suyu Güvenliği',
    titleEn: 'Drought, Hydrologic Stress and Drinking-Water Security',
    definition: 'Meteorolojik yağış azlığının (SPI < -1.5) hidrolojik su rezervlerinde, baraj doluluk oranlarında ve yeraltı akiferlerinde tükenmeye yol açması.',
    biologicalMechanism: 'Su rezervlerinin kritik eşiğin altına düşmesiyle içme ve sulama sularında çözünmüş ağır metaller, patojenler (E. coli, siyanobakteri toksinleri) ve mineral tuzları konsantre hale gelir. Tarımsal mahsul kaybı besin çeşitliliğini azaltarak mikro-besin yetersizliklerine ve gıda güvensizliğine yol açar.',
    environmentalDeterminants: [
      'Ardışık kurak aylar (Standartlaştırılmış Yağış İndeksi - SPI)',
      'Yeraltı suyu çekiminin beslenim hızını aşması',
      'Tarımsal sulamada vahşi salma sulama tekniklerinin kullanımı'
    ],
    healthOutcomes: [
      'Su kaynaklı enfeksiyon salgınları ve gastroenteritler',
      'Ağır metal ve mineral konsantrasyonuna bağlı nefrotoksisite',
      'Tarımsal geçim kaybına bağlı mental sağlık bozulması ve stres bozuklukları'
    ],
    vulnerableGroups: ['Kırsal tarım toplulukları', 'Kendi artezyen kuyularını kullanan köyler', 'Düşük gelirli haneler'],
    geographicRelevance: 'İç Anadolu (Konya Kapalı Havzası), Güneydoğu Anadolu (GAP bölgesi, Harran) ve Doğu Akdeniz havzaları.',
    relevantIndicators: ['drought_spi', 'water_quality', 'groundwater_depletion'],
    scientificReferences: [
      'DSİ Türkiye Su Durumu Raporu 2025.',
      'WHO Guidelines for Drinking-water Quality (4th ed).'
    ],
    studyLimitations: 'Yeraltı sularının kimyasal izlenmesi derin akifer heterojenliği nedeniyle ilçe düzeyinde interpolasyon güçlüğü barındırır.',
    officialGuidelineThreshold: 'SPI < -2.0 (Aşırı Kuraklık), İçilebilir Su Kalite İndeksi > 80',
    measurementMethod: 'MGM SPI Analizleri, DSİ Yeraltı ve Yüzey Suyu İstasyonları'
  },

  // ==========================================
  // SECTION 4: AIR POLLUTION AND HEALTH
  // ==========================================
  {
    id: 'topic-pm25',
    category: 'air_pollution',
    title: 'İnce Partikül Madde (PM2.5) ve Sistemik Vasküler Hasar',
    titleEn: 'Fine Particulate Matter (PM2.5) and Systemic Vascular Damage',
    definition: 'Aerodinamik çapı 2.5 mikrometre veya daha küçük olan, akciğer alveollerine kadar penetre olup kan-gaz bariyerini aşabilen ince havada asılı katı ve sıvı partiküller.',
    biologicalMechanism: 'Alveolokapiller bariyeri geçen ultra-ince partiküller veya partikül yüzeyine adsorbe olmuş poliaromatik hidrokarbonlar (PAH) ve geçiş metalleri (Fe, Cu, Ni, V), alveoler makrofajları aktive eder. Lokal pulmoner inflamasyonu takiben sistemik dolaşıma IL-6, TNF-alfa ve Pentraxin-3 (PTX3) salınır. Endotelde eNOS disfonksiyonu gelişir, mikrovasküler spazm ve trombosit hiperreaktivitesi akut koroner plak rüptürünü tetikler.',
    environmentalDeterminants: [
      'Motorlu taşıt egzoz gazları ve dizel partikül emisyonları',
      'Sanayi tesisleri, termik santraller ve çimento fabrikaları',
      'Kış aylarında kalitesiz linyit ve biyokütle ısınması',
      'Meteorolojik enverziyon tabakasının dumanı yüzeye hapsetmesi'
    ],
    healthOutcomes: [
      'İskemik kalp hastalığı, miyokard enfarktüsü ve inme',
      'Akciğer adenokarsinomu (IARC Grup 1 Kanserojen)',
      'Kronik obstrüktif akciğer hastalığı (KOAH) ve astım alevlenmeleri',
      'Düşük doğum ağırlığı ve erken fetal kayıp'
    ],
    vulnerableGroups: [
      'Koroner arter hastalığı ve kalp yetersizliği bulunan bireyler',
      'Akciğer hastalığı (Astım/KOAH) olanlar',
      'Gelişmekte olan akciğer dokusuna sahip çocuklar',
      'Yoğun trafik koridorlarında çalışanlar ve yaşayanlar'
    ],
    geographicRelevance: 'Türkiye genelinde Marmara sanayi kuşağı (Kocaeli, İstanbul, Bursa), İç Anadolu çanak şehirleri (Ankara, Düzce, Bolu) ve kömür havzaları (Zonguldak, Manisa). Birleşik Krallık\'ta Londra ve West Midlands kentsel merkezleri.',
    relevantIndicators: ['pm25', 'air_quality_aqi'],
    scientificReferences: [
      'Burnett R, et al. Lancet Planet Health 2024;8(2):e84-e94. (DOI: 10.1016/S2542-5196(24)00084-2)',
      'Dogan Karatas T, Turksoy VA, et al. J Clin Med 2026;15(14):5102. (DOI: 10.3390/jcm15145102)',
      'WHO Air Quality Guidelines 2021.'
    ],
    studyLimitations: 'Sabit kentsel arka plan monitörleri kişisel maruziyeti tam temsil etmeyebilir; cadde kanyonlarında mikro-ölçekli konsantrasyonlar 3 kata kadar yükselebilir.',
    officialGuidelineThreshold: 'DSÖ 2021 Kılavuzu: Yıllık Ortalama: 5 µg/m³, 24 Saatlik Eşik: 15 µg/m³. AB Hedef Değeri: 25 µg/m³.',
    measurementMethod: 'Beta Işını Zayıflama (BAM) ve TEOM Sürekli Ölçüm Cihazları (UHKİA ve AURN İstasyonları)'
  },
  {
    id: 'topic-no2',
    category: 'air_pollution',
    title: 'Azot Dioksit (NO2) ve Havayolu Hiperreaktivitesi',
    titleEn: 'Nitrogen Dioxide (NO2) and Airway Hyperreactivity',
    definition: 'Fosil yakıtların yüksek sıcaklıkta yanması sonucu oluşan, güçlü bir oksidan ve ikincil partikül/ozon öncülü olan reaktif azot gazı.',
    biologicalMechanism: 'NO2 solunum epitelindeki lipit ve proteinlerle reaksiyona girerek reaktif oksijen ve azot türleri (ROS/RNS) üretir. Bronşial mukozal permeabiliteyi artırır, alerjen penetrasyonunu kolaylaştırır ve eozinofilik hava yolu inflamasyonunu şiddetlendirir. Uzun süreli maruziyet çocuklarda akciğer fonksiyon gelişimini (FEV1) geri döndürülemez şekilde yavaşlatır.',
    environmentalDeterminants: [
      'Ağır vasıta ve dizel araç yoğunluklu kent içi ana arterler',
      'Termik santraller ve endüstriyel kazanlar',
      'Doğalgaz ocakları ve yetersiz havalandırılan iç ortamlar'
    ],
    healthOutcomes: [
      'Çocukluk çağı astım başlangıcı ve astım acil başvuruları',
      'Bronşit semptomlarında artış ve solunum yolu enfeksiyonları',
      'Kardiyovasküler mortalitede bağımsız artış'
    ],
    vulnerableGroups: ['Astımlı çocuklar', 'Okul çağındaki öğrenciler', 'Trafik polisleri ve kuryeler'],
    geographicRelevance: 'Büyük metropoller: İstanbul, Ankara, İzmir, Londra, Manchester, Birmingham arterleri.',
    relevantIndicators: ['no2'],
    scientificReferences: [
      'Samoli E, et al. Eur Respir J 2023;61(4):2201824. (DOI: 10.1183/13993003.01824-2022)',
      'DEFRA UK-AIR Annual Report 2024.'
    ],
    studyLimitations: 'NO2 konsantrasyonu yoldan uzaklaştıkça hızla azaldığından (exponential decay) mekansal interpolasyonlarda kara kullanım regresyonu (LUR) kullanılmalıdır.',
    officialGuidelineThreshold: 'DSÖ 2021 Kılavuzu: Yıllık Ortalama: 10 µg/m³, 24 Saatlik: 25 µg/m³.',
    measurementMethod: 'Kemilüminesans Analizörleri (Sürekli Ulusal İzleme İstasyonları)'
  },
  {
    id: 'topic-ozone-o3',
    category: 'air_pollution',
    title: 'Troposferik Ozon (O3) ve Fotokimyasal Oksidan Stres',
    titleEn: 'Ground-Level Ozone (O3) and Photochemical Oxidative Stress',
    definition: 'Güneş ışığı ve yüksek sıcaklık altında azot oksitlerin (NOx) ve uçucu organik bileşiklerin (VOC) fotokimyasal reaksiyonu sonucu oluşan ikincil kirletici.',
    biologicalMechanism: 'Ozon doğrudan bronkoalveoler epitel sıvısını oksitleyerek hücre membranlarında lipid peroksidasyonunu başlatır. Nörojenik C-liflerini uyararak derin nefes almada göğüs ağrısı ve refleks bronkokonstriksiyona yol açar. Sıcak hava dalgaları sırasında tepe ozon konsantrasyonu kardiyovasküler ölüm riskini katlayıcı sinerjistik etki gösterir.',
    environmentalDeterminants: [
      'Yüksek güneş radyasyonu ve yaz mevsimi sıcaklıkları (>28°C)',
      'Durgun hava ve termal inversiyon koşulları',
      'Trafik kaynaklı NOx ve bitkisel/endüstriyel VOC emisyonları'
    ],
    healthOutcomes: [
      'Solunum güçlüğü, öksürük ve akciğer kapasitesinde akut düşüş',
      'Astım ve KOAH alevlenmeleri nedeniyle hastane yatışları',
      'Kardiyorespiratuar mortalite artışı'
    ],
    vulnerableGroups: ['Açık havada spor yapanlar ve çalışanlar', 'Astım hastaları', 'Kronik akciğer hastaları'],
    geographicRelevance: 'Güneşli Akdeniz ve Ege kıyıları ile Londra güney banliyöleri ve kırsal rüzgaraltı bölgeler.',
    relevantIndicators: ['o3'],
    scientificReferences: ['Baccini M, et al. EHP 2023;131:057004.'],
    studyLimitations: 'Şehir merkezlerinde taze NO emisyonu ozonu tükettiğinden (titration effect), ozon seviyeleri şehir merkezinden ziyade rüzgar altı kırsal alanlarda daha yüksek çıkar.',
    officialGuidelineThreshold: 'DSÖ 2021 Kılavuzu: 8 Saatlik Maksimum: 100 µg/m³, Tepe Sezonu: 60 µg/m³.',
    measurementMethod: 'UV Fotometri Yöntemi'
  },

  // ==========================================
  // SECTION 5: WATER, SOIL & TOXICOLOGY
  // ==========================================
  {
    id: 'topic-lead-pb',
    category: 'toxicology',
    title: 'Kurşun (Pb) Toksisitesi ve Vasküler/Nörolojik Hasar',
    titleEn: 'Lead (Pb) Toxicity, Vascular Damage and Neurotoxicity',
    definition: 'Doğada parçalanmayan, kemik dokusunda 20-30 yıl kümülatif olarak depolanan ve güvenli maruziyet eşiği bulunmayan toksik ağır metal.',
    biologicalMechanism: 'Kurşun, hücresel düzeyde kalsiyum (Ca2+) ve çinko (Zn2+) iyonlarını taklit ederek protein fonksiyonlarını bozar, delta-aminolevulinik asit dehidrataz (ALAD) enzimini bloke ederek hem biyosentezini durdurur. Endotelyal nitrik oksit sentazı baskılayarak endotel hasarı, renal tübüler atrofi ve sistemik esansiyel hipertansiyon gelişimini tetikler. Beyin dokusunda kan-beyin bariyerini aşarak sinaptogenezi bozar.',
    environmentalDeterminants: [
      'Eski binalardaki kurşunlu boyalar ve kurşun borulu su dağıtım şebekeleri',
      'Akü geri kazanım tesisleri, metal döküm sanayisi ve lehimleme',
      'Tarihsel kurşunlu benzin kalıntılarıyla kontamine olmuş kentsel yol kenarı toprakları'
    ],
    healthOutcomes: [
      'Erişkinlerde arteriyel hipertansiyon, ateroskleroz ve kronik böbrek hastalığı',
      'Çocuklarda geri dönüşümsüz IQ kaybı, dikkat eksikliği ve davranışsal bozukluklar',
      'Mikrositik hipokrom anemi ve periferik nöropati (düşük el/ayak)'
    ],
    vulnerableGroups: [
      'Erken beyin gelişimi devam eden 0-6 yaş çocuklar',
      'Gebeler (maternal kemik demineralizasyonuyla fetüse kurşun aktarımı)',
      'Metal sanayi, inşaat ve akü işçileri'
    ],
    geographicRelevance: 'Endüstriyel metalurji bölgeleri (Kocaeli, Karabük, İskenderun) ile tarihi eski altyapılı kent merkezleri.',
    relevantIndicators: ['lead', 'heavy_metals'],
    scientificReferences: [
      'Gökçen E, Türksoy VA, et al. Toxics 2026;14(10):881.',
      'Şahin S, Türksoy VA, et al. Anatol Curr Med J 2025;7(2):114-121.',
      'Aydogan Kirmizi D, Turksoy VA, et al. Biol Trace Elem Res 2020;198:77-86.'
    ],
    studyLimitations: 'Kan kurşun düzeyi son 30-40 günün maruziyetini gösterir; yaşam boyu kümülatif yük ancak kemik X-ışını floresans (K-XRF) ile tam ölçülebilir.',
    officialGuidelineThreshold: 'DSÖ: Kurşun için güvenli kan düzeyi YOKTUR. CDC referans düzeyi: 3.5 µg/dL. İçme suyunda maksimum: 10 µg/L.',
    measurementMethod: 'İndüktif Eşleşmiş Plazma Kütle Spektrometrisi (ICP-MS) ve Grafit Fırınlı AAS'
  },
  {
    id: 'topic-cadmium-cd',
    category: 'toxicology',
    title: 'Kadmiyum (Cd) Toksisitesi, Nefropati ve Kemik Demineralizasyonu',
    titleEn: 'Cadmium (Cd) Toxicity, Nephropathy and Bone Demineralization',
    definition: 'Böbrek korteksinde metalotiyonein proteinine bağlanarak 15-30 yıl biyolojik yarı ömürle biriken son derece toksik metal.',
    biologicalMechanism: 'Kadmiyum renal proksimal tübüllerde birikir ve mitokondriyal elektron taşıma zincirini bozarak oksidatif strese yol açar. Proksimal tübüler disfonksiyon sonucu beta-2-mikroglobülinüri, aminoasidüri ve kalsiyüri gelişir. İdrarla kronik kalsiyum kaybı osteomalazi, osteoporoz ve kırıklara (Itai-Itai patolojisi) sebep olur. Ayrıca IARC Grup 1 insan akciğer ve prostat kanserojenidir.',
    environmentalDeterminants: [
      'Tütün tarımı ve sigara dumanı (sigara içenlerde kandaki Cd düzeyi 4-5 kat yüksektir)',
      'Fosfatlı kimyasal gübrelerle kontamine olmuş tarım toprakları ve pirinç/buğday gibi ekinlere transfer',
      'Pil imalatı, galvanizleme ve plastik stabilizasyon atıkları'
    ],
    healthOutcomes: [
      'Erken tübüler nefropati ve glomerüler filtrasyon hızı (GFR) kaybı',
      'Kemik mineral yoğunluğunda azalma ve patolojik kırıklar',
      'Akciğer ve prostat kanseri',
      'Maternal maruziyete bağlı gestasyonel diyabet riski'
    ],
    vulnerableGroups: ['Aktif ve pasif sigara dumanına maruz kalanlar', 'Tarımsal fosfatlı alanlarda yaşayanlar', 'Diyaliz ve böbrek hastaları'],
    geographicRelevance: 'İç Anadolu ve Çukurova tarım havzaları, tütün üretim koridorları.',
    relevantIndicators: ['cadmium', 'heavy_metals', 'soil_contamination'],
    scientificReferences: [
      'Onat T, Turksoy VA, et al. Biol Trace Elem Res 2021;199(4):1306-1315.',
      'Kılıç M, Türksoy VA, et al. JOSE 2026.',
      'EFSA Scientific Opinion on Cadmium in Food.'
    ],
    studyLimitations: 'Kandaki kadmiyum yakın dönem maruziyeti, idrardaki kadmiyum ise kümülatif renal gövde yükünü temsil eder; kreatinin düzeltmesi yapılmalıdır.',
    officialGuidelineThreshold: 'İçme suyunda maksimum: 3 µg/L. İdrar kadmiyum sınırı: 1 µg/g kreatinin.',
    measurementMethod: 'ICP-MS'
  },
  {
    id: 'topic-arsenic-as',
    category: 'toxicology',
    title: 'Arsenik (As) Maruziyeti, Su Kirliliği ve Karsinojenez',
    titleEn: 'Arsenic (As) Exposure, Water Contamination and Carcinogenesis',
    definition: 'Doğal jeotermal akiferlerde ve madencilik alanlarında inorganik formda bulunan, toksik metalloid.',
    biologicalMechanism: 'İnorganik trivalent arsenit [As(III)], hücresel enzimlerdeki sülfhidril (-SH) gruplarına yüksek afiniteyle bağlanarak hücresel solunumu felç eder. Pentavalent arsenat [As(V)] ise inorganik fosfatın yerini alarak ATP sentezini bozar. DNA tamir mekanizmalarını inhibe ederek kromozomal aberasyonlara ve epigenetik metilasyon anormalliklerine neden olur.',
    environmentalDeterminants: [
      'Jeotermal su kaynakları ve volkanik kayaç yapısından yeraltı suyuna sızma',
      'Altın ve metal madenciliği atık suları',
      'Pestisit ve ahşap koruyucu kimyasal geçmişi'
    ],
    healthOutcomes: [
      'Mesane, akciğer ve cilt kanserleri (hiperkeratoz ve hiperpigmentasyon)',
      'Periferik vasküler hastalık (Siyah Ayak Hastalığı - Blackfoot disease)',
      'Kardiyovasküler mortalite ve tip 2 diyabet yatkınlığı',
      'Mide doku element homeostazının bozulması'
    ],
    vulnerableGroups: ['Kırsal artezyen kuyu suyu tüketen yerleşimler', 'Madencilik havzası işçileri ve aileleri'],
    geographicRelevance: 'Batı ve İç Anadolu volkanik fay hatları (Kütahya, Manisa, Uşak jeotermal havzaları).',
    relevantIndicators: ['arsenic', 'water_chemicals'],
    scientificReferences: [
      'Aydin T, Turksoy VA. Toxics 2026;14(9):712.',
      'Navas-Acien A, et al. Environ Health Perspect 2019.'
    ],
    studyLimitations: 'Deniz ürünlerinde bulunan organik arsenik (arsenobetain) toksik değildir; toplam arsenik yerine toksik inorganik türleme (speciation) analizi yapılmalıdır.',
    officialGuidelineThreshold: 'DSÖ İçme Suyu Kılavuzu: 10 µg/L.',
    measurementMethod: 'Hidrür Oluşturmalı AAS ve HPLC-ICP-MS'
  },
  {
    id: 'topic-microplastics',
    category: 'toxicology',
    title: 'Mikroplastikler ve Hücresel Biyobirikim',
    titleEn: 'Microplastics and Systemic Bioaccumulation',
    definition: 'Boyutları 1 mikrometre ile 5 milimetre arasında değişen sentetik polimer parçacıkları.',
    biologicalMechanism: 'Sindirim veya solunum yoluyla alınan mikro ve nano-plastikler (MNP), gastrointestinal epitel bariyerini ve kan damarlarını aşarak dokulara yerleşir. Polimer yüzeylerindeki kimyasal katkı maddeleri (fitalatlar, bisfenol A) ve çevreden adsorbe ettikleri hidrofobik kirleticiler endokrin bozucu etki gösterir. Hücre içine alınan parçacıklar lizozomal hasar, reaktif oksijen üretimi ve kronik vasküler inflamasyon tetikler.',
    environmentalDeterminants: [
      'Plastik ambalajlar, pet şişeler ve sentetik tekstil lifleri',
      'Medikal enjektör, infüzyon seti ve insülin kalemi gibi polimerik cihazlar',
      'Atıksu arıtma çamurlarının tarımda kullanılması ve denizel besin zinciri'
    ],
    healthOutcomes: [
      'Vasküler endotel disfonksiyonu ve erken aterom plağı oluşumu',
      'Diyabetik hastalarda derinleşen inflamatuar yanıt',
      'İntestinal mikrobiyota disbiyozu ve mukozal bariyer hasarı'
    ],
    vulnerableGroups: ['Kronik medikal enjeksiyon uygulayan diyabetikler', 'Plastik geri dönüşüm işçileri', 'Bebekler'],
    geographicRelevance: 'Yoğun plastik ambalaj tüketilen kentsel merkezler ve atık deşarj nehir havzaları.',
    relevantIndicators: ['soil_contamination', 'water_chemicals'],
    scientificReferences: [
      'Felek D, Erkoç MF, Yaylacı M, Turksoy VA. Toxics 2025;13(11):926. (PMID: 41304478)'
    ],
    studyLimitations: '1 mikrometrenin altındaki nano-plastik fraksiyonunu insan dokularında spektroskopik olarak saptamak ileri Raman ve piroliz GC-MS teknolojisi gerektirir.',
    officialGuidelineThreshold: 'Henüz resmi yasal sınır değer bulunmamaktadır; EFSA ve DSÖ izleme protokolleri önermektedir.',
    measurementMethod: 'Mikro-FTIR, Raman Spektroskopisi ve Piroliz-GC/MS'
  },

  // ==========================================
  // SECTION 6: NUTRITION & ENVIRONMENTAL HEALTH
  // ==========================================
  {
    id: 'topic-sodium-salt',
    category: 'nutrition',
    title: 'Sodyum/Tuz Tüketimi ve Hipertansiyon Dinamikleri',
    titleEn: 'Sodium/Salt Consumption and Hypertension Dynamics',
    definition: 'Günlük diyetle alınan aşırı sodyum klorür miktarının hücresel ozmotik ve vasküler basınç üzerindeki etkisi.',
    biologicalMechanism: 'Aşırı sodyum alımı ekstrasellüler sıvı hacmini genişletir, renal tübüler sodyum tutulumu sempatik tonusu ve renin-anjiyotensin-aldosteron sistemini (RAAS) modüle eder. Endotelyal glikokaliks tabakası hasarlanarak nitrik oksit bağımlı vazodilatasyon geriler, sistemik vasküler direnç artar.',
    environmentalDeterminants: [
      'Geleneksel ekmek, salça, turşu ve salamura tüketim alışkanlıkları',
      'Paketli ultra-işlenmiş gıdalardaki yüksek gizli sodyum içeriği',
      'Restoran ve hazır yemek sektöründeki kontrolsüz tuz kullanımı'
    ],
    healthOutcomes: [
      'Esansiyel arteriyel hipertansiyon ve sol ventrikül hipertrofisi',
      'İnme ve serebrovasküler kanamalar',
      'Kronik böbrek hastalığı ilerlemesi ve proteinüri artışı',
      'Mide kanseri riskinde artış'
    ],
    vulnerableGroups: ['Tuz duyarlı hipertansiyonu olanlar', '65 yaş üstü bireyler', 'Kronik böbrek hastaları'],
    geographicRelevance: 'Türkiye genelinde günlük tüketim (SALTurk araştırması: 14.8-18 g/gün) DSÖ sınırının 3 katıdır. Karadeniz ve Güneydoğu Anadolu\'da tuzlu salamura tüketimi yüksektir.',
    relevantIndicators: ['salt_intake', 'nutrition_quality'],
    scientificReferences: [
      'Erdem Y, et al. SALTurk Study. J Hypertens 2017.',
      'WHO Guideline: Sodium intake for adults and children.'
    ],
    studyLimitations: 'Ankete dayalı diyet sorgulamaları tüketimi %30-40 oranında eksik tahmin eder; altın standart 24 saatlik idrarda sodyum atılımıdır.',
    officialGuidelineThreshold: 'DSÖ Kılavuzu: Günlük maksimum 5 gram tuz (2 gram sodyum).',
    measurementMethod: '24 Saatlik İdrar Sodyum Analizi ve Besin Tüketim Sıklık Anketleri (TÜİK/TBSA)'
  },
  {
    id: 'topic-ultra-processed-foods',
    category: 'nutrition',
    title: 'Ultra-İşlenmiş Gıdalar ve Metabolik Sendrom',
    titleEn: 'Ultra-Processed Foods and Cardiometabolic Disorders',
    definition: 'Endüstriyel formülasyonlarla üretilen, hidrojenize yağ, emülgatör, yapay tatlandırıcı ve koruyucular içeren NOVA Sınıf 4 gıdalar.',
    biologicalMechanism: 'Ultra-işlenmiş gıdalar düşük lif ve yüksek glisemik yükleri sebebiyle bağırsak mikrobiyota çeşitliliğini bozar, mukus tabakasını inceltir ve sistemik düşük dereceli endotoksemiye (LPS geçişi) yol açar. Bu süreç adiposit hipertrofisini, insülin direnci ve non-alkolik karaciğer yağlanmasını (NAFLD) tetikler.',
    environmentalDeterminants: [
      'Gıda çölleri (taze sebze/meyveye erişimi olmayan düşük gelirli kentsel mahalleler)',
      'Yoğun gıda pazarlaması ve ucuz endüstriyel kalorilerin mevcudiyeti',
      'Hızlı şehir yaşamı ve geleneksel ev yemekleri kültürünün aşınması'
    ],
    healthOutcomes: [
      'Tip 2 diyabet, visceral obezite ve metabolik sendrom',
      'Vasküler endotelyal inflamasyon ve koroner bypass gereksinimi',
      'Kolorektal kanser ve erken tüm-nedenli mortalite'
    ],
    vulnerableGroups: ['Çocuklar ve adölesanlar', 'Düşük gelirli kentsel işçi aileleri'],
    geographicRelevance: 'Büyükşehirlerin banliyöleri ve işçi havzaları (İstanbul çevre ilçeleri, Kocaeli, Ankara sanayi aksı).',
    relevantIndicators: ['ultra_processed', 'fiber_intake'],
    scientificReferences: [
      'Zekey FS, Turksoy VA, et al. Healthcare 2026;14(4):412.',
      'Monteiro CA, et al. Lancet Planet Health 2021.'
    ],
    studyLimitations: 'NOVA sınıflaması karma yemeklerde endüstriyel içerik yüzdesini bazen kesin ayrıştıramayabilir.',
    officialGuidelineThreshold: 'Toplam günlük kalorinin %15\'inden az olması tavsiye edilir.',
    measurementMethod: 'NOVA Gıda Sınıflandırma Sistemi ve Hanehalkı Bütçe Araştırmaları'
  },

  // ==========================================
  // SECTION 7: REGIONAL DISEASE EPIDEMIOLOGY
  // ==========================================
  {
    id: 'topic-ischemic-heart-disease',
    category: 'disease_epidemiology',
    title: 'İskemik Kalp Hastalıkları ve Çevresel Tetikleyiciler',
    titleEn: 'Ischemic Heart Disease and Environmental Triggers',
    definition: 'Miyokard dokusunu besleyen koroner arterlerin aterosklerotik plaklar ve spazmlarla daralması veya tıkanması sonucu gelişen akut ve kronik kalp patolojileri.',
    biologicalMechanism: 'Çevresel PM2.5 partikülleri, ağır metaller (kurşun, kadmiyum) ve akut sıcaklık stresi; Pentraxin-3, CRP ve okside-LDL seviyelerini artırarak koroner vasküler endoteli destabilize eder. Sıcak hava dalgalarında gelişen hemokonsantrasyon veya kış soğuğundaki akut vazokonstriksiyon mevcut koroner plak üzerinde trombüs oluşumunu tetikler.',
    environmentalDeterminants: [
      'Yıllık yüksek PM2.5 ve NO2 konsantrasyonları',
      'Aşırı sıcak hava dalgaları (UTCI >38°C) ve tropikal geceler',
      'İçme suyu ve besin zincirinde kurşun ve kadmiyum birikimi',
      'Gürültü kirliliği (>55 dB Lden) kaynaklı nöroendokrin stres'
    ],
    healthOutcomes: ['Akut ST-Segment Yükselmeli Miyokard Enfarktüsü (STEMI)', 'Anjina Pektoris', 'Ani kardiyak ölüm'],
    vulnerableGroups: ['Diyabetik ve hipertansif hastalar', 'Erkekler (>45 yaş) ve kadınlar (>55 yaş)', 'Sosyal izolasyondaki yalnız yaşlılar'],
    geographicRelevance: 'Türkiye\'de Karadeniz ve Marmara bölgelerinde koroner mortalite oranları TÜİK verilerine göre en yüksek sıralardadır. Birleşik Krallık\'ta North East ve Glasgow bölgesinde tarihsel yüksek mortalite izlenir.',
    relevantIndicators: ['pm25', 'extreme_heat', 'lead', 'salt_intake'],
    scientificReferences: [
      'Gökçen E, Türksoy VA, et al. Toxics 2026;14(10):881.',
      'T.C. Sağlık Bakanlığı Sağlık İstatistikleri Yıllığı 2024.'
    ],
    studyLimitations: 'Ölüm bildirim sisteminde kardiyak arrest gibi genel terminal kodların primer tanı yerine yazılması gerçek iskemik mortalite oranını maskeleyebilir.',
    officialGuidelineThreshold: 'DSÖ Bulaşıcı Olmayan Hastalıklar Küresel Eylem Planı Hedefi: Erken kardiyovasküler ölümlerin %25 azaltılması.',
    measurementMethod: 'TÜİK Ölüm Nedeni İstatistikleri (ICD-10 I20-I25), SGK Medula Hastane Yatış Kayıtları'
  },
  {
    id: 'topic-copd-asthma',
    category: 'disease_epidemiology',
    title: 'KOAH, Astım ve Solunum Yolu Epidemiyolojisi',
    titleEn: 'COPD, Asthma and Respiratory Epidemiology',
    definition: 'Hava yollarının kalıcı daralması (KOAH) veya geri dönüşümlü bronkospazmı (Astım) ile karakterize, mortalite ve morbiditesi yüksek kronik solunum hastalıkları.',
    biologicalMechanism: 'İnhale edilen partiküller ve NO2/SO2 gazları hava yolu epiteline doğrudan çarparak serbest radikaller üretir, antioksidan rezervleri tüketir ve nötrofilik/eozinofilik infiltrasyona yol açar. Mukus hipersekresyonu ve bronşiyal duvarda yeniden şekillenme (remodeling) hava akımı kısıtlılığını kalıcı hale getirir.',
    environmentalDeterminants: [
      'PM10 ve PM2.5 partikül konsantrasyonu',
      'Isınmada kalitesiz kömür kullanımı ve kış enverziyonu',
      'Trafik kaynaklı NO2 ve yaz ozonu (O3)',
      'Polen yoğunluğu ve çöl tozu fırtınaları'
    ],
    healthOutcomes: ['Akut KOAH alevlenmesi nedeniyle YBÜ yatışı', 'Status Asthmaticus', 'Kronik solunum yetmezliği'],
    vulnerableGroups: ['Sigara geçmişi olanlar', 'Alerjik atopik çocuklar', 'Maden ve tekstil işçileri'],
    geographicRelevance: 'İç Anadolu kış çanakları (Düzce, Afyon, Konya), Güneydoğu Anadolu (toz taşınımı) ve İskoçya sanayi havzaları.',
    relevantIndicators: ['pm10', 'pm25', 'no2'],
    scientificReferences: [
      'Gulliver J, et al. Environ Sci Technol 2023;57(30):11200-11212.',
      'GARD Türkiye Kronik Solunum Hastalıkları Raporu.'
    ],
    studyLimitations: 'Spirometri testi yapılmadan yalnızca semptomla konulan tanılar prevalans verisinde yanılgı yaratabilir.',
    officialGuidelineThreshold: 'GOLD Kılavuzu: Post-bronkodilatör FEV1/FVC < 0.70 KOAH tanısı.',
    measurementMethod: 'Sağlık Bakanlığı Kronik Hastalıklar Veri Tabanı (ICD-10 J44-J45)'
  },
  {
    id: 'topic-chronic-kidney-disease',
    category: 'disease_epidemiology',
    title: 'Kronik Böbrek Hastalığı ve Çevresel Toksik Nefropati',
    titleEn: 'Chronic Kidney Disease and Environmental Toxic Nephropathy',
    definition: 'Böbrek glomerüler filtrasyon hızının en az 3 ay boyunca <60 mL/dk/1.73m² olması veya kalıcı böbrek hasarı bulgularının varlığı.',
    biologicalMechanism: 'Böbrekler vücut kan akımının %20-25\'ini aldıkları için dolaşımdaki ağır metallere (kadmiyum, kurşun, arsenik) en yoğun maruz kalan organdır. Proksimal tübüllerde biriken metaller mitokondriyal apoptozise ve interstisyel fibrozise yol açar. Yaz aylarında aşırı sıcak ve yetersiz hidrasyon (tekrarlayan subklinik dehidrasyon), tarım işçilerinde mezoamerikan nefropatisi benzeri kronik interstisyel nefriti indükler.',
    environmentalDeterminants: [
      'İçme suyu ve tarımsal gıdalarda kadmiyum ve kurşun kontaminasyonu',
      'Tarımsal pestisit karışımları',
      'Yüksek sıcaklıkta açık hava eforu ve dehidrasyon döngüleri'
    ],
    healthOutcomes: ['Son dönem böbrek yetmezliği ve hemodiyaliz ihtiyacı', 'Renal anemi ve kemik-mineral bozukluğu', 'Kardiyorenal mortalite'],
    vulnerableGroups: ['Tarım işçileri', 'Ağır sanayi metal işçileri', 'Hipertansiyon ve diyabet hastaları'],
    geographicRelevance: 'İç Anadolu (Yozgat, Kırşehir tarım havzaları), Çukurova pamuk havzası ve Güneydoğu.',
    relevantIndicators: ['cadmium', 'lead', 'extreme_heat'],
    scientificReferences: [
      'Tolunay HE, Türksoy VA, et al. EJOGRB 2016;198:73-77.',
      'Türksoy VA, et al. J Trace Elem Med Biol 2024;84:127410.'
    ],
    studyLimitations: 'Serum kreatinin kas kütlesine bağlı olduğundan erken evre tübüler nefropatiyi göstermede yetersiz kalabilir; sistatin-C ve KIM-1 gibi biyobelirteçler gereklidir.',
    officialGuidelineThreshold: 'KDIGO Kılavuzu: eGFR < 60 mL/dk veya İdrar Albümin/Kreatinin Oranı > 30 mg/g.',
    measurementMethod: 'T.C. Sağlık Bakanlığı Renal Kayıt Sistemi, TPRENS Kohortu'
  }
];

// ==========================================
// SECTION 8: SEVEN GEOGRAPHICAL REGIONS OF TURKEY
// ==========================================
export const TURKEY_REGION_PROFILES: TurkeyRegionProfile[] = [
  {
    id: 'marmara',
    name: 'Marmara Bölgesi',
    provincesCount: 11,
    provinces: ['İstanbul', 'Edirne', 'Kırklareli', 'Tekirdağ', 'Çanakkale', 'Kocaeli', 'Yalova', 'Sakarya', 'Bursa', 'Bilecik', 'Balıkesir'],
    climateCharacteristics: 'Geçiş iklimi; Karadeniz, Akdeniz ve karasal iklim kesişimi. Nemli yazlar, ılıman ve yağışlı kışlar, yoğun kentsel ısı adası formasyonu.',
    environmentalPressures: [
      'Türkiye sanayi üretiminin %50\'sinden fazlasının toplandığı Kocaeli-İstanbul-Bursa hattında yoğun emisyonlar',
      'Yoğun trafik ve liman lojistik faaliyetlerinden kaynaklanan yüksek PM2.5 ve NO2 konsantrasyonları',
      'Ergene ve Marmara Denizi havzalarında yoğun kimyasal ve endüstriyel atıksu deşarj baskısı',
      'Yüksek nüfus yoğunluğu (>3.000 kişi/km²) ve kentsel yeşil alan azlığı'
    ],
    majorHealthConcerns: [
      'Kardiyovasküler hastalıklar ve akut miyokard enfarktüsü insidansı',
      'Trafik kirliliğine bağlı çocukluk çağı astımı ve alerjik rinit',
      'Kentsel ısı dalgalarında aşırı yaşlı mortalitesi',
      'Mesleki metal ve kimyasal maruziyetler'
    ],
    socioeconomicContext: 'En yüksek kişi başına düşen GSYİH ve sağlık hizmetlerine en kolay erişim; ancak yüksek çevresel adaletsizlik ve hava kirliliği maruziyet eşitsizliği.',
    vulnerableGroups: ['Metropol ana arter kenarında yaşayan dar gelirliler', 'Organize sanayi işçileri', 'Huzurevlerinde yaşayan yaşlılar'],
    keyIndicatorsSummary: {
      avg_pm25: '36.4 µg/m³',
      avg_no2: '38.2 µg/m³',
      heatwave_days: '14 gün/yıl',
      water_quality_index: '58/100 (Orta-Riskli)'
    },
    scientificSummary: 'Marmara havzası, yüksek endüstriyel emisyonlar ile kentsel ısı adalarının birleştiği en kritik risk bölgesidir. Yapılan çalışmalarda trafik kaynaklı PM2.5 ve NO2 maruziyetinin akut kardiyak yatışlarla doğrudan korelasyon gösterdiği saptanmıştır.'
  },
  {
    id: 'ege',
    name: 'Ege Bölgesi',
    provincesCount: 8,
    provinces: ['İzmir', 'Aydın', 'Muğla', 'Manisa', 'Denizli', 'Uşak', 'Afyonkarahisar', 'Kütahya'],
    climateCharacteristics: 'Tipik Akdeniz iklimi; sıcak ve kurak yazlar, ılık ve yağışlı kışlar. İç Ege\'ye doğru karasallık ve kış don günleri artar.',
    environmentalPressures: [
      'Gediz ve Büyük Menderes nehir havzalarında endüstriyel boyama ve tarımsal pestisit deşarjları',
      'Aliağa sanayi ve rafineri bölgesi ağır metal ve kükürt dioksit (SO2) emisyonları',
      'Yaz aylarında şiddetlenen orman yangınları ve yoğun duman dumanı (partikül dalgaları)',
      'Jeotermal enerji santrallerinden kaynaklanan hidrojen sülfür (H2S) ve yeraltı suyu arsenik zenginleşmesi'
    ],
    majorHealthConcerns: [
      'Yaz sıcak dalgalarına bağlı renal ve kardiyovasküler stres',
      'Tarımsal organofosfatlı pestisit maruziyetine bağlı nörotoksisite',
      'Jeotermal havzalarda solunum yolu irritasyonları',
      'Orman yangını dumanlarına bağlı akut astım krizleri'
    ],
    socioeconomicContext: 'Gelişmiş turizm, tarım ve sanayi karması; yaz aylarında turizmle nüfusun 4-5 katına çıkması acil sağlık altyapısını zorlamaktadır.',
    vulnerableGroups: ['Mevsimlik tarım işçileri', 'Yangın söndürme ekipleri', 'Kırsal artezyen tüketen topluluklar'],
    keyIndicatorsSummary: {
      avg_pm25: '28.1 µg/m³',
      avg_no2: '24.5 µg/m³',
      heatwave_days: '22 gün/yıl',
      water_quality_index: '64/100'
    },
    scientificSummary: 'Ege bölgesi yaz kuraklığı ve orman yangını dumanı sinerjisinin en belirgin olduğu alandır. Gediz ve Menderes havzalarındaki kimyasal transfer faktörleri tarımsal ürünlerde ağır metal izlenmesini zorunlu kılmaktadır.'
  },
  {
    id: 'akdeniz',
    name: 'Akdeniz Bölgesi',
    provincesCount: 8,
    provinces: ['Antalya', 'Isparta', 'Burdur', 'Mersin', 'Adana', 'Hatay', 'Osmaniye', 'Kahramanmaraş'],
    climateCharacteristics: 'Subtropikal Akdeniz iklimi; aşırı sıcak ve nemli yazlar (>40°C), tropikal geceler (>25°C), ılık kışlar. Çukurova havzasında yüksek bağıl nem termal stresi ekstrem boyuta taşır.',
    environmentalPressures: [
      'Yüksek nem ve aşırı sıcaklığın birleştiği tehlikeli UTCI (>40°C) periyotları',
      'Çukurova yoğun tarımsal ilaçlama ve seracılık kimyasalları',
      'İskenderun körfezi ağır demir-çelik sanayisi ve termik santral emisyonları',
      'Yaz yangınları ve kuraklık nedeniyle yeraltı suyu tuzlanması'
    ],
    majorHealthConcerns: [
      'Aşırı sıcak çarpması, dehidrasyon ve elektrolit dengesizliği',
      'Antihipertansif ilaç kullananlarda ani hipotansiyon ve senkop',
      'Tarım işçilerinde tekrarlayan ısı nefropatisi (CKD)',
      'Vektör kaynaklı hastalıkların (tatarcık humması, Batı Nil) yayılım riski'
    ],
    socioeconomicContext: 'Geniş tarım arazileri, göçmen mevsimlik tarım işçisi yoğunluğu, kıyı şeridinde devasa turizm tesisleri.',
    vulnerableGroups: ['Mevsimlik sera ve pamuk işçileri', 'Açık hava inşaat işçileri', 'Kronik diüretik kullanan yaşlılar'],
    keyIndicatorsSummary: {
      avg_pm25: '31.2 µg/m³',
      avg_no2: '26.8 µg/m³',
      heatwave_days: '34 gün/yıl',
      water_quality_index: '69/100'
    },
    scientificSummary: 'Akdeniz havzası, iklim değişikliğinin sağlık etkilerini en erken ve şiddetli hisseden bölgedir. Sıcak hava dalgalarında acil kardiyovasküler başvuruların 2.1 kat arttığı literatürde doğrulanmıştır.'
  },
  {
    id: 'icanadolu',
    name: 'İç Anadolu Bölgesi',
    provincesCount: 13,
    provinces: ['Ankara', 'Konya', 'Kayseri', 'Eskişehir', 'Sivas', 'Kırıkkale', 'Aksaray', 'Karaman', 'Kırşehir', 'Nevşehir', 'Niğde', 'Yozgat', 'Çankırı'],
    climateCharacteristics: 'Tipik karasal step iklimi; kışlar çok soğuk ve karlı, yazlar sıcak ve kurak. Yüksek gece-gündüz sıcaklık farkı (diyurnal dalgalanma).',
    environmentalPressures: [
      'Kış aylarında çanak topoğrafyası ve inversiyona bağlı partikül birikimi (PM10/PM2.5)',
      'Konya Kapalı Havzası ve Tuz Gölü çevresinde derin hidrolojik kuraklık ve obruk oluşumu',
      'Tarımda aşırı yeraltı suyu kullanımı ve toprak tuzlanması',
      'İlkbahar aylarında rüzgar erozyonu ve atmosferik toz fırtınaları'
    ],
    majorHealthConcerns: [
      'Kış aylarında KOAH ve astım alevlenmeleri',
      'Vasküler hastalıklar ve diyet kaynaklı kardiyovasküler cerrahi yükü',
      'Geleneksel tuzlu beslenme ve rafine yağlara bağlı hipertansiyon',
      'Soğuk dalgalarında ani koroner tromboz olayları'
    ],
    socioeconomicContext: 'Türkiye\'nin tahıl ambarı; başkent Ankara dışında kırsal yerleşimlerde sağlık merkezlerine coğrafi mesafe uzundur.',
    vulnerableGroups: ['Kırsal alanda yaşayan yaşlı çiftçiler', 'Kömür sobası kullanan haneler', 'Kardiyovasküler hastalar'],
    keyIndicatorsSummary: {
      avg_pm25: '33.8 µg/m³',
      avg_no2: '31.4 µg/m³',
      heatwave_days: '16 gün/yıl',
      water_quality_index: '61/100 (Kuraklık Baskısı)'
    },
    scientificSummary: 'İç Anadolu, Prof. Dr. Vugar Ali Türksoy ve çalışma grubunun damar hastalıkları, beslenme alışkanlıkları ve ağır metal biyomonitörizasyonu araştırmalarının odak noktasıdır (Yozgat kohortları).'
  },
  {
    id: 'karadeniz',
    name: 'Karadeniz Bölgesi',
    provincesCount: 18,
    provinces: ['Zonguldak', 'Sinop', 'Bartın', 'Karabük', 'Kastamonu', 'Çorum', 'Amasya', 'Samsun', 'Tokat', 'Ordu', 'Giresun', 'Trabzon', 'Rize', 'Artvin', 'Gümüşhane', 'Bayburt', 'Bolu', 'Düzce'],
    climateCharacteristics: 'Her mevsim bol yağışlı okyanusal/ılıman iklim; yüksek bağıl nem, dik topoğrafya, iç kesimlere geçit vermeyen dağ sıraları.',
    environmentalPressures: [
      'Aşırı sağanak yağışlara bağlı ani sel, taşkın ve heyelan felaketleri',
      'Batı Karadeniz (Zonguldak, Karabük, Çatalağzı) kömür madenciliği ve ağır termik santral emisyonları',
      'Fındık ve çay tarımında dik yamaçlarda kullanılan kimyasal gübrelerin akarsulara karışması',
      'Kıyı erozyonu ve denizel mikroplastik kirliliği'
    ],
    majorHealthConcerns: [
      'Sel sonrası içme suyu kontaminasyonuna bağlı gastroenterit salgınları',
      'Maden işçilerinde pnömokonyoz ve mesleki solunum yetmezliği',
      'Yüksek nem ve küf kaynaklı kronik alerjik bronşit',
      'Doğal afet sonrası travma sonrası stres bozukluğu (TSSB)'
    ],
    socioeconomicContext: 'Dağınık kırsal yerleşim yapısı (yamaç evleri); ulaşım ve afet anında tahliye güçlükleri barındırır.',
    vulnerableGroups: ['Maden işçileri', 'Dere yataklarında yaşayan haneler', 'Ulaşımı güç yamaç köylerindeki yaşlılar'],
    keyIndicatorsSummary: {
      avg_pm25: '29.5 µg/m³',
      avg_no2: '21.0 µg/m³',
      heatwave_days: '8 gün/yıl',
      water_quality_index: '78/100'
    },
    scientificSummary: 'Karadeniz, ani hidrolojik afetlerin ve kömür madenciliği mesleki maruziyetlerinin belirleyici olduğu coğrafyadır. Sel sonrası içme suyu sanitasyonu en kritik halk sağlığı önceliğidir.'
  },
  {
    id: 'doguanadolu',
    name: 'Doğu Anadolu Bölgesi',
    provincesCount: 14,
    provinces: ['Erzurum', 'Erzincan', 'Kars', 'Ağrı', 'Iğdır', 'Ardahan', 'Van', 'Muş', 'Bitlis', 'Hakkâri', 'Malatya', 'Elazığ', 'Bingöl', 'Tunceli'],
    climateCharacteristics: 'Sert karasal yüksek dağ iklimi; kışlar çok uzun (-35°C\'ye varan donlar), 5-6 ay kar örtüsü, kısa ve ılık yazlar.',
    environmentalPressures: [
      'Iğdır ovası ve Erzurum çanağında kış inversiyonuna bağlı ekstrem PM10 ve kükürt dumanı birikimi',
      'Yoğun kar yağışı, çığ düşmesi ve aylarca süren yol kapanmaları',
      'Kırsal kesimde tezek ve biyokütle yakılmasına bağlı iç ortam duman maruziyeti',
      'Sınır ötesi nükleer ve kimyasal risk faktörleri (Metsamor santrali yakınlığı)'
    ],
    majorHealthConcerns: [
      'Şiddetli soğuğa bağlı kardiyovasküler ölümler ve donmalar',
      'İç ortam biyokütle dumanına bağlı kadınlarda KOAH ve pulmoner hipertansiyon',
      'Kırsal sağlık merkezlerine kışın erişememe kaynaklı anne/bebek sağlığı riskleri',
      'Tuzlu tandır ekmeği ve et ağırlıklı beslenmeye bağlı mide kanseri prevalansı'
    ],
    socioeconomicContext: 'Türkiye\'nin en düşük kişi başına düşen geliri, yüksek kırsal göç ve engebeli arazi şartları.',
    vulnerableGroups: ['Yüksek rakımlı köy sakinleri', 'Tandır başında çalışan kırsal kadınlar', 'Yetersiz ısınan evlerdeki çocuklar'],
    keyIndicatorsSummary: {
      avg_pm25: '35.0 µg/m³',
      avg_no2: '18.4 µg/m³',
      heatwave_days: '6 gün/yıl',
      water_quality_index: '74/100'
    },
    scientificSummary: 'Doğu Anadolu, aşırı soğuk iklim koşullarının ve kış kirliliği inversiyonunun halk sağlığı üzerindeki yükünü yansıtır. İç ortam hava kalitesi en acil müdahale alanıdır.'
  },
  {
    id: 'guneydogu',
    name: 'Güneydoğu Anadolu Bölgesi',
    provincesCount: 9,
    provinces: ['Gaziantep', 'Diyarbakır', 'Şanlıurfa', 'Batman', 'Mardin', 'Siirt', 'Şırnak', 'Adıyaman', 'Kilis'],
    climateCharacteristics: 'Belirgin karasal Akdeniz/Çöl kenarı iklimi; yazlar aşırı sıcak ve kuru (45°C üzeri), kışlar ılık ve az yağışlı.',
    environmentalPressures: [
      'Yaz aylarında 40-50 günü aşan ekstrem sıcak hava dalgaları',
      'Suriye ve Irak çöllerinden kaynaklanan yoğun toz ve kum fırtınaları (Sahra/Arap tozu)',
      'GAP sulamasıyla birlikte drenaj kanallarında su birikimi ve vektör çoğalması',
      'Hızlı ve plansız kentsel büyüme, su şebekesi yetersizlikleri'
    ],
    majorHealthConcerns: [
      'Çöl tozu fırtınaları sırasında astım krizleri ve solunum acilleri',
      'Aşırı sıcak dalgalarında senkop, böbrek yetmezliği ve kardiyak arrest',
      'Kutanöz Leishmaniasis (Şark Çıbanı) ve su kaynaklı enterik enfeksiyonlar',
      'Açık alanda çalışan tarım ve inşaat işçilerinde sıcak felçleri'
    ],
    socioeconomicContext: 'Geniş aile yapısı, genç nüfus oranı yüksek, yoğun sığınmacı nüfusu ve mevsimlik tarım işçiliği merkezi.',
    vulnerableGroups: ['Çadır kamplarında yaşayan mevsimlik işçiler', 'Çocuklar', 'Kronik kardiyovasküler hastalar'],
    keyIndicatorsSummary: {
      avg_pm25: '39.8 µg/m³',
      avg_no2: '29.2 µg/m³',
      heatwave_days: '42 gün/yıl',
      water_quality_index: '55/100'
    },
    scientificSummary: 'Güneydoğu Anadolu, çöl tozu fırtınaları ve aşırı sıcak dalgalarının en yoğun hissedildiği coğrafyadır. Toz taşınımı dönemlerinde acil solunum başvuruları %60\'a varan oranlarda yükselmektedir.'
  }
];
