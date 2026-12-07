import { KnowledgeTopic } from '../../types';

export const TOXICOLOGY_KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'topic-arsenic-as',
    category: 'toxicology',
    title: 'Arsenik (As) Maruziyeti, Jeotermal Akiferler ve Karsinojenez',
    titleEn: 'Arsenic (As) Exposure, Geothermal Aquifers and Carcinogenesis',
    definition:
      'Volkanik/jeotermal kayaçlarda doğal olarak (jeojenik) ve madencilik/endüstriyel atıklarda antropojenik olarak bulunan; inorganik formları [As(III), As(V)] IARC Grup 1 kesin insan kanserojeni kabul edilen toksik metalloiddir.',
    biologicalMechanism:
      'Trivalent arsenit [As(III)] enzimlerdeki sülfhidril (-SH) gruplarına bağlanarak pirüvat dehidrogenazı ve hücresel enerji üretimini inhibe eder; pentavalent arsenat [As(V)] inorganik fosfatı taklit ederek ATP sentezini bozar. Oksidatif stres, DNA onarım inhibisyonu, epigenetik metilasyon bozulması ve endotel disfonksiyonu oluşturur.',
    exposurePathway:
      'İnorganik arsenik içeren yeraltı/içme sularının yutulması, kontamine sulama suyuyla yetiştirilen pirinç ve tahılların tüketimi, madencilik ve izabe tozlarının solunması.',
    environmentalDeterminants: [
      'Volkanik fay hatları ve jeotermal akiferlerden yeraltı suyuna doğal çözünme',
      'Altın, bakır ve metal madenciliği atık havuzları ve drenajları',
      'Kuraklık sırasında derin artezyen kuyularına geçişle artan konsantrasyon',
      'Geçmişte kullanılan arsenikli ahşap koruyucular ve tarım ilaçları'
    ],
    healthOutcomes: [
      'Cilt (hiperkeratoz, pigmentasyon), mesane ve akciğer kanserleri',
      'Periferik arter hastalığı, ateroskleroz ve hipertansiyon',
      'Tip 2 diyabet yatkınlığı ve periferik nöropati',
      'Gastrik mukoza element homeostazında bozulma'
    ],
    targetOrgans: ['Cilt', 'Mesane', 'Akciğer', 'Vasküler Endotel', 'Periferik Sinir Sistemi', 'Mide Mukozası'],
    biomarkers: {
      environmentalMatrix: 'İçme suyu ve yeraltı suyu analizi (µg/L; toplam As ve HPLC-ICP-MS ile inorganik As(III)/As(V) türlemesi).',
      humanBiomonitoring: 'İdrar inorganik arsenik + MMA + DMA (µg/L veya µg/g kreatinin, son 1–3 gün); tam kan (µg/L, akut maruziyet); tırnak/saç (µg/g, kronik birikim); mide biyopsi dokusu (ICP-MS).',
      distinctionNote: 'İçme suyu analizi dış çevresel maruziyet kaynağını (intake potential) gösterir; kan, idrar, serum ve doku biyomonitörizasyonu ise bireyin gerçek içsel dozunu (internal dose) ve metabolik türleme profilini yansıtır. Deniz ürünlerindeki organik arsenobetain idrarda toplam As değerini yükseltebilir ancak toksik değildir.'
    },
    vulnerableGroups: ['Arıtmasız kuyu suyu kullanan kırsal yerleşimler', 'Jeotermal ve madencilik havzası sakinleri', 'Gebeler ve çocuklar'],
    geographicRelevance:
      'Türkiye’de Batı ve İç Anadolu volkanik-jeotermal kuşağı (Kütahya–Emet/Simav, Manisa, İzmir, Uşak, Aksaray, Nevşehir) jeojenik arsenik açısından izlenmektedir. Birleşik Krallık’ta Güneybatı İngiltere (Cornwall ve Devon) tarihsel kalay-arsenik madenciliği nedeniyle yüksek doğal toprak ve özel kuyu suyu arsenik arka planına sahiptir.',
    relevantIndicators: ['arsenic', 'water_chemicals', 'heavy_metals'],
    indicatorDefinitions: [
      {
        indicatorId: 'arsenic',
        name: 'İçme Suyu Arsenik Konsantrasyonu',
        definition: 'İnsani tüketim sularında ölçülen toplam arsenik konsantrasyonu.',
        unit: 'µg/L',
        averagingPeriod: 'Anlık / Periyodik Numune',
        guidelineThreshold: 'DSÖ, AB, Türkiye ve BK İçme Suyu Standardı: ≤10 µg/L (geçici kılavuz)',
        measurementBasis: 'DSİ, Halk Sağlığı Laboratuvarları, DWI (UK Drinking Water Inspectorate)'
      }
    ],
    measurementUnits: ['µg/L (su/kan/idrar)', 'µg/g kreatinin (idrar)', 'mg/kg (toprak)', 'µg/g (doku/saç)'],
    relatedRegions: ['ege', 'icanadolu', 'uk-england'],
    relatedTopics: ['topic-groundwater-runoff', 'topic-lung-cancer-oncology', 'topic-gi-diseases'],
    scientificReferences: [
      'Aydin T, Turksoy VA. Toxics 2026;14(9):808. (DOI: 10.3390/toxics14090808, PMID: 42797727)',
      'Şahin S, Zekey FS, Er ZC, Türksoy VA. Anatol Curr Med J 2025;7(2):114-121. (DOI: 10.38053/acmj.2025.14890)',
      'WHO Guidelines for Drinking-water Quality (4th ed., incorporating 1st & 2nd addenda, 2022).'
    ],
    structuredReferences: [
      {
        citation: 'Aydin T, Turksoy VA (2026). Gastric tissue biomonitoring identifies tissue-specific metal profiles associated with Helicobacter pylori infection. Toxics, 14(9), 808.',
        doi: '10.3390/toxics14090808',
        pmid: '42797727',
        url: 'https://pubmed.ncbi.nlm.nih.gov/42797727'
      },
      {
        citation: 'Şahin S, Zekey FS, Er ZC, Türksoy VA (2025). Assessment of the relationship between vascular diseases and exposure to toxic metals. Anatol Curr Med J, 7(2), 114-121.',
        doi: '10.38053/acmj.2025.14890',
        url: 'https://doi.org/10.38053/acmj.2025.14890'
      }
    ],
    studyLimitations:
      'Toplam arsenik analizi toksik inorganik türler ile zararsız deniz ürünü kaynaklı organik arsenobetaini ayırmaz; klinik yorumda türleme (speciation) şarttır.',
    officialGuidelineThreshold: 'DSÖ / TR / BK İçme Suyu Standardı: 10 µg/L; İdrar inorganik As referansı <35 µg/L (ACGIH BEI).',
    measurementMethod: 'HPLC-ICP-MS (Türleme) ve Hidrür Oluşturmalı AAS'
  },
  {
    id: 'topic-lead-pb',
    category: 'toxicology',
    title: 'Kurşun (Pb) Toksisitesi, Vasküler Hasar ve Nörogelişimsel Etki',
    titleEn: 'Lead (Pb) Toxicity, Vascular Damage and Neurodevelopmental Impact',
    definition:
      'Çevrede parçalanmayan, insan kemik dokusunda 20–30 yıl yarı ömürle biriken ve özellikle çocuklarda güvenli biyolojik eşik düzeyi bulunmayan toksik ağır metaldir.',
    biologicalMechanism:
      'Kurşun hücresel Ca2+ ve Zn2+ iyonlarını taklit ederek delta-aminolevulinik asit dehidrataz (ALAD) ve ferroşelataz enzimlerini bloke eder (anemi). Endotelyal nitrik oksit sentazı (eNOS) inhibe ederek vasküler oksidatif stres, Pentraxin-3 yükselmesi, hipertansiyon ve hızlanmış ateroskleroz oluşturur. Gelişen beyinde kan-beyin bariyerini geçerek sinaptik budamayı ve miyelinizasyonu bozar.',
    exposurePathway:
      'Eski binalardaki kurşunlu su borularından içme suyuna sızma, kurşunlu boya tozlarının yutulması/solunması, akü/metal izabe emisyonları ve yol kenarı kontamine topraklar.',
    environmentalDeterminants: [
      '1970 öncesi konutlarda kurşunlu içme suyu bağlantı boruları ve lehimler (özellikle yumuşak/asidik sularda)',
      'Akü geri dönüşüm, metal döküm, kaynak ve lehim sanayisi',
      'Kurşunlu boya kalıntıları ve tarihsel kurşunlu benzinle kirlenmiş kent toprakları',
      'Kalsiyum ve demir eksikliği (kurşunun bağırsak emilimini artırır)'
    ],
    healthOutcomes: [
      'Çocuklarda geri dönüşümsüz IQ düşüşü, dikkat eksikliği ve öğrenme güçlüğü',
      'Erişkinlerde hipertansiyon, akut koroner sendrom, periferik arter hastalığı ve inme',
      'Kronik interstisyel nefropati ve böbrek fonksiyon kaybı',
      'Mikrositik anemi, periferik motor nöropati ve üreme/oosit kalitesi bozulması'
    ],
    targetOrgans: ['Merkezi ve Periferik Sinir Sistemi', 'Vasküler Endotel / Kalp', 'Böbrek', 'Hematopoetik Sistem', 'Kemik Dokusu', 'Üreme Sistemi'],
    biomarkers: {
      environmentalMatrix: 'Musluk suyu birinci-akım ve durgun numune analizi (µg/L); ev tozu silme örneği (µg/m²); toprak analizi (mg/kg).',
      humanBiomonitoring: 'Tam kan kurşunu — BLL (µg/dL, son 30–40 günlük aktif maruziyet ve kemik mobilizasyonu); kemik XRF (yaşam boyu kümülatif yük); idrar Pb (şelasyon/mesleki takip); foliküler sıvı ve serum ICP-MS.',
      distinctionNote: 'İçme suyu kurşun ölçümü yalnızca tek bir dış maruziyet yolunu (tesisat çözünmesi) ölçerken; tam kan kurşun düzeyi (BLL) su, gıda, toz, hava ve kemikten salınan toplam sistemik yükü entegre eder. Serum kurşunu tam kana göre çok düşük olduğundan rutin taramada tam kan tercih edilir.'
    },
    vulnerableGroups: ['0–6 yaş çocuklar', 'Gebeler (kemik demineralizasyonuyla fetüse geçiş)', 'Akü, metal, inşaat ve kaynak işçileri'],
    geographicRelevance:
      'Türkiye’de metalurji ve sanayi koridorları (Kocaeli, Karabük, İskenderun, İstanbul) ile eski bina stokları önemlidir. Birleşik Krallık’ta 1970 öncesi inşa edilen Viktorya/savaş sonrası konut stokundaki kurşun su boruları (özellikle İskoçya ve Kuzey İngiltere’nin yumuşak su havzalarında ortofosfat dozlamasıyla kontrol edilmektedir) hâlâ aktif halk sağlığı gündemidir.',
    relevantIndicators: ['lead', 'heavy_metals', 'water_chemicals'],
    indicatorDefinitions: [
      {
        indicatorId: 'lead',
        name: 'Kan Kurşun Düzeyi (BLL) / İçme Suyu Kurşunu',
        definition: 'Tam kanda µg/dL (biyomonitörizasyon) ve içme suyunda µg/L (çevresel analiz).',
        unit: 'µg/dL (kan) · µg/L (su)',
        averagingPeriod: 'Anlık Biyolojik / Su Numunesi',
        guidelineThreshold: 'DSÖ: Güvenli kan eşiği YOK | CDC Çocuk Referansı: 3.5 µg/dL | İçme suyu: 10 µg/L (AB yeni hedef: 5 µg/L)',
        measurementBasis: 'ICP-MS / GFAAS Toksikoloji Laboratuvarı'
      }
    ],
    measurementUnits: ['µg/dL (tam kan)', 'µg/L (su/idrar)', 'mg/kg (toprak)'],
    relatedRegions: ['marmara', 'karadeniz', 'akdeniz', 'icanadolu', 'uk-scotland', 'uk-england'],
    relatedTopics: ['topic-ischemic-heart-disease', 'topic-chronic-kidney-disease', 'topic-neurological-disorders'],
    scientificReferences: [
      'Gökçen E, Güçlü HE, Türksoy VA, et al. Toxics 2026;14(10):881. (DOI: 10.3390/toxics14100881)',
      'Tolunay HE, Şükür YE, Ozkavukcu S, Türksoy VA, et al. Eur J Obstet Gynecol Reprod Biol 2016;198:73-77. (DOI: 10.1016/j.ejogrb.2016.01.001, PMID: 26802253)',
      'WHO Guideline for Clinical Management of Exposure to Lead (2021).'
    ],
    structuredReferences: [
      {
        citation: 'Gökçen E, Güçlü HE, Türksoy VA, et al. (2026). Evaluation of Serum Pentraxin-3 and Heavy Metal Levels in Patients with Acute Coronary Syndrome. Toxics, 14(10), 881.',
        doi: '10.3390/toxics14100881',
        url: 'https://doi.org/10.3390/toxics14100881'
      },
      {
        citation: 'Tolunay HE, Şükür YE, Ozkavukcu S, Türksoy VA, et al. (2016). Heavy metal and trace element concentrations in blood and follicular fluid affect ART outcome. EJOGRB, 198, 73-77.',
        doi: '10.1016/j.ejogrb.2016.01.001',
        pmid: '26802253',
        url: 'https://pubmed.ncbi.nlm.nih.gov/26802253'
      }
    ],
    studyLimitations:
      'Tam kan kurşun düzeyi son birkaç haftalık maruziyeti gösterir; geçmiş yıllardaki kümülatif maruziyet kemik depolarında gizli kalabilir ve gebelik/menopoz sırasında yeniden dolaşıma geçebilir.',
    officialGuidelineThreshold: 'DSÖ: Güvenli kan eşiği yoktur; CDC 3.5 µg/dL; İçme suyu ≤10 µg/L (AB 2036 hedefi 5 µg/L).',
    measurementMethod: 'ICP-MS (Tam Kan, Su, Doku) ve Grafit Fırınlı AAS'
  },
  {
    id: 'topic-cadmium-cd',
    category: 'toxicology',
    title: 'Kadmiyum (Cd) Toksisitesi, Nefropati ve Kemik Demineralizasyonu',
    titleEn: 'Cadmium (Cd) Toxicity, Nephropathy and Bone Demineralization',
    definition:
      'Böbrek korteksinde metalotiyoneine bağlanarak 15–30 yıl biyolojik yarı ömürle biriken, IARC Grup 1 kanserojen ve güçlü nefrotoksik ağır metaldir.',
    biologicalMechanism:
      'Cd-metalotiyonein kompleksi glomerüllerden süzülerek proksimal tübül hücrelerine alınır; serbestleşen Cd2+ mitokondriyal oksidatif stres, apoptoz ve tübüler geri emilim bozukluğu (beta-2-mikroglobülinüri, fosfatüri, kalsiyüri) yaratır. Kronik kalsiyum kaybı ve D vitamini aktivasyon inhibisyonu osteomalazi/osteoporoza yol açar; metabolik olarak insülin direnci ve gestasyonel diyabetle ilişkilidir.',
    exposurePathway:
      'Sigara dumanı inhalasyonu (sigara içenlerde kan Cd 3–5 kat yüksektir), fosfatlı gübrelerle kirlenmiş topraklarda yetişen tahıl, pirinç, patates ve yapraklı sebzelerin tüketimi, mesleki pil/galvaniz/inşaat tozu maruziyeti.',
    environmentalDeterminants: [
      'Yüksek kadmiyum içerikli fosfatlı tarımsal gübreler ve asidik tarım toprakları',
      'Aktif ve pasif tütün dumanı',
      'Çinko-kurşun madenciliği, pil üretimi, pigment ve metal kaplama atıkları',
      'Atıksu çamurlarının kontrolsüz tarımsal uygulaması'
    ],
    healthOutcomes: [
      'Renal proksimal tübüler disfonksiyon ve kronik böbrek hastalığı (KBH)',
      'Osteoporoz, osteomalazi ve patolojik kırık riski',
      'Akciğer, böbrek ve prostat kanseri (IARC Grup 1)',
      'Ateroskleroz, akut koroner sendrom, PCOS ve gestasyonel diyabet ilişkisi'
    ],
    targetOrgans: ['Böbrek Korteksi (Proksimal Tübül)', 'İskelet Sistemi', 'Akciğer', 'Vasküler Sistem', 'Endokrin Pankreas'],
    biomarkers: {
      environmentalMatrix: 'İçme suyu Cd (µg/L), tarım toprağı (mg/kg) ve gıda ürünlerinde Cd (µg/kg yaş ağırlık).',
      humanBiomonitoring: 'İdrar kadmiyumu (µg/g kreatinin — yaşam boyu kümülatif renal korteks yükü); tam kan kadmiyumu (µg/L — son 2–3 aylık maruziyet); erken tübüler hasar belirteçleri (idrar β2-mikroglobülin, NAG, KIM-1).',
      distinctionNote: 'İçme suyu analizi genellikle genel nüfus maruziyetinin küçük bir kısmını oluşturur (ana kaynak gıda ve tütündür). Biyomonitörizasyonda kan Cd yakın dönem maruziyeti, kreatinin-düzeltmeli idrar Cd ise kümülatif böbrek gövde yükünü temsil eder.'
    },
    vulnerableGroups: ['Sigara içenler ve pasif içiciler', 'Demir eksikliği olan kadınlar ve gebeler (bağırsak Cd emilimi artar)', 'KBH hastaları ve metal/inşaat işçileri'],
    geographicRelevance:
      'Türkiye’de yoğun fosfat gübreli tarım havzaları (İç Anadolu, Çukurova, Ege) ile metalurji bölgeleri önemlidir. Birleşik Krallık’ta EFSA/FSA diyet sürveyansı tahıl ve sebze kaynaklı haftalık tolere edilebilir alım (TWI: 2.5 µg/kg vücut ağırlığı) sınırını izler.',
    relevantIndicators: ['cadmium', 'heavy_metals', 'soil_contamination', 'kidney_disease'],
    indicatorDefinitions: [
      {
        indicatorId: 'cadmium',
        name: 'İdrar / İçme Suyu Kadmiyum Düzeyi',
        definition: 'İdrarda µg/g kreatinin (biyomonitörizasyon) ve içme suyunda µg/L.',
        unit: 'µg/g kreatinin · µg/L',
        averagingPeriod: 'Anlık Biyolojik / Su Numunesi',
        guidelineThreshold: 'DSÖ İçme Suyu: 3 µg/L | EFSA İdrar Eşiği: 1.0 µg/g kreatinin | EFSA TWI: 2.5 µg/kg/hafta',
        measurementBasis: 'ICP-MS Biyomonitörizasyon & Gıda/Su Laboratuvarları'
      }
    ],
    measurementUnits: ['µg/g kreatinin (idrar)', 'µg/L (su/tam kan)', 'µg/kg (gıda)', 'mg/kg (toprak)'],
    relatedRegions: ['icanadolu', 'akdeniz', 'ege', 'marmara', 'uk-england'],
    relatedTopics: ['topic-chronic-kidney-disease', 'topic-diabetes-mellitus', 'topic-soil-contamination'],
    scientificReferences: [
      'Onat T, Demir Caltekin M, Turksoy VA, et al. Biol Trace Elem Res 2021;199(4):1306-1315. (DOI: 10.1007/s12011-020-02499-9, PMID: 33219922)',
      'Aydogan Kirmizi D, Baser E, Turksoy VA, et al. Biol Trace Elem Res 2020;198(1):77-86. (DOI: 10.1007/s12011-020-02220-w, PMID: 32504400)',
      'Kılıç M, Karasu L, Türksoy VA. Int J Occup Saf Ergon 2026. (DOI: 10.1080/10803548.2026.2696144)'
    ],
    structuredReferences: [
      {
        citation: 'Onat T, Demir Caltekin M, Turksoy VA, et al. (2021). Heavy metal exposure, trace element level, and monocyte to HDL cholesterol ratio with gestational diabetes mellitus. Biol Trace Elem Res, 199(4), 1306-1315.',
        doi: '10.1007/s12011-020-02499-9',
        pmid: '33219922',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33219922'
      },
      {
        citation: 'Kılıç M, Karasu L, Türksoy VA (2026). Impact of occupational safety and health services on urinary heavy-metal burden and respiratory function in construction workers. JOSE.',
        doi: '10.1080/10803548.2026.2696144',
        url: 'https://doi.org/10.1080/10803548.2026.2696144'
      }
    ],
    studyLimitations:
      'İleri evre böbrek hasarında tübüler protein kaybıyla birlikte idrar Cd atılımı yapay olarak yükselebilir; sigara öyküsü ve demir depoları (ferritin) mutlaka karıştırıcı değişken olarak kontrol edilmelidir.',
    officialGuidelineThreshold: 'DSÖ İçme Suyu: 3 µg/L | EFSA İdrar Referansı: ≤1 µg/g kreatinin | EFSA Diyet TWI: 2.5 µg/kg/hafta.',
    measurementMethod: 'ICP-MS (Tam Kan, Kreatinin-Düzeltmeli İdrar, Toprak, Gıda)'
  },
  {
    id: 'topic-mercury-hg',
    category: 'toxicology',
    title: 'Cıva (Hg) Türleri, Metilcıva Biyobirikimi ve Nörotoksisite',
    titleEn: 'Mercury (Hg) Speciation, Methylmercury Bioaccumulation and Neurotoxicity',
    definition:
      'Elementel cıva buharı (Hg0), inorganik cıva tuzları (Hg2+) ve sucul besin zincirinde biyomagnifikasyona uğrayan organik metilcıva (MeHg) formlarında bulunan kalıcı nörotoksik ve nefrotoksik ağır metaldir.',
    biologicalMechanism:
      'Metilcıva L-sistein ile kompleks kurarak LAT1 taşıyıcısı üzerinden kan-beyin bariyerini ve plasentayı kolayca geçer; tiyol (-SH) ve selenoenzimleri (glutatyon peroksidaz, tiyoredoksin redüktaz) inhibe eder, oksidatif stres ve nöronal migrasyon bozukluğu oluşturur. İnorganik cıva ise başlıca böbrek proksimal tübüllerinde birikerek nefrotoksisite yapar.',
    exposurePathway:
      'Büyük yırtıcı deniz balıklarının (ton, kılıç balığı, köpekbalığı) tüketimiyle metilcıva alımı; kömür yakımı, altın madenciliği ve dental/endüstriyel kaynaklı elementel cıva buharı inhalasyonu.',
    environmentalDeterminants: [
      'Kömürlü termik santraller ve çimento fabrikalarından atmosferik cıva çökelmesi',
      'Sucul sedimentlerde sülfat indirgeyici bakterilerce inorganik Hg’nin metilcıvaya metilasyonu',
      'Kapalı denizlerde (Akdeniz, Marmara) besin zinciri biyomagnifikasyonu',
      'Endüstriyel klor-alkali ve eski madencilik sahaları'
    ],
    healthOutcomes: [
      'Fetal ve çocukluk çağı nörogelişimsel gerilik, bilişsel ve motor defisit',
      'Erişkinlerde parestezi, ataksi, görme alanı daralması ve tremor',
      'Kardiyovasküler oksidatif stres, hipertansiyon ve ateroskleroz',
      'İnorganik cıvaya bağlı glomerüler/tübüler böbrek hasarı'
    ],
    targetOrgans: ['Merkezi Sinir Sistemi (Fetal ve Erişkin Beyin)', 'Böbrek', 'Kardiyovasküler Sistem', 'İmmün Sistem'],
    biomarkers: {
      environmentalMatrix: 'İçme suyu toplam Hg (µg/L), balık dokusu metilcıva (mg/kg yaş ağırlık), ortam havası elementel cıva buharı (ng/m³).',
      humanBiomonitoring: 'Tam kan Hg (µg/L) ve saç Hg (µg/g — ağırlıklı olarak metilcıva / balık tüketimi göstergesi); idrar Hg (µg/g kreatinin — ağırlıklı olarak elementel ve inorganik cıva göstergesi).',
      distinctionNote: 'İçme suyundaki cıva düzeyi genellikle çok düşüktür. Biyomonitörizasyonda numune matrisi cıva türünü belirler: saç ve tam kan organik metilcıvayı, idrar ise inorganik/elementel cıva buharı maruziyetini yansıtır.'
    },
    vulnerableGroups: ['Gebeler, emziren anneler ve doğurganlık çağındaki kadınlar', 'Yüksek miktarda büyük yırtıcı balık tüketen kıyı toplulukları', 'Madencilik ve dental/endüstriyel çalışanlar'],
    geographicRelevance:
      'Akdeniz ve Marmara kapalı deniz ekosistemlerinde büyük pelajik balıklarda metilcıva birikimi izlenmektedir; Türkiye’de kömür santralleri çevresi ve tarihsel cıva yatakları (Konya–Sizma, İzmir–Karaburun) önemlidir. Birleşik Krallık’ta FSA gebelere haftalık büyük yırtıcı balık tüketim sınırlaması uygulamaktadır.',
    relevantIndicators: ['heavy_metals', 'water_chemicals', 'neuro_disease'],
    indicatorDefinitions: [
      {
        name: 'İçme Suyu & Biyomonitörizasyon Cıva Eşikleri',
        definition: 'İçme suyunda inorganik Hg (µg/L), kanda/saçta MeHg ve idrarda inorganik Hg eşikleri.',
        unit: 'µg/L · µg/g saç · µg/g kreatinin',
        averagingPeriod: 'Anlık / Periyodik Ölçüm',
        guidelineThreshold: 'DSÖ İçme Suyu (inorganik Hg): 6 µg/L (AB/TR/BK: 1 µg/L) | EFSA MeHg TWI: 1.3 µg/kg/hafta | Saç referansı: <2.2 µg/g',
        measurementBasis: 'Soğuk Buharlı AAS (CV-AAS), DMA-80 ve ICP-MS'
      }
    ],
    measurementUnits: ['µg/L (su/kan)', 'µg/g (saç)', 'µg/g kreatinin (idrar)', 'mg/kg (balık dokusu)'],
    relatedRegions: ['marmara', 'ege', 'akdeniz', 'icanadolu', 'uk-england', 'uk-scotland'],
    relatedTopics: ['topic-neurological-disorders', 'topic-lead-pb', 'topic-industrial-contaminants'],
    scientificReferences: [
      'WHO (2017). Mercury and Health Fact Sheet & Minamata Convention on Mercury Guidelines.',
      'Şahin S, Zekey FS, Er ZC, Türksoy VA. Anatol Curr Med J 2025;7(2):114-121. (DOI: 10.38053/acmj.2025.14890)',
      'EFSA Panel on Contaminants in the Food Chain (CONTAM). EFSA J 2012;10(12):2985. (DOI: 10.2903/j.efsa.2012.2985)'
    ],
    structuredReferences: [
      {
        citation: 'EFSA CONTAM Panel (2012). Scientific Opinion on the risk for public health related to the presence of mercury and methylmercury in food. EFSA Journal, 10(12), 2985.',
        doi: '10.2903/j.efsa.2012.2985',
        url: 'https://doi.org/10.2903/j.efsa.2012.2985'
      },
      {
        citation: 'Şahin S, Zekey FS, Er ZC, Türksoy VA (2025). Assessment of the relationship between vascular diseases and exposure to toxic metals. Anatol Curr Med J, 7(2), 114-121.',
        doi: '10.38053/acmj.2025.14890',
        url: 'https://doi.org/10.38053/acmj.2025.14890'
      }
    ],
    studyLimitations:
      'Balık tüketiminin omega-3 (EPA/DHA) ve selenyum kaynaklı kardiyovasküler/nörogelişimsel faydaları ile metilcıva riskinin birlikte dengelenmesi gerekir; yalnızca toplam kan Hg ölçümü türleme yapılmadan yanıltıcı olabilir.',
    officialGuidelineThreshold: 'AB/TR/BK İçme Suyu: 1 µg/L (DSÖ: 6 µg/L); EFSA Metilcıva TWI: 1.3 µg/kg vücut ağırlığı/hafta.',
    measurementMethod: 'CV-AAS, Termal Ayrıştırma Amalgamasyon AAS ve ICP-MS'
  },
  {
    id: 'topic-nickel-ni',
    category: 'toxicology',
    title: 'Nikel (Ni) Maruziyeti, Endotel Aktivasyonu ve Allerjik/Kanserojen Etki',
    titleEn: 'Nickel (Ni) Exposure, Endothelial Activation and Sensitization/Carcinogenicity',
    definition:
      'Paslanmaz çelik, metal kaplama, pil üretimi, fosil yakıt yanması ve ultramafik jeolojik kayaçlardan çevreye yayılan; suda çözünür ve çözünmez bileşikleri IARC Grup 1 akciğer/nazal kanserojen olan geçiş metalidir.',
    biologicalMechanism:
      'Nikel iyonları (Ni2+) HIF-1α hipoksi yolağını aktive eder, histon/epigenetik modifikasyonlara ve ROS üretimine yol açar. Prof. Dr. Vugar Ali Türksoy ve ekibinin gösterdiği üzere, nikel maruziyeti endotel yüzeyinde VCAM-1 ekspresyonunu ve pro-inflamatuar sitokinleri (TNF-α, IL-6) belirgin biçimde artırarak subklinik vasküler inflamasyon başlatır; ayrıca ciltte tip IV gecikmiş aşırı duyarlılık (kontakt dermatit) oluşturur.',
    exposurePathway:
      'Diyet ve nikel salan musluk armatürlerinden su yoluyla oral alım, metal kaplama/kaynak/rafineri dumanlarının solunması ve metal/takı ile dermal temas.',
    environmentalDeterminants: [
      'Metal kaplama, paslanmaz çelik, kaynak ve rafineri/fuel-oil yanma emisyonları',
      'Ultramafik/ofiyolitik jeolojik kuşaklardaki yüksek doğal toprak ve yeraltı suyu nikeli',
      'Nikel kaplı eski musluk ve su ısıtıcılarından ilk akım suyuna metal sızması'
    ],
    healthOutcomes: [
      'Subklinik endotel aktivasyonu (VCAM-1, TNF-α, IL-6 artışı) ve akut koroner sendrom ilişkisi',
      'Alerjik kontakt dermatit ve mesleki astım',
      'Solunum yoluyla mesleki maruziyette akciğer ve nazal sinüs kanseri (IARC Grup 1)',
      'Kronik bronşit ve spirometrik fonksiyon kaybı'
    ],
    targetOrgans: ['Solunum Yolları ve Akciğer', 'Vasküler Endotel', 'Cilt (İmmün Sistem)', 'Böbrek'],
    biomarkers: {
      environmentalMatrix: 'İçme suyu Ni (µg/L, ilk-akım vs. akıtılmış numune), işyeri ortam havası Ni (mg/m³), toprak/toz (mg/kg).',
      humanBiomonitoring: 'İdrar nikeli (µg/L veya µg/g kreatinin — suda çözünür nikel maruziyetinde en yaygın biyobelirteç); tam kan/serum Ni (µg/L); erken vasküler etki belirteçleri (serum VCAM-1, TNF-α, IL-6).',
      distinctionNote: 'İçme suyu ve hava analizi çevresel maruziyet kaynağını tanımlar; idrar ve kan ICP-MS biyomonitörizasyonu ise bireysel emilimi ölçer. Çözünmez nikel bileşikleri akciğerde uzun süre kalırken idrara yavaş geçebilir.'
    },
    vulnerableGroups: ['Metal kaplama, kaynak ve rafineri işçileri', 'Nikel duyarlılığı (kontakt alerjisi) olan bireyler', 'Çocuklar ve gebeler'],
    geographicRelevance:
      'Türkiye’de Kocaeli, Bursa, İzmir, Manisa (nikel madenciliği/metalurji) ve Karabük sanayi havzaları ile ofiyolitik kuşaklar öne çıkar. Birleşik Krallık’ta Güney Galler (Clydach nikel rafinerisi tarihsel kohortları) ve sanayi merkezleri uzun dönemli epidemiyolojik veri sağlamıştır.',
    relevantIndicators: ['heavy_metals', 'water_chemicals', 'pm25'],
    indicatorDefinitions: [
      {
        name: 'İçme Suyu & Ortam Havası Nikel Eşikleri',
        definition: 'İnsani tüketim sularında (µg/L) ve dış ortam PM10 fraksiyonunda (ng/m³) nikel sınır değerleri.',
        unit: 'µg/L (su) · ng/m³ (hava)',
        averagingPeriod: 'Anlık Su / Yıllık Hava Ortalaması',
        guidelineThreshold: 'AB/TR/BK İçme Suyu: 20 µg/L (DSÖ: 70 µg/L) | AB/BK Hava Hedefi: 20 ng/m³ yıllık | EFSA TDI: 13 µg/kg/gün',
        measurementBasis: 'ICP-MS, GFAAS ve PM10 filtre metal analizi'
      }
    ],
    measurementUnits: ['µg/L (su/idrar/kan)', 'µg/g kreatinin', 'ng/m³ (hava)', 'ng/mL (VCAM-1)'],
    relatedRegions: ['marmara', 'ege', 'karadeniz', 'uk-wales', 'uk-england'],
    relatedTopics: ['topic-traffic-industrial-air', 'topic-ischemic-heart-disease', 'topic-occupational-heat-diseases'],
    scientificReferences: [
      'Öztan Ö, Türksoy VA, Deniz S, Tutkun E. Anatol Curr Med J 2021;3(4):289-294. (DOI: 10.38053/acmj.959167)',
      'Gökçen E, Güçlü HE, Türksoy VA, et al. Toxics 2026;14(10):881. (DOI: 10.3390/toxics14100881)',
      'EFSA CONTAM Panel (2020). Update of the risk assessment of nickel in food and drinking water. EFSA J 2020;18(11):e06268. (DOI: 10.2903/j.efsa.2020.6268)'
    ],
    structuredReferences: [
      {
        citation: 'Öztan Ö, Türksoy VA, Deniz S, Tutkun E (2021). Investigation of the Potential Use of VCAM-1, TNF-α, IL-10 and IL-6 as Biomarkers of Nickel Exposure. Anatol Curr Med J, 3(4), 289-294.',
        doi: '10.38053/acmj.959167',
        url: 'https://doi.org/10.38053/acmj.959167'
      },
      {
        citation: 'EFSA CONTAM Panel (2020). Update of the risk assessment of nickel in food and drinking water. EFSA Journal, 18(11), e06268.',
        doi: '10.2903/j.efsa.2020.6268',
        url: 'https://doi.org/10.2903/j.efsa.2020.6268'
      }
    ],
    studyLimitations:
      'Toplam nikel konsantrasyonu farklı çözünürlük ve karsinojenite profillerine sahip nikel bileşiklerini (sülfidik, oksidik, çözünür) ayırt etmez; musluk suyu numunesi akıtma süresine göre büyük değişkenlik gösterir.',
    officialGuidelineThreshold: 'AB/TR/BK İçme Suyu: 20 µg/L (DSÖ: 70 µg/L); Ortam Havası Yıllık Hedef: 20 ng/m³.',
    measurementMethod: 'ICP-MS, GFAAS ve Endotel Biyobelirteç ELISA (VCAM-1, TNF-α, IL-6)'
  },
  {
    id: 'topic-chromium-cr',
    category: 'toxicology',
    title: 'Krom (Cr) Değerlik Türlemesi: Cr(III) vs. Kanserojen Cr(VI)',
    titleEn: 'Chromium (Cr) Speciation: Trivalent Cr(III) vs. Carcinogenic Hexavalent Cr(VI)',
    definition:
      'Çevrede başlıca düşük toksisiteli üç değerlikli Cr(III) ve yüksek çözünürlüklü, güçlü oksidan ve IARC Grup 1 kanserojen altı değerlikli kromat [Cr(VI)] formlarında bulunan ağır metaldir.',
    biologicalMechanism:
      'Cr(VI) sülfat/fosfat anyon taşıyıcıları aracılığıyla hücre zarını hızla geçer; hücre içinde askorbat ve glutatyon tarafından Cr(V)/Cr(IV) ara basamaklarıyla Cr(III)’e indirgenirken yoğun serbest radikal (ROS) ve DNA-krom eklentileri (DNA adducts, çapraz bağlar) oluşturur. İnhalasyonda solunum epiteli karsinogenezi, dermal temasta alerjik dermatit ve krom ülserleri gelişir.',
    exposurePathway:
      'Krom kaplama, paslanmaz çelik kaynağı, deri tabaklama ve çimento işçiliğinde Cr(VI) inhalasyonu/dermal teması; endüstriyel atık veya ofiyolitik kayaçlardan sızan Cr(VI) içeren yeraltı suyunun tüketimi.',
    environmentalDeterminants: [
      'Deri tabaklama (tannery), krom kaplama, boya pigmenti ve çimento sanayisi atıkları',
      'Paslanmaz çelik kaynak dumanı',
      'Serpantinit/ofiyolitik akiferlerde doğal Cr(VI) oksidasyonu (MnO2 varlığında)'
    ],
    healthOutcomes: [
      'Akciğer ve nazal kavite kanseri (Cr(VI) inhalasyonu — IARC Grup 1)',
      'Nazal septum perforasyonu, kronik bronşit ve mesleki astım',
      'Alerjik kontakt dermatit ve cilt ülserleri (çimento/deri işçileri)',
      'Yüksek oral Cr(VI) alımında gastrointestinal ve renal toksisite'
    ],
    targetOrgans: ['Akciğer ve Nazal Mukoza', 'Cilt', 'Böbrek', 'Gastrointestinal Sistem'],
    biomarkers: {
      environmentalMatrix: 'İçme ve yeraltı suyunda toplam Cr (µg/L) ve iyon kromatografi-ICP-MS ile Cr(VI) türlemesi; işyeri havası Cr(VI) (µg/m³).',
      humanBiomonitoring: 'İdrar toplam kromu (µg/L veya µg/g kreatinin — yakın dönem emilim, ancak Cr(III) ile Cr(VI)’yı ayırmaz); eritrosit içi krom düzeyi (Cr(VI) eritrosit membranını geçtiği için Cr(VI)’ya özgü içsel biyobelirteçtir); tam kan/serum Cr.',
      distinctionNote: 'İçme suyu ve ortam analizinde Cr(VI)/Cr(III) türlemesi yapılabilir; insan idrarında ise Cr(VI) vücutta hızla Cr(III)’e indirgendiğinden yalnızca eritrosit içi krom ölçümü Cr(VI) maruziyetini spesifik olarak ayırt eder.'
    },
    vulnerableGroups: ['Kaynak, krom kaplama, çimento ve deri tabaklama işçileri', 'Krom madeni ve sanayi atık havzası yakınındaki yerel topluluklar'],
    geographicRelevance:
      'Türkiye dünyanın önde gelen krom cevheri (Elazığ, Muğla, Bursa, Eskişehir) ve deri/çimento üretim merkezlerinden biridir; inşaat ve metal işçilerinde idrar Cr biyomonitörizasyonu yüksek önem taşır. Birleşik Krallık’ta Glasgow’un güneydoğusunda tarihsel kromat işleme atık sahaları (COPR) kapsamlı çevresel iyileştirme ve epidemiyolojik izleme örneği oluşturmuştur.',
    relevantIndicators: ['heavy_metals', 'water_chemicals', 'soil_contamination'],
    indicatorDefinitions: [
      {
        name: 'İçme Suyu Toplam Krom & Cr(VI) Eşikleri',
        definition: 'İnsani tüketim sularında toplam krom ve altı değerlikli krom sınırları.',
        unit: 'µg/L (su) · µg/g kreatinin (idrar)',
        averagingPeriod: 'Anlık / Periyodik Numune',
        guidelineThreshold: 'DSÖ Toplam Cr: 50 µg/L | AB 2020/2184 Direktifi (2036 hedefi): 25 µg/L',
        measurementBasis: 'IC-ICP-MS (Cr(VI) türlemesi) ve ICP-MS'
      }
    ],
    measurementUnits: ['µg/L (su/idrar)', 'µg/g kreatinin', 'µg/m³ (işyeri havası)', 'mg/kg (toprak)'],
    relatedRegions: ['marmara', 'ege', 'doguanadolu', 'icanadolu', 'uk-scotland', 'uk-england'],
    relatedTopics: ['topic-occupational-heat-diseases', 'topic-industrial-contaminants', 'topic-lung-cancer-oncology'],
    scientificReferences: [
      'Kılıç M, Karasu L, Türksoy VA. Int J Occup Saf Ergon 2026. (DOI: 10.1080/10803548.2026.2696144)',
      'WHO (2020). Chromium in Drinking-water: Background document for development of WHO Guidelines for Drinking-water Quality.',
      'IARC Monographs Vol. 100C (2012): Chromium (VI) Compounds.'
    ],
    structuredReferences: [
      {
        citation: 'Kılıç M, Karasu L, Türksoy VA (2026). Impact of occupational safety and health services on urinary heavy-metal burden and respiratory function in construction workers. JOSE.',
        doi: '10.1080/10803548.2026.2696144',
        url: 'https://doi.org/10.1080/10803548.2026.2696144'
      },
      {
        citation: 'WHO (2020). Chromium in Drinking-water: Background Document for WHO Guidelines for Drinking-water Quality.',
        url: 'https://www.who.int/publications/i/item/WHO-HEP-ECH-WSH-2020.3'
      }
    ],
    studyLimitations:
      'Çoğu rutin su ve idrar laboratuvarı yalnızca toplam krom bildirir; Cr(VI) fraksiyonu doğrudan ölçülmeden kanser riski değerlendirmesi yüksek belirsizlik taşır.',
    officialGuidelineThreshold: 'DSÖ/TR/BK Mevcut İçme Suyu: 50 µg/L toplam Cr (AB 2036 hedefi: 25 µg/L).',
    measurementMethod: 'İyon Kromatografi-ICP-MS (Cr(VI) Türleme) ve Eritrosit/İdrar ICP-MS'
  },
  {
    id: 'topic-nitrate',
    category: 'toxicology',
    title: 'Nitrat (NO3⁻) Kirliliği, Methemoglobinemi ve Endojen Nitrozasyon',
    titleEn: 'Nitrate (NO3⁻) Contamination, Methemoglobinemia and Endogenous Nitrosation',
    definition:
      'Tarımsal azotlu gübrelerin, hayvancılık atıklarının ve yetersiz arıtılmış evsel atıksuların sığ yeraltı sularına ve yüzey kaynaklarına sızmasıyla yükselen çözünür inorganik anyon kirleticisidir.',
    biologicalMechanism:
      'Yutulan nitrat ağız ve bağırsak bakterileri tarafından nitrite (NO2⁻) indirgenir. Nitrit, bebeklerde fetal hemoglobinin (HbF) Fe2+ demirini Fe3+’e oksitleyerek oksijen taşıyamayan methemoglobin oluşturur (mavi bebek sendromu). Ayrıca mide asidinde nitritin sekonder amin/amidlerle tepkimesi sonucu kanserojen N-nitrozo bileşikleri (NOC) oluşabilir; tiroidde iyot alımını (NIS taşıyıcısı) kompetitif inhibe eder.',
    exposurePathway:
      'Yüksek nitratlı kuyu veya şebeke suyunun (özellikle bebek maması hazırlanmasında) içilmesi ve yapraklı sebzeler/işlenmiş etlerle diyet alımı.',
    environmentalDeterminants: [
      'Yoğun azotlu (üre, amonyum nitrat) gübreleme yapılan tarım ovaları',
      'Sığ ve korumasız köy kuyuları ile foseptik/ahır yakınlığı',
      'Kumlu ve geçirgen topraklarda yağış/sulama ile hızlı akifer sızması'
    ],
    healthOutcomes: [
      'Bebeklerde (<6 ay) akut methemoglobinemi (siyanoz, hipoksi)',
      'Kolorektal kanser riskiyle epidemiyolojik ilişki (endojen N-nitrozo bileşikleri; IARC Grup 2A koşullar altında)',
      'Tiroid fonksiyon bozukluğu (özellikle iyot yetersizliğinde) ve olumsuz gebelik sonuçları'
    ],
    targetOrgans: ['Hematopoetik Sistem (Hemoglobin)', 'Gastrointestinal Mukoza (Kolon/Mide)', 'Tiroid Bezi'],
    biomarkers: {
      environmentalMatrix: 'İçme ve kuyu suyu nitrat (mg/L NO3⁻) ve nitrit (mg/L NO2⁻) iyon kromatografi analizi.',
      humanBiomonitoring: 'Kan methemoglobin yüzdesi (% MetHb — akut bebek toksisitesi); tükürük/plazma/idrar nitrat-nitrit düzeyleri (ancak endojen nitrik oksit sentezi ve sebze alımıyla hızla değişir).',
      distinctionNote: 'Nitrat izlemesinde içme suyu konsantrasyonu (mg/L) birincil halk sağlığı koruma metriğidir; sebzelerdeki nitrat C vitamini ve polifenollerle birlikte alındığından endojen nitrozasyonu baskılar, bu nedenle içme suyu ve işlenmiş et nitrat/nitriti sebze nitratından ayrıştırılmalıdır.'
    },
    vulnerableGroups: ['0–6 aylık mamayla beslenen bebekler', 'Kırsal sığ kuyu suyu kullanan aileler', 'Gebeler ve iyot eksikliği bulunan bireyler'],
    geographicRelevance:
      'Türkiye’de Çukurova, Konya Ovası, Gediz, Büyük Menderes ve Trakya tarım havzalarında Nitrat Eylem Planları uygulanmaktadır. Birleşik Krallık’ta DEFRA tarafından Doğu ve Orta İngiltere’nin geniş tarım alanları Nitrate Vulnerable Zones (NVZ) olarak tescillenmiş ve sürekli izlenmektedir.',
    relevantIndicators: ['water_chemicals', 'water_quality', 'soil_contamination'],
    indicatorDefinitions: [
      {
        name: 'İçme Suyu Nitrat (NO3⁻) & Nitrit (NO2⁻) Eşikleri',
        definition: 'İçme suyunda mg/L cinsinden nitrat (NO3⁻ iyonu olarak) ve nitrit konsantrasyonu.',
        unit: 'mg/L (NO3⁻ olarak)',
        averagingPeriod: 'Anlık / Periyodik Numune',
        guidelineThreshold: 'DSÖ / AB / TR / BK: 50 mg/L NO3⁻ (11.3 mg/L NO3-N) | Nitrit: 0.5 mg/L (DSÖ kısa dönem 3 mg/L)',
        measurementBasis: 'İyon Kromatografisi ve UV Spektrofotometri'
      }
    ],
    measurementUnits: ['mg/L NO3⁻', 'mg/L NO3-N', '% MetHb'],
    relatedRegions: ['akdeniz', 'icanadolu', 'ege', 'marmara', 'uk-england'],
    relatedTopics: ['topic-groundwater-runoff', 'topic-gi-diseases', 'topic-water-microbiology'],
    scientificReferences: [
      'WHO Guidelines for Drinking-water Quality (4th ed., 2022) — Nitrate and Nitrite.',
      'Ward MH, Jones RR, Brender JD, et al. Int J Environ Res Public Health 2018;15(7):1557. (DOI: 10.3390/ijerph15071557, PMID: 30037159)'
    ],
    structuredReferences: [
      {
        citation: 'Ward MH, Jones RR, Brender JD, et al. (2018). Drinking Water Nitrate and Human Health: An Updated Review. Int J Environ Res Public Health, 15(7), 1557.',
        doi: '10.3390/ijerph15071557',
        pmid: '30037159',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30037159'
      }
    ],
    studyLimitations:
      'Nitrat değerlerinin NO3⁻ (50 mg/L) yerine NO3-N (11.3 mg/L) cinsinden raporlanması sık birim karışıklığına yol açar; kanser epidemiyolojisinde içme suyu ve diyet antioksidan alımı birlikte değerlendirilmelidir.',
    officialGuidelineThreshold: 'DSÖ / AB / TR / BK İçme Suyu: ≤50 mg/L (NO3⁻ olarak) | ≤0.5 mg/L Nitrit.',
    measurementMethod: 'İyon Kromatografisi (DSİ, DWI UK NVZ İzleme Ağı)'
  },
  {
    id: 'topic-pesticides',
    category: 'toxicology',
    title: 'Pestisitler (Organofosfatlar, Piretroidler, Herbisitler) ve Toksikoloji',
    titleEn: 'Pesticides (Organophosphates, Pyrethroids, Herbicides) and Health Effects',
    definition:
      'Tarımsal üretimde ve halk sağlığı vektör kontrolünde kullanılan insektisit (organofosfat, karbamat, piretroid, neonikotinoid), herbisit (glifosat, 2,4-D) ve fungisit aktif maddeleri ile bunların çevresel metabolitleridir.',
    biologicalMechanism:
      'Organofosfat ve karbamatlar sinaptik aralıkta asetilkolinesteraz (AChE) enzimini inhibe ederek akut kolinerjik kriz ve kronik nörotoksisite oluşturur. Piretroidler voltaj kapılı sodyum kanallarını bozar; çeşitli pestisitler oksidatif stres, mitokondriyal disfonksiyon (Parkinsonizm ilişkisi), endokrin/tiroid bozulması ve immünotoksisite yaratır.',
    exposurePathway:
      'Tarım ve sera işçilerinde püskürtme sırasında dermal ve inhalasyon maruziyeti; tarım alanlarına yakın yerleşimlerde sprey sürüklenmesi (spray drift); genel nüfusta meyve-sebze kalıntısı ve tarımsal yüzey/yeraltı suyu akışı yoluyla alım.',
    environmentalDeterminants: [
      'Yoğun seracılık, pamuk, narenciye, fındık ve meyve-sebze üretim havzaları',
      'Kişisel koruyucu donanım (KKD) ve ilaçlama sonrası tarlaya giriş süresi (REI) ihlalleri',
      'Yağış ve taşkınlarla pestisitlerin nehir ve içme suyu havzalarına taşınması'
    ],
    healthOutcomes: [
      'Akut kolinerjik zehirlenme ve solunum yetmezliği (mesleki/kazara)',
      'Kronik nörolojik bozukluklar: Parkinson hastalığı riski, periferik nöropati, çocuklarda nörogelişimsel gecikme',
      'Solunum sistemi: mesleki astım, kronik bronşit ve hırıltı',
      'Endokrin bozulma, üreme/sperm kalitesi düşüşü ve hematolojik kanser (NHL) ilişkisi'
    ],
    targetOrgans: ['Merkezi ve Periferik Sinir Sistemi', 'Solunum Sistemi', 'Endokrin ve Üreme Sistemi', 'Karaciğer ve Böbrek'],
    biomarkers: {
      environmentalMatrix: 'Yüzey/içme suyu aktif madde ve metabolitleri (µg/L, LC-MS/MS); gıda maksimum kalıntı limitleri — MRL (mg/kg); toprak ve ev tozu analizleri.',
      humanBiomonitoring: 'Eritrosit AChE ve plazma bütirilkolinesteraz (BuChE) aktivitesi (etki biyobelirteci); idrar dialkilfosfat (DAP) metabolitleri (organofosfatlar), idrar 3-PBA (piretroidler) ve idrar glifosat/AMPA (µg/g kreatinin, son 24–72 saat maruziyeti).',
      distinctionNote: 'İçme suyu ve gıda MRL analizleri yasal dış maruziyet sınırlarını denetler; idrar metabolitleri (DAP, 3-PBA) ve kan AChE ise dermal, inhalasyon ve diyet yollarını birleştiren gerçek biyolojik içsel yükü gösterir.'
    },
    vulnerableGroups: ['Sera ve mevsimlik tarım işçileri', 'Tarım arazisi komşuluğundaki gebeler ve çocuklar', 'İlaçlama operatörleri'],
    geographicRelevance:
      'Türkiye’de Antalya, Mersin, Adana (Çukurova), Aydın, İzmir, Manisa (Gediz–Büyük Menderes) ve Karadeniz fındık/çay kuşakları en yoğun pestisit kullanım bölgeleridir. Birleşik Krallık’ta Doğu İngiltere (East Anglia) tahıl/sebze tarım havzalarında su şirketleri ve Environment Agency yüzey/yeraltı suyu pestisit izlemesi yürütmektedir.',
    relevantIndicators: ['water_chemicals', 'soil_contamination', 'neuro_disease', 'kidney_disease'],
    indicatorDefinitions: [
      {
        name: 'İçme Suyu Tekil ve Toplam Pestisit Eşikleri',
        definition: 'İnsani tüketim sularında tekil aktif madde ve tüm pestisitlerin toplam konsantrasyon sınırı.',
        unit: 'µg/L',
        averagingPeriod: 'Anlık / Mevsimsel Numune',
        guidelineThreshold: 'AB / TR / BK İçme Suyu: Tekil pestisit ≤0.1 µg/L | Toplam pestisit ≤0.5 µg/L',
        measurementBasis: 'LC-MS/MS ve GC-MS/MS Çoklu Kalıntı Analizi'
      }
    ],
    measurementUnits: ['µg/L (su)', 'mg/kg (gıda MRL)', 'µg/g kreatinin (idrar metaboliti)', 'U/L (AChE)'],
    relatedRegions: ['akdeniz', 'ege', 'karadeniz', 'icanadolu', 'uk-england'],
    relatedTopics: ['topic-groundwater-runoff', 'topic-neurological-disorders', 'topic-occupational-heat-diseases'],
    scientificReferences: [
      'EFSA Annual Report on Pesticide Residues in Food (2024).',
      'WHO/FAO Joint Meeting on Pesticide Residues (JMPR) Toxicological Evaluations.',
      'Kim KH, Kabir E, Jahan SA. Sci Total Environ 2017;575:525-535. (DOI: 10.1016/j.scitotenv.2016.09.009, PMID: 27614863)'
    ],
    structuredReferences: [
      {
        citation: 'Kim KH, Kabir E, Jahan SA (2017). Exposure to pesticides and the associated human health effects. Science of the Total Environment, 575, 525-535.',
        doi: '10.1016/j.scitotenv.2016.09.009',
        pmid: '27614863',
        url: 'https://pubmed.ncbi.nlm.nih.gov/27614863'
      }
    ],
    studyLimitations:
      'Güncel pestisitlerin çoğu vücuttan 24–72 saatte atıldığından tekil idrar örneği uzun vadeli maruziyeti kaçırabilir; ayrıca çevredeki çoklu pestisit kokteyllerinin sinerjistik toksisitesi tekil eşiklerle tam yakalanmaz.',
    officialGuidelineThreshold: 'AB/TR/BK İçme Suyu: Tekil ≤0.1 µg/L, Toplam ≤0.5 µg/L; Gıda: Türk Gıda Kodeksi / EFSA MRL.',
    measurementMethod: 'LC-MS/MS, GC-MS/MS ve Eritrosit AChE Enzim Analizi'
  },
  {
    id: 'topic-pfas',
    category: 'toxicology',
    title: 'PFAS ("Sonsuz Kimyasallar") — Per- ve Polifloroalkil Maddeler',
    titleEn: 'PFAS (Per- and Polyfluoroalkyl Substances)',
    definition:
      'Son derece güçlü karbon-flor (C–F) bağları nedeniyle doğada ve insan vücudunda yıllarca parçalanmadan kalan, su/yağ itici kaplamalarda, yangın söndürme köpüklerinde (AFFF) ve endüstriyel tekstil/ambalajlarda kullanılan sentetik florokimyasallar ailesidir (PFOA, PFOS, PFHxS, PFNA).',
    biologicalMechanism:
      'PFAS kanda albümin ve yağ asidi bağlayıcı proteinlere bağlanarak 2–8 yıl biyolojik yarı ömürle birikir; nükleer reseptörleri (PPARα/γ, CAR) bozarak lipid metabolizmasını değiştirir, hepatotoksisite, immünosüpresyon (çocuklarda aşı antikor yanıtında azalma), tiroid hormonu düzensizliği ve böbrek/testis karsinogenezi (PFOA: IARC Grup 1) ile ilişkilendirilir.',
    exposurePathway:
      'Kontamine içme suyu (havaalanı, askeri üs, sanayi ve atık depolama çevresi), balık/yumurta/gıda ambalajlarından diyet alımı ve ev tozu yutulması/solunması.',
    environmentalDeterminants: [
      'Yangın söndürme köpüğü (AFFF) kullanılan havalimanları, rafineriler ve eğitim sahaları',
      'Tekstil, kağıt ambalaj, floropolimer ve metal kaplama tesisleri',
      'Atıksu arıtma tesisi çıkışları ve arıtma çamuru uygulamaları'
    ],
    healthOutcomes: [
      'Aşı antikor yanıtında azalma ve immün sistem baskılanması (EFSA kritik sonlanım)',
      'Hiperkolesterolemi ve karaciğer enzim (ALT) yükselmesi',
      'Böbrek ve testis kanseri (PFOA IARC Grup 1, PFOS Grup 2B)',
      'Düşük doğum ağırlığı, gebelik hipertansiyonu/preeklampsi ve tiroid hastalığı'
    ],
    targetOrgans: ['İmmün Sistem', 'Karaciğer', 'Böbrek', 'Tiroid Bezi', 'Üreme/Gelişim Sistemi'],
    biomarkers: {
      environmentalMatrix: 'İçme suyu ve yüzey suyunda 20-PFAS toplamı ve bireysel PFOA/PFOS/PFHxS/PFNA (ng/L — ppt düzeyi, LC-MS/MS).',
      humanBiomonitoring: 'İnsan serumu veya plazmasında PFAS konsantrasyonu (ng/mL veya µg/L) — uzun yarı ömrü nedeniyle kümülatif çok yıllık içsel maruziyeti doğrudan gösterir.',
      distinctionNote: 'PFAS’ta içme suyu nanogram/litre (ng/L) düzeyinde ölçülürken insan serumu nanogram/mililitre (ng/mL = 1000 ng/L) düzeyinde birikir; serum biyomonitörizasyonu su, gıda ve tüketici ürünlerinden gelen toplam yaşam boyu yükü yansıtır.'
    },
    vulnerableGroups: ['Bebekler (anne sütü/mama suyu yoluyla) ve çocuklar', 'Gebeler', 'İtfaiyeciler ve florokimya sanayi işçileri', 'Havalimanı/sanayi yakını su havzası sakinleri'],
    geographicRelevance:
      'Birleşik Krallık’ta DWI ve Environment Agency 48 PFAS bileşiğini izlemekte olup İngiltere/Galler içme sularında toplam PFAS için 100 ng/L (0.1 µg/L) uyarı eşiği uygulanmaktadır. Türkiye’de Marmara, Ege ve Akdeniz sanayi/tekstil/havalimanı havzaları için AB 2020/2184 Direktifi uyumlu PFAS izleme altyapısı kritik yeni araştırma alanıdır.',
    relevantIndicators: ['water_chemicals', 'water_quality', 'soil_contamination'],
    indicatorDefinitions: [
      {
        name: 'İçme Suyu PFAS Toplam Eşikleri & EFSA TWI',
        definition: 'AB 2020/2184 Direktifi ve BK DWI içme suyu PFAS izleme sınırları ile EFSA diyet sınırı.',
        unit: 'ng/L (su) · ng/mL (serum)',
        averagingPeriod: 'Periyodik Su / Kesitsel Serum',
        guidelineThreshold: 'AB 2020/2184: 20-PFAS toplamı ≤100 ng/L (0.1 µg/L) | Toplam PFAS ≤500 ng/L | EFSA 4-PFAS TWI: 4.4 ng/kg/hafta',
        measurementBasis: 'SPE-LC-MS/MS Ultra-Eser Analizi'
      }
    ],
    measurementUnits: ['ng/L (su)', 'ng/mL (serum/plazma)', 'ng/kg vücut ağırlığı/hafta'],
    relatedRegions: ['marmara', 'ege', 'akdeniz', 'uk-england', 'uk-wales', 'uk-scotland'],
    relatedTopics: ['topic-industrial-contaminants', 'topic-microplastics', 'topic-groundwater-runoff'],
    scientificReferences: [
      'EFSA CONTAM Panel (2020). Risk to human health related to the presence of perfluoroalkyl substances in food. EFSA J 2020;18(9):e06223. (DOI: 10.2903/j.efsa.2020.6223, PMID: 32994824)',
      'Zahm S, Bonde JP, Chiu WA, et al. Lancet Oncol 2024;25(1):16-17. (DOI: 10.1016/S1470-2045(23)00622-8, PMID: 38043561)'
    ],
    structuredReferences: [
      {
        citation: 'EFSA CONTAM Panel (2020). Risk to human health related to the presence of perfluoroalkyl substances in food. EFSA Journal, 18(9), e06223.',
        doi: '10.2903/j.efsa.2020.6223',
        pmid: '32994824',
        url: 'https://pubmed.ncbi.nlm.nih.gov/32994824'
      },
      {
        citation: 'Zahm S, et al. (2024). Carcinogenicity of perfluorooctanoic acid and perfluorooctanesulfonic acid (IARC Vol. 135). The Lancet Oncology, 25(1), 16-17.',
        doi: '10.1016/S1470-2045(23)00622-8',
        pmid: '38043561',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38043561'
      }
    ],
    studyLimitations:
      'Binlerce yeni kısa zincirli PFAS ikamesi için henüz toksikolojik referans değeri ve standart analitik metot bulunmamaktadır; çevresel örneklerde laboratuvar kontaminasyon kontrolü son derece kritiktir.',
    officialGuidelineThreshold: 'AB 2020/2184 & BK DWI: 20-PFAS ≤100 ng/L; EFSA 4-PFAS TWI: 4.4 ng/kg vücut ağırlığı/hafta.',
    measurementMethod: 'Katı Faz Ekstraksiyonu (SPE) + LC-MS/MS'
  },
  {
    id: 'topic-microplastics',
    category: 'toxicology',
    title: 'Mikroplastikler ve Nanoplastikler: Sistemik Biyobirikim',
    titleEn: 'Microplastics and Nanoplastics: Systemic Bioaccumulation',
    definition:
      'Boyutları 1 µm–5 mm (mikroplastik) ve <1 µm (nanoplastik) arasında değişen birincil veya parçalanma ürünü sentetik polimer parçacıklarıdır (polietilen, polipropilen, PET, polistiren, PVC).',
    biologicalMechanism:
      'Oral, inhalasyon ve parenteral/tıbbi cihaz yollarıyla vücuda giren mikro-nanoplastikler bağırsak veya alveol bariyerini aşarak sistemik dolaşıma, karotid plaklara ve organlara ulaşır. Lizozomal stres, ROS artışı, inflamazom (NLRP3) aktivasyonu, bağırsak mikrobiyota disbiyozu ve polimer yüzeyinden salınan fitalat/BPA/adsorbe ağır metaller aracılığıyla endotel hasarı ve metabolik disfonksiyon tetikler.',
    exposurePathway:
      'Plastik şişe/ambalajlı su ve gıdalar, deniz ürünleri, iç mekan sentetik tekstil liflerinin solunması ve insülin kalemi/enjektör/infüzyon setleri gibi medikal polimer cihazlar.',
    environmentalDeterminants: [
      'Tek kullanımlık plastik ambalaj, sıcak temaslı gıda kapları ve PET şişeler',
      'Sentetik giysi yıkama atıksuları, lastik aşınma partikülleri ve arıtma çamuru',
      'Medikal enjeksiyon ve diyaliz/infüzyon sistemlerinin polimer aşınması',
      'Kapalı denizlerde (Marmara, Akdeniz, Karadeniz) yoğun plastik kirliliği'
    ],
    healthOutcomes: [
      'Aterosklerotik plaklarda polimer birikimi ve kardiyovasküler olay riskinde artış',
      'İnsülin kullanan diyabetik hastalarda artmış sistemik mikroplastik yükü ve kronik inflamasyon',
      'Bağırsak mukozal bariyer hasarı ve mikrobiyom bozulması',
      'Solunum yolu inflamasyonu ve endokrin bozucu katkı maddesi (fitalat/BPA) etkileri'
    ],
    targetOrgans: ['Vasküler Endotel / Karotid Plaklar', 'Gastrointestinal Sistem', 'Akciğer', 'Plasenta ve Metabolik Dokular'],
    biomarkers: {
      environmentalMatrix: 'İçme suyu ve deniz suyu partikül sayısı (partikül/L) ile polimer tipi; toprak ve hava düşümü (partikül/kg, partikül/m²/gün).',
      humanBiomonitoring: 'Tam kan, karotid plak dokusu, gaita, balgam ve plasentada Mikro-FTIR, Raman spektroskopisi (partikül sayısı/mL ve polimer türü) ve Piroliz-GC/MS (µg/mL kütle).',
      distinctionNote: 'İçme suyu partikül sayımı çevresel alımı kestirir; insan kan ve doku biyomonitörizasyonu ise tıbbi cihaz, inhalasyon ve diyet dahil gerçek sistemik penetrasyonu gösterir. Analitik süreçte plastik-serbest (blank) prosedür zorunludur.'
    },
    vulnerableGroups: ['Kronik medikal enjeksiyon/infüzyon kullanan diyabet ve diyaliz hastaları', 'Plastik üretim/geri dönüşüm işçileri', 'Bebekler (biberon/mama ısıl teması)'],
    geographicRelevance:
      'Prof. Dr. Vugar Ali Türksoy ve ekibinin Türkiye’de yürüttüğü öncü çalışma (Toxics, 2025; PMID: 41304478) insülin kullanan diyabet hastalarının kanında polietilen ve polipropilen mikroplastik maruziyetini göstermiştir. Akdeniz–Marmara kıyıları ile Birleşik Krallık nehir/kıyı havzaları yoğun mikroplastik izleme alanlarıdır.',
    relevantIndicators: ['water_chemicals', 'soil_contamination', 'diabetes', 'cardio_disease'],
    indicatorDefinitions: [
      {
        name: 'Su ve Biyolojik Numunelerde Mikroplastik Yükü',
        definition: 'Mikro-FTIR/Raman ile tanımlanan polimer partikül sayısı veya Piroliz-GC/MS ile ölçülen polimer kütlesi.',
        unit: 'partikül/L (su) · µg/mL (kan/doku)',
        averagingPeriod: 'Anlık Numune',
        guidelineThreshold: 'Henüz bağlayıcı yasal sınır yoktur; DSÖ (2022) ve AB 2020/2184 standart izleme metodolojisi geliştirmektedir',
        measurementBasis: 'Mikro-FTIR, Konfokal Raman Spektroskopisi, Piroliz-GC/MS'
      }
    ],
    measurementUnits: ['partikül/L', 'partikül/mL', 'µg/mL', 'µm partikül çapı'],
    relatedRegions: ['marmara', 'akdeniz', 'karadeniz', 'icanadolu', 'uk-england'],
    relatedTopics: ['topic-diabetes-mellitus', 'topic-ischemic-heart-disease', 'topic-pfas'],
    scientificReferences: [
      'Felek D, Erkoç MF, Yaylacı M, Turksoy VA. Toxics 2025;13(11):926. (DOI: 10.3390/toxics13110926, PMID: 41304478)',
      'Marfella R, Prattichizzo F, Sardu C, et al. N Engl J Med 2024;390(10):900-910. (DOI: 10.1056/NEJMoa2309822, PMID: 38446676)',
      'WHO (2022). Dietary and inhalation exposure to nano- and microplastic particles and potential implications for human health.'
    ],
    structuredReferences: [
      {
        citation: 'Felek D, Erkoç MF, Yaylacı M, Turksoy VA (2025). Assessment of Microplastic Exposure in Diabetic Patients Using Insulin. Toxics, 13(11), 926.',
        doi: '10.3390/toxics13110926',
        pmid: '41304478',
        url: 'https://pubmed.ncbi.nlm.nih.gov/41304478'
      },
      {
        citation: 'Marfella R, et al. (2024). Microplastics and Nanoplastics in Atheromas and Cardiovascular Events. New England Journal of Medicine, 390(10), 900-910.',
        doi: '10.1056/NEJMoa2309822',
        pmid: '38446676',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38446676'
      }
    ],
    studyLimitations:
      'Örnekleme ve laboratuvar aşamasında havadaki sentetik liflerle çapraz kontaminasyon riski yüksektir; <1 µm nanoplastiklerin rutin ölçümü hâlâ uluslararası standardizasyon aşamasındadır.',
    officialGuidelineThreshold: 'Resmî yasal sınır henüz tanımlanmamıştır; DSÖ (2022) ve AB standart izleme protokolü uygulanmaktadır.',
    measurementMethod: 'Mikro-FTIR, Konfokal Raman Spektroskopisi ve Piroliz-GC/MS'
  },
  {
    id: 'topic-industrial-contaminants',
    category: 'toxicology',
    title: 'Endüstriyel Kirleticiler (PAH, VOC, PCB, Dioksinler ve Atıksu Deşarjları)',
    titleEn: 'Industrial Contaminants (PAHs, VOCs, PCBs, Dioxins and Industrial Effluents)',
    definition:
      'Petrokimya, tekstil boyama, demir-çelik, çimento, atık yakma ve metal işleme süreçlerinden hava, su ve toprağa yayılan kalıcı organik kirleticiler (POP: PCB, PCDD/F dioksinler), polisiklik aromatik hidrokarbonlar (PAH — benzo[a]piren) ve uçucu organik bileşiklerdir (benzen, toluen, ksilen, trikloroetilen).',
    biologicalMechanism:
      'Benzen kemik iliğinde metabolitleri üzerinden hematotoksisite ve lökomogenez (IARC Grup 1) oluşturur; PAH’lar (özellikle benzo[a]piren) CYP1A1 ile epoksitlere aktive olarak DNA eklentileri yapar. Dioksinler ve dioksin-benzeri PCB’ler aril hidrokarbon reseptörüne (AhR) bağlanarak güçlü endokrin bozulma, immünotoksisite, hepatotoksisite ve karsinogenez tetikler.',
    exposurePathway:
      'Endüstriyel hava emisyonlarının solunması (VOC, PAH), yağlı hayvansal gıdalarda biyobirikmiş PCB/dioksin tüketimi ve sanayi atıksularıyla kirlenmiş akarsu/yeraltı suları.',
    environmentalDeterminants: [
      'Organize sanayi bölgeleri (OSB) ve arıtmasız tekstil/kimya deşarjları (Ergene, Gediz, Büyük Menderes)',
      'Petrokimya rafinerileri, kok fırınları ve demir-çelik tesisleri (Kocaeli, Aliağa, İskenderun, Karabük)',
      'Eski sanayi sahaları (brownfield) ve kontrolsüz tehlikeli atık depolama alanları'
    ],
    healthOutcomes: [
      'Akciğer, mesane, cilt kanseri (PAH) ve akut miyeloid lösemi (Benzen — IARC Grup 1)',
      'Endokrin bozulma, üreme sorunları ve nörogelişimsel gecikme (PCB/dioksin)',
      'Karaciğer hasarı, klorakne ve bağışıklık sistemi disfonksiyonu',
      'Kronik solunum ve vasküler endotel hasarı'
    ],
    targetOrgans: ['Kemik İliği', 'Akciğer', 'Karaciğer', 'Endokrin/Üreme Sistemi', 'Yağ Dokusu'],
    biomarkers: {
      environmentalMatrix: 'Ortam havası benzen (µg/m³) ve benzo[a]piren (ng/m³); içme suyu PAH/benzen/THM (µg/L); sediment ve balık dokusu PCB/dioksin (pg TEQ/g).',
      humanBiomonitoring: 'İdrar 1-hidroksipiren (1-OHP — PAH maruziyeti), idrar trans,trans-mukonik asit / S-PMA (benzen); serum lipid-düzeltmeli PCB ve PCDD/F (pg TEQ/g lipid — uzun vadeli biyobirikim).',
      distinctionNote: 'Ortam hava ve su analizleri anlık emisyon/deşarj düzeyini izler; lipofilik POP’lar (dioksin/PCB) insan serum lipidlerinde on yıllarca kalırken, VOC ve PAH’lar idrarda kısa ömürlü metabolitler (S-PMA, 1-OHP) üzerinden biyomonitörize edilir.'
    },
    vulnerableGroups: ['Sanayi bölgeleri ve petrokimya/tekstil havzası sakinleri', 'Kimya, rafineri, dökümhane ve kaynak işçileri', 'Gebeler ve çocuklar'],
    geographicRelevance:
      'Türkiye’de Marmara (Ergene Havzası, Dilovası–Kocaeli, Bursa), Ege (Aliağa, Gediz) ve İskenderun–Karabük sanayi odakları kritik izleme sahalarıdır. Birleşik Krallık’ta tarihsel sanayi mirası (Teesside, South Wales, West Midlands, Clyde) çevresel epidemiyoloji ve kirlenmiş arazi (Part 2A) mevzuatı kapsamında izlenir.',
    relevantIndicators: ['water_chemicals', 'soil_contamination', 'pm25', 'so2'],
    indicatorDefinitions: [
      {
        name: 'İçme Suyu & Hava Benzen ve PAH Eşikleri',
        definition: 'İçme suyunda benzen ve 4-PAH toplamı ile dış ortam havasında yıllık benzen ve benzo[a]piren sınırları.',
        unit: 'µg/L (su) · µg/m³ (benzen) · ng/m³ (BaP)',
        averagingPeriod: 'Anlık Su / Yıllık Hava Ortalaması',
        guidelineThreshold: 'AB/TR/BK İçme Suyu: Benzen ≤1.0 µg/L, 4-PAH ≤0.1 µg/L | Hava: Benzen ≤5 µg/m³, BaP ≤1 ng/m³',
        measurementBasis: 'GC-MS, HPLC-Floresans ve HRGC-HRMS (Dioksin)'
      }
    ],
    measurementUnits: ['µg/L', 'µg/m³', 'ng/m³', 'pg TEQ/g lipid', 'µg/g kreatinin'],
    relatedRegions: ['marmara', 'ege', 'akdeniz', 'karadeniz', 'uk-england', 'uk-wales', 'uk-scotland'],
    relatedTopics: ['topic-traffic-industrial-air', 'topic-pfas', 'topic-lung-cancer-oncology', 'topic-soil-contamination'],
    scientificReferences: [
      'IARC Monographs Vol. 120 (2018): Benzene & Vol. 107 (2016): Polychlorinated Biphenyls.',
      'WHO Guidelines for Drinking-water Quality (4th ed., 2022) — Chemical Fact Sheets (Benzene, PAHs).',
      'EFSA CONTAM Panel (2018). Risk for animal and human health related to the presence of dioxins and dioxin-like PCBs in feed and food. EFSA J 2018;16(11):e05333. (DOI: 10.2903/j.efsa.2018.5333)'
    ],
    structuredReferences: [
      {
        citation: 'EFSA CONTAM Panel (2018). Risk for animal and human health related to dioxins and dioxin-like PCBs. EFSA Journal, 16(11), e05333.',
        doi: '10.2903/j.efsa.2018.5333',
        url: 'https://doi.org/10.2903/j.efsa.2018.5333'
      }
    ],
    studyLimitations:
      'Sanayi bölgelerinde çok sayıda kimyasalın eşzamanlı varlığı nedeniyle tek bir bileşiğin kanser veya organ hasarına katkısını ayrıştırmak güçtür; uzun latent süre (10–30 yıl) tarihsel maruziyet rekonstrüksiyonu gerektirir.',
    officialGuidelineThreshold: 'AB/TR/BK İçme Suyu: Benzen ≤1 µg/L, 4-PAH ≤0.1 µg/L; EFSA Dioksin TWI: 2 pg TEQ/kg/hafta.',
    measurementMethod: 'GC-MS/MS, HPLC-FLD ve İnsan Biyomonitörizasyonu (1-OHP, S-PMA, Serum TEQ)'
  },
  {
    id: 'topic-water-microbiology',
    category: 'toxicology',
    title: 'İçme Suyu Mikrobiyolojisi: E. coli ve Enterokoklar',
    titleEn: 'Drinking-Water Microbiology: E. coli and Enterococci',
    definition:
      'İnsani tüketim sularında yakın dönem dışkı (fekal) kontaminasyonunu ve enterik patojen (Salmonella, Shigella, Campylobacter, Cryptosporidium, Norovirus, Hepatit A) varlık riskini değerlendirmek için kullanılan birincil mikrobiyolojik gösterge bakterilerdir.',
    biologicalMechanism:
      'Escherichia coli sıcakkanlı canlıların bağırsak florasına özgü olduğundan içme suyunda saptanması taze fekal kontaminasyonun kesin kanıtıdır. İntestinal enterokoklar (Enterococcus faecalis/faecium) çevresel strese ve klorlamaya E. coli’den daha dirençlidir; bu nedenle arıtma yetersizliğini ve yeraltı suyu sızıntılarını yakalamada tamamlayıcı göstergedir.',
    exposurePathway:
      'Yetersiz klorlanmış şebeke suyu, sel/deprem sonrası kanalizasyon karışan içme suyu hatları, korumasız kırsal kaynak/kuyu suları ve kirli suyla yıkanan çiğ gıdaların tüketimi.',
    environmentalDeterminants: [
      'Aşırı yağış, sel ve taşkın sonrası su arıtma tesislerinde bulanıklık (turbidity) artışı',
      'Eski şebekelerde basınç düşüşü ve kanalizasyon çapraz bağlantıları',
      'Kırsal yerleşimlerde klorlama kesintileri ve hayvan barınaklarına yakın kaynaklar',
      'Deprem ve afet dönemlerinde su/sanitasyon altyapısı hasarı'
    ],
    healthOutcomes: [
      'Akut bakteriyel, viral ve paraziter gastroenterit salgınları',
      'Çocuklarda ve yaşlılarda ağır dehidrasyon ve elektrolit kaybı',
      'Hemolitik üremik sendrom (STEC O157:H7), tifo, hepatit A ve kolera riski',
      'Post-enfeksiyöz irritabl bağırsak sendromu ve reaktif artrit'
    ],
    targetOrgans: ['Gastrointestinal Sistem', 'Böbrek (HÜS/Dehidrasyon)', 'Karaciğer (Hepatit A/E)'],
    biomarkers: {
      environmentalMatrix: 'İçme suyu numunesinde membran filtrasyon veya tanımlı substrat testi ile E. coli (CFU veya MPN / 100 mL), İntestinal Enterokoklar (CFU / 100 mL), serbest bakiye klor (0.2–0.5 mg/L) ve bulanıklık (NTU).',
      humanBiomonitoring: 'İnsan biyomonitörizasyonu yerine klinik mikrobiyolojik tanı kullanılır: gaita kültürü, multipleks enterik PCR (Norovirus, Rotavirus, Campylobacter, Salmonella, Cryptosporidium, Giardia) ve seroloji.',
      distinctionNote: 'İçme suyu mikrobiyolojisi çevresel koruyucu bariyerin (su güvenliği) anlık denetimidir; insan gaita/kan analizleri ise enfeksiyon geliştikten sonra etken patojeni doğrulayan klinik sürveyanstır.'
    },
    vulnerableGroups: ['5 yaş altı çocuklar', 'Yaşlılar ve bağışıklık sistemi baskılanmış hastalar', 'Sel/deprem afetzedeleri ve kırsal arıtmasız su kullanıcıları'],
    geographicRelevance:
      'Türkiye’de Karadeniz sel/heyelan dönemleri, deprem bölgeleri ve küçük kırsal yerleşim su depolarında bakiye klor ve E. coli izlemi (İBYS/Halk Sağlığı) birincil koruyucu önlemdir. Birleşik Krallık’ta DWI şebeke suyunda %99.96 üzeri uyum sağlasa da kırsal özel su kaynaklarında (private water supplies — İskoçya, Galler, Kuzey İrlanda ve kırsal İngiltere) E. coli/Enterococci aşımları ve Cryptosporidium salgınları (ör. Devon 2024) izlenmektedir.',
    relevantIndicators: ['water_quality', 'gi_disease', 'precipitation'],
    indicatorDefinitions: [
      {
        name: 'İçme Suyu E. coli & İntestinal Enterokok Standardı',
        definition: '100 mL insani tüketim suyu numunesinde saptanan koloni oluşturan birim (CFU) sayısı.',
        unit: 'CFU / 100 mL',
        averagingPeriod: 'Anlık Numune (Sıfır Tolerans)',
        guidelineThreshold: 'DSÖ / AB / TR / BK Zorunlu Standart: E. coli = 0 CFU/100 mL | Enterokok = 0 CFU/100 mL',
        measurementBasis: 'ISO 9308-1 (E. coli), ISO 7899-2 (Enterokok), Serbest Klor & Bulanıklık'
      }
    ],
    measurementUnits: ['CFU / 100 mL', 'MPN / 100 mL', 'mg/L serbest klor', 'NTU bulanıklık'],
    relatedRegions: ['karadeniz', 'guneydogu', 'doguanadolu', 'akdeniz', 'uk-scotland', 'uk-wales', 'uk-england'],
    relatedTopics: ['topic-precipitation-floods-landslides', 'topic-infectious-food-waterborne', 'topic-gi-diseases'],
    scientificReferences: [
      'WHO Guidelines for Drinking-water Quality (4th ed., 2022) — Microbial Aspects.',
      'Drinking Water Inspectorate (DWI UK, 2024). Drinking Water 2023: Public and Private Water Supplies Report.'
    ],
    structuredReferences: [
      {
        citation: 'World Health Organization (2022). Guidelines for Drinking-water Quality: 4th ed. incorporating the 1st and 2nd addenda — Chapter 7 & 11 (Microbial aspects).',
        url: 'https://www.who.int/publications/i/item/9789240045064'
      },
      {
        citation: 'Drinking Water Inspectorate (2024). Drinking Water 2023: Chief Inspector’s Report for England and Wales.',
        url: 'https://www.dwi.gov.uk/what-we-do/annual-report/'
      }
    ],
    studyLimitations:
      'E. coli ve enterokokların 0 CFU/100 mL çıkması klor dirençli protozoan kistlerin (Cryptosporidium, Giardia) veya bazı enterik virüslerin tamamen yokluğunu garanti etmez; bulanıklık ve kaynak koruması birlikte değerlendirilmelidir.',
    officialGuidelineThreshold: 'DSÖ / AB / TR / BK: 0 CFU/100 mL (hem E. coli hem Enterokok için sıfır tolerans).',
    measurementMethod: 'Membran Filtrasyon (ISO 9308-1 / ISO 7899-2), Colilert-18 ve Sürekli Klor/Bulanıklık Sensörleri'
  },
  {
    id: 'topic-groundwater-runoff',
    category: 'toxicology',
    title: 'Yeraltı Suyu Kontaminasyonu ve Tarımsal Yüzey Akışı',
    titleEn: 'Groundwater Contamination and Agricultural Runoff',
    definition:
      'Aşırı tarımsal gübre, pestisit, hayvancılık atığı, jeojenik kayaç çözünmesi ve sanayi sızıntılarının yüzey sularına (runoff) ve yeraltı akiferlerine taşınarak içme suyu güvenliğini bozması sürecidir.',
    biologicalMechanism:
      'Tarımsal yüzey akışı azot/fosfor yüküyle baraj ve göllerde ötrofikasyona ve siyanobakteri (mikrosistin hepatotoksini) patlamalarına neden olur. Yeraltı akiferlerinin aşırı çekilmesiyle düşen su tablası, oksidasyon koşullarını değiştirerek arsenik, bor, florür ve tuzluluğu artırır; nitrat ve pestisit metabolitleri sığ kuyularda birikir.',
    exposurePathway:
      'Tarımsal havza içi kuyu/şebeke sularının içilmesi, kontamine suyla sulanan ürünlerin tüketimi ve siyanobakteri patlaması olan sularda rekreasyonel temas.',
    environmentalDeterminants: [
      'Aşırı yeraltı suyu çekimi (Konya Kapalı Havzası) ve kıyı akiferlerinde deniz suyu girişimi (tuzlanma)',
      'Yoğun gübre-pestisit kullanımı ve dik yamaçlardan yağışla yüzey akışı (Karadeniz, Ege, Çukurova)',
      'Hayvancılık tesisleri ve kontrolsüz tarımsal drenaj kanalları'
    ],
    healthOutcomes: [
      'Nitrat kaynaklı methemoglobinemi ve kolorektal risk',
      'Jeojenik arsenik/florür ve tarımsal pestisit kaynaklı kronik toksisite',
      'Siyanotoksin (mikrosistin) kaynaklı karaciğer ve gastrointestinal hasar',
      'Yüksek tuzluluk/sodyumlu içme suyuyla hipertansiyon ve gebelik preeklampsi riski'
    ],
    targetOrgans: ['Karaciğer', 'Böbrek', 'Gastrointestinal Sistem', 'Kardiyovasküler Sistem', 'Sinir Sistemi'],
    biomarkers: {
      environmentalMatrix: 'Akifer/kuyu ve yüzey suyu çoklu paneli: nitrat (mg/L), elektriksel iletkenlik (µS/cm), arsenik/ağır metaller (µg/L), pestisit kalıntıları (µg/L), mikrosistin-LR (µg/L).',
      humanBiomonitoring: 'Maruz kalınan spesifik kirleticiye göre kan/idrar ağır metal (ICP-MS) ve idrar pestisit metabolitleri (DAP, 3-PBA); karaciğer (ALT/AST) ve böbrek (eGFR, albüminüri) fonksiyon testleri.',
      distinctionNote: 'Hidrojeokimyasal su izlemi havza düzeyinde erken uyarı sağlar; insan biyomonitörizasyonu ise arıtma verimi, şişe su kullanımı ve diyet alışkanlıklarına bağlı gerçek bireysel dozu doğrular.'
    },
    vulnerableGroups: ['Kırsal kuyu suyu kullanıcıları', 'Kuraklık altındaki tarım havzası toplulukları', 'Bebekler, gebeler ve KBH hastaları'],
    geographicRelevance:
      'Türkiye’de Konya Kapalı Havzası, Gediz, Büyük Menderes, Ergene, Seyhan–Ceyhan ve Harran havzaları öncelikli izleme alanlarıdır. Birleşik Krallık’ta Environment Agency verilerine göre tarımsal yüzey akışı ve kanalizasyon taşmaları İngiltere nehirlerinin "İyi Ekolojik Durum" hedefine ulaşamamasının iki ana nedenidir.',
    relevantIndicators: ['water_quality', 'water_chemicals', 'drought_spi', 'arsenic'],
    indicatorDefinitions: [
      {
        indicatorId: 'water_quality',
        name: 'Havza Su Kalitesi İndeksi (WQI) & Akifer Kimyası',
        definition: 'Fizikokimyasal, besin tuzu (N/P), ağır metal ve mikrobiyolojik parametrelerin bileşik skoru.',
        unit: 'Puan (0–100) · mg/L · µg/L',
        averagingPeriod: 'Mevsimsel / Yıllık Havza İzlemi',
        guidelineThreshold: 'AB Su Çerçeve Direktifi (WFD) İyi Kimyasal ve Ekolojik Durum; Mikrosistin-LR ≤1 µg/L (DSÖ)',
        measurementBasis: 'DSİ, SYGM Havza İzleme Ağı & UK Environment Agency WFD'
      }
    ],
    measurementUnits: ['WQI (0–100)', 'mg/L', 'µg/L', 'µS/cm'],
    relatedRegions: ['icanadolu', 'ege', 'akdeniz', 'karadeniz', 'marmara', 'uk-england', 'uk-wales'],
    relatedTopics: ['topic-nitrate', 'topic-pesticides', 'topic-arsenic-as', 'topic-drought-water-stress'],
    scientificReferences: [
      'WHO (2020). Cyanobacterial toxins: Microcystins — Background document for WHO Guidelines for Drinking-water Quality.',
      'Environment Agency UK (2024). State of the Water Environment: Indicator B3 & Agricultural Diffuse Pollution Report.'
    ],
    structuredReferences: [
      {
        citation: 'WHO (2020). Cyanobacterial toxins: Microcystins — Background document for WHO Guidelines for Drinking-water Quality.',
        url: 'https://www.who.int/publications/i/item/WHO-HEP-ECH-WSH-2020.6'
      },
      {
        citation: 'Environment Agency UK (2024). Water Framework Directive River Basin Management Plans — Challenges for the Water Environment.',
        url: 'https://www.gov.uk/government/collections/river-basin-management-plans-updated-2022'
      }
    ],
    studyLimitations:
      'Yeraltı suyu kimyası derinliğe, kayaç formasyonuna ve mevsimsel çekim hızına göre komşu iki kuyu arasında dahi büyük farklılık gösterebilir.',
    officialGuidelineThreshold: 'DSÖ: Nitrat ≤50 mg/L, As ≤10 µg/L, Mikrosistin-LR ≤1 µg/L; AB WFD İyi Durum.',
    measurementMethod: 'DSİ/SYGM & Environment Agency Hidrojeokimyasal İstasyonları, ICP-MS ve LC-MS/MS'
  },
  {
    id: 'topic-soil-contamination',
    category: 'toxicology',
    title: 'Toprak Kontaminasyonu, Gıda Zinciri Transferi ve Biyoyararlanım',
    titleEn: 'Soil Contamination, Food-Chain Transfer and Bioavailability',
    definition:
      'Ağır metaller (Pb, Cd, As, Cr, Ni, Hg), pestisit kalıntıları, endüstriyel POP’lar, petrol hidrokarbonları ve mikroplastiklerin toprak matrisinde birikerek bitki kökleriyle gıdaya, tozla havaya veya sızmayla yeraltı suyuna geçmesidir.',
    biologicalMechanism:
      'Toprak pH’ı, organik madde içeriği ve kil mineralojisi kirleticilerin biyoyararlanımını belirler; asidik topraklarda kadmiyum ve kurşunun bitki dokularına geçiş katsayısı (soil-to-plant transfer factor) keskin biçimde artar. Çocukların oyun alanlarında el-ağız yoluyla toprak/toz yutması doğrudan oral ağır metal alımına yol açar.',
    exposurePathway:
      'Kontamine tarım toprağında yetişen sebze-tahılların tüketimi, rüzgarla havalanan toprak tozunun solunması, çocuklarda oyun toprağı yutulması (geofaji/el-ağız) ve dermal temas.',
    environmentalDeterminants: [
      'Madencilik atık barajları, metalurji baca çökelmeleri ve eski sanayi sahaları',
      'Fosfatlı gübreler, aşırı pestisit ve kirli nehir suyuyla tarımsal sulama',
      'Yoğun karayolu kenarlarında tarihsel kurşun, çinko ve PAH birikimi',
      'Toprak asidifikasyonu ve erozyonla kirleticilerin taşınması'
    ],
    healthOutcomes: [
      'Diyet kaynaklı kronik kadmiyum, kurşun ve arsenik biyobirikimi',
      'Çocuklarda kentsel/madencilik toprak tozuna bağlı kan kurşunu yükselmesi',
      'Kronik böbrek hastalığı, vasküler hasar ve kanser riski artışı',
      'Toprak mikrobiyomu bozulması ve gıda mikro-besin (Zn, Se) kalitesinde düşüş'
    ],
    targetOrgans: ['Böbrek', 'Sinir Sistemi', 'Kardiyovasküler Sistem', 'Gastrointestinal Sistem', 'Kemik'],
    biomarkers: {
      environmentalMatrix: 'Toprak toplam ve biyoyararlanabilir metal/organik konsantrasyonu (mg/kg kuru ağırlık), toprak pH, organik karbon (%) ve tarım ürünü kalıntısı (mg/kg).',
      humanBiomonitoring: 'Bölge sakinlerinde tam kan Pb/Cd/As, idrar Cd/As ve serum/doku ICP-MS profili (topraktan insana gerçek aktarımın doğrulanması için).',
      distinctionNote: 'Toprakta ölçülen toplam konsantrasyon (mg/kg) insan tarafından emilen dozu doğrudan vermez; biyoerişilebilirlik (in vitro gastrointestinal ekstraksiyon) ve insan kan/idrar biyomonitörizasyonu birlikte yorumlanmalıdır.'
    },
    vulnerableGroups: ['Oyun çağındaki 1–6 yaş çocuklar', 'Kendi bahçesinden ürün tüketen sanayi/maden çevresi sakinleri', 'Tarım işçileri'],
    geographicRelevance:
      'Türkiye’de Ergene, Gediz, Büyük Menderes sulama ovaları, Dilovası–Kocaeli, Karabük, Kütahya–Balıkesir maden havzaları önemlidir. Birleşik Krallık’ta Çevre Koruma Yasası (Part 2A) kapsamında eski kömür, çelik ve kimya sahaları (brownfield) konut imarı öncesi Soil Guideline Values (SGV/C4SL) ile değerlendirilir.',
    relevantIndicators: ['soil_contamination', 'soil_quality', 'heavy_metals', 'cadmium', 'lead'],
    indicatorDefinitions: [
      {
        indicatorId: 'soil_contamination',
        name: 'Toprak Kontaminasyon İndeksi & Kirlilik Eşikleri',
        definition: 'Toprakta ağır metal ve organik kirleticilerin ulusal jenerik kirletici sınır değerlerine (TKKY / UK C4SL) göre oranı.',
        unit: 'İndeks (1–5) · mg/kg kuru ağırlık',
        averagingPeriod: 'Çok Yıllık Saha Envanteri',
        guidelineThreshold: 'TR Toprak Kirliliğinin Kontrolü Yönetmeliği & UK C4SL Konut/Tarım Eşikleri',
        measurementBasis: 'ICP-MS (asit sindirimi), GC-MS ve GIS Jeoistatistiksel İnterpolasyon'
      }
    ],
    measurementUnits: ['mg/kg kuru ağırlık', 'İndeks (1–5)', 'Puan (0–100)'],
    relatedRegions: ['marmara', 'ege', 'icanadolu', 'karadeniz', 'uk-england', 'uk-wales', 'uk-scotland'],
    relatedTopics: ['topic-cadmium-cd', 'topic-lead-pb', 'topic-pesticides', 'topic-industrial-contaminants'],
    scientificReferences: [
      'FAO & UNEP (2021). Global Assessment of Soil Pollution: Report.',
      'EEA (2023). Soil Monitoring in Europe — Indicators and Thresholds for Soil Health Assessments.',
      'DEFRA UK (2014/2023). SP1010 Development of Category 4 Screening Levels (C4SL) for Assessment of Land Affected by Contamination.'
    ],
    structuredReferences: [
      {
        citation: 'FAO & UNEP (2021). Global Assessment of Soil Pollution. Rome: FAO.',
        url: 'https://www.fao.org/documents/card/en/c/cb4894en'
      }
    ],
    studyLimitations:
      'Toprak kirliliği birkaç metrelik mesafede dahi yüksek mekansal heterojenlik gösterir; il/havza düzeyindeki haritalar parsel bazlı risk değerlendirmesinin yerini tutmaz.',
    officialGuidelineThreshold: 'TR TKKY ve UK C4SL konut/tarım arazi kullanımına özgü mg/kg eşik değerleri.',
    measurementMethod: 'Saha Toprak Örneklemesi, Aqua Regia Sindirimi + ICP-MS ve GIS Haritalama'
  }
];
