import { MedicationInfo } from '../types';

export const medicationsData: MedicationInfo[] = [
  {
    id: 'med-01',
    name: 'Furosemid (Lasix vb.)',
    activeIngredient: 'Furosemide',
    category: 'Kıvrım Diüretiği (Loop Diuretic)',
    commonBrands: ['Lasix', 'Furomid', 'Desal'],
    environmentalRisks: {
      heatExposure: 'Aşırı sıcak havalarda diüretik etkisiyle artan sıvı ve elektrolit kaybı, hipovolemi, prerenal akut böbrek hasarı ve ortostatik hipotansiyon riskini yükseltir.',
      airPollution: 'Yüksek partikül madde (PM2.5) dönemlerinde sistemik inflamasyonla birleşen dehidrasyon, kardiyovasküler tromboz eğilimini artırabilir.',
      dehydrationRisk: 'Çok Yüksek',
      thermoregulationImpact: 'Plazma hacmini azaltarak terleme yoluyla ısı atım kapasitesini dolaylı olarak kısıtlayabilir.',
      storageConditions: '25°C altındaki oda sıcaklığında, ışıktan ve aşırı nemden korunarak saklanmalıdır. Sıcak hava dalgalarında direkt güneş ışığı alan araç içi veya mutfak dolaplarında bırakılmamalıdır.'
    },
    evidenceLevel: 'Kanıt Düzeyi A (Meta-Analiz)',
    officialReferences: [
      {
        title: 'WHO Public Health Advice: Health risks of heatwaves and medication interactions',
        source: 'Dünya Sağlık Örgütü (WHO Europe, 2024)',
        url: 'https://who.int'
      },
      {
        title: 'TİTCK Sıcak Havalarda İlaç Güvenliği ve Saklama Koşulları Bilgilendirmesi',
        source: 'Türkiye İlaç ve Tıbbi Cihaz Kurumu (TİTCK)',
        url: 'https://titck.gov.tr'
      }
    ],
    clinicalDisclaimer: 'DİKKAT: Bu bilgiler yalnızca çevresel sağlık farkındalığı amaçlıdır. Hekiminizin önerisi olmaksızın ilaç dozunuzu değiştirmeyiniz, ilacı bırakmayınız veya yeni bir ilaca başlamayınız. Aşırı sıcaklarda sıvı dengesi ve takip için takip eden hekiminize danışınız.'
  },
  {
    id: 'med-02',
    name: 'Ramipril / Enalapril (ACE İnhibitörleri)',
    activeIngredient: 'Ramipril / Enalapril',
    category: 'Antihipertansif (ACE İnhibitörü)',
    commonBrands: ['Delix', 'Enap', 'Vasolapril'],
    environmentalRisks: {
      heatExposure: 'Sıcak havalarda periferik vazodilatasyon (damar genişlemesi) doğal olarak artar. ACE inhibitörleri ile birlikte tansiyonda ani düşüş (ortostatik hipotansiyon), baş dönmesi ve senkop görülebilir.',
      airPollution: 'Hava kirliliği piklerinde endotel disfonksiyonu gözlenirken hemodinamik dalgalanmalar belirginleşebilir.',
      dehydrationRisk: 'Yüksek',
      thermoregulationImpact: 'Susuzluk duyusunu baskılayabilen fizyolojik etkileşimler ve renal perfüzyon duyarlılığı.',
      storageConditions: '15-25°C arasında kuru ortamda muhafaza edilmelidir. 30°C üzeri sıcaklıklarda etken madde stabilitesi zayıflayabilir.'
    },
    evidenceLevel: 'Kanıt Düzeyi A (Meta-Analiz)',
    officialReferences: [
      {
        title: 'European Society of Cardiology: Environmental Stress and Cardiovascular Pharmacotherapy',
        source: 'ESC Clinical Guidelines (2023)',
        url: 'https://escardio.org'
      },
      {
        title: 'TİTCK Kısa Ürün Bilgisi (KÜB)',
        source: 'TİTCK Resmi İlaç Veritabanı',
        url: 'https://titck.gov.tr'
      }
    ],
    clinicalDisclaimer: 'DİKKAT: Sıcak hava dalgalarında tansiyon takibinizi sıklaştırınız, ancak doktorunuza danışmadan dozu kesinlikle değiştirmeyiniz veya kesmeyiniz.'
  },
  {
    id: 'med-03',
    name: 'Metoprolol / Bisoprolol (Beta Blokerler)',
    activeIngredient: 'Metoprolol Tartrat / Süksinat',
    category: 'Beta Adrenerjik Reseptör Blokeri',
    commonBrands: ['Beloc ZOK', 'Concor', 'Saneloc'],
    environmentalRisks: {
      heatExposure: 'Beta blokerler sempatik uyarıyı azaltarak ter bezlerinin aktivasyonunu ve kutanöz (cilt) kan akımını baskılar. Bu durum vücudun aşırı sıcaklarda soğuma refleksini engeller.',
      airPollution: 'Astımlı veya KOAH’lı bireylerde yüksek PM10/SO2 düzeylerinde bronkospazm hassasiyeti dikkatle izlenmelidir.',
      dehydrationRisk: 'Orta',
      thermoregulationImpact: 'Doğrudan termoregülasyonu ve maksimal kalp debisini kısıtlayarak sıcak çarpması eşiğini düşürür.',
      storageConditions: '25°C altı oda sıcaklığında saklayınız.'
    },
    evidenceLevel: 'Kanıt Düzeyi A (Meta-Analiz)',
    officialReferences: [
      {
        title: 'Heat Illness and Thermoregulatory Impairment by Cardiovascular Medications',
        source: 'Lancet Planetary Health (2022)',
        url: 'https://thelancet.com'
      }
    ],
    clinicalDisclaimer: 'DİKKAT: Sıcak havalarda doğrudan güneşte ağır fiziksel efordan kaçınınız. İlaç rejiminiz hekiminizin kontrolündedir.'
  },
  {
    id: 'med-04',
    name: 'Lityum Karbonat',
    activeIngredient: 'Lithium Carbonate',
    category: 'Duygudurum Dengeleyici',
    commonBrands: ['Lithuril'],
    environmentalRisks: {
      heatExposure: 'Dar terapötik indekse sahiptir. Sıcak dalgalarında terleme ve dehidrasyon ile renal sodyum-lityum geri emilimi artarak serum lityum seviyesi hızla toksik düzeye çıkabilir.',
      airPollution: 'Spesifik etkileşim bildirilmemiştir; genel hidrasyon takibi esastır.',
      dehydrationRisk: 'Çok Yüksek',
      thermoregulationImpact: 'Hafif hipohidroz ve santral termal yanıt modülasyonu.',
      storageConditions: 'Kuru yerde, 25°C altında saklanmalıdır.'
    },
    evidenceLevel: 'Kanıt Düzeyi B (Klinik Çalışma)',
    officialReferences: [
      {
        title: 'CDC Clinical Guidance: Extreme Heat and Psychiatric Medications',
        source: 'Centers for Disease Control and Prevention (CDC)',
        url: 'https://cdc.gov'
      }
    ],
    clinicalDisclaimer: 'DİKKAT: Lityum kullanan hastalar sıcak günlerde düzenli su tüketimine ve hekimlerinin belirlediği serum düzey ölçümlerine azami özen göstermelidir.'
  },
  {
    id: 'med-05',
    name: 'İnsülin Preparatları (Glargine, Aspart vb.)',
    activeIngredient: 'Insulin Human / Analogs',
    category: 'Antidiyabetik Peptit Hormon',
    commonBrands: ['Lantus', 'Novorapid', 'Humalog', 'Toujeo'],
    environmentalRisks: {
      heatExposure: 'Yüksek sıcaklıkta deri altı kan akımı arttığından insülin emilimi beklenenden hızlı gerçekleşebilir, bu da ani hipoglisemi riskini tetikler.',
      airPollution: 'Hava kirliliği insülin direncinde dalgalanmalara yol açabilir.',
      dehydrationRisk: 'Orta',
      thermoregulationImpact: 'Otonom nöropatisi olan diyabetik bireylerde terleme mekanizması zaten bozulmuş olabilir.',
      storageConditions: 'Açılmamış flakon/kalemler buzdolabında (2-8°C) donmadan saklanmalıdır. Kullanımdaki kalemler 30°C altında maksimum 28-30 gün tutulabilir. 30°C üzerinde protein yapısı hızla denatüre olur ve etkinliğini kaybeder.'
    },
    evidenceLevel: 'Kanıt Düzeyi A (Meta-Analiz)',
    officialReferences: [
      {
        title: 'Insulin stability and thermal storage guidelines in warm climates',
        source: 'World Health Organization (WHO Tech Report)',
        url: 'https://who.int'
      },
      {
        title: 'Türk Diabet Cemiyeti Sıcak Havalarda İnsülin Saklama Kılavuzu',
        source: 'Türkiye Endokrinoloji ve Metabolizma Derneği',
        url: 'https://turkendokrin.org'
      }
    ],
    clinicalDisclaimer: 'DİKKAT: Seyahatlerde veya sıcak havalarda insülininizi soğuk muhafaza çantalarında taşıyınız, doğrudan buz aküsü ile temas ettirip dondurmayınız.'
  },
  {
    id: 'med-06',
    name: 'Salbutamol / İpratropium (İnhalerler)',
    activeIngredient: 'Salbutamol Sülfat',
    category: 'Kısa Etkili Beta-2 Agonist (SABA)',
    commonBrands: ['Ventolin', 'Ventofor'],
    environmentalRisks: {
      heatExposure: 'Basınçlı aerosol tüpleri 50°C üzerinde doğrudan patlama tehlikesi taşır ve oda sıcaklığı 30°C üstüne çıktığında püskürtme dozu homojenliği bozulabilir.',
      airPollution: 'Yüksek PM2.5, PM10 ve ozon (O3) günlerinde hava yolu hiperreaktivitesi tetiklenir; kurtarıcı inhaler ihtiyacı artabilir.',
      dehydrationRisk: 'Düşük',
      thermoregulationImpact: 'Hafif taşikardi ve metabolik hız artışı.',
      storageConditions: 'Direkt güneş ışığından, dondan ve 30°C üzerindeki ortamlardan kesinlikle uzak tutulmalıdır.'
    },
    evidenceLevel: 'Kanıt Düzeyi A (Meta-Analiz)',
    officialReferences: [
      {
        title: 'Global Initiative for Asthma (GINA): Environmental Triggers and Inhaler Care',
        source: 'GINA Report 2024',
        url: 'https://ginasthma.org'
      }
    ],
    clinicalDisclaimer: 'DİKKAT: İnhalerinizi plajda kumda veya arabaların torpido gözünde asla bırakmayınız.'
  },
  {
    id: 'med-07',
    name: 'Sertralin / Sitalopram (SSRI Antidepresanlar)',
    activeIngredient: 'Sertraline Hydrochloride',
    category: 'Selektif Serotonin Geri Alım İnhibitörü',
    commonBrands: ['Lustral', 'Selectra', 'Cipram'],
    environmentalRisks: {
      heatExposure: 'Santral serotonin reseptörleri hipotalamik termoregülasyonda rol oynar. Terleme bozukluğu, uygunsuz ADH salınımı ve hiponatremi riski sıcak havalarda artış gösterebilir.',
      airPollution: 'Genel nöroinflamatuar duyarlılık.',
      dehydrationRisk: 'Orta',
      thermoregulationImpact: 'Vücudun çekirdek sıcaklığını algılama ve dengeleme yanıtını baskılayabilir.',
      storageConditions: '25°C altı kuru yerde saklanmalıdır.'
    },
    evidenceLevel: 'Kanıt Düzeyi B (Klinik Çalışma)',
    officialReferences: [
      {
        title: 'Psychotropic medications and vulnerability to heat-related illnesses',
        source: 'American Journal of Psychiatry (2023)',
        url: 'https://ajp.psychiatryonline.org'
      }
    ],
    clinicalDisclaimer: 'DİKKAT: İlaç tedavinizi hekiminizle görüşmeden kesmeyiniz. Sıcak günlerde bol sıvı alınız ve serin ortamlarda bulunmaya gayret ediniz.'
  }
];
