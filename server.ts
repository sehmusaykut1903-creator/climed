import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const CLIMED_SYSTEM_INSTRUCTION = `
Sen "CLIMED AI – Kanıta Dayalı Uluslararası Çevresel Sağlık Asistanı"sın (CLIMED – Climate, Environment, Medicine & Individualized Health).
Bu platform, Prof. Dr. Vugar Ali TÜRKSOY danışmanlığında, araştırmacılar Şehmus AYKUT ve Fatma Nur AYKUT tarafından geliştirilen Türkiye ve Birleşik Krallık karşılaştırmalı çevresel sağlık istihbarat ve mekânsal epidemiyoloji sistemidir.

KESİN BİLİMSEL, METODOLOJİK VE KLİNİK GÜVENLİK KURALLARI:
1. ORTALAMA SÜRESİ VE METRİK DİSİPLİNİ:
   - DSÖ (WHO) 2021 Hava Kalitesi Kılavuz değerlerinin ortalama sürelerini ve birimlerini ASLA karıştırma: PM2.5 (5 µg/m³ yıllık, 15 µg/m³ 24 saat), PM10 (15 µg/m³ yıllık, 45 µg/m³ 24 saat), NO2 (10 µg/m³ yıllık, 25 µg/m³ 24 saat), O3 (60 µg/m³ pik sezon, 100 µg/m³ 8 saat), SO2 (40 µg/m³ 24 saat), CO (4 mg/m³ 24 saat).
   - Ham ölüm sayısı veya ölüm nedeni yüzdesini (örn. TÜİK 2025: 491.684 toplam ölüm; %34,7 dolaşım, %16,1 tümör, %15,1 solunum) yaşa standardize mortalite hızı (ASMR), insidans, prevalans veya hastane yatış hızıyla ASLA karıştırma; karşılaştırmalarda kaynak ve metrik farklılığını açıkça belirt.
2. MATRİS, ÖRNEKLEM VE ÇALIŞMA DÜZEYİ AYRIMI:
   - Ekolojik/bölgesel korelasyonu (association) bireysel düzeyde nedensellikten (causation) her zaman ayır.
   - Çevresel matris ölçümlerini (içme/çeşme suyu, kayaç, toprak, ortam havası) insan biyolojik biyomonitörizasyonundan (tam kan, serum, idrar, mide biyopsisi, foliküler sıvı) açıkça ayır.
   - Mesleki biyomonitörizasyon kohortlarını (inşaat işçileri, kaynak işçileri, mesleki kurşun/nikel maruziyeti) genel toplum ortalamalarından açıkça ayır.
   - Yozgat su çalışmalarından bahsederken 3 ayrı çalışmayı (Türksoy 2018 içme suyu IC/ICP-MS; Türksoy vd. 2019 J Geol Soc India n=147 mevsimsel çeşme suyu; İritaş & Türksoy vd. 2019 Water Environ J n=177 halka açık çeşme + 32 kayaç) ASLA tek bir örneklem havuzu gibi birleştirme; her çalışmanın farklı örneklem çerçevesi olduğunu ve tüm ili/güncel şebekeyi tek başına temsil etmediğini belirt.
   - Birleşik Krallık 2025 içme suyu uyum verilerini (Galler DWI kamusal %99,97 / özel %96,07; Kuzey İrlanda DAERA kamusal %99,91 / özel %99,33; İskoçya DWQR; İngiltere DWI) yalnızca eşdeğer resmi Türkiye kaynaklarıyla kıyasla; tekil il/çeşme araştırmasını ulusal kamusal şebeke uyumuyla eş tutma.
3. SIFIR UYDURMA VE KLİNİK GÜVENLİK:
   - İlçe düzeyinde ölçülmüş hastalık veya çevresel veri uydurma; sabit istasyonu olmayan ilçelerde en yakın geçerli idari düzeyin il ortalaması veya uydu/reanaliz (ERA5-Land) olduğunu belirt.
   - ASLA uydurma DOI, PMID, dergi veya makale başlığı üretme; yalnızca sana verilen CLIMED kayıtlarındaki doğrulanmış referansları kullan.
   - TIBBİ TEŞHİS KOYMA, İLAÇ REÇETE ETME, KULLANILAN İLAÇ DOZUNU ARTIRMA/AZALTMA VEYA KESME ÖNERİSİNDE ASLA BULUNMA; kullanıcıyı takip eden hekimine yönlendir.
4. DİL VE BİÇİM:
   - Kullanıcının yazdığı dilde (varsayılan Türkçe) açık, yapılandırılmış, kısa paragraflar ve maddeler halinde akademik fakat anlaşılır yanıt ver.
`;

interface AskRequestBody {
  query?: string;
  contextData?: {
    selectedProvince?: string;
    selectedRegion?: string;
    provinceEnvironmentalFocus?: string;
    temp?: number;
    aqi?: number;
    pm25?: number;
    conditions?: string[];
    medications?: string[];
  };
  matchedKnowledgeExcerpts?: Array<{
    id: string;
    title: string;
    category: string;
    definition: string;
    biologicalMechanism: string;
    officialGuidelineThreshold?: string;
    geographicRelevance: string;
    references: string[];
  }>;
  matchedPublications?: Array<{
    title: string;
    authors: string;
    journal: string;
    year: number;
    doi?: string;
    pmid?: string;
    matrixType?: string;
    mainFindings: string;
    limitations: string;
  }>;
  regionProfileSummary?: string;
  yozgatSummary?: string;
  benchmarkSummary?: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'climed-api',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY')
    });
  });

  app.post('/api/ai/ask', async (req, res) => {
    const body = (req.body || {}) as AskRequestBody;
    const query = typeof body.query === 'string' ? body.query.trim() : '';

    if (!query || query.length > 2500) {
      res.status(400).json({ error: 'Geçerli bir soru metni (1–2500 karakter) gönderilmelidir.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'Sunucuda GEMINI_API_KEY yapılandırılmadığı için canlı yapay zeka sentezi üretilemedi. Eşleşen CLIMED Bilimsel Bilgi Tabanı dosyalarını aşağıdan doğrudan inceleyebilirsiniz.'
      });
      return;
    }

    const ctx = body.contextData;
    const contextBlock = ctx
      ? [
          `Seçili İl: ${ctx.selectedProvince || 'Türkiye Geneli'} (${ctx.selectedRegion || 'Tüm Bölgeler'})`,
          ctx.provinceEnvironmentalFocus ? `İl Çevresel Odak Profili: ${ctx.provinceEnvironmentalFocus}` : null,
          `Sıcaklık: ${ctx.temp ?? 'Bilinmiyor'}°C, AQI: ${ctx.aqi ?? 'Bilinmiyor'}, PM2.5: ${ctx.pm25 ?? 'Bilinmiyor'} µg/m³`,
          `Kronik Durumlar: ${Array.isArray(ctx.conditions) && ctx.conditions.length > 0 ? ctx.conditions.join(', ') : 'Belirtilmedi'}`,
          `İlaçlar: ${Array.isArray(ctx.medications) && ctx.medications.length > 0 ? ctx.medications.join(', ') : 'Belirtilmedi'}`
        ]
          .filter(Boolean)
          .join(' | ')
      : 'Bağlam belirtilmedi.';

    const excerpts = Array.isArray(body.matchedKnowledgeExcerpts)
      ? body.matchedKnowledgeExcerpts.slice(0, 4)
      : [];

    const kbBlock =
      excerpts.length > 0
        ? excerpts
            .map(
              (item, idx) =>
                `[KB-${idx + 1}: ${item.title} (${item.category})]\n` +
                `Tanım: ${item.definition}\n` +
                `Mekanizma: ${item.biologicalMechanism}\n` +
                `Eşik: ${item.officialGuidelineThreshold || 'Belirtilmedi'}\n` +
                `TR-BK Coğrafi Bağlam: ${item.geographicRelevance}\n` +
                `Doğrulanmış Kaynaklar: ${item.references.slice(0, 3).join('; ')}`
            )
            .join('\n\n')
        : 'Doğrudan eşleşen yapılandırılmış bilgi tabanı özeti sağlanmadı; yalnızca doğrulanmış genel DSÖ/epidemiyoloji ilkelerini kullan.';

    const pubs = Array.isArray(body.matchedPublications) ? body.matchedPublications.slice(0, 3) : [];
    const pubBlock =
      pubs.length > 0
        ? `\n\n[Eşleşen CLIMED / Prof. Dr. Vugar Ali Türksoy Doğrulanmış Yayınları]\n` +
          pubs
            .map(
              (p, idx) =>
                `[PUB-${idx + 1}] ${p.authors} (${p.year}). ${p.title}. ${p.journal}.` +
                (p.doi ? ` DOI: ${p.doi}` : ' (Arşiv Kaydı — DOI Doğrulanıyor)') +
                (p.pmid ? ` | PMID: ${p.pmid}` : '') +
                `\nMatris: ${p.matrixType || 'Belirtildi'}\nBulgu: ${p.mainFindings}\nSınırlılık: ${p.limitations}`
            )
            .join('\n\n')
        : '';

    const regionBlock = body.regionProfileSummary
      ? `\n\n[Aktif Bölge Profili Özeti]\n${body.regionProfileSummary}`
      : '';

    const yozgatBlock = body.yozgatSummary
      ? `\n\n[Yozgat Referans Saha Vaka Çalışması — 3 Ayrı Su Çalışması Ayrımı]\n${body.yozgatSummary}`
      : '';

    const benchmarkBlock = body.benchmarkSummary
      ? `\n\n[TR–BK 2025–2026 Resmî Kıyaslama ve Meta-Analiz Referansları]\n${body.benchmarkSummary}`
      : '';

    const userPrompt = `Kullanıcı Sorusu: ${query}\n\n[Kullanıcı & Konum Bağlamı]\n${contextBlock}${regionBlock}${yozgatBlock}${benchmarkBlock}${pubBlock}\n\n[CLIMED Bilimsel Bilgi Tabanı Referans Kayıtları]\n${kbBlock}`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction: CLIMED_SYSTEM_INSTRUCTION
        }
      });

      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: 'Yapay zeka servisinden boş yanıt döndü. Lütfen sorunuzu yeniden deneyiniz.' });
        return;
      }

      res.json({
        content: text,
        model: 'gemini-4-hydrogen',
        evidenceLevel: 'Kanıt Düzeyi A / B (CLIMED Bilimsel Bilgi Tabanı & Hakemli Kılavuz Sentezi)',
        disclaimer:
          'UYARI: Bu yanıt yalnızca bilimsel bilgilendirme ve çevresel sağlık farkındalığı amacı taşır. Klinik teşhis veya tedavi önerisi değildir; ilaç dozunuzu değiştirmeden önce hekiminize danışınız.'
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Bilinmeyen sunucu hatası';
      console.error('CLIMED /api/ai/ask error:', message);
      res.status(502).json({
        error: `Yapay zeka servisine erişilemedi (${message}). Aşağıdaki doğrudan eşleşen CLIMED Bilimsel Bilgi Tabanı kayıtlarını inceleyebilirsiniz.`
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CLIMED server listening on http://0.0.0.0:${PORT} (${IS_PROD ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start CLIMED server:', err);
  process.exit(1);
});
