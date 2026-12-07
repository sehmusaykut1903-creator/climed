import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { ClimedLogo } from '../common/ClimedLogo';
import { AppLanguage, UserRole } from '../../types';
import {
  Settings,
  Globe,
  Moon,
  Sun,
  Shield,
  GraduationCap,
  Users,
  Database,
  Server,
  Cpu,
  CheckCircle2,
  FileCheck,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    setTheme,
    toggleTheme,
    role,
    setRole,
    resetSyntheticData
  } = useApp();

  const [confirmReset, setConfirmReset] = useState(false);
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  const languages: { code: AppLanguage; label: string; flag: string }[] = [
    { code: 'tr', label: 'Türkçe (TR) – Varsayılan', flag: '🇹🇷' },
    { code: 'en', label: 'English (EN)', flag: '🇬🇧' },
    { code: 'fr', label: 'Français (FR)', flag: '🇫🇷' },
    { code: 'es', label: 'Español (ES)', flag: '🇪🇸' },
    { code: 'de', label: 'Deutsch (DE)', flag: '🇩🇪' },
  ];

  const roles: { id: UserRole; title: string; desc: string }[] = [
    {
      id: 'visitor',
      title: 'Açık Ziyaretçi (Public Visitor)',
      desc: 'Hassas olmayan çevresel haritalar, hava kalitesi ve genel halk sağlığı göstergelerini inceler.'
    },
    {
      id: 'user',
      title: 'Kayıtlı Kullanıcı (Registered User)',
      desc: 'Kişisel profil, kronik durumlar, düzenli ilaç takibi ve özelleştirilmiş hava/sıcaklık uyarılarını yönetir.'
    },
    {
      id: 'researcher',
      title: 'Araştırmacı (Researcher)',
      desc: 'Araştırma merkezi, ham veri setleri, eksik veri analitiği, literatür koleksiyonu ve istatistik simülasyonuna erişir.'
    },
    {
      id: 'admin',
      title: 'Sistem Yöneticisi (Administrator)',
      desc: 'Gösterim içerikleri, API uç noktaları ve veri kaynağı entegrasyonlarını yapılandırır.'
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-teal-600" />
            Sistem Ayarları ve Proje Kimliği
          </h1>
          <DemoBadge variant="compact" />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Platform dili, görsel tema, kullanıcı rol yetkileri ve akademik proje künyesi.
        </p>
      </div>

      {/* Academic Identity & Supervisor Card */}
      <div className="bg-white dark:bg-[#17263D] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <ClimedLogo size="md" />
          </div>
          <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60">
            PROJE KÜNYESİ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div>
              <span className="text-slate-400 block text-[10.5px]">Platform Tam Adı:</span>
              <strong className="text-slate-800 dark:text-slate-200">
                Climate, Environment, Medicine & Individualized Health (CLIMED)
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10.5px]">Akademik Proje Başlığı:</span>
              <strong className="text-slate-800 dark:text-slate-200">
                An Integrated Environmental Health Intelligence Platform for Türkiye
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10.5px]">Proje Danışmanı:</span>
              <strong className="text-teal-600 dark:text-teal-400 text-sm">
                Prof. Dr. Vugar Ali TÜRKSOY
              </strong>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <span className="text-slate-400 block text-[10.5px]">Araştırma Ekibi:</span>
              <strong className="text-slate-800 dark:text-slate-200">
                Şehmus AYKUT, Fatma Nur AYKUT
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10.5px]">Coğrafi Kapsam:</span>
              <strong className="text-slate-800 dark:text-slate-200">
                Türkiye 81 İl ve Güvenilir Sensör Verisi Bulunan İlçeler
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10.5px]">Sistem Durumu:</span>
              <strong className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Uluslararası Kongre ve Akademik Sunum Prototipi
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Role Selection (Interface-level Role Separation) */}
      <div className="bg-white dark:bg-[#17263D] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Shield className="w-5 h-5 text-teal-600" />
              Kullanıcı Rolü ve Yetkilendirme Düzeyi
            </h3>
            <p className="text-xs text-slate-400">
              Uygulamanın farklı paydaş perspektiflerini test etmek için rol değiştirin.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {roles.map((r) => {
            const isSelected = role === r.id;
            return (
              <div
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`p-4 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                  isSelected
                    ? 'bg-teal-50/80 dark:bg-teal-950/40 border-teal-500 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {r.title}
                  </span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {r.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Internationalization & Theme Switcher Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Languages */}
        <div className="bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
            <Globe className="w-4 h-4 text-teal-600" />
            <span>Platform Dili (Language)</span>
          </div>

          <div className="space-y-1.5">
            {languages.map((lng) => (
              <button
                key={lng.code}
                onClick={() => setLanguage(lng.code)}
                className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between transition ${
                  language === lng.code
                    ? 'bg-teal-600 text-white font-bold'
                    : 'bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 text-slate-700 dark:text-slate-200'
                }`}
              >
                <span>{lng.flag} {lng.label}</span>
                <span className="font-mono text-[10px] uppercase opacity-80">{lng.code}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Theme & Cache */}
        <div className="bg-white dark:bg-[#17263D] p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
            <Moon className="w-4 h-4 text-teal-600" />
            <span>Görsel Tema ve Gösterim Ön Belleği</span>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
              <span className="font-semibold block text-xs text-slate-800 dark:text-slate-200">
                Görsel Tema Tercihi
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'light', label: 'Açık Tema', icon: Sun },
                  { id: 'dark', label: 'Koyu Tema', icon: Moon },
                  { id: 'system', label: 'Sistem Varsayılanı', icon: Cpu }
                ].map((th) => {
                  const Icon = th.icon;
                  const isSelected = theme === th.id;
                  return (
                    <button
                      key={th.id}
                      onClick={() => setTheme(th.id as any)}
                      className={`p-2 rounded-xl text-xs font-semibold flex flex-col items-center gap-1.5 transition ${
                        isSelected
                          ? 'bg-teal-600 text-white shadow-xs font-bold'
                          : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-[10px] text-center">{th.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-semibold block text-slate-800 dark:text-slate-200">Prototip Verilerini Sıfırla</span>
                  <span className="text-[10.5px] text-slate-400">Kayıtlı gösterim profilini ve ilaçları temizle</span>
                </div>
                {!confirmReset ? (
                  <button
                    onClick={() => setConfirmReset(true)}
                    className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 text-xs font-bold hover:bg-rose-100 transition"
                  >
                    Sıfırla
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        resetSyntheticData();
                        setConfirmReset(false);
                        setResetNotice('Yerel gösterim profili başarıyla varsayılan haline sıfırlandı.');
                        setTimeout(() => setResetNotice(null), 3500);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition"
                    >
                      Evet, Sıfırla
                    </button>
                    <button
                      onClick={() => setConfirmReset(false)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-semibold transition"
                    >
                      İptal
                    </button>
                  </div>
                )}
              </div>
              {resetNotice && (
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{resetNotice}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Target Technical Architecture Summary */}
      <div className="bg-slate-50 dark:bg-[#17263D]/70 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 text-xs text-slate-500 space-y-2">
        <span className="font-bold uppercase tracking-wider text-slate-400 block">
          Hedef Backend & Veritabanı Mimarisi (Production-Ready Architecture)
        </span>
        <p className="leading-relaxed text-[11px]">
          CLIMED prototipi, bağımsız mikroservis entegrasyonuna hazır olacak şekilde modüler tasarlanmıştır: <strong>Python FastAPI REST API</strong>, coğrafi poligonlar ve 81 il sınırları için <strong>PostgreSQL + PostGIS</strong>, çevresel zaman serileri için <strong>TimescaleDB</strong> ve rol bazlı erişim denetimi (RBAC).
        </p>
      </div>
    </div>
  );
};
