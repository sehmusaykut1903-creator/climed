import { TurkeyRegionProfile } from '../../types';

export const TURKEY_REGION_PROFILES: TurkeyRegionProfile[] = [
  {
    id: 'marmara',
    name: 'Marmara Bölgesi',
    nameEn: 'Marmara Region',
    countryCode: 'TR',
    regionFilterValue: 'Marmara',
    provincesCount: 11,
    provinces: [
      'İstanbul', 'Kocaeli', 'Bursa', 'Tekirdağ', 'Balıkesir', 'Sakarya',
      'Çanakkale', 'Edirne', 'Kırklareli', 'Yalova', 'Bilecik'
    ],
    climateCharacteristics:
      'Akdeniz, Karadeniz ve karasal iklimlerin geçiş kuşağıdır. Yoğun betonlaşma nedeniyle İstanbul–Kocaeli–Bursa hattında güçlü Kentsel Isı Adası (UHI) etkisi (+3–5°C gece anomalisi) ve kış aylarında sis/inversiyon atakları görülür.',
    environmentalPressures: [
      'Yoğun karayolu trafiği, deniz taşımacılığı (İstanbul & Çanakkale Boğazları, Ambarlı/Derince limanları) ve lojistik koridor kaynaklı yüksek NO2 ve PM2.5',
      'Dilovası, Gebze, Çerkezköy ve Bursa OSB eksenlerinde ağır sanayi, petrokimya, metalurji ve tekstil kaynaklı VOC, SO2 ve ağır metal (Pb, Cd, Cr, Ni) yükü',
      'Ergene Havzası yüzey/yeraltı sularında endüstriyel deşarj ve Marmara Denizi müsilaj/ötrofikasyon baskısı',
      'Kentsel ısı adası, gece sıcaklık artışı ve yoğun nüfus maruziyeti'
    ],
    majorHealthConcerns: [
      'İskemik kalp hastalığı, hipertansiyon ve kentsel hava kirliliğine bağlı kardiyopulmoner acil başvurular',
      'Çocukluk çağı astımı, erişkin KOAH ve trafik NO2 kaynaklı yeni başlangıçlı astım',
      'Sanayi havzalarında akciğer kanseri ve hematolojik/toksikolojik biyobelirteç yükselmeleri',
      'Kentsel beslenme dönüşümüne bağlı obezite, diyabet ve metabolik sendrom'
    ],
    socioeconomicContext:
      'Türkiye nüfusunun yaklaşık %31’ini ve GSYH’nin %45’inden fazlasını barındıran en yoğun sanayileşmiş bölgedir. Sağlık hizmetine coğrafi erişim yüksek olsa da ilçeler arası gelir ve çevresel maruziyet eşitsizliği belirgindir.',
    occupationalAndInequalityNotes:
      'Sanayi işçileri, liman/lojistik çalışanları, tekstil/boya atölyeleri ve yoğun trafik koridorlarına komşu düşük gelirli mahalleler orantısız PM2.5, NO2, ağır metal ve ısı adası yükü altındadır.',
    vulnerableGroups: [
      'Sanayi koridorlarında (Dilovası, Ergene, Tuzla) yaşayan çocuklar ve gebeler',
      'Yaşlı kentsel nüfus ve kronik kardiyopulmoner hastalar',
      'Metalurji, petrokimya, boya ve lojistik sektörü çalışanları'
    ],
    keyIndicatorsSummary: {
      'Ortalama PM2.5 (µg/m³)': 23.4,
      'Ortalama NO2 (µg/m³)': 36.8,
      'Kentsel Isı Adası Anomalisi': '+3.2°C',
      'Başlıca Risk': 'Trafik/Sanayi Kirliliği & Kentsel Isı'
    },
    relatedTopicIds: [
      'topic-pm25',
      'topic-no2',
      'topic-traffic-industrial-air',
      'topic-industrial-contaminants',
      'topic-cadmium-cd',
      'topic-lead-pb',
      'topic-ischemic-heart-disease',
      'topic-copd-asthma',
      'topic-lung-cancer-oncology'
    ],
    ukComparativeNote:
      'Marmara metropoliten kuşağı (İstanbul–Kocaeli–Bursa), trafik NO2, liman emisyonları, konut yoğunluğu ve sosyoekonomik çevresel eşitsizlik örüntüsü açısından Birleşik Krallık’ta Büyük Londra (Greater London) ve West Midlands sanayi koridorlarıyla karşılaştırılabilir; ancak Londra’da ULEZ/Clean Air Zone uygulamalarıyla NO2 son 10 yılda belirgin düşüş göstermiştir.',
    scientificSummary:
      'Marmara, yüksek nüfus yoğunluğu, liman/lojistik emisyonları, ağır sanayi ve kentsel ısı adasının birleştiği çoklu-maruziyet (multi-exposure) laboratuvarıdır; kardiyopulmoner ve mesleki toksikolojik sürveyans önceliklidir.'
  },
  {
    id: 'ege',
    name: 'Ege Bölgesi',
    nameEn: 'Aegean Region',
    countryCode: 'TR',
    regionFilterValue: 'Ege',
    provincesCount: 8,
    provinces: [
      'İzmir', 'Manisa', 'Aydın', 'Denizli', 'Muğla', 'Afyonkarahisar', 'Kütahya', 'Uşak'
    ],
    climateCharacteristics:
      'Kıyı kesimlerde sıcak-kurak yazlı, ılıman-yağışlı kışlı Akdeniz iklimi; iç Ege’de (Kütahya, Afyonkarahisar, Uşak) karasal soğuk kış geçişi görülür. Yazın uzun sıcak hava dalgaları ve kurak rüzgarlar orman yangını riskini tırmandırır.',
    environmentalPressures: [
      'Büyük Menderes ve Gediz havzalarında yoğun tarımsal pestisit, nitrat ve jeotermal/bor-arsenik kaynaklı su-toprak baskısı',
      'İzmir–Aliağa petrokimya/demir-çelik, Yatağan–Soma linyit termik santralleri ve Kütahya–Uşak madencilik kaynaklı SO2, PM ve ağır metal (As, Pb, Hg) emisyonları',
      'Muğla, İzmir ve Aydın’da tekrarlayan büyük orman yangınları ve akut yangın dumanı (PM2.5/CO/PAH) epizotları',
      'Yaz aylarında yüksek yüzey ozonu (O3) ve kentsel-kıyı termal stresi'
    ],
    majorHealthConcerns: [
      'Jeolojik ve endüstriyel arsenik/ağır metal maruziyetine bağlı kutanöz, kardiyovasküler ve renal riskler (Kütahya–Emet–Simav, Gediz)',
      'Tarımsal pestisit maruziyeti, nörolojik ve endokrin bozucu etkiler',
      'Termik santral ve yangın dumanı dönemlerinde KOAH/astım alevlenmeleri ve solunum enfeksiyonları',
      'Sıcak dalgalarında yaşlı ve mevsimlik tarım işçilerinde ısı ilişkili morbidite'
    ],
    socioeconomicContext:
      'Kıyı Ege’de hizmet, turizm, ihracata dayalı tarım ve Akdeniz beslenme kültürü güçlüdür; iç Ege’de madencilik ve enerji üretimi ağırlıklıdır. Bölgede 65+ yaş nüfus oranı Türkiye ortalamasının üzerindedir.',
    occupationalAndInequalityNotes:
      'Mevsimlik tarım işçileri (pestisit + yüksek WBGT sıcak stresi), linyit madencileri ve Aliağa gemi söküm/ağır sanayi işçileri yüksek mesleki toksikolojik risk grubundadır.',
    vulnerableGroups: [
      'Kıyı ve iç Ege’deki yaşlı nüfus (Türkiye’nin en yüksek 65+ oranlarından biri)',
      'Tarım ve sera işçileri (pestisit ve sıcak çarpması)',
      'Jeojenik arsenik/bor anomalisi bulunan kırsal kuyu suyu kullanıcıları'
    ],
    keyIndicatorsSummary: {
      'Ortalama PM2.5 (µg/m³)': 20.1,
      'Yaz Sıcaklık Anomalisi': '+2.1°C',
      'Başlıca Çevresel Baskı': 'Yangın Dumanı, Pestisit, Termik & Jeojenik As',
      'Yaşlı Nüfus Duyarlılığı': 'Yüksek'
    },
    relatedTopicIds: [
      'topic-wildfires-smoke',
      'topic-ozone-o3',
      'topic-so2',
      'topic-arsenic-as',
      'topic-pesticides',
      'topic-nitrate',
      'topic-groundwater-runoff',
      'topic-heatwaves',
      'topic-neurological-disorders',
      'topic-fruit-vegetables'
    ],
    ukComparativeNote:
      'Ege’nin yaşlı kıyı demografisi ve tarımsal su havzası baskıları, Güneybatı İngiltere (South West England) ve Galler’deki (Wales) tarihsel madencilik/tarım havzalarıyla metodolojik kıyaslama sunar; ancak Ege’de yaz yangın dumanı ve jeojenik arsenik yükü çok daha baskındır.',
    scientificSummary:
      'Ege Bölgesi, görece koruyucu Akdeniz beslenme alışkanlıklarına karşın termik santral emisyonları, orman yangını dumanı, jeojenik arsenik ve tarımsal pestisitlerin eşzamanlı izlenmesini gerektirir.'
  },
  {
    id: 'akdeniz',
    name: 'Akdeniz Bölgesi',
    nameEn: 'Mediterranean Region',
    countryCode: 'TR',
    regionFilterValue: 'Akdeniz',
    provincesCount: 8,
    provinces: [
      'Antalya', 'Adana', 'Mersin', 'Hatay', 'Kahramanmaraş', 'Osmaniye', 'Isparta', 'Burdur'
    ],
    climateCharacteristics:
      'Aşırı sıcak ve yüksek bağıl nemli yazlar (>38–42°C gündüz, >25°C tropikal sıcak geceler), kısa-ılıman ve şiddetli sağanaklı kışlar hakimdir. UTCI ve WBGT termal stres eşikleri yazın sıkça “çok güçlü/aşırı” düzeye ulaşır.',
    environmentalPressures: [
      'Yüksek bağıl nem + aşırı sıcaklık birleşimine bağlı tehlikeli ıslak termometre (WBGT/UTCI) stresi ve sıcak geceler',
      'Çukurova, Amik ve Antalya ovalarında yoğun seracılık/tarım kaynaklı pestisit, gübre nitratı ve sulama suyu çekimi',
      'İskenderun Körfezi (demir-çelik, termik santral, liman) ve Mersin–Adana sanayi hattında yüksek PM10, PM2.5, SO2 ve ağır metal yükü',
      '6 Şubat 2023 depremi sonrası Hatay–Kahramanmaraş–Osmaniye hattında enkaz tozu (asbest/silika/PM10), geçici barınma ve su-sanitasyon kırılganlıkları',
      'Orman yangınları ve yaz mevsiminde turizmle katlanan mevsimsel nüfus baskısı'
    ],
    majorHealthConcerns: [
      'Sıcak çarpması, dehidrasyon, kardiyovasküler aciller ve ısı kaynaklı akut/kronik böbrek hasarı',
      'Açık alan tarım ve sera çalışanlarında mesleki ısı stresi ve pestisit toksisitesi',
      'İskenderun ve deprem etkilenmiş illerde solunum yolu hastalıkları, astım ve su/gıda kaynaklı enfeksiyon riski',
      'Aedes albopictus gibi invaziv vektörler için artan iklimsel uygunluk ve gıda kaynaklı yaz gastroenteritleri'
    ],
    socioeconomicContext:
      'Yoğun tarım (Çukurova, Antalya seracılığı), uluslararası turizm ve ağır sanayi/liman ekonomisi bir aradadır. Yaz aylarında geçici tarım işçileri ve milyonlarca turist sağlık altyapısında mevsimsel pik oluşturur.',
    occupationalAndInequalityNotes:
      'Çukurova ve Antalya’daki mevsimlik tarım/sera işçileri, deprem sonrası konteyner kent sakinleri ve klimasız düşük gelirli kentsel haneler aşırı ısı ve toz maruziyetinde en kırılgan kesimlerdir.',
    vulnerableGroups: [
      'Açık alan tarım, sera ve inşaat işçileri',
      'Deprem sonrası yeniden yapılanma bölgelerindeki çocuklar, gebeler ve yaşlılar',
      'Diüretik/antihipertansif ve insülin kullanan kronik hastalar'
    ],
    keyIndicatorsSummary: {
      'Aşırı Sıcak Gün / Yıl': '58 gün',
      'Yaz UTCI Zirve': '>40°C (Çok Güçlü)',
      'Ortalama PM2.5 (µg/m³)': 21.8,
      'Başlıca Risk': 'Nemli Aşırı Isı, Deprem Tozu & Tarım Pestisiti'
    },
    relatedTopicIds: [
      'topic-heatwaves',
      'topic-thermal-stress-utci-wbgt',
      'topic-heat-morbidity-mortality',
      'topic-occupational-heat-diseases',
      'topic-chronic-kidney-disease',
      'topic-climate-infectious-diseases',
      'topic-wildfires-smoke',
      'topic-pesticides',
      'topic-pm10',
      'topic-water-microbiology'
    ],
    ukComparativeNote:
      'Akdeniz’in uzun süreli nemli sıcak geceleri (>25°C) ve tarımsal ısı stresi, Güney İngiltere’deki kısa süreli yüksek sıcaklık ataklarından (2022 40°C olayı) farklı olarak kronik yaz termal yükü ve yüksek böbrek/kardiyovasküler dekompansasyon riski doğurur.',
    scientificSummary:
      'Akdeniz Bölgesi, Türkiye’de iklim değişikliğine bağlı nemli-sıcak stresin, mevsimsel nüfus dalgalanmalarının, tarımsal pestisitlerin ve afet sonrası çevresel iyileşme ihtiyaçlarının kesişim noktasıdır.'
  },
  {
    id: 'icanadolu',
    name: 'İç Anadolu Bölgesi',
    nameEn: 'Central Anatolia Region',
    countryCode: 'TR',
    regionFilterValue: 'İç Anadolu',
    provincesCount: 13,
    provinces: [
      'Ankara', 'Konya', 'Kayseri', 'Eskişehir', 'Sivas', 'Yozgat', 'Aksaray',
      'Niğde', 'Nevşehir', 'Kırıkkale', 'Kırşehir', 'Karaman', 'Çankırı'
    ],
    climateCharacteristics:
      'Yarı kurak karasal step iklimi hakimdir: yazlar sıcak ve çok kurak, kışlar soğuk, donlu ve şiddetli gece sıcaklık inversiyonlarına açıktır. Yağış azalması ve buharlaşma artışı bölgede kuraklığı derinleştirmektedir.',
    environmentalPressures: [
      'Konya Kapalı Havzası’nda aşırı yeraltı suyu çekimi, kritik kuraklık (SPI/SPEI < -1.5), obruk oluşumu ve su tuzluluk/nitrat/arsenik yoğunlaşması',
      'Ankara, Kayseri, Konya ve Sivas’ta kış aylarında topografik çanak inversiyonu + katı yakıt/trafik kaynaklı yüksek PM10, PM2.5 ve SO2',
      'Kapadokya/Nevşehir (eriyonit/zeolit jeolojik lifleri) ve orta Anadolu jeojenik ağır metal/radyonüklid yerel odakları',
      'Tahıl/şeker pancarı monokültürü kaynaklı tarımsal nitrat ve toz fırtınaları'
    ],
    majorHealthConcerns: [
      'Yüksek obezite, Tip 2 diyabet, hipertansiyon ve metabolik sendrom (tahıl-karbonhidrat ve yüksek tuz ağırlıklı beslenme örüntüsü)',
      'Kış inversiyon epizotlarında KOAH alevlenmeleri, pnömoni ve iskemik kalp krizi pikleri',
      'Yozgat ve İç Anadolu kohortlarında (Prof. Dr. Vugar Ali Türksoy ekibi) belgelenen ağır metal (Cd, Pb, Sb, As) ve mikroplastik biyomonitörizasyon yükleri ile gebelik/diyabet etkileşimleri',
      'Kırsal kuyu sularında jeojenik arsenik, florür ve tarımsal nitrat riskleri'
    ],
    socioeconomicContext:
      'Ankara idari ve sağlık merkezi iken, geniş kırsal tahıl havzalarında tarımsal kuraklık gelir kırılganlığını artırmaktadır. Hane tuz tüketimi ve sedanter kent yaşamı kardiyometabolik hastalık yükünü yükseltmektedir.',
    occupationalAndInequalityNotes:
      'Kırsal çiftçiler kuraklık kaynaklı geçim/mental sağlık stresi ve kuyu suyu maruziyetiyle; orta Anadolu sanayi/döküm/inşaat işçileri ise silika ve ağır metal maruziyetiyle karşı karşıyadır.',
    vulnerableGroups: [
      'Diyabet, gestasyonel diyabet ve metabolik sendromlu bireyler',
      'Kış inversiyon dönemlerinde yaşlılar ve KOAH hastaları',
      'Konya Havzası ve kırsal köylerde yerel kuyu suyu kullanan haneler'
    ],
    keyIndicatorsSummary: {
      'Kuraklık İndeksi (SPI)': '-1.45 (Şiddetli)',
      'Ortalama PM2.5 (µg/m³)': 22.9,
      'Diyabet Prevalansı': '%14.8',
      'Başlıca Risk': 'Kuraklık, Kış İnversiyonu & Kardiyometabolik Yük'
    },
    relatedTopicIds: [
      'topic-drought-water-stress',
      'topic-groundwater-runoff',
      'topic-pm25',
      'topic-cold-exposure',
      'topic-diabetes-mellitus',
      'topic-metabolic-syndrome-cvd-ckd',
      'topic-sodium-salt',
      'topic-cadmium-cd',
      'topic-microplastics',
      'topic-arsenic-as'
    ],
    ukComparativeNote:
      'İç Anadolu’nun yarı kurak karasal kuraklığı ve yüksek diyabet/tuz yükü, Doğu İngiltere’nin (East of England) tarımsal su stresi ve kardiyometabolik kırsal/kentsel karşıtlıklarıyla analitik olarak kıyaslanabilir; ancak Türkiye’de su açığı ve diyabet prevalansı belirgin biçimde daha yüksektir.',
    scientificSummary:
      'İç Anadolu, hidrolojik kuraklık, kış terselme hava kirliliği ve Türkiye’nin en önemli akademik biyomonitörizasyon (Yozgat/Ankara) verilerinin üretildiği kilit kardiyometabolik-toksikolojik odak bölgesidir.'
  },
  {
    id: 'karadeniz',
    name: 'Karadeniz Bölgesi',
    nameEn: 'Black Sea Region',
    countryCode: 'TR',
    regionFilterValue: 'Karadeniz',
    provincesCount: 18,
    provinces: [
      'Samsun', 'Trabzon', 'Ordu', 'Zonguldak', 'Çorum', 'Tokat', 'Giresun',
      'Rize', 'Amasya', 'Kastamonu', 'Düzce', 'Bolu', 'Karabük', 'Sinop',
      'Bartın', 'Gümüşhane', 'Artvin', 'Bayburt'
    ],
    climateCharacteristics:
      'Yıl boyu yağışlı, nemli ve ılıman kıyı iklimi ile dağlık-dik topoğrafya hakimdir. Karadeniz yüzey suyu ısınmasına bağlı olarak aşırı kısa süreli yağışlar, ani sel ve heyelan sıklığı belirgin biçimde artmıştır.',
    environmentalPressures: [
      'Aşırı yağış, ani taşkın (Bozkurt, Rize, Artvin, Bartın) ve ölümcül heyelanlara bağlı altyapı hasarı ve su şebekesi kontaminasyonu',
      'Zonguldak–Karabük–Çatalağzı taşkömürü madenciliği, demir-çelik ve termik santral hattında kronik PM10, PM2.5, SO2, PAH ve ağır metal yükü',
      'Doğu Karadeniz (Artvin–Gümüşhane) metal madenciliği ve dik yamaç yüzey akışı kaynaklı toprak/dere ağır metal (Cu, Pb, As, Cd) taşınımı',
      'Nemli iç ortam küfü ve kırsal biyokütle/kömür sobası kaynaklı ev içi hava kirliliği'
    ],
    majorHealthConcerns: [
      'Ani sel ve heyelan kaynaklı yaralanmalar, su kaynaklı gastroenteritler (E. coli, leptospiroz) ve afet sonrası travma/mental sağlık yükü',
      'Zonguldak–Karabük havzasında kömür işçisi pnömokonyozu (KWP), silikozis, KOAH ve akciğer kanseri',
      'Yüksek nem, küf ve polen kombinasyonuna bağlı çocukluk ve erişkin astımı',
      'Yüksek yaşlı nüfus oranı ile tuzlu/tütsülenmiş gıda alışkanlıklarına eşlik eden hipertansiyon, inme ve mide kanseri'
    ],
    socioeconomicContext:
      'Batı Karadeniz’de madencilik ve ağır sanayi, Orta-Doğu Karadeniz’de çay/fındık tarımı ve balıkçılık öne çıkar. Kırsal nüfus yaşlanmıştır ve engebeli coğrafya acil sağlık erişimini fırtına/heyelan dönemlerinde zorlaştırabilir.',
    occupationalAndInequalityNotes:
      'Yeraltı kömür madencileri (pnömokonyoz, gürültü, gaz patlaması), demir-çelik işçileri ve dik yamaçlarda çalışan yaşlı çay/fındık üreticileri yüksek mesleki hastalık ve afet riskine sahiptir.',
    vulnerableGroups: [
      'Taşkın yatakları ve heyelan bölgelerindeki kırsal haneler',
      'Zonguldak–Karabük maden ve ağır sanayi çalışanları',
      'Yalnız yaşayan kırsal yaşlı nüfus ve astımlı çocuklar'
    ],
    keyIndicatorsSummary: {
      'Yıllık Yağış (Doğu Kıyı)': '>1800 mm',
      'Sel/Heyelan Riski': 'Çok Yüksek',
      'Zonguldak–Karabük PM10': 'Yüksek (Endüstriyel)',
      'Başlıca Risk': 'Sel/Heyelan, Maden Pnömokonyozu & Su Mikrobiyolojisi'
    },
    relatedTopicIds: [
      'topic-precipitation-floods-landslides',
      'topic-water-microbiology',
      'topic-infectious-food-waterborne',
      'topic-so2',
      'topic-pm10',
      'topic-copd-asthma',
      'topic-mental-health-environment',
      'topic-soil-contamination',
      'topic-lead-pb',
      'topic-gi-diseases'
    ],
    ukComparativeNote:
      'Karadeniz’in yüksek yağışlı, taşkın riskli ve tarihsel kömür madenciliği (Zonguldak–Karabük) profili, Birleşik Krallık’ta Güney Galler (South Wales Valleys) ve İskoçya (Scotland) ile doğrudan epidemiyolojik paralellik taşır: aşırı yağış kaynaklı sel/mental sağlık yükü ile post-endüstriyel solunum/maden hastalıkları.',
    scientificSummary:
      'Karadeniz, hidrometeorolojik afetler (sel/heyelan), su mikrobiyolojisi ve Batı Karadeniz kömür-demir-çelik kuşağının solunumsal-toksikolojik mirası açısından stratejik izleme bölgesidir.'
  },
  {
    id: 'doguanadolu',
    name: 'Doğu Anadolu Bölgesi',
    nameEn: 'Eastern Anatolia Region',
    countryCode: 'TR',
    regionFilterValue: 'Doğu Anadolu',
    provincesCount: 14,
    provinces: [
      'Van', 'Malatya', 'Erzurum', 'Elazığ', 'Ağrı', 'Muş', 'Bitlis', 'Kars',
      'Erzincan', 'Bingöl', 'Hakkari', 'Iğdır', 'Ardahan', 'Tunceli'
    ],
    climateCharacteristics:
      'Yüksek rakımlı (1500–2200 m) sert karasal iklim hakimdir: uzun, dondurucu kışlar (<-20°C soğuk dalgaları), yüksek kar örtüsü ve kışın şiddetli vadi sıcaklık inversiyonları (Iğdır, Erzurum, Van) görülür.',
    environmentalPressures: [
      'Uzun ısınma sezonunda düşük kaliteli kömür, tezek ve biyokütle yakımına bağlı çok yüksek iç ve dış ortam PM2.5, PM10 ve CO',
      'Iğdır, Erzurum ve Muş gibi kapalı çanak/vadi topoğrafyasında aşırı kış inversiyon kirliliği',
      'Aşırı soğuk dalgaları, yüksek enerji/yakıt maliyeti (yakıt yoksulluğu) ve kış ulaşım kısıtlılıkları',
      'Yüksek rakım ultraviyole radyasyonu ve yerel volkanik/mineral zengin yeraltı suyu (Van–Erciş–Ağrı florür/arsenik yerel odakları)'
    ],
    majorHealthConcerns: [
      'Kış aşırı mortalitesi, hipotermi, kardiyovasküler/serebrovasküler soğuk stres olayları',
      'Ev içi biyokütle/kömür dumanına bağlı kadınlarda ve yaşlılarda kronik bronşit/KOAH ile çocuklarda alt solunum yolu enfeksiyonları',
      'Türkiye’nin en yüksek mide ve özofagus kanseri görülme oranları (Van/Erzurum kuşağı: yüksek tuzlu-tütsülenmiş-sıcak gıda, H. pylori, düşük taze sebze-meyve kış erişimi ve biyokütle PAH etkileşimi)',
      'Gıda satın alınabilirliği, kırsal sağlık erişimi eşitsizliği ve karbon monoksit soba zehirlenmeleri'
    ],
    socioeconomicContext:
      'Hayvancılık ve kırsal ekonomi ağırlıklıdır; kişi başı gelir Türkiye ortalamasının altındadır. Kış aylarında taze sebze-meyve fiyatları yükselmekte, ısınma giderleri hane bütçesinde ağır yakıt yoksulluğu yaratmaktadır.',
    occupationalAndInequalityNotes:
      'Kırsal hanelerde tezek/odun/kömür sobalarıyla yemek pişiren kadınlar, çocuklar ve yüksek rakımda açık alanda çalışan çoban/hayvancılık işçileri yüksek iç ortam PM2.5, CO ve soğuk maruziyeti altındadır.',
    vulnerableGroups: [
      'Kırsal bölgelerde katı yakıt/biyokütle kullanan kadınlar ve 5 yaş altı çocuklar',
      'Yalıtımsız konutlarda yaşayan yaşlılar ve kalp hastaları',
      'Kış ulaşımı kesilen yüksek rakımlı köy toplulukları'
    ],
    keyIndicatorsSummary: {
      'Donlu Gün / Yıl': '>130 gün',
      'Kış PM10 / PM2.5 (Iğdır–Erzurum)': 'Çok Yüksek (İnversiyon)',
      'Başlıca Kanser Odak': 'Üst GİS (Mide/Özofagus)',
      'Başlıca Risk': 'Aşırı Soğuk, Biyokütle/CO & Yakıt Yoksulluğu'
    },
    relatedTopicIds: [
      'topic-cold-exposure',
      'topic-household-biomass-wildfire',
      'topic-co',
      'topic-pm25',
      'topic-respiratory-infections',
      'topic-copd-asthma',
      'topic-gi-diseases',
      'topic-food-insecurity-affordability',
      'topic-sodium-salt',
      'topic-stroke-hypertension'
    ],
    ukComparativeNote:
      'Doğu Anadolu’nun sert kış soğukları, kırsal erişim güçlüğü ve yakıt yoksulluğuna bağlı aşırı kış mortalitesi, İskoçya Yaylaları (Scottish Highlands) ve Kuzey İrlanda’daki (Northern Ireland) soğuk konut-sağlık eşitsizlikleriyle karşılaştırılabilir; Türkiye’de ek olarak katı biyokütle iç ortam dumanı ve yüksek rakım inversiyon PM2.5 yükü baskındır.',
    scientificSummary:
      'Doğu Anadolu, aşırı soğuk stresinin, katı yakıt kaynaklı iç/dış ortam dumanının, karbon monoksit zehirlenmelerinin ve beslenme-çevre etkileşimli GİS kanserlerinin en kritik araştırma alanıdır.'
  },
  {
    id: 'guneydogu',
    name: 'Güneydoğu Anadolu Bölgesi',
    nameEn: 'Southeastern Anatolia Region',
    countryCode: 'TR',
    regionFilterValue: 'Güneydoğu Anadolu',
    provincesCount: 9,
    provinces: [
      'Şanlıurfa', 'Gaziantep', 'Diyarbakır', 'Mardin', 'Batman', 'Adıyaman',
      'Siirt', 'Şırnak', 'Kilis'
    ],
    climateCharacteristics:
      'Yarı kurak karasal-çöl geçiş iklimi hakimdir: yaz aylarında ekstrem kurak sıcak dalgaları (>45°C, Cizre/Şanlıurfa rekorları), çok düşük nem, yoğun buharlaşma ve ilkbahar-sonbahar dönemlerinde sık Suriye/Arabistan/Sahra toz taşınımı (PM10 epizotları) yaşanır.',
    environmentalPressures: [
      'Türkiye’nin en yüksek ekstrem yaz sıcaklıkları (>45°C) ve uzun süreli kurak sıcak hava dalgaları',
      'Sınır aşan çöl tozu taşınımı (PM10 >150–300 µg/m³ epizotları) ve tarımsal anız yakma dumanı',
      'GAP sulama kanalları, kuraklaşan akiferler, tarımsal nitrat/pestisit akışı ve su/vektör ekolojisinde değişim',
      'Batman–Gaziantep–Şırnak hattında petrol/sanayi/kömür emisyonları ve hızlı kentsel büyüme baskısı'
    ],
    majorHealthConcerns: [
      'Aşırı sıcaklık kaynaklı dehidrasyon, sıcak çarpması, ürolitiyazis (böbrek taşı) ve ısı nefropatisi/KBH',
      'Çöl tozu fırtınaları ve anız yakımı dönemlerinde astım, alerjik rinit, KOAH ve kardiyovasküler acil servis pikleri',
      'Kutanöz layşmanyazis (Şark çıbanı — Phlebotomus vektörü) ve yaz aylarında su/gıda kaynaklı çocukluk gastroenteritleri',
      'Genç ve hızlı büyüyen nüfusta beslenme kalitesi eşitsizliği, demir/lif açığı ve sıcak-nemli çalışma koşulları'
    ],
    socioeconomicContext:
      'Türkiye’nin en genç nüfus yapısına sahip bölgesidir; tarım (GAP pamuk/tahıl/fıstık), Gaziantep sanayisi ve sınır ticareti ekonominin temelidir. Düşük gelirli kalabalık hanelerde klima/soğutma erişimi ve gıda satın alınabilirliği kırılganlık yaratır.',
    occupationalAndInequalityNotes:
      'Pamuk/fıstık hasadındaki mevsimlik tarım işçileri (kadınlar ve gençler dahil), inşaat işçileri ve açık hava çalışanları >45°C altında aşırı ısı ve toz maruziyeti altındadır.',
    vulnerableGroups: [
      'Açık alan tarım ve inşaat işçileri (özellikle mevsimlik göçmen işçiler)',
      'Bebekler, çocuklar ve gebeler (dehidrasyon, toz ve su kaynaklı enfeksiyon)',
      'Böbrek taşı, KBH ve kardiyovasküler hastalığı olan bireyler'
    ],
    keyIndicatorsSummary: {
      'Yaz Maks. Sıcaklık': '>45°C (Ekstrem)',
      'Çöl Tozu PM10 Epizotları': 'Çok Sık',
      'Vektör/Su Hassasiyeti': 'Yüksek (Layşmanyazis/GAP)',
      'Başlıca Risk': 'Ekstrem Sıcak, Çöl Tozu & Su/Vektör Ekolojisi'
    },
    relatedTopicIds: [
      'topic-heatwaves',
      'topic-temperature-extremes',
      'topic-pm10',
      'topic-drought-water-stress',
      'topic-chronic-kidney-disease',
      'topic-occupational-heat-diseases',
      'topic-climate-infectious-diseases',
      'topic-household-biomass-wildfire',
      'topic-food-insecurity-affordability',
      'topic-water-microbiology'
    ],
    ukComparativeNote:
      'Güneydoğu Anadolu’nun >45°C kurak ekstrem sıcakları, Sahra/Ortadoğu çöl tozu fırtınaları ve kum sineği vektör ekolojisi, Birleşik Krallık’ın ılıman okyanus iklimiyle keskin bir kontrast oluşturur ve uluslararası karşılaştırmalı epidemiyolojide üst termal uç (upper thermal tail) referansı sağlar.',
    scientificSummary:
      'Güneydoğu Anadolu, ekstrem sıcak hava dalgaları, çöl tozu PM10 epizotları, ısı ilişkili böbrek hastalıkları ve iklim-duyarlı vektör/su enfeksiyonları için Türkiye’nin birincil erken uyarı bölgesidir.'
  }
];

export const UK_NATION_PROFILES: TurkeyRegionProfile[] = [
  {
    id: 'uk-england',
    name: 'İngiltere (England)',
    nameEn: 'England (UK)',
    countryCode: 'GB-ENG',
    regionFilterValue: 'England',
    provincesCount: 9,
    provinces: [
      'Greater London', 'South East', 'South West', 'East of England', 'West Midlands',
      'East Midlands', 'Yorkshire & The Humber', 'North West', 'North East'
    ],
    climateCharacteristics:
      'Ilıman okyanus iklimi hakimdir; ancak Güney İngiltere ve Londra’da yaz sıcak dalgaları hızla şiddetlenmektedir (Temmuz 2022’de 40.3°C rekoru ve >2900 sıcak ilişkili aşırı ölüm — UKHSA). Kışları yağışlı ve ılıman/serindir.',
    environmentalPressures: [
      'Londra ve büyük şehirlerde trafik NO2 ve PM2.5 (ULEZ/CAZ politikalarıyla düşüş eğiliminde olsa da DSÖ 2021 yıllık 5 µg/m³ PM2.5 eşiği pek çok bölgede hâlâ aşılıyor)',
      'Kentsel ısı adası (Greater London) ve yalıtımı/soğutması sıcak dalgalarına göre tasarlanmamış konut stoku',
      'Nehir havzalarında taşkın riski, kanalizasyon taşmaları (CSO), PFAS ve tarımsal nitrat baskısı',
      'Kuzey–Güney sosyoekonomik sağlık eşitsizliği (IMD yoksunluk gradyanı)'
    ],
    majorHealthConcerns: [
      'Kardiyovasküler hastalıklar, inme ve KOAH (Kuzey İngiltere’nin yoksun ilçelerinde yaşam beklentisi Güney’e göre belirgin düşüktür)',
      '2022 sonrası artan sıcak dalgası mortalitesi ve kış yakıt yoksulluğu kaynaklı solunum yatışları',
      'Yüksek ultra-işlenmiş gıda (UPF ~%55–57 enerji payı), obezite (%26+) ve düşük diyet lifi (~19 g/gün)',
      'Trafik kaynaklı çocukluk astımı (Londra ve West Midlands)'
    ],
    socioeconomicContext:
      'Birleşik Krallık nüfusunun ~%84’ünü barındırır. ONS, UKHSA, DEFRA AURN ve NHS/OHID açık veri altyapısı sayesinde yüksek mekânsal çözünürlüklü (LSOA/LAD) epidemiyolojik sürveyans mümkündür.',
    occupationalAndInequalityNotes:
      'Index of Multiple Deprivation (IMD) en yoksun %10’luk dilimindeki haneler hem daha yüksek PM2.5/NO2 hem de daha yüksek UPF tüketimi, obezite ve erken kardiyopulmoner mortalite yaşamaktadır.',
    vulnerableGroups: [
      'Londra ve Güneydoğu’da üst katlarda/soğutmasız konutlarda yaşayan yaşlılar',
      'Kuzey İngiltere’de yoksun post-endüstriyel bölgelerdeki kronik hastalar',
      'Güney Asya ve Siyah etnik topluluklarda diyabet ve hipertansiyon riski yüksek gruplar'
    ],
    keyIndicatorsSummary: {
      'Ortalama PM2.5 (µg/m³)': 8.9,
      'UPF Enerji Payı': '~%56',
      'Sıcak Dalga Rekoru': '40.3°C (2022)',
      'Veri Altyapısı': 'DEFRA AURN · UKHSA · ONS · OHID'
    },
    relatedTopicIds: [
      'topic-pm25',
      'topic-no2',
      'topic-heatwaves',
      'topic-ultra-processed-foods',
      'topic-dietary-fibre',
      'topic-pfas',
      'topic-ischemic-heart-disease',
      'topic-copd-asthma'
    ],
    ukComparativeNote:
      'İngiltere–Türkiye karşılaştırmasında PM2.5 düzeyleri İngiltere’de yaklaşık 2–2.5 kat daha düşük iken ultra-işlenmiş gıda enerji payı İngiltere’de daha yüksektir; buna karşılık erişkin diyabet ve günlük tuz tüketimi Türkiye’de daha yüksektir.',
    scientificSummary:
      'İngiltere, sıkı temiz hava politikalarının (ULEZ) başarısını, sıcak dalgasına hazırlıksız konut stokunun yarattığı yeni iklim risklerini ve beslenme-yoksunluk gradyanını aynı anda ortaya koyan yüksek kaliteli bir referans bölgedir.'
  },
  {
    id: 'uk-scotland',
    name: 'İskoçya (Scotland)',
    nameEn: 'Scotland (UK)',
    countryCode: 'GB-SCT',
    regionFilterValue: 'Scotland',
    provincesCount: 4,
    provinces: ['Edinburgh & Lothians', 'Greater Glasgow & Clyde', 'Aberdeen & Grampian', 'Highlands & Islands'],
    climateCharacteristics:
      'Serin, rüzgarlı ve yüksek yağışlı kuzey okyanus iklimidir. Kış ayları uzun, nemli ve fırtınalıdır; aşırı sıcak nadir olmakla birlikte ani fırtına ve nehir/kıyı taşkınları artmaktadır.',
    environmentalPressures: [
      'Soğuk ve nemli iklim + eski konut stokuna bağlı yüksek yakıt yoksulluğu ve iç ortam rutubet/küfü',
      'Glasgow ve Edinburgh şehir merkezlerinde lokalize trafik NO2 (Low Emission Zones uygulanmakta)',
      'Aşırı yağış, fırtına kaynaklı sel baskınları ve kırsal özel su kaynaklarında mikrobiyolojik risk',
      'Kuzey Denizi enerji/sanayi mirası ve post-endüstriyel toprak kirliliği odakları'
    ],
    majorHealthConcerns: [
      'Aşırı kış mortalitesi, soğuk ilişkili kardiyovasküler ve solunum yolu yatışları',
      'Birleşik Krallık içinde görece yüksek iskemik kalp hastalığı, KOAH ve akciğer kanseri yükü (özellikle Batı İskoçya / SIMD yoksunluk alanları)',
      'Düşük sebze-meyve ve lif tüketimi, D vitamini yetersizliği ve kardiyometabolik risk',
      'Taşkın ve sosyoekonomik yoksunlukla ilişkili mental sağlık yükü'
    ],
    socioeconomicContext:
      'Public Health Scotland (PHS) ve Scottish Index of Multiple Deprivation (SIMD) ile kapsamlı halk sağlığı izlemi yapılır. Hava kalitesi (PM2.5 ~5–6 µg/m³) Avrupa’nın en temizleri arasındadır.',
    occupationalAndInequalityNotes:
      'Temiz dış ortam havasına rağmen Glasgow kuşağındaki yüksek kardiyopulmoner mortalite (“Scottish Effect”), sosyoekonomik yoksunluk, soğuk konut, tütün ve beslenmenin çevresel kirlilik dışındaki belirleyiciliğini gösterir.',
    vulnerableGroups: [
      'Yakıt yoksulluğu yaşayan yaşlılar ve kırsal Highland toplulukları',
      'Batı İskoçya’nın post-endüstriyel yoksun mahalleleri',
      'Özel kırsal su kaynağı kullanan izole haneler'
    ],
    keyIndicatorsSummary: {
      'Ortalama PM2.5 (µg/m³)': 5.6,
      'İklim Riski': 'Soğuk Stres, Fırtına & Sel',
      'Hava Kalitesi': 'DSÖ 2021 Eşiği Civarı',
      'Veri Altyapısı': 'Air Quality Scotland · PHS · NRS'
    },
    relatedTopicIds: [
      'topic-cold-exposure',
      'topic-precipitation-floods-landslides',
      'topic-ischemic-heart-disease',
      'topic-copd-asthma',
      'topic-mental-health-environment',
      'topic-water-microbiology'
    ],
    ukComparativeNote:
      'İskoçya, düşük dış ortam PM2.5’ine rağmen yüksek kış mortalitesi ve soğuk konut riski bakımından Türkiye’nin Doğu Anadolu ve Karadeniz bölgeleriyle soğuk/yağış-sağlık karşılaştırmasında kritik bir kontrol grubu oluşturur.',
    scientificSummary:
      'İskoçya, temiz dış ortam havasının tek başına kardiyopulmoner eşitsizlikleri ortadan kaldırmadığını; soğuk konut, yakıt yoksulluğu ve beslenme belirleyicilerinin birlikte ele alınması gerektiğini kanıtlar.'
  },
  {
    id: 'uk-wales',
    name: 'Galler (Wales)',
    nameEn: 'Wales (UK)',
    countryCode: 'GB-WLS',
    regionFilterValue: 'Wales',
    provincesCount: 3,
    provinces: ['Cardiff & South East Wales', 'Swansea & South West Wales', 'North & Mid Wales'],
    climateCharacteristics:
      'Yüksek yağışlı, ılıman-nemli Atlantik iklimi ve engebeli vadi topografyası (South Wales Valleys) taşkın ve nemli soğuk stresini öne çıkarır.',
    environmentalPressures: [
      'Vadi topografyasında yoğun yağışlara bağlı sık nehir ve yüzey suyu taşkınları',
      'Port Talbot–Swansea–Cardiff hattında tarihsel çelik/ağır sanayi ve kömür madenciliği mirası (PM10, metal, toprak kirliliği)',
      'Kırsal hayvancılık ve tarım havzalarında su nitratı ve mikrobiyolojik akış baskısı',
      'M4 otoyol koridorunda lokalize trafik NO2 yükü'
    ],
    majorHealthConcerns: [
      'Eski kömür madenciliği vadilerinde kronik solunum hastalıkları (KOAH, pnömokonyoz mirası) ve yüksek kardiyovasküler morbidite',
      'Taşkın sonrası mental sağlık (anksiyete/depresyon/PTSD) ve nemli konut astımı',
      'Yüksek erişkin obezite ve diyabet prevalansı (Birleşik Krallık ortalamasının üzerinde)'
    ],
    socioeconomicContext:
      'Public Health Wales (PHW) ve Well-being of Future Generations (Wales) Act çevresel sürdürülebilirliği sağlık politikalarına entegre eder. Eski maden vadilerinde gelir eşitsizliği belirgindir.',
    occupationalAndInequalityNotes:
      'Güney Galler maden ve çelik işçiliği geçmişi olan yaşlı kohortlar, Türkiye’nin Zonguldak–Karabük havzasıyla dikkat çekici mesleki epidemiyolojik benzerlik taşır.',
    vulnerableGroups: [
      'South Wales Valleys taşkın riski ve düşük gelirli haneleri',
      'Post-endüstriyel solunum hastalığı yükü taşıyan yaşlı nüfus',
      'Kırsal yaşlı topluluklar'
    ],
    keyIndicatorsSummary: {
      'Ortalama PM2.5 (µg/m³)': 7.8,
      'İklim Riski': 'Yüksek Yağış & Vadi Taşkınları',
      'Tarihsel Baskı': 'Kömür & Çelik Sanayi Mirası',
      'Veri Altyapısı': 'Air Quality in Wales · PHW · ONS'
    },
    relatedTopicIds: [
      'topic-precipitation-floods-landslides',
      'topic-pm10',
      'topic-copd-asthma',
      'topic-soil-contamination',
      'topic-mental-health-environment',
      'topic-diabetes-mellitus'
    ],
    ukComparativeNote:
      'Galler (özellikle Güney Galler vadileri ve Port Talbot), yağış/taşkın ve kömür-çelik sanayi mirası açısından Türkiye’nin Batı Karadeniz (Zonguldak–Karabük) bölgesiyle birebir uluslararası kıyaslama modeli sunar.',
    scientificSummary:
      'Galler, endüstriyel geçiş dönemindeki vadi topluluklarında taşkın riski, solunum hastalığı mirası ve metabolik yükün uzun vadeli takibi için benzersiz bir Birleşik Krallık örneğidir.'
  },
  {
    id: 'uk-nireland',
    name: 'Kuzey İrlanda (Northern Ireland)',
    nameEn: 'Northern Ireland (UK)',
    countryCode: 'GB-NIR',
    regionFilterValue: 'Northern Ireland',
    provincesCount: 3,
    provinces: ['Belfast Metropolitan', 'Derry/Londonderry & North West', 'Rural Counties & Lough Neagh'],
    climateCharacteristics:
      'Serin, çok nemli ve yıl boyu yağışlı okyanus iklimi hakimdir; kışın soğuk-nemli rüzgarlar ve sakin gecelerde katı yakıt dumanı birikimi görülür.',
    environmentalPressures: [
      'Kırsal ve kentsel hanelerde ev içi kömür/odun/petrol ısınmasına bağlı kış PM2.5 pikleri (Birleşik Krallık’ta katı yakıt ısınma payının en yüksek olduğu bölge)',
      'Lough Neagh gölünde tarımsal fosfat/nitrat akışı ve ısınmaya bağlı şiddetli mavi-yeşil alg (siyanobakteri) patlamaları',
      'Yüksek yakıt yoksulluğu ve eski konut yalıtımı',
      'Belfast merkezinde lokalize trafik NO2 yükü'
    ],
    majorHealthConcerns: [
      'Kış katı yakıt PM2.5 ve soğuk konut ilişkili solunum yolu hastalıkları, astım ve kardiyovasküler olaylar',
      'İçme suyu kaynağı olan Lough Neagh ekolojik krizi (siyanotoksin ve su arıtma maliyeti riski)',
      'Yüksek mental sağlık yükü ve kırsal sağlık hizmeti erişim eşitsizliği'
    ],
    socioeconomicContext:
      'NISRA, DAERA ve Public Health Agency (PHA) verileriyle izlenir; doğal gaz şebekesinin kırsalda sınırlı olması nedeniyle evsel ısınma emisyonları diğer BK ülkelerinden farklılaşır.',
    occupationalAndInequalityNotes:
      'Doğal gaz erişimi olmayan kırsal ve düşük gelirli haneler, kışın katı yakıt/petrol bağımlılığı nedeniyle hem yakıt yoksulluğu hem de lokal PM2.5 maruziyeti yaşamaktadır.',
    vulnerableGroups: [
      'Katı yakıtla ısınan düşük gelirli haneler ve astımlı çocuklar',
      'Yakıt yoksulluğu altındaki yaşlı nüfus',
      'Lough Neagh havzasında rekreasyonel/balıkçılık teması olan topluluklar'
    ],
    keyIndicatorsSummary: {
      'Ortalama PM2.5 (µg/m³)': 8.1,
      'Isınma Baskısı': 'Yüksek Katı Yakıt / Petrol Payı',
      'Su Riski': 'Lough Neagh Ötrofikasyon / Alg',
      'Veri Altyapısı': 'Air Quality NI · PHA · NISRA'
    },
    relatedTopicIds: [
      'topic-household-biomass-wildfire',
      'topic-cold-exposure',
      'topic-groundwater-runoff',
      'topic-water-microbiology',
      'topic-copd-asthma',
      'topic-respiratory-infections'
    ],
    ukComparativeNote:
      'Kuzey İrlanda’nın evsel katı yakıt ısınmasına bağlı kış PM2.5 profili ve Lough Neagh su ötrofikasyonu, Türkiye’nin kışın kömürle ısınan Anadolu illeri ve Marmara/Ergene su havzalarıyla son derece öğretici karşılaştırmalar sağlar.',
    scientificSummary:
      'Kuzey İrlanda, evsel ısınma yakıt tercihlerinin kış PM2.5 yükü üzerindeki belirleyici etkisini ve tarımsal besin akışının büyük tatlı su ekosistemlerine (Lough Neagh) yarattığı halk sağlığı tehdidini örnekler.'
  }
];

export const ALL_REGIONAL_PROFILES: TurkeyRegionProfile[] = [
  ...TURKEY_REGION_PROFILES,
  ...UK_NATION_PROFILES
];
