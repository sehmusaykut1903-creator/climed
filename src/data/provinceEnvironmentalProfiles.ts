// Individualized environmental health focus for all 81 Turkish provinces (plates 1–81)
// and the structured Yozgat 14-district case study with 3 explicitly separated water studies.

export const PROVINCE_ENVIRONMENTAL_FOCUS: Record<number, string> = {
  1: 'Çukurova tarımsal sulama ve pestisit yükü, aşırı yaz nemi-ısı stresi (UTCI), Ceyhan enerji/liman koridoru ve kentsel trafik emisyonları.',
  2: '6 Şubat depremi sonrası içme suyu–sanitasyon altyapısı iyileştirme süreci, geçici barınma alanlarında çevresel maruziyet, yaz sıcak stresi ve kırsal sağlık erişimi.',
  3: 'Jeotermal kaynakların jeokimyasal profili (arsenik/florür/bor takibi), mermer ocakları kaynaklı toz (PM10) ve karasal kış ısınma emisyonları.',
  4: 'Yüksek rakım, uzun süreli şiddetli kış soğuğu, katı yakıt ısınmasına bağlı kış dönemi PM2.5/SO2 pikleri ve kırsal sağlık erişimi.',
  5: 'Yeşilırmak havzası tarımsal nitrat/pestisit izlemi, vadi topografyasına bağlı kış inversiyonu ve yoğun meyvecilik kaynaklı maruziyet.',
  6: 'Metropoliten trafik NO2/PM2.5 yükü, çanak topografyada kış dönemi termal inversiyon, kentsel ısı adası ve Kızılırmak/Sakarya su güvenliği.',
  7: 'Yüksek yaz tropikal gece sıklığı ve aşırı ısı stresi, orman yangını dumanı (PM2.5), turizm mevsimi su talebi ve kıyı ozon (O3) dinamikleri.',
  8: 'Yüksek eğimli Doğu Karadeniz havzasında ani taşkın/heyelan riski, madencilik (Murgul/Cerattepe) kaynaklı su–toprak ağır metal takibi.',
  9: 'Büyük Menderes havzası jeotermal akışkan–bor/arsenik izlemi, tarımsal pestisit yükü ve yaz dönemi açık alan tarım işçisi ısı stresi.',
  10: 'Bandırma sanayi–liman koridoru, Marmara ve Ege kıyılarında rüzgâr–hava kalitesi etkileşimi, madencilik (bor/metal) ve tarımsal su kalitesi.',
  11: 'Mermer/seramik sanayi partikül madde yükü, Sakarya Nehri havzası su kalitesi ve karayolu geçiş koridoru trafik emisyonları.',
  12: 'Yüksek rakımlı karasal iklim, şiddetli kış soğuğu ve katı yakıt ısınma emisyonları, kırsal kaynak sularının mikrobiyolojik güvenliği.',
  13: 'Van Gölü havzası kapalı su rejimi, yüksek kar yükü ve kış soğuğu maruziyeti, kırsal içme suyu altyapısı ve katı yakıt ısınma PM yükü.',
  14: 'TEM otoyolu yoğun geçiş trafiği NO2 yükü, ormanlık yüksek yayla iklimi, kış dönemi inversiyon ve Büyüksu havzası su kalitesi.',
  15: 'Göller Yöresi kapalı havza kuraklığı (Burdur Gölü çekilmesi), toz taşınımı (PM10), hayvancılık kaynaklı nitrat ve karstik yeraltı suyu.',
  16: 'Otomotiv, tekstil ve ağır sanayi bölgeleri (OSB), Uludağ eteklerinde kentsel inversiyon, Nilüfer Çayı su kirliliği ve yüksek trafik NO2.',
  17: 'Çanakkale Boğazı deniz taşımacılığı emisyonları, termik santral ve madencilik bölgeleri (Çan/Kazdağları) ile yaz orman yangını dumanı.',
  18: 'Tuzlu–jipsli jeolojik formasyonların yeraltı suyu mineralizasyonuna etkisi, karasal kuraklık ve kış dönemi katı yakıt ısınma emisyonları.',
  19: 'Kızılırmak–Yeşilırmak geçiş kuşağında tahıl/sanayi tarımı, tuğla–toprak sanayi toz maruziyeti ve kış ısınma kaynaklı PM10/PM2.5.',
  20: 'Tekstil boyahane atıksuları, Büyük Menderes havzası kirlilik baskısı, jeotermal sahalar (Sarayköy/Pamukkale) ve yaz yüksek sıcaklıkları.',
  21: 'Yüksek yaz ekstrem sıcaklıkları ve çöl tozu taşınımı (PM10), Dicle havzası tarımsal sulama suyu güvenliği ve hızlı kentleşme ısı adası.',
  22: 'Meriç–Ergene havzası yüzey suyu kirliliği ve taşkın riski, çeltik tarımı sulama alanlarında vektör–su etkileşimi ve sınır geçiş trafiği.',
  23: 'Maden ve metalürji (Keban/Maden) jeokimyasal ağır metal izlemi, baraj gölü mikrokliması ve karasal kış/yaz sıcaklık salınımları.',
  24: 'Fırat (Karasu) havzası yüzey suyu güvenliği, yüksek rakımlı ova topografyasında kış inversiyonu ve madencilik sahası çevresel izlemi.',
  25: 'Yüksek rakım (1.900+ m), uzun ve şiddetli kış soğuğu–kardiyovasküler stres, kış ısınma kaynaklı PM2.5/SO2 ve kırsal sağlık erişimi.',
  26: 'Porsuk havzası su kalitesi, lületaşı/bor/sanayi bölgeleri çevresel tozları, karasal iklim uçları ve yüksek kentsel ısınma dönemi takibi.',
  27: 'Yoğun organize sanayi ve tekstil/gıda üretimi emisyonları, yaz ekstrem sıcaklıkları, sınır ötesi toz taşınımı ve yeraltı suyu stresi.',
  28: 'Yüksek yağışlı Doğu Karadeniz kıyısında sel/heyelan riski, fındık tarımı pestisit kullanımı ve nemli kıyı–yüksek yayla mikroiklim geçişi.',
  29: 'Derin vadi topografyasında kış inversiyonu, metalik madencilik sahalarında dere/toprak ağır metal izlemi ve yüksek rakım soğuğu.',
  30: 'Engebeli yüksek dağ iklimi, ağır kış koşulları, kırsal içme suyu sanitasyon erişimi ve sınır bölgesi toz taşınımı.',
  31: '6 Şubat depremi sonrası içme suyu–sanitasyon, yıkım/moloz tozu (PM10/asbest riski) ve altyapı rehabilitasyonu; İskenderun Körfezi ağır sanayi/liman emisyonları.',
  32: 'Eğirdir Gölü su seviyesi ve tarımsal nitrat/pestisit baskısı, gül/meyvecilik tarım kimyasalları ve Göller Yöresi kuraklık dinamikleri.',
  33: 'Mersin liman–petrokimya–lojistik koridoru, aşırı yaz nem–ısı indeksi, örtü altı tarımda pestisit maruziyeti ve kıyı kentsel ısı adası.',
  34: 'Mega-kent trafik NO2/PM2.5 yoğunluğu, Boğaz gemi emisyonları, yoğun kentsel ısı adası, sosyoekonomik sağlık eşitsizliği ve su havzası baskısı.',
  35: 'Aliağa petrokimya–demir çelik–gemi söküm endüstrisi, kentsel trafik ve ozon (O3), Gediz havzası kirliliği ve yaz orman yangını dumanı.',
  36: 'Yüksek plato karasal iklimi, uzun süreli aşırı soğuk maruziyeti, hayvancılık–kırsal su hijyeni ve kış dönemi katı yakıt emisyonları.',
  37: 'Batı Karadeniz taşkın/heyelan hassasiyeti (Bozkurt/Abana havzaları), ormancılık–kırsal yaşlı nüfus ve madencilik (Küre) ağır metal izlemi.',
  38: 'Erciyes eteklerinde çanak ova topografyası, geniş organize sanayi bölgesi emisyonları, kış termal inversiyonu ve kurak tarımsal havza.',
  39: 'Ergene havzası kuzey kolları sanayi atıksu baskısı, Lüleburgaz–Çerkezköy sınır hattı endüstriyel emisyonları ve Istranca orman su kaynakları.',
  40: 'Kızılırmak havzası yarı kurak tarım ekosistemi, jeotermal kaynak–içme suyu ayrımı, karasal kış/yaz uçları ve toz maruziyeti.',
  41: 'Petrokimya, rafineri, limanlar ve yoğun ağır sanayi (Gebze–Dilovası–Körfez–İzmit), yüksek NO2/SO2/PM2.5 ve endüstriyel ağır metal–VOC izlemi.',
  42: 'Konya Kapalı Havzası kronik yeraltı suyu çekilmesi, obruk oluşumu ve tarımsal kuraklık, yoğun sulama kaynaklı nitrat/tuzlanma ve kış inversiyonu.',
  43: 'Termik santraller (Seyitömer/Tunçbilek), bor/seramik/madencilik tozları (PM10/SO2) ve yeraltı suyu ağır metal–bor jeokimyası.',
  44: '6 Şubat depremi sonrası kentsel yeniden yapılanma ve altyapı tozu (PM10), kayısı tarımı pestisit izlemi ve Karakaya baraj havzası su güvenliği.',
  45: 'Soma kömür madenciliği ve termik santral emisyonları, Gediz Ovası yoğun tarım pestisitleri, kentsel OSB ve yaz ekstrem sıcakları.',
  46: '6 Şubat depremi sonrası su–sanitasyon ve yıkım tozu iyileştirme süreci; Afşin–Elbistan linyit termik santral havzası SO2/PM/kül maruziyeti.',
  47: 'Yüksek yaz sıcak dalgaları, Suriye–Mezopotamya kaynaklı sık çöl tozu taşınımı (PM10) ve yarı kurak bölgede yeraltı suyu stresi.',
  48: 'Yatağan–Kemerköy–Yeniköy termik santral emisyonları, sık yaz orman yangınları ve duman PM2.5 pikleri, turizm mevsimi su ve ısı baskısı.',
  49: 'Muş Ovası kış dönemi güçlü inversiyonu, yoğun katı yakıt ısınması kaynaklı PM2.5/SO2 ve uzun kış soğuğu solunum kırılganlığı.',
  50: 'Volkanik tüf jeolojisinin yeraltı suyu element profiline (arsenik/florür/bor) etkisi, tarımsal nitrat ve yarı kurak karasal iklim.',
  51: 'Orta Anadolu kapalı havza kuraklığı, yoğun patates/elma tarımı kaynaklı yeraltı suyu nitrat–pestisit yükü ve kış ısınma PM10.',
  52: 'Yüksek yağışlı Karadeniz kıyısında sel/heyelan, fındık tarımı pestisit maruziyeti, kıyı nemi ve yüksek rakım kırsal yaşlı kırılganlığı.',
  53: 'Türkiye\'nin en yüksek yağış rejiminde ani taşkın ve heyelan riski, çay tarımı gübre–toprak asidifikasyonu ve nemli mikroiklim.',
  54: 'Adapazarı Ovası alüvyal çanakta kış inversiyonu, otomotiv/sanayi koridoru, Sakarya Nehri ve Sapanca Gölü içme suyu havzası korunması.',
  55: 'Bafra–Çarşamba deltaları yoğun tarımsal nitrat/pestisit yükü, liman–sanayi (Tekkeköy) emisyonları ve Karadeniz kıyı taşkın riski.',
  56: 'Sıcak yarı kurak yazlar, güneyden çöl tozu taşınımı (PM10), Botan havzası su güvenliği ve kırsal sağlık hizmetlerine erişim.',
  57: 'Düşük endüstriyel baskılı Karadeniz kıyı ekosistemi, yaşlı nüfus oranı yüksekliği, kıyı taşkınları (Ayancık) ve nemli kış soğuğu.',
  58: 'Geniş yüzölçümü ve yüksek rakım, şiddetli kış soğuğu–kardiyovasküler yük, Kangal termik/madencilik çevresi ve kırsal su kalitesi.',
  59: 'Ergene Nehri havzası endüstriyel atıksu kirliliği, Çorlu–Çerkezköy–Ergene yoğun sanayi kuşağı PM/NO2/ağır metal ve tarım toprağı etkileşimi.',
  60: 'Yeşilırmak–Kelkit havzaları yoğun tarımsal sulama ve pestisit izlemi, vadi tabanı kış inversiyonu ve kentsel ısınma emisyonları.',
  61: 'Yoğun kıyı kentleşmesi ve sahil yolu trafik NO2 yükü, dik havzalarda sel/heyelan riski ve yüksek nemli kıyı mikroiklimi.',
  62: 'Munzur–Pülümür dağlık havzasında karasal yüksek rakım soğuğu, kış katı yakıt emisyonları ve yüzey suyu ekosistemi korunması.',
  63: 'Aşırı yaz sıcak dalgaları (>40°C), Harran Ovası yoğun sulama–tuzlanma–tarım işçisi ısı/böbrek stresi ve çöl tozu (PM10) epizotları.',
  64: 'Deri–tekstil–seramik organize sanayi atıksu ve hava emisyonları, Eşme madencilik çevresi su/toprak metal izlemi ve kuraklık.',
  65: 'Kapalı Van Gölü havzası, yüksek rakım (1.725 m) şiddetli kış soğuğu ve ısınma kaynaklı PM2.5, sınır ötesi toz taşınımı.',
  66: 'İç Anadolu karasal plato iklimi, kış ısınma inversiyonu, 14 ilçede kırsal–kentsel geçiş, yeraltı/çeşme suyu jeokimyası (3 ayrı Yozgat su çalışması) ve yaşlı/tarım nüfusu kırılganlığı.',
  67: 'Taşkömürü madenciliği, Çatalağzı termik santralleri, Ereğli demir–çelik kompleksi; mesleki solunum tozu (pnömokonyoz), SO2/PM2.5 ve ağır metal maruziyeti.',
  68: 'Tuz Gölü kapalı havzası kuraklığı ve tuz/toz taşınımı, yeraltı suyu seviye düşüşü, tarımsal nitrat ve karasal sıcaklık uçları.',
  69: 'Yüksek rakımlı Çoruh havzası, uzun kış soğuğu ve katı yakıt ısınma emisyonları, küçük kırsal yerleşimlerde su hijyeni ve sağlık erişimi.',
  70: 'Konya–Karaman kapalı havza kuraklığı, yeraltı suyu çekilmesi, yoğun meyve/tahıl tarımı pestisit yükü ve yaz sıcak stresi.',
  71: 'Rafineri, savunma ve ağır sanayi kompleksi, Kızılırmak nehri su kalitesi, Ankara–Doğu karayolu transit trafiği ve kış inversiyonu.',
  72: 'Petrol rafineri ve enerji altyapısı emisyonları, sıcak yarı kurak yazlar, Dicle/Batman Çayı su kalitesi ve çöl tozu taşınımı.',
  73: 'Linyit madenciliği–Silopi termik santral emisyonları, aşırı yaz sıcaklıkları, toz taşınımı (PM10) ve sınır geçiş lojistik trafiği.',
  74: 'Bartın Çayı havzasında sık taşkın/sel riski, Amasra taşkömürü madenciliği iş sağlığı maruziyetleri ve nemli Batı Karadeniz iklimi.',
  75: 'Yüksek plato (1.800+ m) aşırı kış soğuğu ve don günleri, katı yakıt ısınma emisyonları, hayvancılık–kırsal su sanitasyonu.',
  76: 'Çanak ova topografyasında Türkiye\'nin en belirgin kış inversiyonu ve yüksek PM2.5/PM10 birikimi, Aras havzası tarımsal kuraklık.',
  77: 'Altınova tersane–kimya sanayi koridoru, Marmara kıyı hava kirliliği taşınımı, termal kaynaklar ve yoğun yaz nüfus artışı su talebi.',
  78: 'Kardemir demir–çelik ağır sanayi kompleksi kaynaklı PM10/PM2.5/SO2 ve ağır metal emisyonları, dar vadi topografyasında inversiyon.',
  79: 'Sınır kuşağında çöl tozu taşınımı, aşırı yaz sıcaklıkları, kurak tarım (zeytin/üzüm) su stresi ve yerel su altyapısı baskısı.',
  80: 'Çukurova doğu uzantısında aşırı yaz nem–ısı stresi, demir–çelik/OSB sanayi emisyonları (Toprakkale–İskenderun etkileşimi) ve deprem sonrası altyapı izlemi.',
  81: 'Çanak ova topografyasında şiddetli kış termal inversiyonu ve yüksek PM2.5/PM10 birikimi, D-100/TEM otoyolu ağır trafik emisyonları, Melen–Akçakoca su havzası ve taşkın riski.'
};

export interface YozgatDistrictResearchGroup {
  id: string;
  groupName: string;
  districts: string[];
  primaryResearchFocus: string;
  environmentalDrivers: string[];
  vulnerablePopulations: string;
  monitoringStatus: string;
}

export interface YozgatWaterStudy {
  id: string;
  citation: string;
  journal: string;
  year: number;
  doi?: string;
  matrixAndSampleFrame: string;
  analyticalMethod: string;
  keyFindings: string;
  distinctionNote: string;
}

export const YOZGAT_CASE_STUDY = {
  provinceId: 66,
  provinceName: 'Yozgat',
  region: 'İç Anadolu',
  totalDistricts: 14,
  summary:
    'Yozgat ili, Prof. Dr. Vugar Ali TÜRKSOY danışmanlığında yürütülen çevresel toksikoloji, içme/çeşme suyu jeokimyası ve klinik vasküler–metabolik epidemiyoloji araştırmaları açısından CLIMED platformunun referans saha vaka çalışmasıdır.',
  representativenessCaveat:
    'METODOLOJİK SINIRLILIK VE TEMSİLİYET UYARISI: Yozgat\'ta gerçekleştirilen üç su çalışması farklı örnekleme çerçevelerine, matris türlerine (şebeke içme suyu vs. mevsimsel çeşme suyu vs. halka açık çeşme + kayaç örnekleri) ve örnekleme yıllarına sahiptir. Bu üç çalışma birleştirilerek tek bir homojen oran gibi sunulamaz; hiçbir tekil çalışma Yozgat\'ın tüm güncel su kaynaklarını veya 14 ilçesinin tamamını tek başına temsil etmez.',
  districtResearchGroups: [
    {
      id: 'yozgat-grp-merkez',
      groupName: '1. Kentsel Merkez & Isınma / Su Kırılganlığı',
      districts: ['Yozgat Merkez'],
      primaryResearchFocus: 'Kentsel katı yakıt/doğalgaz ısınma emisyonları, belediye şebeke ve mahalle çeşme suyu kalitesi, kış dönemi yaşlı kardiyorespiratuar kırılganlığı.',
      environmentalDrivers: ['Kış dönemi PM2.5/PM10 inversiyonu', 'Belediye şebeke vs. çeşme suyu ayrımı', 'Soğuk hava dalgaları'],
      vulnerablePopulations: '65+ yaş kentsel yaşlılar, KOAH/astım ve kardiyovasküler hastalar',
      monitoringStatus: 'UHKİA hava kalitesi istasyonu ve MGM meteoroloji istasyonu mevcut (il merkezi düzeyi).'
    },
    {
      id: 'yozgat-grp-sorgun',
      groupName: '2. Kentsel–Kırsal Geçiş & Termal / Yeraltı Suyu',
      districts: ['Sorgun'],
      primaryResearchFocus: 'Kentsel–kırsal geçiş dinamikleri, yeraltı suyu kullanımı, termal kaynak jeokimyası ve ilçe istasyon kapsamının izlenmesi.',
      environmentalDrivers: ['Yeraltı suyu element profili', 'Termal kaynak jeolojisi', 'Kentsel büyüme ve ulaşım koridoru (D-200)'],
      vulnerablePopulations: 'Kuyu/çeşme suyu tüketen kırsal haneler ve kronik vasküler risk grupları',
      monitoringStatus: 'İlçe düzeyinde istasyon takibi mevcut; hastalık/toksikoloji verileri il merkezi ve klinik kohort ölçeğindedir.'
    },
    {
      id: 'yozgat-grp-highland',
      groupName: '3. Yüksek Rakım & Şiddetli Kış Soğuğu Kuşağı',
      districts: ['Akdağmadeni', 'Çayıralan', 'Saraykent'],
      primaryResearchFocus: 'Yüksek rakım (1.300–1.600+ m), uzun süreli şiddetli kış soğuğu, katı yakıt ısınması ve kırsal sağlık hizmetlerine erişim eşitsizliği.',
      environmentalDrivers: ['Şiddetli don günleri ve soğuk stresi', 'İç/dış ortam katı yakıt (kömür/odun) PM yükü', 'Yüksek rakım mikrokliması'],
      vulnerablePopulations: 'Kırsal yaşlı nüfus, hipertansiyon ve serebrovasküler risk taşıyan bireyler',
      monitoringStatus: 'Sabit ilçe UHKİA istasyonu bulunmamaktadır; en yakın geçerli idari düzey il ortalaması ve ERA5-Land ızgarasıdır.'
    },
    {
      id: 'yozgat-grp-agri',
      groupName: '4. Tarım, Sulama, Kuraklık & Renal / Isı Stresi Kuşağı',
      districts: ['Yerköy', 'Şefaatli', 'Boğazlıyan', 'Yenifakılı', 'Çandır'],
      primaryResearchFocus: 'Yoğun tarımsal üretim, sulama ve mevsimsel kuraklık, yeraltı suyu nitrat/mineralizasyonu, tarım işçilerinde yaz ısı stresi ve renal yük.',
      environmentalDrivers: ['Tarımsal kuraklık (SPI) ve yeraltı suyu çekilmesi', 'Gübre/pestisit kaynaklı nitrat riski', 'Yaz dönemi açık alan UTCI ısı stresi'],
      vulnerablePopulations: 'Açık alan tarım işçileri, kronik böbrek hastalığı ve diyabet riski taşıyan yetişkinler',
      monitoringStatus: 'İlçe düzeyinde sürekli hava/hastalık sürveyansı yoktur; il düzeyi + havza/ERA5 reanaliz referans alınır.'
    },
    {
      id: 'yozgat-grp-cekerek',
      groupName: '5. Çekerek Nehri Havzası, Taşkın & Mikrobiyolojik Su Güvenliği',
      districts: ['Çekerek', 'Aydıncık', 'Kadışehri'],
      primaryResearchFocus: 'Çekerek Nehri havzası hidrojeolojisi, ani yağış–taşkın/erozyon dinamikleri ve kırsal içme suyu kaynaklarında mikrobiyolojik güvenlik.',
      environmentalDrivers: ['Yüzeysel akış, taşkın ve toprak erozyonu', 'Yağış sonrası bulanıklık ve mikrobiyolojik kontaminasyon riski', 'Tarımsal drenaj'],
      vulnerablePopulations: 'Kırsal şebeke dışı su kaynaklarını kullanan haneler ve çocuklar',
      monitoringStatus: 'İlçe bazlı sürekli sensör ağı kısıtlıdır; havza düzeyi gözlemleri ve il ortalaması kullanılmaktadır.'
    },
    {
      id: 'yozgat-grp-sarikaya',
      groupName: '6. Termal Jeokimya vs. İçme Suyu Ayrımı & Kırsal Kronik İzlem',
      districts: ['Sarıkaya'],
      primaryResearchFocus: 'Jeotermal/termal su kimyasının şebeke ve çeşme içme suyundan analitik olarak ayrılması ve kırsal kronik hastalık (hipertansiyon, vasküler, metabolik) takibi.',
      environmentalDrivers: ['Termal akışkan mineralizasyonu (B, As, Fe vb.) ile içme suyu kaynağı ayrımı', 'Yarı kurak karasal iklim'],
      vulnerablePopulations: 'Kırsal yerleşimlerde yaşayan kronik kardiyometabolik hastalar ve yaşlılar',
      monitoringStatus: 'İlçe bazlı sabit hava istasyonu yoktur; il düzeyi sürveyans ve bölgesel literatür esas alınır.'
    }
  ] as YozgatDistrictResearchGroup[],
  waterStudies: [
    {
      id: 'yozgat-water-2018',
      citation: 'Türksoy VA vd. (2018) — Yozgat İçme Suyu Kalitesi Çalışması',
      journal: 'Hakemli Çevresel Toksikoloji / Su Analizi Yayını (2018 — Arşiv Kaydı)',
      year: 2018,
      matrixAndSampleFrame: 'Çevresel Matris: İçme suyu örnekleri (Yozgat şebeke/içme suyu örnekleme çerçevesi)',
      analyticalMethod: 'İyon Kromatografisi (IC) ve İndüktif Eşleşmiş Plazma Kütle Spektrometrisi (ICP-MS)',
      keyFindings: 'İncelenen içme suyu örneklerinde belirli kimyasal/elementel parametrelerin DSÖ (WHO) içme suyu kılavuz sınır değerlerini aştığı saptanmış; düzenli izlem gerekliliği vurgulanmıştır.',
      distinctionNote: 'Bu çalışma içme suyu örneklemesine odaklanır; 2019 çeşme suyu (n=147) veya kayaç-çeşme (n=177+32) serileriyle aynı örneklem havuzunu paylaşmaz.'
    },
    {
      id: 'yozgat-water-2019-jgsi',
      citation: 'Türksoy VA, Deniz S, Tutkun L, Kırat G (2019) — Mevsimsel Çeşme Suyu Çok Değişkenli Element Analizi',
      journal: 'Journal of the Geological Society of India, 94(5), 538–544 (2019)',
      year: 2019,
      doi: '10.1007/s12594-019-1352-0',
      matrixAndSampleFrame: 'Çevresel Matris: 147 mevsimsel çeşme suyu örneği (n = 147)',
      analyticalMethod: 'ICP-MS ile 29 element profili ve çok değişkenli kümeleme / faktör analizi',
      keyFindings: 'As, B, Ba, Cd, Cr, Cu, F, Pb, Ni, Sb, Se ve U düzeyleri DSÖ (2011) kılavuz sınırlarının altında bulunmuştur. 29 elementin çok değişkenli değerlendirmesinde 8 küme toplam varyansın %77,71\'ini açıklamıştır.',
      distinctionNote: 'Mevsimsel çeşme suyu alt kümesine ait bulgudur; diğer çeşme veya şebeke noktalarında lokal aşım olabileceğini dışlamaz.'
    },
    {
      id: 'yozgat-water-2019-wej',
      citation: 'İritaş SB, Türksoy VA, Deniz S, Koçoğlu S, Kırat G, Demirkesen AC vd. (2019) — Halka Açık Çeşme Suyu & Kayaç Jeokimyası',
      journal: 'Water and Environment Journal, 33(4), 518–535 (2019)',
      year: 2019,
      doi: '10.1111/wej.12423',
      matrixAndSampleFrame: 'Çevresel Matris: 177 halka açık çeşme suyu örneği (n = 177) + 32 kayaç örneği (n = 32)',
      analyticalMethod: 'Su–kayaç etkileşimi jeokimyasal analizi ve ICP-MS element ölçümü',
      keyFindings: 'Bölgesel jeolojik yapının çeşme suyu element bileşimi üzerinde belirgin etkisi gösterilmiş; incelenen bazı örneklerde Fe, Ni, Al, As ve Br düzeylerinin DSÖ / US EPA sınır değerlerini aştığı tespit edilmiştir.',
      distinctionNote: 'Özel jeolojik kayaç–su etkileşimini ortaya koyar; 147 örneklik mevsimsel seriyle farklı örnekleme noktaları ve lokal aşım profili nedeniyle ayrı yorumlanmalıdır.'
    }
  ] as YozgatWaterStudy[]
};

export function getYozgatDistrictResearchGroup(districtName: string): YozgatDistrictResearchGroup | undefined {
  const normalized = districtName.toLocaleLowerCase('tr-TR').trim();
  return YOZGAT_CASE_STUDY.districtResearchGroups.find((g) =>
    g.districts.some((d) => d.toLocaleLowerCase('tr-TR') === normalized)
  );
}
