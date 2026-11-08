import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { askClimedAi, ChatMessage } from '../../services/geminiService';
import {
  Bot,
  Send,
  Sparkles,
  AlertTriangle,
  BookOpen,
  ExternalLink,
  ShieldAlert,
  HelpCircle,
  RefreshCw,
  User,
  Heart,
  Pill,
  MapPin
} from 'lucide-react';

export const AiAssistantPage: React.FC = () => {
  const { selectedProvince, userProfile } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: `Merhaba! Ben **CLIMED AI – Kanıta Dayalı Çevresel Sağlık Asistanı**.

Prof. Dr. Vugar Ali TÜRKSOY danışmanlığında yürütülen bu platformda; iklim değişikliği, hava kalitesi (PM2.5, PM10), su/toprak kirliliği, sıcak hava dalgaları ve kronik hastalık/ilaç etkileşimleri hakkında bilimsel kanıta dayalı sorularınızı yanıtlayabilirim.

⚠️ **Önemli Güvenlik İlkesi:** Klinik teşhis koyamam, ilaç reçete edemem ve ilaç dozunuzu değiştirmenizi öneremem. Şikayetlerinizde lütfen hekiminize başvurunuz.`,
      timestamp: '08:00',
      evidenceLevel: 'Kanıt Düzeyi A / B (Resmî Sağlık Kılavuzları & Hakemli Literatür)'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    'Aşırı sıcaklar hipertansiyon hastalarını nasıl etkiler?',
    'Seçili ilimdeki (Ankara) hava kalitesi ve PM2.5 durumu nedir?',
    'Solunum yolu hastalıkları ile ilişkili çevresel etkenler nelerdir?',
    'Ağır metaller ve kardiyovasküler sağlık konulu bilimsel yayınları göster.',
    'Diüretik (idrar söktürücü) kullananlar sıcak havada nelere dikkat etmeli?'
  ];

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (queryText?: string) => {
    const q = (queryText || input).trim();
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
        temp: selectedProvince.indicators?.avg_temp ?? 22,
        aqi: selectedProvince.indicators?.aqi ?? 65,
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
        evidenceLevel: response.evidenceLevel,
        disclaimer: response.disclaimer
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: 'err-' + Date.now(),
          role: 'assistant',
          content: 'Sorgunuz işlenirken bir bağlantı hatası oluştu. Lütfen tekrar deneyiniz.',
          timestamp: 'Şimdi'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner Notice */}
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
            Hakemli literatür, DSÖ kılavuzları ve TİTCK referansları ile desteklenen yapay zeka istihbarat arayüzü.
          </p>
        </div>

        {/* Selected context badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          <MapPin className="w-3.5 h-3.5 text-teal-600" />
          <span>Bağlam: <strong>{selectedProvince.name} ({selectedProvince.indicators?.avg_temp ?? 22}°C, AQI {selectedProvince.indicators?.aqi ?? 65})</strong></span>
        </div>
      </div>

      {/* Strict Guardrail Warning */}
      <div className="p-3.5 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-xs text-teal-900 dark:text-teal-200 flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          CLIMED AI, klinik tanı koymaz ve reçete yazmaz. Tüm yanıtlar hakemli yayınlar ve resmî sağlık kılavuzlarıyla gerekçelendirilir. Kişisel tedavi kararlarınız için daima doktorunuza başvurunuz.
        </p>
      </div>

      {/* Interactive Chat Window */}
      <div className="bg-white dark:bg-[#17263D] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col h-[600px] overflow-hidden">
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
                      : 'bg-gradient-to-tr from-teal-700 to-emerald-600 text-white shadow-xs'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`space-y-2 ${isUser ? 'text-right' : 'text-left'}`}>
                  {/* Bubble Container */}
                  <div
                    className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-teal-600 text-white rounded-tr-none'
                        : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700/60'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.content}</div>

                    {/* Citations Box */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 text-left space-y-1 text-xs">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-teal-600" /> Kanıt & Doğrulanmış Kaynaklar:
                        </span>
                        {msg.citations.map((cite, i) => (
                          <div
                            key={i}
                            className="p-2 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-700/50 text-[11px] flex items-center justify-between"
                          >
                            <div>
                              <p className="font-semibold text-slate-800 dark:text-slate-200">{cite.title}</p>
                              <span className="text-[10px] text-slate-400">{cite.source}</span>
                            </div>
                            {cite.url && (
                              <a
                                href={cite.url}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1 text-teal-600 hover:text-teal-700"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Evidence Level Badge */}
                    {msg.evidenceLevel && (
                      <div className="mt-2 text-[10px] font-mono text-teal-700 dark:text-teal-300 font-semibold text-left">
                        {msg.evidenceLevel}
                      </div>
                    )}

                    {/* Disclaimer Footnote */}
                    {msg.disclaimer && (
                      <div className="mt-2 pt-2 border-t border-slate-200/40 dark:border-slate-700/40 text-[10px] text-slate-400 italic text-left">
                        {msg.disclaimer}
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-slate-400 px-2 block">{msg.timestamp}</span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping"></span>
                <span>Kanıta dayalı bilimsel veritabanı taranıyor...</span>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Example Prompt Chips Bar */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-600" /> Örnek Sorular:
            </span>
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                className="text-[11px] px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500 transition whitespace-nowrap"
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
              placeholder="Çevresel sağlık, sıcak hava dalgası veya ilaç güvenliği hakkında sorunuzu yazın..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white rounded-2xl transition shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
