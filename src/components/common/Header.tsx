import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ClimedLogo } from './ClimedLogo';
import {
  Search,
  MapPin,
  Moon,
  Sun,
  Globe,
  Shield,
  User,
  ChevronDown,
  Bell,
  Sliders,
  CheckCircle2,
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { AppLanguage, UserRole } from '../../types';

interface HeaderProps {
  onToggleSidebarMobile?: () => void;
  isSidebarOpenMobile?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebarMobile,
  isSidebarOpenMobile
}) => {
  const {
    language,
    setLanguage,
    t,
    theme,
    toggleTheme,
    role,
    setRole,
    selectedProvinceId,
    setSelectedProvinceId,
    setSelectedDistrictId,
    setSelectedCountry,
    selectedProvince,
    allProvincesList,
    searchTerm,
    setSearchTerm,
    setActiveTab,
    userProfile
  } = useApp();

  const isDarkActive =
    theme === 'dark' ||
    (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const userInitials = userProfile.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'CL';

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [isProvinceOpen, setIsProvinceOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const provRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setIsLangOpen(false);
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) setIsRoleOpen(false);
      if (provRef.current && !provRef.current.contains(e.target as Node)) setIsProvinceOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setIsNotificationsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages: { code: AppLanguage; label: string; flag: string }[] = [
    { code: 'tr', label: 'Türkçe (TR)', flag: '🇹🇷' },
    { code: 'en', label: 'English (EN)', flag: '🇬🇧' },
    { code: 'fr', label: 'Français (FR)', flag: '🇫🇷' },
    { code: 'es', label: 'Español (ES)', flag: '🇪🇸' },
    { code: 'de', label: 'Deutsch (DE)', flag: '🇩🇪' },
  ];

  const roles: { id: UserRole; label: string; icon: string }[] = [
    { id: 'visitor', label: t('roleVisitor'), icon: '👤' },
    { id: 'user', label: t('roleUser'), icon: '🩺' },
    { id: 'researcher', label: t('roleResearcher'), icon: '🔬' },
    { id: 'admin', label: t('roleAdmin'), icon: '⚡' },
  ];

  const filteredProvinces = allProvincesList.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.plate.includes(searchTerm)
  );

  return (
    <header className="sticky top-0 z-30 w-full bg-white/90 dark:bg-[#101B2D]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors safe-pt">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Mobile Toggle + Logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebarMobile}
            className="lg:hidden p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            aria-label={t('toggleMenu')}
          >
            {isSidebarOpenMobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            aria-label="CLIMED – Climate, Environment, Medicine & Individualized Health"
            title={`${t('appName')} – ${t('navOverview')}`}
            className="flex items-center shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60 transition-opacity hover:opacity-95 cursor-pointer"
          >
            <ClimedLogo size="sm" showSubtitle={true} compactMobile={true} />
          </button>
        </div>

        {/* Center: Global Search & Province Quick Switcher */}
        <div className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-9 pr-8 py-1.5 text-xs sm:text-sm bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/30 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label={t('close')}
              >
                ✕
              </button>
            )}

            {/* Quick search suggestions popup */}
            {searchFocused && searchTerm && (
              <div className="absolute top-full left-0 right-0 mt-1.5 p-2 bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 max-h-72 overflow-y-auto">
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 px-2 py-1">
                  {t('foundProvinces')} ({filteredProvinces.length})
                </div>
                {filteredProvinces.length === 0 ? (
                  <div className="px-2 py-3 text-xs text-slate-500 dark:text-slate-400">
                    {t('noSearchResults')}
                  </div>
                ) : (
                  filteredProvinces.slice(0, 6).map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onMouseDown={() => {
                        setSelectedCountry('TR');
                        setSelectedProvinceId(p.id);
                        setSelectedDistrictId(null);
                        setActiveTab('map');
                        setSearchTerm('');
                      }}
                      className="w-full text-left px-2.5 py-2 hover:bg-teal-50 dark:hover:bg-slate-800 rounded-lg flex items-center justify-between text-xs text-slate-800 dark:text-slate-200"
                    >
                      <span className="font-medium flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-teal-600" /> {p.name} ({p.plate})
                      </span>
                      <span className="text-[11px] text-slate-400">{p.region} • AQI {p.indicators?.air_quality_aqi ?? 50}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Quick Province Dropdown */}
          <div className="relative" ref={provRef}>
            <button
              type="button"
              onClick={() => setIsProvinceOpen(!isProvinceOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60 rounded-xl hover:bg-teal-100 transition whitespace-nowrap shadow-xs"
            >
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              <span>{selectedProvince.name}</span>
              <span className="text-[10px] px-1 py-0.2 bg-teal-200/60 dark:bg-teal-800/80 rounded font-mono">
                {selectedProvince.plate}
              </span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>

            {isProvinceOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 p-2 bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 max-h-80 overflow-y-auto">
                <div className="px-2 py-1 text-xs font-bold text-slate-700 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800 mb-1">
                  {t('filterProvince')} ({t('mapProvincesCount')})
                </div>
                {allProvincesList.map((prov) => (
                  <button
                    type="button"
                    key={prov.id}
                    onClick={() => {
                      setSelectedCountry('TR');
                      setSelectedProvinceId(prov.id);
                      setSelectedDistrictId(null);
                      setIsProvinceOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition ${
                      selectedProvinceId === prov.id
                        ? 'bg-teal-600 text-white font-medium'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="w-5 text-[10px] font-mono opacity-70">{prov.plate}</span>
                      {prov.name}
                    </span>
                    <span className="text-[10.5px] opacity-80">{prov.indicators?.avg_temp ?? 20}°C</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Actions, Language, Theme, Role, User */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Notification Preferences Drawer (truthful — no fabricated live push alerts) */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title={t('settingsSecNotifications')}
              aria-label={t('settingsSecNotifications')}
            >
              <Bell className="w-4 h-4" />
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 p-3.5 bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-teal-500" /> {t('settingsSecNotifications')}
                  </span>
                  <span className="text-[10px] font-mono text-amber-600 dark:text-amber-300 font-semibold">
                    {t('demoBadgeShort')}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t('settingsNotifDisclaimer')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsNotificationsOpen(false);
                    setActiveTab('settings');
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition"
                >
                  {t('navSettings')} → {t('settingsSecNotifications')}
                </button>
              </div>
            )}
          </div>

          {/* Role Preview Switcher */}
          <div className="relative" ref={roleRef}>
            <button
              type="button"
              onClick={() => setIsRoleOpen(!isRoleOpen)}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title={t('selectRolePreview')}
            >
              <Shield className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span className="capitalize">{t(`role${role.charAt(0).toUpperCase() + role.slice(1)}`)}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>

            {isRoleOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 p-2.5 bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50">
                <div className="px-2 py-1 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {t('selectRolePreview')}
                </div>
                {roles.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    onClick={() => {
                      setRole(r.id);
                      setIsRoleOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between transition my-1 ${
                      role === r.id
                        ? 'bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800/80 text-teal-900 dark:text-teal-200 font-bold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{r.icon}</span>
                      <span>{r.label}</span>
                    </span>
                    {role === r.id && <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />}
                  </button>
                ))}
                <p className="px-2 pt-1.5 mt-1 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 leading-snug">
                  {t('headerRoleNote')}
                </p>
              </div>
            )}
          </div>

          {/* Language Selector */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="p-2 min-w-[38px] min-h-[38px] rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center gap-1"
              title={t('selectLanguage')}
              aria-label={t('selectLanguage')}
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs uppercase font-mono font-bold">{language}</span>
            </button>

            {isLangOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 p-2 bg-white dark:bg-[#17263D] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50">
                <div className="px-2 py-1 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  {t('selectLanguage')}
                </div>
                {languages.map((lng) => (
                  <button
                    type="button"
                    key={lng.code}
                    onClick={() => {
                      setLanguage(lng.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between transition ${
                      language === lng.code
                        ? 'bg-teal-600 text-white font-bold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{lng.flag} {lng.label}</span>
                    <span className="font-mono text-[10px] uppercase opacity-75">{lng.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme switch */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title={t('toggleTheme')}
            aria-label={t('toggleTheme')}
          >
            {isDarkActive ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Profile Shortcut */}
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className="flex items-center gap-2 pl-1.5 pr-1.5 sm:pr-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 hover:ring-2 hover:ring-teal-500/20 transition group"
            title={t('navProfile')}
            aria-label={t('navProfile')}
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-teal-600 to-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              {userInitials}
            </div>
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200 hidden lg:inline group-hover:text-teal-600 dark:group-hover:text-teal-400">
              {userProfile.fullName.split(' ')[0]}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
