import { KnowledgeTopic } from '../../types';

const STANDARD_NUTRITION_DISTINCTION = {
  dietarySurveys:
    'Diyet Anketleri (TBSA, UK NDNS): 24 saatlik geriye dönük tüketim veya Besin Tüketim Sıklığı Anketi (FFQ) ile bireysel diyet örüntüsünü tahmin eder; hatırlama yanlılığı ve eksik bildirim (%20–35) riski taşır.',
  nationalFoodSupply:
    'Ulusal Gıda Arzı Verileri (FAOSTAT Gıda Denge Tabloları): Üretim + ithalat − ihracat üzerinden kişi başı ortalama bulunabilirliği verir; evsel gıda israfını ve yaş/cinsiyet/bölge eşitsizliğini ayırt edemez.',
  householdExpenditure:
    'Hanehalkı Gıda Harcaması (TÜİK HBA, UK ONS Living Costs & Food Survey): Satın alma sepetini ve fiyat/erişilebilirlik trendlerini gösterir; ev dışı tüketimi ve hane içi bireysel dağılımı doğrudan ölçmez.',
  individualMeasurements:
    'Bireysel Biyolojik/Klinik Ölçümler (Altın Standart): 24 saatlik idrar sodyumu, serum ferritin/lipid, HbA1c, açlık glukozu, kan basıncı ve antropometri (VKİ, bel çevresi); öz-bildirim hatasından bağımsızdır.'
};

export const NUTRITION_KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'topic-sodium-salt',
    category: 'nutrition',
    title: 'Tuz ve Sodyum Tüketimi, Hipertansiyon ve Kardiyorenal Yük',
    titleEn: 'Salt and Sodium Intake, Hypertension and Cardiorenal Burden',
    definition:
      'Sofralık tuz, ekmek, salamura/turşu, peynir ve endüstriyel paketli gıdalardan alınan günlük sodyum klorür (1 g tuz ≈ 400 mg sodyum) miktarının kan basıncı, vasküler sertlik ve böbrek fonksiyonu üzerindeki etkisidir.',
    biologicalMechanism:
      'Aşırı sodyum alımı ekstrasellüler sıvı hacmini genişletir, vasküler düz kas kalsiyum sinyalini ve sempatik aktiviteyi artırır, endotelyal glikokaliksi zedeleyerek nitrik oksit bağımlı vazodilatasyonu azaltır. Böbrekte hiperfiltrasyon ve proteinüriyi hızlandırır; mide mukozasında ozmotik hasar ve H. pylori sinerjisiyle gastrik karsinogenezi destekler.',
    exposurePathway:
      'Geleneksel yüksek tuzlu ekmek, salça, turşu, zeytin/peynir tüketimi ile ultra-işlenmiş hazır gıda ve restoran yemeklerindeki gizli sodyum alımı.',
    environmentalDeterminants: [
      'Geleneksel gıda muhafaza alışkanlıkları (salamura, kurutulmuş/tuzlanmış ürünler)',
      'Ekmek ve unlu mamullerin günlük sodyum alımındaki yüksek payı',
      'Paketli gıdalarda ve hazır yemeklerde yüksek gizli sodyum içeriği',
      'Sıcak hava dalgalarında hipertansif bireylerde artan vasküler kırılganlık'
    ],
    healthOutcomes: [
      'Esansiyel arteriyel hipertansiyon ve sol ventrikül hipertrofisi',
      'İskemik ve hemorajik inme ile koroner kalp hastalığı',
      'Kronik böbrek hastalığı (KBH) ilerlemesi ve albüminüri',
      'Mide kanseri riskinde artış'
    ],
    vulnerableGroups: ['Tuz-duyarlı hipertansiyon hastaları', '65 yaş üstü yetişkinler', 'KBH ve kalp yetmezliği hastaları'],
    geographicRelevance:
      'Türkiye’de SALTurk araştırmaları günlük tuz tüketiminin 14.8–18 g/gün’den reformülasyon politikalarıyla ~9.9–14 g/gün bandına gerilediğini ancak hâlâ DSÖ <5 g/gün sınırının 2–3 katı olduğunu göstermektedir. Birleşik Krallık’ta 2003 sonrası gönüllü gıda reformülasyon programıyla 24 saatlik idrar bazlı tuz alımı ~8.4 g/gün düzeyindedir (hedef <6 g/gün).',
    relevantIndicators: ['salt_intake', 'nutrition_quality', 'cardio_disease', 'kidney_disease'],
    indicatorDefinitions: [
      {
        indicatorId: 'salt_intake',
        name: 'Günlük Tuz / Sodyum Alımı',
        definition: '24 saatlik idrar sodyum atılımı veya diyet anketiyle tahmin edilen günlük tuz eşdeğeri.',
        unit: 'g/gün tuz (veya mg/gün Na)',
        averagingPeriod: '24 Saatlik Günlük Ortalama',
        guidelineThreshold: 'DSÖ: <5 g/gün tuz (<2000 mg/gün sodyum) | UK SACN: <6 g/gün tuz',
        measurementBasis: '24 Saatlik İdrar Sodyumu (Altın Standart), SALTurk, UK NDNS'
      }
    ],
    measurementUnits: ['g/gün tuz', 'mg/gün sodyum', 'mmol/24sa idrar Na'],
    dataSourceDistinction: STANDARD_NUTRITION_DISTINCTION,
    relatedRegions: ['karadeniz', 'icanadolu', 'doguanadolu', 'guneydogu', 'uk-england', 'uk-scotland'],
    relatedTopics: ['topic-stroke-hypertension', 'topic-ischemic-heart-disease', 'topic-chronic-kidney-disease', 'topic-gi-diseases'],
    scientificReferences: [
      'WHO Guideline: Sodium intake for adults and children (2012) & WHO Global Report on Sodium Intake Reduction (2023).',
      'Erdem Y, Akpolat T, Derici Ü, et al. (SALTurk2). J Hypertens 2017;35(5):976-982. (DOI: 10.1097/HJH.0000000000001269, PMID: 28169883)',
      'Public Health England / OHID (2020). National Diet and Nutrition Survey: Assessment of salt intake from urinary sodium in adults in England.'
    ],
    structuredReferences: [
      {
        citation: 'Erdem Y, Akpolat T, Derici Ü, et al. (2017). Dietary sources of high sodium intake in Turkey: SALTurk2. Journal of Hypertension, 35(5), 976-982.',
        doi: '10.1097/HJH.0000000000001269',
        pmid: '28169883',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28169883'
      },
      {
        citation: 'World Health Organization (2023). WHO Global Report on Sodium Intake Reduction.',
        url: 'https://www.who.int/publications/i/item/9789240069985'
      }
    ],
    studyLimitations:
      'Diyet anketleri sofrada ve pişirmede eklenen tuzu %30–40 eksik ölçer; tek günlük 24 saatlik idrar örneği ise günlük birey içi dalgalanma nedeniyle popülasyon ortalaması için uygundur ancak bireysel alışkanlık için tekrar ölçüm gerektirir.',
    officialGuidelineThreshold: 'DSÖ: <5 g/gün tuz (<2 g/gün sodyum); UK SACN: <6 g/gün tuz.',
    measurementMethod: '24 Saatlik İdrar Sodyumu (Bireysel Ölçüm) vs. TBSA/NDNS Diyet Anketleri'
  },
  {
    id: 'topic-dietary-fibre',
    category: 'nutrition',
    title: 'Diyet Lifi (Posa), Bağırsak Mikrobiyomu ve Metabolik Koruma',
    titleEn: 'Dietary Fibre, Gut Microbiome and Cardiometabolic Protection',
    definition:
      'İnce bağırsakta sindirilmeyip kolona ulaşan, baklagiller, tam tahıllar, sebze, meyve ve kuruyemişlerden sağlanan çözünür ve çözünmez bitkisel karbonhidrat bileşenleridir.',
    biologicalMechanism:
      'Kolon mikrobiyotası tarafından fermente edilen diyet lifi kısa zincirli yağ asitleri (bütirat, propiyonat, asetat) üretir; bu metabolitler bağırsak epitel bütünlüğünü korur, sistemik düşük dereceli inflamasyonu (CRP, IL-6) azaltır, safra asidi bağlayarak LDL kolesterolü düşürür ve postprandiyal glisemik yanıtı yavaşlatır. Ayrıca bağırsakta ağır metallerin (Cd, Pb) şelasyon/atılımına yardımcı olur.',
    exposurePathway:
      'Tam tahıl, kuru baklagil, sebze, meyve ve kabuklu yemiş tüketimi; rafine beyaz un ve ultra-işlenmiş ürünlere kayışla azalan günlük posa alımı.',
    environmentalDeterminants: [
      'Geleneksel tam tahıl/baklagil mutfağından rafine unlu mamullere hızlı diyet geçişi',
      'Taze bitkisel gıdaların mevsimsel ve ekonomik erişilebilirliği',
      'Kuraklık ve gıda enflasyonunun baklagil ve sebze tüketimini daraltması'
    ],
    healthOutcomes: [
      'Tip 2 diyabet ve insülin direnci riskinde anlamlı azalma',
      'İskemik kalp hastalığı, inme ve kardiyovasküler mortalitede koruyucu etki',
      'Kolorektal kanser ve inflamatuar bağırsak hastalığı riskinde düşüş',
      'Hava kirliliği kaynaklı sistemik oksidatif strese karşı metabolik direnç'
    ],
    vulnerableGroups: ['Düşük gelirli kentsel haneler', 'Çocuklar ve adölesanlar', 'Tip 2 diyabet ve dislipidemi riski taşıyan yetişkinler'],
    geographicRelevance:
      'Türkiye’de TBSA verilerine göre ortalama diyet lifi alımı 15–20 g/gün civarında olup Ege ve Akdeniz’de daha yüksek, büyük kentlerin işlenmiş gıda odaklı mahallelerinde daha düşüktür. Birleşik Krallık’ta NDNS verilerine göre yetişkinlerin ortalama lif alımı ~19–20 g/gün olup yalnızca %9’u SACN 30 g/gün hedefine ulaşmaktadır.',
    relevantIndicators: ['fiber_intake', 'nutrition_quality', 'diabetes', 'cardio_disease'],
    indicatorDefinitions: [
      {
        indicatorId: 'fiber_intake',
        name: 'Günlük Diyet Lifi Alımı',
        definition: 'Günlük tüketilen toplam diyet posası (AOAC metodu).',
        unit: 'g/gün',
        averagingPeriod: 'Günlük Ortalama',
        guidelineThreshold: 'DSÖ: ≥25 g/gün | UK SACN: ≥30 g/gün (yetişkinler)',
        measurementBasis: 'TBSA, UK NDNS 4-Günlük Besin Günlüğü'
      }
    ],
    measurementUnits: ['g/gün', 'g / 1000 kcal'],
    dataSourceDistinction: STANDARD_NUTRITION_DISTINCTION,
    relatedRegions: ['ege', 'akdeniz', 'marmara', 'icanadolu', 'uk-england', 'uk-scotland'],
    relatedTopics: ['topic-fruit-vegetables', 'topic-ultra-processed-foods', 'topic-metabolic-syndrome-cvd-ckd'],
    scientificReferences: [
      'Reynolds A, Mann J, Cummings J, et al. The Lancet 2019;393(10170):434-445. (DOI: 10.1016/S0140-6736(18)31809-9, PMID: 30638909)',
      'WHO Guideline: Carbohydrate intake for adults and children (2023).'
    ],
    structuredReferences: [
      {
        citation: 'Reynolds A, Mann J, Cummings J, et al. (2019). Carbohydrate quality and human health: a series of systematic reviews and meta-analyses. The Lancet, 393(10170), 434-445.',
        doi: '10.1016/S0140-6736(18)31809-9',
        pmid: '30638909',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30638909'
      }
    ],
    studyLimitations:
      'Gıda bileşim tablolarındaki eski Englyst vs. güncel AOAC lif ölçüm yöntemleri uluslararası kıyaslamalarda %20’ye varan metodolojik fark yaratabilir.',
    officialGuidelineThreshold: 'DSÖ: ≥25 g/gün | UK SACN: ≥30 g/gün.',
    measurementMethod: 'TBSA & UK NDNS Diyet Anketleri, FAOSTAT Gıda Arzı ve AOAC Gıda Analizi'
  },
  {
    id: 'topic-fruit-vegetables',
    category: 'nutrition',
    title: 'Meyve, Sebze Tüketimi ve Çevresel Oksidatif Strese Karşı Koruma',
    titleEn: 'Fruit and Vegetable Consumption and Antioxidant Resilience',
    definition:
      'Taze meyve ve sebzelerin sağladığı potasyum, folat, C/E vitaminleri, karotenoidler ve polifenollerin kardiyovasküler, onkolojik ve çevresel kirletici (PM2.5, ağır metal) kaynaklı oksidatif hasara karşı koruyucu etkisidir.',
    biologicalMechanism:
      'Yüksek potasyum alımı böbreklerden sodyum atılımını artırarak hipertansiyonu dengeler; polifenol ve antioksidan mikro-besinler PM2.5 ve ağır metallerin tetiklediği lipid peroksidasyonunu ve endotel oksidatif stresini (MDA, okside-LDL) hafifletir. Akdeniz diyeti (zeytinyağı + sebze/meyve) vasküler cerrahi ve koroner olay riskini anlamlı biçimde düşürür.',
    exposurePathway:
      'Günlük taze sebze-meyve tüketimi; ancak gıda fiyatları, mevsimsellik ve kentsel gıda çevreleri alım miktarını güçlü biçimde belirler.',
    environmentalDeterminants: [
      'Tarımsal üretim çeşitliliği, iklim kuraklığı ve gıda fiyat enflasyonu',
      'Kentsel mahallelerde taze gıdaya fiziksel erişim (pazar/manav yoğunluğu)',
      'Tarım ürünlerinde pestisit kalıntısı ve sulama suyu kalitesi güvenliği'
    ],
    healthOutcomes: [
      'Kardiyovasküler hastalık, inme ve hipertansiyon riskinde azalma',
      'Gastrointestinal ve solunum yolu kanserlerinde koruyucu ilişki',
      'Tip 2 diyabet ve metabolik sendrom kontrolü',
      'Çevresel oksidatif hasara karşı biyokimyasal tampon kapasitesi'
    ],
    vulnerableGroups: ['Gıda güvensizliği yaşayan düşük gelirli haneler', 'Kış aylarında taze ürüne erişimi kısıtlı yüksek rakımlı bölgeler', 'Yaşlılar ve çocuklar'],
    geographicRelevance:
      'Türkiye’de Ege ve Akdeniz bölgelerinde Akdeniz diyeti uyumu yüksekken, Doğu ve İç Anadolu kış aylarında taze sebze-meyve çeşitliliği düşmektedir; Prof. Dr. Vugar Ali Türksoy’un Yozgat kohortunda (N=1.452, Healthcare 2026) zeytinyağı ve geleneksel sağlıklı beslenmenin vasküler hastalıklar üzerinde belirgin koruyucu etkisi gösterilmiştir. Birleşik Krallık’ta yetişkinlerin yalnızca ~%30–33’ü günlük "5-a-day" (400 g) hedefine ulaşmaktadır (NDNS).',
    relevantIndicators: ['nutrition_quality', 'fiber_intake', 'nutrition_vulnerability', 'cardio_disease'],
    indicatorDefinitions: [
      {
        indicatorId: 'nutrition_quality',
        name: 'Günlük Sebze-Meyve Tüketimi & Diyet Kalite Skoru',
        definition: 'Günlük tüketilen porsiyon/gram sebze-meyve (patates hariç) ve Akdeniz Diyeti Uyum Skoru.',
        unit: 'g/gün · porsiyon/gün · Puan (0–100)',
        averagingPeriod: 'Günlük Ortalama',
        guidelineThreshold: 'DSÖ & UK NHS: ≥400 g/gün (en az 5 porsiyon/gün)',
        measurementBasis: 'TBSA, UK NDNS, TÜİK Sağlık Araştırması, FAOSTAT'
      }
    ],
    measurementUnits: ['g/gün', 'porsiyon/gün', 'Puan (0–100)'],
    dataSourceDistinction: STANDARD_NUTRITION_DISTINCTION,
    relatedRegions: ['ege', 'akdeniz', 'icanadolu', 'doguanadolu', 'uk-england', 'uk-scotland', 'uk-wales'],
    relatedTopics: ['topic-dietary-fibre', 'topic-food-insecurity-affordability', 'topic-ischemic-heart-disease'],
    scientificReferences: [
      'WHO Healthy Diet Fact Sheet (2020) — ≥400 g/day fruit and vegetables.',
      'Zekey FS, Sahin S, Er ZC, Uyar Zekey K, Türksoy VA. Healthcare 2026;14(4):412. (DOI: 10.3390/healthcare14040412)',
      'Aune D, Giovannucci E, Boffetta P, et al. Int J Epidemiol 2017;46(3):1029-1056. (DOI: 10.1093/ije/dyw319, PMID: 28338764)'
    ],
    structuredReferences: [
      {
        citation: 'Zekey FS, Sahin S, Er ZC, Uyar Zekey K, Türksoy VA (2026). Dietary Habits and Lifestyle Factors Associated with Vascular Diseases: A Case-Control Study. Healthcare, 14(4), 412.',
        doi: '10.3390/healthcare14040412',
        url: 'https://doi.org/10.3390/healthcare14040412'
      },
      {
        citation: 'Aune D, et al. (2017). Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality. Int J Epidemiol, 46(3), 1029-1056.',
        doi: '10.1093/ije/dyw319',
        pmid: '28338764',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28338764'
      }
    ],
    studyLimitations:
      'Ulusal gıda arzı (FAOSTAT) Türkiye’de yüksek kişi başı sebze-meyve üretimi gösterse de, ihracat, hasat sonrası kayıp ve gelir grupları arası harcama uçurumu nedeniyle gerçek bireysel tüketim çok daha düşüktür.',
    officialGuidelineThreshold: 'DSÖ & UK NHS: ≥400 g/gün (≥5 porsiyon/gün taze meyve ve sebze).',
    measurementMethod: 'TBSA / NDNS Diyet Anketleri, TÜİK HBA ve Plazma Karotenoid/C Vitamini Biyobelirteçleri'
  },
  {
    id: 'topic-ultra-processed-foods',
    category: 'nutrition',
    title: 'Ultra-İşlenmiş Gıdalar (NOVA 4) ve Kardiyometabolik Hastalıklar',
    titleEn: 'Ultra-Processed Foods (NOVA Group 4) and Cardiometabolic Risk',
    definition:
      'Doğal gıdalardan türetilen rafine bileşenler, hidrojenize yağlar, yüksek fruktozlu mısır şurubu, emülgatörler, renklendiriciler ve kozmetik katkı maddeleriyle endüstriyel olarak formüle edilen NOVA Sınıf 4 ürünlerdir.',
    biologicalMechanism:
      'Yüksek enerji yoğunluğu, hızlı yeme hızı ve bozulmuş gıda matrisi tokluk sinyallerini (GLP-1, PYY) geciktirerek aşırı enerji alımına yol açar. Emülgatörler ve düşük posa içeriği bağırsak mukus tabakasını inceltir, mikrobiyota disbiyozu, metabolik endotoksemi (LPS), viseral yağlanma, insülin direnci ve vasküler inflamasyon başlatır; ambalaj kaynaklı fitalat/bisfenol/mikroplastik geçişi ek toksik yük ekler.',
    exposurePathway:
      'Şekerli içecekler, paketli atıştırmalıklar, işlenmiş etler, hazır dondurulmuş öğünler ve rafine fırıncılık ürünlerinin günlük enerjide artan payı.',
    environmentalDeterminants: [
      'Kentsel gıda çevrelerinde ucuz ultra-işlenmiş kalori bolluğu ve yoğun reklam',
      'Zaman kısıtı ve geleneksel ev yemeklerinden hızlı hazır tüketime geçiş',
      'Okul çevreleri ve düşük gelirli banliyölerde gıda bataklıkları (food swamps)'
    ],
    healthOutcomes: [
      'Obezite, viseral adipozite ve metabolik sendrom',
      'Tip 2 diyabet ve non-alkolik karaciğer yağlanması (MASLD/NAFLD)',
      'Hipertansiyon, kardiyovasküler hastalık mortalitesi ve kronik böbrek hastalığı',
      'Depresyon, anksiyete ve tüm nedenli erken mortalite'
    ],
    vulnerableGroups: ['Çocuklar ve ergenler', 'Düşük gelirli kent çalışanları ve öğrenciler', 'Metabolik sendrom ve diyabet riski taşıyanlar'],
    geographicRelevance:
      'Birleşik Krallık Avrupa’da en yüksek UPF tüketimine sahip ülkelerden biridir (toplam enerjinin ~%54–57’si, NDNS analizleri). Türkiye’de geleneksel taze mutfak payı görece daha yüksek olsa da büyük şehirlerde ve genç kuşakta UPF enerji payı hızla %25–35 bandına yükselmektedir.',
    relevantIndicators: ['ultra_processed', 'obesity_rate', 'diabetes', 'nutrition_vulnerability'],
    indicatorDefinitions: [
      {
        indicatorId: 'ultra_processed',
        name: 'UPF Günlük Enerji Payı (% kcal)',
        definition: 'Günlük toplam enerji alımı içinde NOVA Grup 4 ultra-işlenmiş gıdaların yüzdesel oranı.',
        unit: '% günlük kalori',
        averagingPeriod: 'Günlük Ortalama',
        guidelineThreshold: 'Halk sağlığı hedefi: <%15–20 toplam enerji (minimum düzeyde tutma)',
        measurementBasis: 'NOVA sınıflaması uygulanmış TBSA/NDNS ve hanehalkı bütçe verileri'
      }
    ],
    measurementUnits: ['% günlük enerji (kcal)', 'porsiyon/gün', 'g/gün'],
    dataSourceDistinction: STANDARD_NUTRITION_DISTINCTION,
    relatedRegions: ['marmara', 'icanadolu', 'ege', 'uk-england', 'uk-scotland', 'uk-wales', 'uk-nireland'],
    relatedTopics: ['topic-metabolic-syndrome-cvd-ckd', 'topic-food-insecurity-affordability', 'topic-microplastics'],
    scientificReferences: [
      'Lane MM, Gamage E, Du S, et al. BMJ 2024;384:e077310. (DOI: 10.1136/bmj-2023-077310, PMID: 38418082)',
      'Monteiro CA, Cannon G, Levy RB, et al. Public Health Nutr 2019;22(5):936-941. (DOI: 10.1017/S1368980018003762, PMID: 30744710)'
    ],
    structuredReferences: [
      {
        citation: 'Lane MM, Gamage E, Du S, et al. (2024). Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses. BMJ, 384, e077310.',
        doi: '10.1136/bmj-2023-077310',
        pmid: '38418082',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38418082'
      }
    ],
    studyLimitations:
      'Hanehalkı harcama anketleri ve standart FFQ’lar ürünlerin marka/içerik detayını tam yakalayamadığından NOVA sınıflamasında yanlış sınıflandırma (misclassification) oluşabilir.',
    officialGuidelineThreshold: 'BMJ 2024 şemsiye derlemesi ve DSÖ Avrupa önerisi: UPF enerji payının <%15–20 düzeyinde sınırlandırılması.',
    measurementMethod: 'NOVA Sınıflamalı Diyet Anketi (NDNS/TBSA) ve Hanehalkı Satın Alma Verisi'
  },
  {
    id: 'topic-food-insecurity-affordability',
    category: 'nutrition',
    title: 'Gıda Güvensizliği, Gıda Erişilebilirliği ve Sağlık Eşitsizlikleri',
    titleEn: 'Food Insecurity, Food Affordability and Nutritional Inequalities',
    definition:
      'Hanelerin ekonomik, fiziksel veya iklimsel nedenlerle sağlıklı, güvenli ve besleyici gıdaya düzenli olarak erişememesi durumudur; hem yetersiz beslenmeye hem de ucuz enerji-yoğun gıdalara yönelim nedeniyle paradoksal obeziteye yol açar.',
    biologicalMechanism:
      'Ekonomik kısıt altında haneler kalori başına daha ucuz olan rafine karbonhidrat, şeker ve ultra-işlenmiş gıdalara kayar; protein, lif, demir, folat ve polifenol alımı düşer. Kronik belirsizlik ve geçim stresi kortizol eksenini (HPA) aktive ederek viseral yağlanmayı, hipertansiyonu, diyabet kontrol bozukluğunu ve depresyonu ağırlaştırır.',
    exposurePathway:
      'Gelir-gıda fiyatı makası, iklim kuraklığı/aşırı hava olaylarına bağlı tarımsal arz şokları ve kentsel/kırsal gıda çölleri.',
    environmentalDeterminants: [
      'Gıda fiyat enflasyonu ve hane harcanabilir gelirindeki düşüş',
      'Kuraklık, sel ve don olaylarının taze meyve-sebze fiyatlarını artırması',
      'Sosyoekonomik yoksunluk (UK IMD / TR bölgesel gelir eşitsizliği)',
      'Enerji yoksulluğu ile gıda bütçesi arasındaki "heat or eat" ikilemi'
    ],
    healthOutcomes: [
      'Çocuklarda büyüme/mikro-besin eksikliği (demir eksikliği anemisi) ve yetişkinlerde paradoksal obezite',
      'Kötü glisemik kontrollü Tip 2 diyabet ve erken kardiyovasküler morbidite',
      'Anksiyete, depresyon ve kronik stres yükü',
      'Çevresel kirleticilere karşı azalmış antioksidan ve mineral (Ca, Fe, Zn) koruma (ağır metal emilimi artar!)'
    ],
    vulnerableGroups: ['Düşük gelirli aileler ve tek ebeveynli haneler', 'Mevsimlik tarım işçileri ve göçmen topluluklar', 'Düşük emekli maaşıyla yaşayan yaşlılar ve kronik hastalar'],
    geographicRelevance:
      'Türkiye’de gıda enflasyonu ve bölgesel gelir farkları Doğu/Güneydoğu Anadolu ile büyükşehirlerin dar gelirli çevre ilçelerinde beslenme kırılganlığını artırmaktadır. Birleşik Krallık’ta DWP Family Resources Survey ve Food Foundation verileri hanelerin ~%10–15’inde gıda güvensizliği bulunduğunu, özellikle Kuzey İngiltere, İskoçya, Galler ve Kuzey İrlanda’nın yoksun mahallelerinde (IMD Decile 1) yoğunlaştığını göstermektedir.',
    relevantIndicators: ['nutrition_vulnerability', 'nutrition_quality', 'obesity_rate', 'drought_spi'],
    indicatorDefinitions: [
      {
        indicatorId: 'nutrition_vulnerability',
        name: 'Gıda Güvensizliği & Beslenme Kırılganlığı (FIES / IMD)',
        definition: 'FAO Gıda Güvensizliği Deneyim Ölçeği (FIES) ve Sağlıklı Gıda Sepeti Erişilebilirlik oranı (% hane geliri).',
        unit: '% hane · İndeks (0–100)',
        averagingPeriod: 'Yıllık Hanehalkı Anketi',
        guidelineThreshold: 'BM SKA Hedef 2.1: Orta ve şiddetli gıda güvensizliğinin sonlandırılması',
        measurementBasis: 'FAO FIES, TÜİK Gelir ve Yaşam Koşulları / HBA, UK DWP FRS & ONS'
      }
    ],
    measurementUnits: ['% hanehalkı', '% harcanabilir gelir', 'İndeks (0–100)'],
    dataSourceDistinction: STANDARD_NUTRITION_DISTINCTION,
    relatedRegions: ['doguanadolu', 'guneydogu', 'marmara', 'icanadolu', 'uk-scotland', 'uk-wales', 'uk-nireland', 'uk-england'],
    relatedTopics: ['topic-drought-water-stress', 'topic-ultra-processed-foods', 'topic-metabolic-syndrome-cvd-ckd'],
    scientificReferences: [
      'FAO, IFAD, UNICEF, WFP & WHO (2024). The State of Food Security and Nutrition in the World (SOFI 2024).',
      'UK Department for Work and Pensions (2024). Family Resources Survey: Household Food Security Statistics.'
    ],
    structuredReferences: [
      {
        citation: 'FAO, IFAD, UNICEF, WFP & WHO (2024). The State of Food Security and Nutrition in the World 2024 (SOFI). Rome: FAO.',
        url: 'https://www.fao.org/publications/home/fao-flagship-publications/the-state-of-food-security-and-nutrition-in-the-world'
      }
    ],
    studyLimitations:
      'Ulusal gıda arzı verileri gıda güvensizliğini tamamen gizler; hanehalkı harcama anketleri ise hane içinde gıdanın kadınlar, çocuklar ve yaşlılar arasındaki eşitsiz dağılımını yakalayamaz.',
    officialGuidelineThreshold: 'FAO FIES sıfır şiddetli gıda güvensizliği hedefi; sağlıklı beslenme maliyetinin hane gelirinin sürdürülebilir payı içinde kalması.',
    measurementMethod: 'FAO FIES Anketi, TÜİK HBA, UK DWP FRS ve Sağlıklı Gıda Sepeti Maliyet Analizi'
  },
  {
    id: 'topic-metabolic-syndrome-cvd-ckd',
    category: 'nutrition',
    title: 'Obezite, Diyabet, Hipertansiyon, Metabolik Sendrom, KVH ve KBH Ekseni',
    titleEn: 'Obesity, Diabetes, Hypertension, Metabolic Syndrome, CVD and CKD Nexus',
    definition:
      'Aşırı sodyum, düşük posa, yüksek ultra-işlenmiş gıda tüketimi ve hareketsiz yaşamın çevresel stresörlerle (PM2.5, ağır metaller, sıcak dalgaları) birleşerek oluşturduğu bütüncül kardiyometabolik-renal hastalık sürekliliğidir.',
    biologicalMechanism:
      'Viseral yağ dokusundan salınan adipokinler (TNF-α, IL-6, leptin artışı; adiponektin azalması) sistemik insülin direnci, hiperinsülinemi, aterojenik dislipidemi ve sodyum retansiyonu oluşturur. Hiperglisemi ve hipertansiyon glomerüler hiperfiltrasyon ve endotelyal glikokaliks hasarıyla hem aterosklerotik kardiyovasküler hastalığı hem diyabetik/hipertansif kronik böbrek hastalığını (KBH) ilerletir; çevresel Cd/Pb ve PM2.5 bu süreci hızlandırır.',
    exposurePathway:
      'Uzun dönemli yüksek tuz/UPF/düşük lif diyeti, kentsel hareketsizlik (yürünebilirlik eksikliği), çevresel endokrin bozucular (ağır metaller, PFAS, mikroplastikler) ve hava kirliliği sinerjisi.',
    environmentalDeterminants: [
      'Obezojenik kentsel çevre, düşük yeşil alan ve aktif ulaşım eksikliği',
      'Yüksek tuz + düşük potasyum/lif + yüksek UPF beslenme örüntüsü',
      'PM2.5 ve ağır metallerin (Cd, Pb, Sb) insülin direncini (HOMA-IR) artıran sinerjisi',
      'Bölgesel sosyoekonomik yoksunluk ve birinci basamak tarama erişimi'
    ],
    healthOutcomes: [
      'Obezite (VKİ ≥30 kg/m²) ve santral obezite',
      'Metabolik sendrom ve Tip 2 Diabetes Mellitus',
      'Esansiyel hipertansiyon, iskemik kalp hastalığı, inme ve kalp yetmezliği',
      'Diyabetik/hipertansif kronik böbrek hastalığı (KBH) ve diyaliz ihtiyacı'
    ],
    vulnerableGroups: ['45 yaş üstü santral obezitesi olan bireyler', 'Ailesinde diyabet/KVH öyküsü bulunanlar', 'Düşük sosyoekonomik gruplar ve kırsal/kentsel geçiş nüfusu'],
    geographicRelevance:
      'Türkiye, DSÖ Avrupa Bölgesi’nde yetişkin obezite prevalansının en yüksek olduğu ülkeler arasındadır (~%32, DSÖ Avrupa Obezite Raporu 2022) ve TURDEP-II erişkin diyabet prevalansını %13.7 olarak bildirmiştir. Birleşik Krallık da Avrupa’da yüksek obezite (~%28–30) ve metabolik hastalık yüküne sahiptir; özellikle İskoçya, Galler ve Kuzey İngiltere’de belirgin sosyoekonomik gradyan izlenir.',
    relevantIndicators: ['obesity_rate', 'diabetes', 'cardio_disease', 'kidney_disease', 'salt_intake', 'ultra_processed'],
    indicatorDefinitions: [
      {
        indicatorId: 'obesity_rate',
        name: 'Yetişkin Obezite Prevalansı (VKİ ≥ 30 kg/m²)',
        definition: 'Ölçülen (veya öz-bildirimli) boy ve ağırlıktan hesaplanan VKİ ≥30 kg/m² yetişkin oranı.',
        unit: '% yetişkin nüfus',
        averagingPeriod: 'Kesitsel Ulusal Tarama',
        guidelineThreshold: 'DSÖ: 18.5–24.9 Normal | 25–29.9 Fazla Kilolu | ≥30 Obez',
        measurementBasis: 'Bireysel Antropometrik Ölçüm (TURDEP, HSE England) vs. Öz-bildirim (TÜİK TSA)'
      },
      {
        name: 'Metabolik Sendrom & Kardiyorenal Klinik Biyobelirteçler',
        definition: 'Bel çevresi, açlık glukozu/HbA1c, trigliserit/HDL, kan basıncı, eGFR ve UACR.',
        unit: 'mg/dL · % HbA1c · mmHg · mL/dk/1.73m²',
        averagingPeriod: 'Klinik Biyokimyasal Ölçüm',
        guidelineThreshold: 'IDF/NCEP-ATP III Metabolik Sendrom; KDIGO KBH eGFR <60 veya UACR ≥30 mg/g',
        measurementBasis: 'Bireysel Klinik Laboratuvar Ölçümü'
      }
    ],
    measurementUnits: ['% prevalans', 'kg/m² (VKİ)', 'mmHg', '% HbA1c', 'mL/dk/1.73m² (eGFR)'],
    dataSourceDistinction: STANDARD_NUTRITION_DISTINCTION,
    relatedRegions: ['icanadolu', 'marmara', 'karadeniz', 'akdeniz', 'uk-scotland', 'uk-wales', 'uk-england'],
    relatedTopics: ['topic-diabetes-mellitus', 'topic-ischemic-heart-disease', 'topic-stroke-hypertension', 'topic-chronic-kidney-disease'],
    scientificReferences: [
      'WHO European Regional Obesity Report 2022. Copenhagen: WHO Regional Office for Europe.',
      'Satman I, Omer B, Tutuncu Y, et al. (TURDEP-II). Eur J Epidemiol 2013;28(2):169-180. (DOI: 10.1007/s10654-013-9771-5, PMID: 23407904)',
      'Aydogan Kirmizi D, Baser E, Turksoy VA, et al. Biol Trace Elem Res 2020;198(1):77-86. (DOI: 10.1007/s12011-020-02220-w, PMID: 32504400)'
    ],
    structuredReferences: [
      {
        citation: 'Satman I, et al. (2013). Twelve-year trends in the prevalence and risk factors of diabetes and prediabetes in Turkish adults (TURDEP-II). Eur J Epidemiol, 28(2), 169-180.',
        doi: '10.1007/s10654-013-9771-5',
        pmid: '23407904',
        url: 'https://pubmed.ncbi.nlm.nih.gov/23407904'
      },
      {
        citation: 'World Health Organization Regional Office for Europe (2022). WHO European Regional Obesity Report 2022.',
        url: 'https://www.who.int/europe/publications/i/item/9789289057738'
      }
    ],
    studyLimitations:
      'Öz-bildirime dayalı boy/kilo anketleri (TÜİK Sağlık Araştırması gibi) doğrudan antropometrik ölçüme (HSE, TURDEP) göre obezite prevalansını sistematik olarak 3–6 puan düşük tahmin eder.',
    officialGuidelineThreshold: 'DSÖ VKİ <25; HbA1c <6.5% diyabet eşiği; ESC Kan Basıncı <140/90 mmHg; KDIGO eGFR ≥60.',
    measurementMethod: 'Bireysel Antropometri ve Biyokimya (TURDEP, Health Survey for England) vs. Öz-bildirim Anketleri'
  }
];
