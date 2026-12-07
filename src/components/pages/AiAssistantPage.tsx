import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { askClimedAi, ChatMessage } from '../../services/geminiService';
import { KNOWLEDGE_DOMAIN_STATS } from '../../data/scientificKnowledgeBase';
import {
  Bot,
  Send,
  Sparkles,
  BookOpen,
  ExternalLink,
  ShieldAlert,
  User,
  MapPin,
  ArrowUpRight,
  AlertTriangle,
  Loader2
} from 'lucide-react';

export const AiAssistantPage: React.FC = () => {
  const {
    selectedProvince,
    userProfile,
    openKnowledgeTopic,
    openRegionProfile,
    pendingAiPrompt,
    setPendingAiPrompt
  } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: `Merhaba! Ben CLIMED AI – Kanıta Dayalı Uluslararası Çevresel Sağlık Asistanı.

Prof. Dr. Vugar Ali TÜRKSOY danışmanlığında (Araştırmacılar: Şehmus AYKUT, Fatma Nur AYKUT) geliştirilen CLIMED'in ${KNOWLEDGE_DOMAIN_STATS.totalTopics} kayıtlık Bilimsel Bilgi Tabanı ile Türkiye'nin 7 coğrafi bölgesi ve Birleşik Krallık'ın 4 kurucu ülkesi üzerinden iklim, hava kirliliği, su/toprak toksikolojisi, biyomonitörizasyon, beslenme ve bölgesel hastalık epidemiyolojisi sorularınızı yanıtlayabilirim.

Önemli Güvenlik İlkesi: Klinik teşhis koyamam, ilaç reçete edemem ve ilaç dozunuzu değiştirmenizi öneremem. Şikayetlerinizde lütfen hekiminize başvurunuz.`,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      evidenceLevel: 'Kanıt Düzeyi A / B (CLIMED Bilgi Tabanı & Resmî Sağlık Kılavuzları)'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    `Türkiye (${selectedProvince.name} / ${selectedProvince.region}) ve İngiltere'de PM2.5 maruziyetini DSÖ 2021 eşikleriyle karşılaştır.`,
    'İçme suyu arsenik/kadmiyum analizi ile insan kan/idrar biyomonitörizasyonu arasındaki fark nedir?',
    'Aşırı sıcak dalgaları hipertansiyon, diüretik kullananlar ve açık alan tarım işçilerinde KBH riskini nasıl etkiler?',
    'Beslenme epidemiyolojisinde diyet anketi, ulusal gıda arzı ve 24 saatlik idrar sodyumu neden farklı sonuç verir?',
    'Hastalık epidemiyolojisinde insidans, prevalans, ASMR mortalite ve ölüm nedeni payı nasıl ayrılır?'
  ];

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = useCallback(
    async (queryText?: string) => {
      const q = (queryText ?? input).trim();
      if (!q || loading) return;

      const userMsg: ChatMessage = {
        id: 'usr-' + Date.now(),
        role: 'user',
        content: q,
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setLoading(true);

      try {
        const response = await askClimedAi(q, {
          selectedProvince: selectedProvince.name,
          selectedRegion: selectedProvince.region,
          provinceEnvironmentalFocus: selectedProvince.environmentalFocus,
          temp: selectedProvince.indicators?.avg_temp ?? 22,
          aqi: selectedProvince.indicators?.air_quality_aqi ?? 65,
          pm25: selectedProvince.indicators?.pm25 ?? 24,
          conditions: userProfile.conditions,
          medications: userProfile.medications.map((m) => m.name)
        });

        const assistantMsg: ChatMessage = {
          id: 'ai-' + Date.now(),
          role: 'assistant',
          content: response.content,
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          citations: response.citations,
          matchedTopics: response.matchedTopics,
          evidenceLevel: response.evidenceLevel,
          disclaimer: response.disclaimer,
          isApiError: response.isApiError
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            id: 'err-' + Date.now(),
            role: 'assistant',
            content:
              'Sunucu bağlantısı kurulurken hata oluştu. Lütfen ağ bağlantınızı kontrol edip tekrar deneyiniz.',
            timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
            isApiError: true
          }
        ]);
      } finally {
        setLoading(false);
      }
    },
    [input, loading, selectedProvince, userProfile]
  );

  // Consume cross-app prompt triggered from Map, Knowledge Hub, Diseases, or International Comparison
  useEffect(() => {
    if (pendingAiPrompt && !loading) {
      const promptToSend = pendingAiPrompt;
      setPendingAiPrompt(null);
      void handleSend(promptToSend);
    }
  }, [pendingAiPrompt, loading, setPendingAiPrompt, handleSend]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <DemoBadge variant="banner" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-teal-600" />
              CLIMED AI – Kanıta Dayalı Çevresel Sağlık Asistanı
            </h1>
            <DemoBadge variant="compact" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {KNOWLEDGE_DOMAIN_STATS.totalTopics} yapılandırılmış bilimsel bilgi dosyası, TR 7 Bölge ve BK 4 Ülke profiliyle doğrudan bağlantılı sunucu tabanlı Gemini analizi.
          </p>
        </div>

        {/* Active Context Badge (clickable to Region Profile) */}
        <button
          onClick={() => openRegionProfile(selectedProvince.region)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 dark:bg-slate-800 dark:hover:bg-teal-950/40 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-teal-500 transition cursor-pointer self-start sm:self-auto"
        >
          <MapPin className="w-3.5 h-3.5 text-teal-600" />
          <span>
            Bağlam: <strong>{selectedProvince.name}</strong> ({selectedProvince.region})
          </span>
        </button>
      </div>

      {/* Strict Guardrail Notice */}
      <div className="p-3.5 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-xs text-teal-900 dark:text-teal-200 flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          CLIMED AI klinik tanı koymaz ve reçete yazmaz. Her sorguda CLIMED Bilimsel Bilgi Tabanından eşleşen doğrulanmış dosyalar otomatik olarak eklenir; kişisel tedavi kararlarınız için hekiminize başvurunuz.
        </p>
      </div>

      {/* Interactive Chat Window */}
      <div className="bg-white dark:bg-[#17263D] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col h-[640px] overflow-hidden">
        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                    isUser
                      ? 'bg-teal-600 text-white'
                      : msg.isApiError
                        ? 'bg-amber-600 text-white'
                        : 'bg-gradient-to-tr from-teal-700 to-emerald-600 text-white shadow-xs'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : msg.isApiError ? <AlertTriangle className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`space-y-2 min-w-0 ${isUser ? 'text-right' : 'text-left'}`}>
                  <div
                    className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-teal-600 text-white rounded-tr-none'
                        : msg.isApiError
                          ? 'bg-amber-50/80 dark:bg-amber-950/30 text-amber-950 dark:text-amber-100 rounded-tl-none border border-amber-300/70 dark:border-amber-800/70'
                          : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700/60'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.content}</div>

                    {/* Linked CLIMED Knowledge Base Dossiers */}
                    {msg.matchedTopics && msg.matchedTopics.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 text-left space-y-1.5">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                          Eşleşen CLIMED Bilimsel Bilgi Dosyaları (Tıklayarak Açın):
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {msg.matchedTopics.map((topic) => (
                            <button
                              key={topic.id}
                              onClick={() => openKnowledgeTopic(topic.id)}
                              className="p-2 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-left transition flex items-start justify-between gap-2 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <span className="text-[10px] font-mono uppercase text-teal-600 dark:text-teal-400 block">
                                  {topic.category.replace('_', ' ')}
                                </span>
                                <span className="text-[11.5px] font-bold text-slate-900 dark:text-white line-clamp-1 block">
                                  {topic.title}
                                </span>
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Verified DOI / PMID Citations */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 text-left space-y-1 text-xs">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-teal-600" /> Doğrulanmış Literatür Kaynakları:
                        </span>
                        {msg.citations.map((cite, i) => (
                          <div
                            key={i}
                            className="p-2 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-700/50 text-[11px] flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-800 dark:text-slate-200">{cite.title}</p>
                              <span className="text-[10px] font-mono text-slate-400">{cite.source}</span>
                            </div>
                            {cite.url && (
                              <a
                                href={cite.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 text-teal-600 hover:text-teal-700 flex-shrink-0"
                                aria-label="Kaynağı aç"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.evidenceLevel && (
                      <div className="mt-2 text-[10px] font-mono text-teal-700 dark:text-teal-300 font-semibold text-left">
                        {msg.evidenceLevel}
                      </div>
                    )}

                    {msg.disclaimer && (
                      <div className="mt-2 pt-2 border-t border-slate-200/40 dark:border-slate-700/40 text-[10px] text-slate-500 dark:text-slate-400 text-left">
                        {msg.disclaimer}
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-slate-400 px-2 block font-mono">{msg.timestamp}</span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center gap-2 border border-slate-200/70 dark:border-slate-700">
                <Loader2 className="w-4 h-4 text-teal-600 animate-spin" />
                <span>CLIMED Bilimsel Bilgi Tabanı taranıyor ve sunucu tabanlı sentez hazırlanıyor...</span>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Example Prompt Chips Bar */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-600" /> Bilimsel Sorgular:
            </span>
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                disabled={loading}
                className="text-[11px] px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500 transition whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white dark:bg-[#17263D] border-t border-slate-200/80 dark:border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="İklim, hava kirliliği, ağır metaller, biyomonitörizasyon, beslenme veya TR–BK karşılaştırması hakkında sorun..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white rounded-2xl transition shadow-xs cursor-pointer"
              aria-label="Gönder"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
