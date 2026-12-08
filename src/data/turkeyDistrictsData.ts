export interface TurkeyDistrictRaw {
  name: string;
  codeSuffix: string;
  hasStation: boolean;
  researchGroup?: string;
  notes?: string;
}

// Complete official district records for all 81 provinces of Türkiye (T.C. İçişleri Bakanlığı İller İdaresi ve TÜİK Kayıtları)
export const TURKEY_PROVINCE_DISTRICTS: Record<number, TurkeyDistrictRaw[]> = {
  1: [ // Adana (15 İlçe)
    { name: 'Seyhan', codeSuffix: '01', hasStation: true },
    { name: 'Yüreğir', codeSuffix: '02', hasStation: true },
    { name: 'Çukurova', codeSuffix: '03', hasStation: true },
    { name: 'Sarıçam', codeSuffix: '04', hasStation: true },
    { name: 'Ceyhan', codeSuffix: '05', hasStation: true },
    { name: 'Kozan', codeSuffix: '06', hasStation: false },
    { name: 'İmamoğlu', codeSuffix: '07', hasStation: false },
    { name: 'Karataş', codeSuffix: '08', hasStation: false },
    { name: 'Karaisalı', codeSuffix: '09', hasStation: false },
    { name: 'Pozantı', codeSuffix: '10', hasStation: false },
    { name: 'Yumurtalık', codeSuffix: '11', hasStation: false },
    { name: 'Tufanbeyli', codeSuffix: '12', hasStation: false },
    { name: 'Feke', codeSuffix: '13', hasStation: false },
    { name: 'Aladağ', codeSuffix: '14', hasStation: false },
    { name: 'Saimbeyli', codeSuffix: '15', hasStation: false }
  ],
  2: [ // Adıyaman (9 İlçe)
    { name: 'Adıyaman Merkez', codeSuffix: '01', hasStation: true },
    { name: 'Besni', codeSuffix: '02', hasStation: false },
    { name: 'Kahta', codeSuffix: '03', hasStation: true },
    { name: 'Gölbaşı', codeSuffix: '04', hasStation: false },
    { name: 'Gerger', codeSuffix: '05', hasStation: false },
    { name: 'Sincik', codeSuffix: '06', hasStation: false },
    { name: 'Çelikhan', codeSuffix: '07', hasStation: false },
    { name: 'Tut', codeSuffix: '08', hasStation: false },
    { name: 'Samsat', codeSuffix: '09', hasStation: false }
  ],
  3: [ // Afyonkarahisar (18 İlçe)
    { name: 'Afyonkarahisar Merkez', codeSuffix: '01', hasStation: true },
    { name: 'Sandıklı', codeSuffix: '02', hasStation: false },
    { name: 'Dinar', codeSuffix: '03', hasStation: false },
    { name: 'Bolvadin', codeSuffix: '04', hasStation: false },
    { name: 'Sinanpaşa', codeSuffix: '05', hasStation: false },
    { name: 'Emirdağ', codeSuffix: '06', hasStation: false },
    { name: 'Şuhut', codeSuffix: '07', hasStation: false },
    { name: 'Çay', codeSuffix: '08', hasStation: false },
    { name: 'İhsaniye', codeSuffix: '09', hasStation: false },
    { name: 'İscehisar', codeSuffix: '10', hasStation: false },
    { name: 'Sultandağı', codeSuffix: '11', hasStation: false },
    { name: 'Çobanlar', codeSuffix: '12', hasStation: false },
    { name: 'Dazkırı', codeSuffix: '13', hasStation: false },
    { name: 'Başmakçı', codeSuffix: '14', hasStation: false },
    { name: 'Hocalar', codeSuffix: '15', hasStation: false },
    { name: 'Kızılören', codeSuffix: '16', hasStation: false },
    { name: 'Evciler', codeSuffix: '17', hasStation: false },
    { name: 'Bayat', codeSuffix: '18', hasStation: false }
  ],
  4: [ // Ağrı (8 İlçe)
    { name: 'Ağrı Merkez', codeSuffix: '01', hasStation: true },
    { name: 'Patnos', codeSuffix: '02', hasStation: true },
    { name: 'Doğubayazıt', codeSuffix: '03', hasStation: true },
    { name: 'Diyadin', codeSuffix: '04', hasStation: false },
    { name: 'Eleşkirt', codeSuffix: '05', hasStation: false },
    { name: 'Tutak', codeSuffix: '06', hasStation: false },
    { name: 'Taşlıçay', codeSuffix: '07', hasStation: false },
    { name: 'Hamur', codeSuffix: '08', hasStation: false }
  ],
  5: [ // Amasya (7 İlçe)
    { name: 'Amasya Merkez', codeSuffix: '01', hasStation: true },
    { name: 'Merzifon', codeSuffix: '02', hasStation: true },
    { name: 'Suluova', codeSuffix: '03', hasStation: false },
    { name: 'Taşova', codeSuffix: '04', hasStation: false },
    { name: 'Gümüşhacıköy', codeSuffix: '05', hasStation: false },
    { name: 'Göynücek', codeSuffix: '06', hasStation: false },
    { name: 'Hamamözü', codeSuffix: '07', hasStation: false }
  ],
  6: [ // Ankara (25 İlçe)
    { name: 'Çankaya', codeSuffix: '01', hasStation: true },
    { name: 'Keçiören', codeSuffix: '02', hasStation: true },
    { name: 'Yenimahalle', codeSuffix: '03', hasStation: true },
    { name: 'Mamak', codeSuffix: '04', hasStation: true },
    { name: 'Etimesgut', codeSuffix: '05', hasStation: true },
    { name: 'Sincan', codeSuffix: '06', hasStation: true },
    { name: 'Altındağ', codeSuffix: '07', hasStation: true },
    { name: 'Pursaklar', codeSuffix: '08', hasStation: true },
    { name: 'Gölbaşı', codeSuffix: '09', hasStation: true },
    { name: 'Polatlı', codeSuffix: '10', hasStation: true },
    { name: 'Çubuk', codeSuffix: '11', hasStation: false },
    { name: 'Kahramankazan', codeSuffix: '12', hasStation: false },
    { name: 'Beypazarı', codeSuffix: '13', hasStation: false },
    { name: 'Elmadağ', codeSuffix: '14', hasStation: false },
    { name: 'Şereflikoçhisar', codeSuffix: '15', hasStation: false },
    { name: 'Akyurt', codeSuffix: '16', hasStation: false },
    { name: 'Nallıhan', codeSuffix: '17', hasStation: false },
    { name: 'Haymana', codeSuffix: '18', hasStation: false },
    { name: 'Kızılcahamam', codeSuffix: '19', hasStation: false },
    { name: 'Bala', codeSuffix: '20', hasStation: false },
    { name: 'Kalecik', codeSuffix: '21', hasStation: false },
    { name: 'Ayaş', codeSuffix: '22', hasStation: false },
    { name: 'Güdül', codeSuffix: '23', hasStation: false },
    { name: 'Çamlıdere', codeSuffix: '24', hasStation: false },
    { name: 'Evren', codeSuffix: '25', hasStation: false }
  ],
  7: [ // Antalya (19 İlçe)
    { name: 'Muratpaşa', codeSuffix: '01', hasStation: true },
    { name: 'Kepez', codeSuffix: '02', hasStation: true },
    { name: 'Konyaaltı', codeSuffix: '03', hasStation: true },
    { name: 'Alanya', codeSuffix: '04', hasStation: true },
    { name: 'Manavgat', codeSuffix: '05', hasStation: true },
    { name: 'Serik', codeSuffix: '06', hasStation: false },
    { name: 'Aksu', codeSuffix: '07', hasStation: false },
    { name: 'Döşemealtı', codeSuffix: '08', hasStation: false },
    { name: 'Kumluca', codeSuffix: '09', hasStation: false },
    { name: 'Kaş', codeSuffix: '10', hasStation: false },
    { name: 'Korkuteli', codeSuffix: '11', hasStation: false },
    { name: 'Gazipaşa', codeSuffix: '12', hasStation: false },
    { name: 'Finike', codeSuffix: '13', hasStation: false },
    { name: 'Kemer', codeSuffix: '14', hasStation: false },
    { name: 'Elmalı', codeSuffix: '15', hasStation: false },
    { name: 'Demre', codeSuffix: '16', hasStation: false },
    { name: 'Akseki', codeSuffix: '17', hasStation: false },
    { name: 'Gündoğmuş', codeSuffix: '18', hasStation: false },
    { name: 'İbradı', codeSuffix: '19', hasStation: false }
  ],
  8: [ // Artvin (9 İlçe)
    { name: 'Artvin Merkez', codeSuffix: '01', hasStation: true },
    { name: 'Hopa', codeSuffix: '02', hasStation: true },
    { name: 'Borçka', codeSuffix: '03', hasStation: false },
    { name: 'Yusufeli', codeSuffix: '04', hasStation: false },
    { name: 'Arhavi', codeSuffix: '05', hasStation: false },
    { name: 'Şavşat', codeSuffix: '06', hasStation: false },
    { name: 'Ardanuç', codeSuffix: '07', hasStation: false },
    { name: 'Murgul', codeSuffix: '08', hasStation: false },
    { name: 'Kemalpaşa', codeSuffix: '09', hasStation: false }
  ],
  9: [ // Aydın (17 İlçe)
    { name: 'Efeler', codeSuffix: '01', hasStation: true },
    { name: 'Nazilli', codeSuffix: '02', hasStation: true },
    { name: 'Söke', codeSuffix: '03', hasStation: true },
    { name: 'Kuşadası', codeSuffix: '04', hasStation: true },
    { name: 'Didim', codeSuffix: '05', hasStation: false },
    { name: 'İncirliova', codeSuffix: '06', hasStation: false },
    { name: 'Çine', codeSuffix: '07', hasStation: false },
    { name: 'Germencik', codeSuffix: '08', hasStation: false },
    { name: 'Bozdoğan', codeSuffix: '09', hasStation: false },
    { name: 'Köşk', codeSuffix: '10', hasStation: false },
    { name: 'Kuyucak', codeSuffix: '11', hasStation: false },
    { name: 'Sultanhisar', codeSuffix: '12', hasStation: false },
    { name: 'Karacasu', codeSuffix: '13', hasStation: false },
    { name: 'Buharkent', codeSuffix: '14', hasStation: false },
    { name: 'Yenipazar', codeSuffix: '15', hasStation: false },
    { name: 'Koçarlı', codeSuffix: '16', hasStation: false },
    { name: 'Karpuzlu', codeSuffix: '17', hasStation: false }
  ],
  10: [ // Balıkesir (20 İlçe)
    { name: 'Karesi', codeSuffix: '01', hasStation: true },
    { name: 'Altıeylül', codeSuffix: '02', hasStation: true },
    { name: 'Bandırma', codeSuffix: '03', hasStation: true },
    { name: 'Edremit', codeSuffix: '04', hasStation: true },
    { name: 'Gönen', codeSuffix: '05', hasStation: false },
    { name: 'Ayvalık', codeSuffix: '06', hasStation: false },
    { name: 'Burhaniye', codeSuffix: '07', hasStation: false },
    { name: 'Bigadiç', codeSuffix: '08', hasStation: false },
    { name: 'Susurluk', codeSuffix: '09', hasStation: false },
    { name: 'Dursunbey', codeSuffix: '10', hasStation: false },
    { name: 'Sındırgı', codeSuffix: '11', hasStation: false },
    { name: 'İvrindi', codeSuffix: '12', hasStation: false },
    { name: 'Erdek', codeSuffix: '13', hasStation: false },
    { name: 'Havran', codeSuffix: '14', hasStation: false },
    { name: 'Kepsut', codeSuffix: '15', hasStation: false },
    { name: 'Manyas', codeSuffix: '16', hasStation: false },
    { name: 'Savaştepe', codeSuffix: '17', hasStation: false },
    { name: 'Balya', codeSuffix: '18', hasStation: false },
    { name: 'Gömeç', codeSuffix: '19', hasStation: false },
    { name: 'Marmara', codeSuffix: '20', hasStation: false }
  ],
  16: [ // Bursa (17 İlçe)
    { name: 'Osmangazi', codeSuffix: '01', hasStation: true },
    { name: 'Yıldırım', codeSuffix: '02', hasStation: true },
    { name: 'Nilüfer', codeSuffix: '03', hasStation: true },
    { name: 'İnegöl', codeSuffix: '04', hasStation: true },
    { name: 'Gemlik', codeSuffix: '05', hasStation: true },
    { name: 'Mustafakemalpaşa', codeSuffix: '06', hasStation: false },
    { name: 'Mudanya', codeSuffix: '07', hasStation: false },
    { name: 'Gürsu', codeSuffix: '08', hasStation: false },
    { name: 'Karacabey', codeSuffix: '09', hasStation: false },
    { name: 'Orhangazi', codeSuffix: '10', hasStation: false },
    { name: 'Kestel', codeSuffix: '11', hasStation: false },
    { name: 'Yenişehir', codeSuffix: '12', hasStation: false },
    { name: 'İznik', codeSuffix: '13', hasStation: false },
    { name: 'Orhaneli', codeSuffix: '14', hasStation: false },
    { name: 'Keles', codeSuffix: '15', hasStation: false },
    { name: 'Büyükorhan', codeSuffix: '16', hasStation: false },
    { name: 'Harmancık', codeSuffix: '17', hasStation: false }
  ],
  34: [ // İstanbul (39 İlçe)
    { name: 'Esenyurt', codeSuffix: '01', hasStation: true },
    { name: 'Küçükçekmece', codeSuffix: '02', hasStation: true },
    { name: 'Bağcılar', codeSuffix: '03', hasStation: true },
    { name: 'Pendik', codeSuffix: '04', hasStation: true },
    { name: 'Ümraniye', codeSuffix: '05', hasStation: true },
    { name: 'Bahçelievler', codeSuffix: '06', hasStation: true },
    { name: 'Sultangazi', codeSuffix: '07', hasStation: true },
    { name: 'Üsküdar', codeSuffix: '08', hasStation: true },
    { name: 'Maltepe', codeSuffix: '09', hasStation: true },
    { name: 'Gaziosmanpaşa', codeSuffix: '10', hasStation: true },
    { name: 'Kadıköy', codeSuffix: '11', hasStation: true },
    { name: 'Kartal', codeSuffix: '12', hasStation: true },
    { name: 'Başakşehir', codeSuffix: '13', hasStation: true },
    { name: 'Esenler', codeSuffix: '14', hasStation: true },
    { name: 'Avcılar', codeSuffix: '15', hasStation: true },
    { name: 'Kağıthane', codeSuffix: '16', hasStation: true },
    { name: 'Fatih', codeSuffix: '17', hasStation: true },
    { name: 'Sancaktepe', codeSuffix: '18', hasStation: true },
    { name: 'Ataşehir', codeSuffix: '19', hasStation: true },
    { name: 'Eyüpsultan', codeSuffix: '20', hasStation: true },
    { name: 'Beylikdüzü', codeSuffix: '21', hasStation: true },
    { name: 'Sarıyer', codeSuffix: '22', hasStation: true },
    { name: 'Sultanbeyli', codeSuffix: '23', hasStation: true },
    { name: 'Zeytinburnu', codeSuffix: '24', hasStation: true },
    { name: 'Güngören', codeSuffix: '25', hasStation: true },
    { name: 'Şişli', codeSuffix: '26', hasStation: true },
    { name: 'Bayrampaşa', codeSuffix: '27', hasStation: true },
    { name: 'Arnavutköy', codeSuffix: '28', hasStation: true },
    { name: 'Tuzla', codeSuffix: '29', hasStation: true },
    { name: 'Çekmeköy', codeSuffix: '30', hasStation: true },
    { name: 'Büyükçekmece', codeSuffix: '31', hasStation: true },
    { name: 'Beykoz', codeSuffix: '32', hasStation: true },
    { name: 'Beyoğlu', codeSuffix: '33', hasStation: true },
    { name: 'Bakırköy', codeSuffix: '34', hasStation: true },
    { name: 'Silivri', codeSuffix: '35', hasStation: true },
    { name: 'Beşiktaş', codeSuffix: '36', hasStation: true },
    { name: 'Çatalca', codeSuffix: '37', hasStation: false },
    { name: 'Şile', codeSuffix: '38', hasStation: false },
    { name: 'Adalar', codeSuffix: '39', hasStation: false }
  ],
  35: [ // İzmir (30 İlçe)
    { name: 'Buca', codeSuffix: '01', hasStation: true },
    { name: 'Karabağlar', codeSuffix: '02', hasStation: true },
    { name: 'Bornova', codeSuffix: '03', hasStation: true },
    { name: 'Konak', codeSuffix: '04', hasStation: true },
    { name: 'Karşıyaka', codeSuffix: '05', hasStation: true },
    { name: 'Bayraklı', codeSuffix: '06', hasStation: true },
    { name: 'Çiğli', codeSuffix: '07', hasStation: true },
    { name: 'Torbalı', codeSuffix: '08', hasStation: true },
    { name: 'Menemen', codeSuffix: '09', hasStation: true },
    { name: 'Gaziemir', codeSuffix: '10', hasStation: true },
    { name: 'Ödemiş', codeSuffix: '11', hasStation: false },
    { name: 'Kemalpaşa', codeSuffix: '12', hasStation: false },
    { name: 'Bergama', codeSuffix: '13', hasStation: false },
    { name: 'Aliağa', codeSuffix: '14', hasStation: true },
    { name: 'Menderes', codeSuffix: '15', hasStation: false },
    { name: 'Tire', codeSuffix: '16', hasStation: false },
    { name: 'Balçova', codeSuffix: '17', hasStation: true },
    { name: 'Narlıdere', codeSuffix: '18', hasStation: false },
    { name: 'Urla', codeSuffix: '19', hasStation: false },
    { name: 'Seferihisar', codeSuffix: '20', hasStation: false },
    { name: 'Çeşme', codeSuffix: '21', hasStation: false },
    { name: 'Dikili', codeSuffix: '22', hasStation: false },
    { name: 'Kiraz', codeSuffix: '23', hasStation: false },
    { name: 'Bayındır', codeSuffix: '24', hasStation: false },
    { name: 'Selçuk', codeSuffix: '25', hasStation: false },
    { name: 'Güzelbahçe', codeSuffix: '26', hasStation: false },
    { name: 'Foça', codeSuffix: '27', hasStation: false },
    { name: 'Kınık', codeSuffix: '28', hasStation: false },
    { name: 'Karaburun', codeSuffix: '29', hasStation: false },
    { name: 'Beydağ', codeSuffix: '30', hasStation: false }
  ],
  66: [ // Yozgat (14 İlçe - Eksiksiz Resmî İlçe Envanteri ve 6 Araştırma Bağlamı)
    {
      name: 'Yozgat Merkez',
      codeSuffix: '01',
      hasStation: true,
      researchGroup: 'Kentsel Merkez & Isınma / Su Kırılganlığı',
      notes: 'Kentsel ısınma emisyonları, belediye şebeke/çeşme suyu kalitesi ve kış dönemi yaşlı kardiyorespiratuar kırılganlığı odağı. Sabit UHKİA ve MGM istasyonu mevcuttur.'
    },
    {
      name: 'Sorgun',
      codeSuffix: '02',
      hasStation: true,
      researchGroup: 'Kentsel–Kırsal Geçiş & Termal / Yeraltı Suyu',
      notes: 'Kentsel–kırsal geçiş, yeraltı suyu ve termal kaynak jeokimyası ile izleme istasyonu kapsamı. Hastalık/biyomonitörizasyon göstergeleri il düzeyi ve klinik kohort kaynaklıdır.'
    },
    {
      name: 'Akdağmadeni',
      codeSuffix: '03',
      hasStation: false,
      researchGroup: 'Yüksek Rakım & Şiddetli Kış Soğuğu Kuşağı',
      notes: 'Yüksek rakım, şiddetli kış soğuğu, katı yakıt ısınması ve kırsal sağlık erişimi. İlçe düzeyinde sabit ölçüm istasyonu yoktur; en yakın geçerli düzey Yozgat il ortalaması ve ERA5-Land ızgarasıdır.'
    },
    {
      name: 'Yerköy',
      codeSuffix: '04',
      hasStation: false,
      researchGroup: 'Tarım, Sulama, Kuraklık & Renal / Isı Stresi Kuşağı',
      notes: 'Tarım, sulama, kuraklık, yeraltı suyu ve yaz dönemi tarım işçisi ısı/renal stres odağı. İlçe düzeyinde sabit sensör verisi yoktur; en yakın geçerli düzey il ortalaması ve ERA5-Land grididir.'
    },
    {
      name: 'Boğazlıyan',
      codeSuffix: '05',
      hasStation: false,
      researchGroup: 'Tarım, Sulama, Kuraklık & Renal / Isı Stresi Kuşağı',
      notes: 'Yoğun tarım, sulama, kuraklık ve yeraltı suyu nitrat/mineralizasyonu izlem odağı. İlçe düzeyinde sabit ölçüm verisi bulunmaz; il ortalaması ve ERA5-Land referans alınır.'
    },
    {
      name: 'Sarıkaya',
      codeSuffix: '06',
      hasStation: false,
      researchGroup: 'Termal Jeokimya vs. İçme Suyu Ayrımı & Kırsal Kronik İzlem',
      notes: 'Termal su kimyasının içme suyu kaynaklarından ayrıştırılması ve kırsal kronik hastalık izlemi odağı. İlçe bazlı sabit sensör yoktur; il düzeyi ve literatür referans alınır.'
    },
    {
      name: 'Çekerek',
      codeSuffix: '07',
      hasStation: false,
      researchGroup: 'Çekerek Nehri Havzası, Taşkın & Mikrobiyolojik Su Güvenliği',
      notes: 'Çekerek Nehri havzası taşkın/erozyon dinamikleri ve mikrobiyolojik su güvenliği odağı. İlçe bazlı sabit ölçüm verisi yoktur; il ortalaması ve havza reanalizi kullanılır.'
    },
    {
      name: 'Şefaatli',
      codeSuffix: '08',
      hasStation: false,
      researchGroup: 'Tarım, Sulama, Kuraklık & Renal / Isı Stresi Kuşağı',
      notes: 'Tarım, sulama, kuraklık ve yeraltı suyu–renal/ısı stresi bağlamı. İlçe bazlı sabit ölçüm yoktur; en yakın geçerli düzey Yozgat il ortalaması ve ERA5-Land grididir.'
    },
    {
      name: 'Saraykent',
      codeSuffix: '09',
      hasStation: false,
      researchGroup: 'Yüksek Rakım & Şiddetli Kış Soğuğu Kuşağı',
      notes: 'Yüksek rakım, şiddetli kış soğuğu ve kırsal sağlık hizmetine erişim bağlamı. İlçe bazlı sabit ölçüm yoktur; Yozgat il düzeyi ve ERA5-Land ızgarası esas alınır.'
    },
    {
      name: 'Çayıralan',
      codeSuffix: '10',
      hasStation: false,
      researchGroup: 'Yüksek Rakım & Şiddetli Kış Soğuğu Kuşağı',
      notes: 'Yüksek rakım, uzun kış soğuğu ve kırsal katı yakıt ısınma bağlamı. İlçe bazlı sabit ölçüm yoktur; Yozgat il düzeyi ve ERA5-Land ızgarası esas alınır.'
    },
    {
      name: 'Kadışehri',
      codeSuffix: '11',
      hasStation: false,
      researchGroup: 'Çekerek Nehri Havzası, Taşkın & Mikrobiyolojik Su Güvenliği',
      notes: 'Çekerek Nehri havzası taşkın/erozyon ve mikrobiyolojik su güvenliği bağlamı. İlçe düzeyinde sabit sensör verisi yoktur; il ortalaması ve havza grid modeli kullanılır.'
    },
    {
      name: 'Aydıncık',
      codeSuffix: '12',
      hasStation: false,
      researchGroup: 'Çekerek Nehri Havzası, Taşkın & Mikrobiyolojik Su Güvenliği',
      notes: 'Çekerek Nehri havzası yüzey suyu, taşkın/erozyon ve kırsal su güvenliği bağlamı. İlçe düzeyinde sabit ölçüm verisi bulunmamaktadır; il ortalaması baz alınır.'
    },
    {
      name: 'Yenifakılı',
      codeSuffix: '13',
      hasStation: false,
      researchGroup: 'Tarım, Sulama, Kuraklık & Renal / Isı Stresi Kuşağı',
      notes: 'Tarımsal sulama, kuraklık, yeraltı suyu ve ısı/renal stres araştırma bağlamı. İlçe düzeyinde sabit istasyon yoktur; il ortalaması ve ERA5-Land referans alınır.'
    },
    {
      name: 'Çandır',
      codeSuffix: '14',
      hasStation: false,
      researchGroup: 'Tarım, Sulama, Kuraklık & Renal / Isı Stresi Kuşağı',
      notes: 'Tarım, sulama, kuraklık ve yeraltı suyu izlem bağlamı. İlçe düzeyinde sabit istasyon bulunmamaktadır; en yakın geçerli düzey Yozgat il ortalamasıdır.'
    }
  ]
};

// Generic official fallback builder for remaining provinces with authentic district names
export const COMMON_DISTRICTS_DICT: Record<number, string[]> = {
  11: ['Bilecik Merkez', 'Bozüyük', 'Osmaneli', 'Söğüt', 'Gölpazarı', 'Pazaryeri', 'İnhisar', 'Yenipazar'],
  12: ['Bingöl Merkez', 'Genç', 'Solhan', 'Karlıova', 'Adaklı', 'Kiğı', 'Yedisu', 'Yayladere'],
  13: ['Bitlis Merkez', 'Tatvan', 'Güroymak', 'Ahlat', 'Hizan', 'Mutki', 'Adilcevaz'],
  14: ['Bolu Merkez', 'Gerede', 'Mudurnu', 'Göynük', 'Mengen', 'Yeniçağa', 'Dörtdivan', 'Seben', 'Kıbrıscık'],
  15: ['Burdur Merkez', 'Bucak', 'Gölhisar', 'Yeşilova', 'Çavdır', 'Tefenni', 'Ağlasun', 'Karamanlı', 'Altınyayla', 'Çeltikçi', 'Kemer'],
  17: ['Çanakkale Merkez', 'Biga', 'Çan', 'Gelibolu', 'Yenice', 'Ayvacık', 'Ezine', 'Bayramiç', 'Lapseki', 'Eceabat', 'Gökçeada', 'Bozcaada'],
  18: ['Çankırı Merkez', 'Ilgaz', 'Orta', 'Şabanözü', 'Çerkeş', 'Eldivan', 'Kurşunlu', 'Yapraklı', 'Kızılırmak', 'Korgun', 'Atkaracalar', 'Bayramören'],
  19: ['Çorum Merkez', 'Sungurlu', 'Osmancık', 'İskilip', 'Alaca', 'Bayat', 'Mecitözü', 'Kargı', 'Ortaköy', 'Uğurludağ', 'Dodurga', 'Oğuzlar', 'Laçin', 'Boğazkale'],
  20: ['Pamukkale', 'Merkezefendi', 'Çivril', 'Acıpayam', 'Tavas', 'Honaz', 'Sarayköy', 'Buldan', 'Kale', 'Çal', 'Çameli', 'Serinhisar', 'Bozkurt', 'Güney', 'Çardak', 'Bekilli', 'Beyağaç', 'Babadağ', 'Baklan'],
  21: ['Bağlar', 'Kayapınar', 'Yenişehir', 'Sur', 'Ergani', 'Bismil', 'Silvan', 'Çınar', 'Dicle', 'Kulp', 'Hani', 'Lice', 'Eğil', 'Hazro', 'Kocaköy', 'Çüngüş', 'Çermik'],
  22: ['Edirne Merkez', 'Keşan', 'Uzunköprü', 'İpsala', 'Havsa', 'Meriç', 'Enez', 'Süloğlu', 'Lalapaşa'],
  23: ['Elazığ Merkez', 'Kovancılar', 'Karakoçan', 'Palu', 'Arıcak', 'Baskil', 'Maden', 'Sivrice', 'Alacakaya', 'Keban', 'Ağın'],
  24: ['Erzincan Merkez', 'Tercan', 'Üzümlü', 'Çayırlı', 'İliç', 'Kemah', 'Kemaliye', 'Refahiye', 'Otlukbeli'],
  25: ['Yakutiye', 'Palandöken', 'Aziziye', 'Horasan', 'Oltu', 'Pasinler', 'Karayazı', 'Hınıs', 'Tekman', 'Karaçoban', 'Aşkale', 'Şenkaya', 'Çat', 'Köprüköy', 'İspir', 'Tortum', 'Narman', 'Uzundere', 'Olur', 'Pazaryolu'],
  26: ['Odunpazarı', 'Tepebaşı', 'Sivrihisar', 'Çifteler', 'Seyitgazi', 'Alpu', 'Mihalıççık', 'Mahmudiye', 'Beylikova', 'İnönü', 'Günyüzü', 'Han', 'Mihalgazi', 'Sarıcakaya'],
  27: ['Şahinbey', 'Şehitkamil', 'Nizip', 'İslahiye', 'Nurdağı', 'Araban', 'Oğuzeli', 'Yavuzeli', 'Karkamış'],
  28: ['Giresun Merkez', 'Bulancak', 'Espiye', 'Görele', 'Tirebolu', 'Dereli', 'Şebinkarahisar', 'Keşap', 'Yağlıdere', 'Piraziz', 'Eynesil', 'Alucra', 'Çamoluk', 'Güce', 'Doğankent', 'Çanakçı'],
  29: ['Gümüşhane Merkez', 'Kelkit', 'Şiran', 'Kürtün', 'Torul', 'Köse'],
  30: ['Hakkâri Merkez', 'Yüksekova', 'Şemdinli', 'Çukurca', 'Derecik'],
  31: ['Antakya', 'İskenderun', 'Defne', 'Dörtyol', 'Samandağ', 'Kırıkhan', 'Reyhanlı', 'Arsuz', 'Altınözü', 'Hassa', 'Payas', 'Erzin', 'Yayladağı', 'Belen', 'Kumlu'],
  32: ['Isparta Merkez', 'Yalvaç', 'Eğirdir', 'Şarkikaraağaç', 'Gelendost', 'Keçiborlu', 'Senirkent', 'Sütçüler', 'Gönen', 'Uluborlu', 'Atabey', 'Aksu', 'Yenişarbademli'],
  33: ['Tarsus', 'Toroslar', 'Akdeniz', 'Yenişehir', 'Mezitli', 'Erdemli', 'Silifke', 'Anamur', 'Mut', 'Bozyazı', 'Gülnar', 'Aydıncık', 'Çamlıyayla'],
  36: ['Kars Merkez', 'Kağızman', 'Sarıkamış', 'Selim', 'Digor', 'Arpaçay', 'Akyaka', 'Susuz'],
  37: ['Kastamonu Merkez', 'Tosya', 'Taşköprü', 'Cide', 'İnebolu', 'Araç', 'Devrekani', 'Bozkurt', 'Daday', 'Azdavay', 'Çatalzeytin', 'Küre', 'Doğanyurt', 'İhsangazi', 'Pınarbaşı', 'Şenpazar', 'Abana', 'Seydiler', 'Hanönü', 'Ağlı'],
  38: ['Melikgazi', 'Kocasinan', 'Talas', 'Develi', 'Yahyalı', 'Bünyan', 'Pınarbaşı', 'İncesu', 'Tomarza', 'Yeşilhisar', 'Sarıoğlan', 'Hacılar', 'Sarız', 'Felahiye', 'Akkışla', 'Özvatan'],
  39: ['Kırklareli Merkez', 'Lüleburgaz', 'Babaeski', 'Vize', 'Pınarhisar', 'Demirköy', 'Pehlivanköy', 'Kofçaz'],
  40: ['Kırşehir Merkez', 'Kaman', 'Mucur', 'Çiçekdağı', 'Akpınar', 'Boztepe', 'Akçakent'],
  41: ['Gebze', 'İzmit', 'Darıca', 'Körfez', 'Gölcük', 'Derince', 'Çayırova', 'Kartepe', 'Başiskele', 'Karamürsel', 'Kandıra', 'Dilovası'],
  42: ['Selçuklu', 'Meram', 'Karatay', 'Ereğli', 'Akşehir', 'Beyşehir', 'Cihanbeyli', 'Kulu', 'Seydişehir', 'Ilgın', 'Karapınar', 'Çumra', 'Bozkır', 'Sarayönü', 'Yunak', 'Kadınhanı', 'Doğanhisar', 'Hüyük', 'Altınekin', 'Hadim', 'Çeltik', 'Güneysınır', 'Taşkent', 'Tuzlukçu', 'Derebucak', 'Akören', 'Ahırlı', 'Derbent', 'Halkapınar', 'Yalıhüyük', 'Emirgazi'],
  43: ['Kütahya Merkez', 'Tavşanlı', 'Simav', 'Gediz', 'Emet', 'Altıntaş', 'Domaniç', 'Hisarcık', 'Aslanapa', 'Çavdarhisar', 'Şaphane', 'Pazarlar', 'Dumlupınar'],
  44: ['Battalgazi', 'Yeşilyurt', 'Doğanşehir', 'Akçadağ', 'Darende', 'Hekimhan', 'Pütürge', 'Yazıhan', 'Arapgir', 'Kuluncak', 'Arguvan', 'Kale', 'Doğanyol'],
  45: ['Yunusemre', 'Şehzadeler', 'Akhisar', 'Turgutlu', 'Salihli', 'Soma', 'Alaşehir', 'Saruhanlı', 'Demirci', 'Kula', 'Kırkağaç', 'Sarıgöl', 'Gördes', 'Selendi', 'Ahmetli', 'Gölmarmara', 'Köprübaşı'],
  46: ['Onikişubat', 'Dulkadiroğlu', 'Elbistan', 'Afşin', 'Türkoğlu', 'Pazarcık', 'Göksun', 'Andırın', 'Çağlayancerit', 'Ekinözü', 'Nurhak'],
  47: ['Kızıltepe', 'Artuklu', 'Midyat', 'Nusaybin', 'Derik', 'Mazıdağı', 'Dargeçit', 'Savur', 'Yeşilli', 'Ömerli'],
  48: ['Bodrum', 'Fethiye', 'Milas', 'Menteşe', 'Marmaris', 'Seydikemer', 'Ortaca', 'Yatağan', 'Dalaman', 'Köyceğiz', 'Ula', 'Datça', 'Kavaklıdere'],
  49: ['Muş Merkez', 'Bulanık', 'Malazgirt', 'Varto', 'Hasköy', 'Korkut'],
  50: ['Nevşehir Merkez', 'Ürgüp', 'Avanos', 'Gülşehir', 'Derinkuyu', 'Acıgöl', 'Kozaklı', 'Hacıbektaş'],
  51: ['Niğde Merkez', 'Bor', 'Çiftlik', 'Ulukışla', 'Altunhisar', 'Çamardı'],
  52: ['Altınordu', 'Ünye', 'Fatsa', 'Kumru', 'Korgan', 'Gölköy', 'Perşembe', 'Aybastı', 'Ulubey', 'Mesudiye', 'İkizce', 'Gürgentepe', 'Çatalpınar', 'Çaybaşı', 'Kabadüz', 'Kabataş', 'Çamaş'],
  53: ['Rize Merkez', 'Çayeli', 'Ardeşen', 'Pazar', 'Fındıklı', 'Güneysu', 'Kalkandere', 'İyidere', 'Derepazarı', 'Çamlıhemşin', 'İkizdere', 'Hemşin'],
  54: ['Adapazarı', 'Serdivan', 'Akyazı', 'Erenler', 'Hendek', 'Karasu', 'Geyve', 'Arifiye', 'Sapanca', 'Pamukova', 'Ferizli', 'Kaynarca', 'Kocaali', 'Söğütlü', 'Karapürçek', 'Taraklı'],
  55: ['İlkadım', 'Atakum', 'Bafra', 'Çarşamba', 'Canik', 'Vezirköprü', 'Terme', 'Tekkeköy', 'Havza', 'Alaçam', '19 Mayıs', 'Ayvacık', 'Kavak', 'Salıpazarı', 'Asarcık', 'Ladik', 'Yakakent'],
  56: ['Siirt Merkez', 'Kurtalan', 'Pervari', 'Baykan', 'Şirvan', 'Eruh', 'Tillo'],
  57: ['Sinop Merkez', 'Boyabat', 'Gerze', 'Ayancık', 'Durağan', 'Türkeli', 'Erfelek', 'Dikmen', 'Saraydüzü'],
  58: ['Sivas Merkez', 'Şarkışla', 'Yıldızeli', 'Suşehri', 'Gemerek', 'Zara', 'Kangal', 'Gürün', 'Divriği', 'Koyulhisar', 'Altınyayla', 'Hafik', 'Ulaş', 'İmranlı', 'Akıncılar', 'Gölova', 'Doğanşar'],
  59: ['Süleymanpaşa', 'Çorlu', 'Çerkezköy', 'Kapaklı', 'Ergene', 'Malkara', 'Saray', 'Hayrabolu', 'Şarköy', 'Muratlı', 'Marmaraereğlisi'],
  60: ['Tokat Merkez', 'Erbaa', 'Turhal', 'Niksar', 'Zile', 'Reşadiye', 'Almus', 'Pazar', 'Yeşilyurt', 'Artova', 'Sulusaray', 'Başçiftlik'],
  61: ['Ortahisar', 'Akçaabat', 'Araklı', 'Of', 'Yomra', 'Arsin', 'Vakfıkebir', 'Sürmene', 'Maçka', 'Beşikdüzü', 'Çarşıbaşı', 'Tonya', 'Düzköy', 'Çaykara', 'Şalpazarı', 'Hayrat', 'Köprübaşı', 'Dernekpazarı'],
  62: ['Tunceli Merkez', 'Pertek', 'Mazgirt', 'Çemişgezek', 'Hozat', 'Ovacık', 'Pülümür', 'Nazımiye'],
  63: ['Eyyübiye', 'Haliliye', 'Siverek', 'Viranşehir', 'Karaköprü', 'Akçakale', 'Suruç', 'Birecik', 'Ceylanpınar', 'Harran', 'Bozova', 'Hilvan', 'Halfeti'],
  64: ['Uşak Merkez', 'Banaz', 'Eşme', 'Sivaslı', 'Ulubey', 'Karahallı'],
  65: ['İpekyolu', 'Erciş', 'Tuşba', 'Edremit', 'Özalp', 'Çaldıran', 'Başkale', 'Muradiye', 'Gürpınar', 'Gevaş', 'Saray', 'Çatak', 'Bahçesaray'],
  67: ['Zonguldak Merkez', 'Karadeniz Ereğli', 'Çaycuma', 'Devrek', 'Kozlu', 'Alaplı', 'Kilimli', 'Gökçebey'],
  68: ['Aksaray Merkez', 'Ortaköy', 'Eskil', 'Gülağaç', 'Güzelyurt', 'Ağaçören', 'Sarıyahşi', 'Sultanhanı'],
  69: ['Bayburt Merkez', 'Demirözü', 'Aydıntepe'],
  70: ['Karaman Merkez', 'Ermenek', 'Sarıveliler', 'Ayrancı', 'Kazımkarabekir', 'Başyayla'],
  71: ['Kırıkkale Merkez', 'Yahşihan', 'Keskin', 'Delice', 'Bahşılı', 'Sulakyurt', 'Balışeyh', 'Karakeçili', 'Çelebi'],
  72: ['Batman Merkez', 'Kozluk', 'Sason', 'Beşiri', 'Gercüş', 'Hasankeyf'],
  73: ['Cizre', 'Silopi', 'Şırnak Merkez', 'İdil', 'Uludere', 'Beytüşşebap', 'Güçlükonak'],
  74: ['Bartın Merkez', 'Ulus', 'Amasra', 'Kurucaşile'],
  75: ['Ardahan Merkez', 'Göle', 'Çıldır', 'Hanak', 'Posof', 'Damal'],
  76: ['Iğdır Merkez', 'Tuzluca', 'Aralık', 'Karakoyunlu'],
  77: ['Yalova Merkez', 'Çiftlikköy', 'Çınarcık', 'Altınova', 'Armutlu', 'Termal'],
  78: ['Karabük Merkez', 'Safranbolu', 'Yenice', 'Eskipazar', 'Eflani', 'Ovacık'],
  79: ['Kilis Merkez', 'Musabeyli', 'Elbeyli', 'Polateli'],
  80: ['Osmaniye Merkez', 'Kadirli', 'Düziçi', 'Bahçe', 'Toprakkale', 'Sumbas', 'Hasanbeyli'],
  81: ['Düzce Merkez', 'Akçakoca', 'Kaynaşlı', 'Gölyaka', 'Çilimli', 'Yığılca', 'Gümüşova', 'Cumayeri']
};

export function getCompleteDistrictsForProvince(
  plateInt: number,
  provinceName: string,
  plateStr: string,
  pLat = 39.0,
  pLng = 35.0
): {
  id: string;
  name: string;
  hasReliableData: boolean;
  lat?: number;
  lng?: number;
  notes?: string;
  researchGroup?: string;
  dataLevelNote?: string;
}[] {
  // Check customized priority lists
  if (TURKEY_PROVINCE_DISTRICTS[plateInt]) {
    const list = TURKEY_PROVINCE_DISTRICTS[plateInt];
    const total = list.length;
    return list.map((d, idx) => {
      // Merkez (idx 0) stays at WGS84 province center; other districts use visual schematic offset around center
      const angle = (idx * 2 * Math.PI) / Math.max(1, total - 1);
      const radius = idx === 0 ? 0 : 0.12 + ((idx % 3) * 0.05);
      const lat = Number((pLat + Math.sin(angle) * radius).toFixed(4));
      const lng = Number((pLng + Math.cos(angle) * (radius * 1.25)).toFixed(4));
      return {
        id: `${plateStr}-${d.codeSuffix}`,
        name: d.name,
        hasReliableData: d.hasStation,
        lat,
        lng,
        researchGroup: d.researchGroup,
        notes:
          d.notes ||
          (d.hasStation
            ? 'Referans istasyon kapsamı işaretli (canlı ölçüm akışı bağlı değildir; il göstergeleri sentetik/demo modelidir).'
            : 'İlçe düzeyinde doğrudan ölçüm veya hastalık istatistiği bulunmamaktadır; harita noktası şematik ofset ile yerleştirilmiş yaklaşık görselleştirme koordinatıdır.'),
        dataLevelNote: d.hasStation
          ? `Koordinat Notu: Yaklaşık harita görselleştirme noktası (doğrulanmış ilçe sentroidi veya sınır poligonu değildir). İdari Referans: ${provinceName} İl / NUTS-3 düzeyi.`
          : `Koordinat Notu: Şematik ofsetli yaklaşık görselleştirme noktası (doğrulanmış ilçe sentroidi/poligonu değildir). İlçe düzeyinde doğrudan sensör veya hastalık ölçümü bulunmamaktadır.`
      };
    });
  }

  // Use the comprehensive official district name registry with schematic visualization offsets
  // NOTE: Coordinates below are schematic radial offsets around the provincial center for marker display ONLY.
  // They are NOT verified district centroids or administrative boundary polygons.
  const names = COMMON_DISTRICTS_DICT[plateInt];
  if (names && names.length > 0) {
    const total = names.length;
    return names.map((name, idx) => {
      const isPrimary = idx === 0 || idx === 1;
      const numStr = String(idx + 1).padStart(2, '0');
      const angle = (idx * 2 * Math.PI) / Math.max(1, total - 1);
      const radius = idx === 0 ? 0 : 0.12 + ((idx % 3) * 0.05);
      const lat = Number((pLat + Math.sin(angle) * radius).toFixed(4));
      const lng = Number((pLng + Math.cos(angle) * (radius * 1.25)).toFixed(4));
      return {
        id: `${plateStr}-${numStr}`,
        name,
        hasReliableData: isPrimary,
        lat,
        lng,
        notes: isPrimary
          ? 'Birincil yerleşim referans noktası (canlı UHKİA/MGM ölçüm akışı bağlı değildir; il düzeyindeki sayısal değerler sentetik/demo modelidir).'
          : 'İlçe düzeyinde doğrudan sensör veya hastalık verisi bulunmamaktadır; şematik görselleştirme noktasıdır.',
        dataLevelNote: isPrimary
          ? `Yaklaşık Görselleştirme Koordinatı (şematik ofset — doğrulanmış ilçe sentroidi veya idari sınır poligonu değildir). En yakın idari düzey: ${provinceName} İl / NUTS-3.`
          : `Yaklaşık Görselleştirme Koordinatı (şematik ofset — doğrulanmış ilçe sentroidi veya sınır poligonu değildir). İlçe bazında doğrudan ölçüm verisi yoktur.`
      };
    });
  }

  // Fallback
  return [
    {
      id: `${plateStr}-01`,
      name: `${provinceName} Merkez`,
      hasReliableData: true,
      lat: pLat,
      lng: pLng,
      notes: 'İl merkezi referans noktası (sayısal gösterge değerleri sentetik/demo modelidir).',
      dataLevelNote: `Yaklaşık il merkezi görselleştirme noktası (${provinceName} İl Merkezi; sınır poligonu değildir).`
    },
    {
      id: `${plateStr}-02`,
      name: `${provinceName} Çevre Yerleşimler`,
      hasReliableData: false,
      lat: Number((pLat + 0.1).toFixed(4)),
      lng: Number((pLng + 0.1).toFixed(4)),
      notes: 'İlçe düzeyinde doğrudan ölçüm verisi bulunmamaktadır; şematik ofset ile gösterilmektedir.',
      dataLevelNote: `Yaklaşık görselleştirme noktası (doğrulanmış ilçe sentroidi veya sınır poligonu değildir).`
    }
  ];
}

