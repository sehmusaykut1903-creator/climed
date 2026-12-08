import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { ClimedLogo } from '../common/ClimedLogo';
import { AppLanguage, UserRole } from '../../types';
import { ALL_INDICATORS } from '../../data/indicatorsMetadata';
import { ALL_INTERNATIONAL_ADMIN_UNITS } from '../../data/internationalDataset';
import { getLocalizedIndicatorName, getLocalizedRegionName } from '../../utils/i18nHelpers';
import {
  Settings,
  User,
  Globe,
  Sun,
  Moon,
  Cpu,
  Bell,
  MapPin,
  Database,
  Sliders,
  Accessibility,
  Info,
  HardDrive,
  Shield,
  CheckCircle2,
  Download,
  RefreshCw,
  Trash2,
  ExternalLink,
  Smartphone
} from 'lucide-react';

type SettingsSectionId =
  | 'account'
  | 'language'
  | 'appearance'
  | 'notifications'
  | 'location'
  | 'sources'
  | 'research'
  | 'accessibility'
  | 'about'
  | 'management';

interface DataSourceEntry {
  name: string;
  group: 'Türkiye' | 'United Kingdom' | 'International';
  category: string;
  statusKey: 'sourceStatusCurated' | 'sourceStatusDemo' | 'sourceStatusReferenceOnly';
  coverage: string;
  temporal: string;
  url: string;
}

const DATA_SOURCES_REGISTRY: DataSourceEntry[] = [
  // Türkiye
  { name: 'MGM (Turkish State Meteorological Service)', group: 'Türkiye', category: 'Climate / Meteorology', statusKey: 'sourceStatusCurated', coverage: 'National 2025 benchmark (No live API)', temporal: '2025 Curated', url: 'https://www.mgm.gov.tr' },
  { name: 'TÜİK (Turkish Statistical Institute)', group: 'Türkiye', category: 'Demographics & Causes of Death', statusKey: 'sourceStatusCurated', coverage: 'National & 81-province taxonomy', temporal: '2024–2025 Curated', url: 'https://www.tuik.gov.tr' },
  { name: 'Ministry of Health (T.C. Sağlık Bakanlığı)', group: 'Türkiye', category: 'Public Health & Chronic Disease', statusKey: 'sourceStatusReferenceOnly', coverage: 'National health guidance reference', temporal: 'External Reference', url: 'https://www.saglik.gov.tr' },
  { name: 'UHKİA / ÇŞİDB (National Air Quality Network)', group: 'Türkiye', category: 'Air Quality (PM2.5, PM10, NO2, SO2, O3)', statusKey: 'sourceStatusDemo', coverage: 'Prototype uses synthetic 81-province model', temporal: 'Synthetic / Demo Model', url: 'https://www.havaizleme.gov.tr' },
  { name: 'DSİ (State Hydraulic Works)', group: 'Türkiye', category: 'Water Resources & Hydrology', statusKey: 'sourceStatusReferenceOnly', coverage: 'Basin/water reference (No live API)', temporal: 'External Reference', url: 'https://www.dsi.gov.tr' },

  // United Kingdom
  { name: 'ONS (Office for National Statistics)', group: 'United Kingdom', category: 'Demographics, Geography & ASMR', statusKey: 'sourceStatusCurated', coverage: '9 ENG Regions, 32 SCT, 22 WLS, 11 NIR', temporal: '2024–2025 Curated', url: 'https://www.ons.gov.uk' },
  { name: 'OHID Fingertips (Public Health Profiles)', group: 'United Kingdom', category: 'Public Health Indicators', statusKey: 'sourceStatusCurated', coverage: 'National England benchmark profiles', temporal: '2025–2026 Curated', url: 'https://fingertips.phe.org.uk' },
  { name: 'UK Met Office', group: 'United Kingdom', category: 'Climate & State of the UK Climate', statusKey: 'sourceStatusCurated', coverage: 'UK national climate benchmark', temporal: '2025 Curated', url: 'https://www.metoffice.gov.uk' },
  { name: 'DEFRA / UK-AIR (AURN)', group: 'United Kingdom', category: 'Ambient Air Quality Monitoring', statusKey: 'sourceStatusDemo', coverage: '9 representative UK markers (Synthetic)', temporal: 'Synthetic / Demo Model', url: 'https://uk-air.defra.gov.uk' },
  { name: 'UKHSA (UK Health Security Agency)', group: 'United Kingdom', category: 'Health Protection & Adverse Weather', statusKey: 'sourceStatusReferenceOnly', coverage: 'National public health framework', temporal: 'External Reference', url: 'https://www.gov.uk/government/organisations/uk-health-security-agency' },
  { name: 'Environment Agency (England)', group: 'United Kingdom', category: 'Water & Environmental Regulation', statusKey: 'sourceStatusReferenceOnly', coverage: 'England environmental guidance', temporal: 'External Reference', url: 'https://www.gov.uk/government/organisations/environment-agency' },
  { name: 'SEPA (Scottish Environment Protection Agency)', group: 'United Kingdom', category: 'Scotland Environmental Quality', statusKey: 'sourceStatusReferenceOnly', coverage: 'Scotland environmental guidance', temporal: 'External Reference', url: 'https://www.sepa.org.uk' },
  { name: 'Natural Resources Wales (NRW)', group: 'United Kingdom', category: 'Wales Environmental Quality', statusKey: 'sourceStatusReferenceOnly', coverage: 'Wales environmental guidance', temporal: 'External Reference', url: 'https://naturalresources.wales' },

  // International & Academic
  { name: 'WHO (World Health Organization)', group: 'International', category: 'AQG 2021 & Drinking Water Guidelines', statusKey: 'sourceStatusCurated', coverage: 'Global guideline thresholds', temporal: '2021–2025 Curated', url: 'https://www.who.int' },
  { name: 'WHO Regional Office for Europe', group: 'International', category: 'European Environmental Health', statusKey: 'sourceStatusReferenceOnly', coverage: 'TR & UK European region guidance', temporal: 'External Reference', url: 'https://www.who.int/europe' },
  { name: 'FAO (Food and Agriculture Organization)', group: 'International', category: 'Nutrition & Food Systems', statusKey: 'sourceStatusReferenceOnly', coverage: 'International nutrition context', temporal: 'External Reference', url: 'https://www.fao.org' },
  { name: 'EFSA (European Food Safety Authority)', group: 'International', category: 'Toxicology & Dietary Exposure', statusKey: 'sourceStatusCurated', coverage: 'Contaminant TWI/BMDL references', temporal: 'Curated Reference', url: 'https://www.efsa.europa.eu' },
  { name: 'PubMed / MEDLINE (NCBI)', group: 'International', category: 'Verified Peer-Reviewed Literature', statusKey: 'sourceStatusCurated', coverage: 'Verified PMIDs in Scientific Evidence', temporal: 'Verified 2026', url: 'https://pubmed.ncbi.nlm.nih.gov' },
  { name: 'Europe PMC', group: 'International', category: 'Open Access Biomedical Literature', statusKey: 'sourceStatusCurated', coverage: 'Verified PMCIDs where available', temporal: 'Verified 2026', url: 'https://europepmc.org' },
  { name: 'Crossref', group: 'International', category: 'DOI Metadata Verification', statusKey: 'sourceStatusCurated', coverage: 'Verified DOIs for indexed articles', temporal: 'Verified 2026', url: 'https://www.crossref.org' }
];

const REGIONS_LIST = [
  'All',
  'Marmara',
  'Ege',
  'Akdeniz',
  'İç Anadolu',
  'Karadeniz',
  'Doğu Anadolu',
  'Güneydoğu Anadolu'
];

export const SettingsPage: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    setTheme,
    fontScale,
    setFontScale,
    reducedMotion,
    setReducedMotion,
    highContrast,
    setHighContrast,
    role,
    setRole,
    userProfile,
    updateUserProfile,
    notificationPrefs,
    updateNotificationPrefs,
    locationAccessEnabled,
    setLocationAccessEnabled,
    selectedCountry,
    setSelectedCountry,
    selectedRegion,
    setSelectedRegion,
    allProvincesList,
    selectedProvinceId,
    setSelectedProvinceId,
    selectedProvince,
    selectedDistrictId,
    setSelectedDistrictId,
    selectedUkAuthorityId,
    setSelectedUkAuthorityId,
    selectedIndicatorId,
    setSelectedIndicatorId,
    selectedTimeRange,
    setSelectedTimeRange,
    diseaseFocus,
    setDiseaseFocus,
    comparisonMode,
    setComparisonMode,
    resetSyntheticData,
    t
  } = useApp();

  const [activeSection, setActiveSection] = useState<SettingsSectionId>('account');
  const [profileSaved, setProfileSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const [refreshNotice, setRefreshNotice] = useState<string | null>(null);
  const [geoPermState, setGeoPermState] = useState<string>('unknown');
  const [sourceFilter, setSourceFilter] = useState<'ALL' | 'Türkiye' | 'United Kingdom' | 'International'>('ALL');

  const [draftName, setDraftName] = useState(userProfile.fullName);
  const [draftAge, setDraftAge] = useState(userProfile.ageGroup);
  const [draftSex, setDraftSex] = useState(userProfile.biologicalSex);

  useEffect(() => {
    setDraftName(userProfile.fullName);
    setDraftAge(userProfile.ageGroup);
    setDraftSex(userProfile.biologicalSex);
  }, [userProfile]);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && 'permissions' in navigator && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'geolocation' as PermissionName })
        .then((status) => {
          setGeoPermState(status.state);
          status.onchange = () => setGeoPermState(status.state);
        })
        .catch(() => setGeoPermState('prompt'));
    } else {
      setGeoPermState('unsupported');
    }
  }, []);

  const storageBytes = useMemo(() => {
    if (typeof window === 'undefined') return 0;
    try {
      let total = 0;
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith('climed_')) {
          const val = window.localStorage.getItem(key) || '';
          total += (key.length + val.length) * 2;
        }
      }
      return total;
    } catch {
      return 0;
    }
  }, [userProfile, language, theme, fontScale, reducedMotion, highContrast, notificationPrefs, resetNotice, refreshNotice]);

  const sections: { id: SettingsSectionId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'account', label: t('settingsSecAccount'), icon: User },
    { id: 'language', label: t('settingsSecLanguage'), icon: Globe },
    { id: 'appearance', label: t('settingsSecAppearance'), icon: Sun },
    { id: 'notifications', label: t('settingsSecNotifications'), icon: Bell },
    { id: 'location', label: t('settingsSecLocationPrivacy'), icon: MapPin },
    { id: 'sources', label: t('settingsSecDataSources'), icon: Database },
    { id: 'research', label: t('settingsSecResearch'), icon: Sliders },
    { id: 'accessibility', label: t('settingsSecAccessibility'), icon: Accessibility },
    { id: 'about', label: t('settingsSecAbout'), icon: Info },
    { id: 'management', label: t('settingsSecManagement'), icon: HardDrive }
  ];

  const languages: { code: AppLanguage; label: string; flag: string }[] = [
    { code: 'tr', label: 'Türkçe (TR)', flag: '🇹🇷' },
    { code: 'en', label: 'English (EN)', flag: '🇬🇧' },
    { code: 'fr', label: 'Français (FR)', flag: '🇫🇷' },
    { code: 'es', label: 'Español (ES)', flag: '🇪🇸' },
    { code: 'de', label: 'Deutsch (DE)', flag: '🇩🇪' }
  ];

  const roles: { id: UserRole; label: string }[] = [
    { id: 'visitor', label: t('roleVisitor') },
    { id: 'user', label: t('roleUser') },
    { id: 'researcher', label: t('roleResearcher') },
    { id: 'admin', label: t('roleAdmin') }
  ];

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      fullName: draftName.trim() || userProfile.fullName,
      ageGroup: draftAge,
      biologicalSex: draftSex
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handleExportLocalData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: 'CLIMED',
      preferences: {
        language,
        theme,
        fontScale,
        reducedMotion,
        highContrast,
        role,
        locationAccessEnabled,
        notificationPrefs,
        selectedCountry,
        selectedRegion,
        selectedProvinceId,
        selectedDistrictId,
        selectedUkAuthorityId,
        selectedIndicatorId,
        selectedTimeRange,
        diseaseFocus,
        comparisonMode
      },
      demoHealthProfile: userProfile
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CLIMED_Local_Preferences_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const filteredSources =
    sourceFilter === 'ALL'
      ? DATA_SOURCES_REGISTRY
      : DATA_SOURCES_REGISTRY.filter((s) => s.group === sourceFilter);

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      <DemoBadge variant="banner" />

      {/* Page Title */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-teal-600 shrink-0" />
            <span>{t('settingsTitle')}</span>
          </h1>
          <DemoBadge variant="compact" />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t('settingsSubtitle')}</p>
      </div>

      {/* Responsive Layout: Horizontal Scroll Pills on Mobile, Sidebar Tabs on Desktop */}
      <div className="flex flex-col lg:flex-row gap-5">
        <nav
          aria-label={t('settingsTitle')}
          className="lg:w-60 shrink-0 flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1 lg:mx-0 lg:px-0"
        >
          {sections.map((sec) => {
            const Icon = sec.icon;
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`min-h-[42px] px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 whitespace-nowrap transition cursor-pointer shrink-0 ${
                  active
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-white dark:bg-[#17263D] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-teal-500/50'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Section Content Card */}
        <div className="flex-1 min-w-0 bg-white dark:bg-[#17263D] p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
          {/* A. Account & User Profile */}
          {activeSection === 'account' && (
            <div className="space-y-5">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <User className="w-5 h-5 text-teal-600" />
                  {t('settingsSecAccount')}
                </h2>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                {t('settingsAuthNotice')}
              </div>

              <form onSubmit={handleSaveAccount} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('settingsProfileName')}</span>
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('settingsProfileAge')}</span>
                  <select
                    value={draftAge}
                    onChange={(e) => setDraftAge(e.target.value as typeof draftAge)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="18-29">18–29</option>
                    <option value="30-44">30–44</option>
                    <option value="45-64">45–64</option>
                    <option value="65+">65+</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('settingsProfileSex')}</span>
                  <select
                    value={draftSex}
                    onChange={(e) => setDraftSex(e.target.value as typeof draftSex)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="Kadın">Kadın / Female</option>
                    <option value="Erkek">Erkek / Male</option>
                    <option value="Belirtmek İstemiyorum">Prefer not to say</option>
                  </select>
                </label>

                <div className="sm:col-span-3 flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition cursor-pointer"
                  >
                    {t('saveChanges')}
                  </button>
                  {profileSaved && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      {t('savedSuccess')}
                    </span>
                  )}
                </div>
              </form>

              {/* UI Role Preview */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-teal-600" />
                    {t('settingsRoleTitle')}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t('settingsRoleDesc')}</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {roles.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        role === r.id
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  <strong>{t('settingsSessionInfo')}:</strong> Local browser storage (localStorage) • Active UI role: <span className="font-mono uppercase">{role}</span>
                </div>
              </div>
            </div>
          )}

          {/* B. Language (5 Languages) */}
          {activeSection === 'language' && (
            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-teal-600" />
                  {t('settingsLangTitle')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t('settingsLangDesc')}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {languages.map((lng) => (
                  <button
                    key={lng.code}
                    type="button"
                    onClick={() => setLanguage(lng.code)}
                    className={`min-h-[50px] px-4 py-3 rounded-2xl text-xs flex items-center justify-between border transition cursor-pointer ${
                      language === lng.code
                        ? 'bg-teal-600 text-white border-teal-600 font-bold shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-400'
                    }`}
                  >
                    <span className="text-sm">{lng.flag} {lng.label}</span>
                    <span className="font-mono uppercase text-[11px] opacity-85">{lng.code}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* C. Appearance */}
          {activeSection === 'appearance' && (
            <div className="space-y-5">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Sun className="w-5 h-5 text-teal-600" />
                  {t('settingsThemeCacheTitle')}
                </h2>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">{t('themeTitle')}</span>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'light' as const, label: t('themeLight'), icon: Sun },
                    { id: 'dark' as const, label: t('themeDark'), icon: Moon },
                    { id: 'system' as const, label: t('themeSystem'), icon: Cpu }
                  ].map((th) => {
                    const Icon = th.icon;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => setTheme(th.id)}
                        className={`min-h-[72px] p-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition cursor-pointer ${
                          theme === th.id
                            ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                            : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{th.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">{t('settingsFontSizeLabel')}</span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'normal' as const, label: t('settingsFontNormal') },
                      { id: 'large' as const, label: t('settingsFontLarge') },
                      { id: 'xlarge' as const, label: t('settingsFontXLarge') }
                    ]
                  ).map((fs) => (
                    <button
                      key={fs.id}
                      type="button"
                      onClick={() => setFontScale(fs.id)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                        fontScale === fs.id
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {fs.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 cursor-pointer">
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">{t('settingsReducedMotion')}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{t('settingsReducedMotionDesc')}</span>
                </div>
                <input
                  type="checkbox"
                  checked={reducedMotion}
                  onChange={(e) => setReducedMotion(e.target.checked)}
                  className="w-5 h-5 rounded text-teal-600"
                />
              </label>
            </div>
          )}

          {/* D. Notifications */}
          {activeSection === 'notifications' && (
            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Bell className="w-5 h-5 text-teal-600" />
                  {t('settingsSecNotifications')}
                </h2>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                {t('settingsNotifDisclaimer')}
              </div>

              <div className="space-y-2.5">
                {(
                  [
                    { key: 'airQualityAlerts' as const, label: t('settingsNotifAir') },
                    { key: 'extremeHeatAlerts' as const, label: t('settingsNotifHeat') },
                    { key: 'extremeColdAlerts' as const, label: t('settingsNotifCold') },
                    { key: 'environmentalExposureAlerts' as const, label: t('settingsNotifExposure') },
                    { key: 'dataUpdateNotifications' as const, label: t('settingsNotifDataUpdate') },
                    { key: 'researchPlatformNotifications' as const, label: t('settingsNotifResearch') }
                  ]
                ).map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 cursor-pointer"
                  >
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={notificationPrefs[item.key]}
                      onChange={(e) => updateNotificationPrefs({ [item.key]: e.target.checked })}
                      className="w-5 h-5 rounded text-teal-600"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* E. Location & Privacy */}
          {activeSection === 'location' && (
            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-teal-600" />
                  {t('settingsSecLocationPrivacy')}
                </h2>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-200">{t('settingsLocationStatus')}</span>
                <span className="px-2.5 py-1 rounded-full font-mono uppercase text-[11px] font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-teal-700 dark:text-teal-300">
                  {geoPermState}
                </span>
              </div>

              <label className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 cursor-pointer">
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">{t('settingsLocationToggle')}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{t('settingsLocationExplain')}</span>
                </div>
                <input
                  type="checkbox"
                  checked={locationAccessEnabled}
                  onChange={(e) => setLocationAccessEnabled(e.target.checked)}
                  className="w-5 h-5 rounded text-teal-600"
                />
              </label>

              {/* Manual default location */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 space-y-3 text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200 block">{t('settingsManualLocation')}</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={selectedCountry.startsWith('GB') ? 'GB' : 'TR'}
                    onChange={(e) => setSelectedCountry(e.target.value as 'TR' | 'GB')}
                    className="min-h-[40px] px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold"
                  >
                    <option value="TR">Türkiye</option>
                    <option value="GB">United Kingdom</option>
                  </select>

                  {selectedCountry === 'TR' ? (
                    <select
                      value={selectedProvinceId}
                      onChange={(e) => {
                        setSelectedProvinceId(Number(e.target.value));
                        setSelectedDistrictId(null);
                      }}
                      className="min-h-[40px] px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold"
                    >
                      {allProvincesList.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.plate} — {p.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <select
                      value={selectedUkAuthorityId || ''}
                      onChange={(e) => setSelectedUkAuthorityId(e.target.value || null)}
                      className="min-h-[40px] px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold"
                    >
                      {ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode.startsWith('GB')).map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name} ({u.countryName})
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 space-y-2 text-xs">
                <h3 className="font-bold text-slate-900 dark:text-white">{t('settingsPrivacyTitle')}</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{t('settingsPrivacyDesc')}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleExportLocalData}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t('exportData')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* F. Data Sources & Update Status Transparency */}
          {activeSection === 'sources' && (
            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Database className="w-5 h-5 text-teal-600" />
                  {t('settingsSourcesTitle')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t('settingsSourcesDesc')}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'Türkiye', 'United Kingdom', 'International'] as const).map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setSourceFilter(grp)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      sourceFilter === grp
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {grp} ({grp === 'ALL' ? DATA_SOURCES_REGISTRY.length : DATA_SOURCES_REGISTRY.filter((s) => s.group === grp).length})
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs min-w-[680px]">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300">
                      <th className="py-2.5 px-3 font-bold">{t('sourceColName')}</th>
                      <th className="py-2.5 px-3 font-bold">{t('sourceColCategory')}</th>
                      <th className="py-2.5 px-3 font-bold">{t('sourceColStatus')}</th>
                      <th className="py-2.5 px-3 font-bold">{t('sourceColCoverage')}</th>
                      <th className="py-2.5 px-3 font-bold">{t('sourceColTemporal')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[11.5px]">
                    {filteredSources.map((src) => (
                      <tr key={src.name} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-teal-600 dark:hover:text-teal-400"
                          >
                            <span>{src.name}</span>
                            <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                          </a>
                          <span className="block text-[10px] font-normal text-slate-400">{src.group}</span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{src.category}</td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${
                              src.statusKey === 'sourceStatusCurated'
                                ? 'bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300'
                                : src.statusKey === 'sourceStatusDemo'
                                  ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300'
                                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {t(src.statusKey)}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{src.coverage}</td>
                        <td className="py-2.5 px-3 font-mono text-[10.5px] text-slate-500 dark:text-slate-400">{src.temporal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* G. Research Preferences */}
          {activeSection === 'research' && (
            <div className="space-y-4 text-xs">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-teal-600" />
                  {t('settingsSecResearch')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t('settingsResearchDesc')}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="space-y-1">
                  <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('country')}</span>
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value as typeof selectedCountry)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="TR">Türkiye (81)</option>
                    <option value="GB">United Kingdom (All)</option>
                    <option value="GB-ENG">England</option>
                    <option value="GB-SCT">Scotland</option>
                    <option value="GB-WLS">Wales</option>
                    <option value="GB-NIR">Northern Ireland</option>
                  </select>
                </label>

                {selectedCountry === 'TR' ? (
                  <>
                    <label className="space-y-1">
                      <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('region')}</span>
                      <select
                        value={selectedRegion}
                        onChange={(e) => setSelectedRegion(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                      >
                        {REGIONS_LIST.map((r) => (
                          <option key={r} value={r}>
                            {r === 'All' ? t('allRegions') : getLocalizedRegionName(r, language)}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="space-y-1">
                      <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('province')}</span>
                      <select
                        value={selectedProvinceId}
                        onChange={(e) => {
                          setSelectedProvinceId(Number(e.target.value));
                          setSelectedDistrictId(null);
                        }}
                        className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                      >
                        {allProvincesList.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.plate} — {p.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="space-y-1">
                      <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('district')}</span>
                      <select
                        value={selectedDistrictId || ''}
                        onChange={(e) => setSelectedDistrictId(e.target.value || null)}
                        className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                      >
                        <option value="">{t('allDistricts')}</option>
                        {selectedProvince.districts.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </>
                ) : (
                  <label className="space-y-1">
                    <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('ukAuthorityLabel')}</span>
                    <select
                      value={selectedUkAuthorityId || ''}
                      onChange={(e) => setSelectedUkAuthorityId(e.target.value || null)}
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                    >
                      {ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode.startsWith('GB')).map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name} ({u.countryName})
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <label className="space-y-1">
                  <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('indicator')}</span>
                  <select
                    value={selectedIndicatorId}
                    onChange={(e) => setSelectedIndicatorId(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    {ALL_INDICATORS.map((ind) => (
                      <option key={ind.id} value={ind.id}>
                        {getLocalizedIndicatorName(ind.id, language, ind.name)} ({ind.unit})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('settingsDiseaseFocus')}</span>
                  <select
                    value={diseaseFocus}
                    onChange={(e) => setDiseaseFocus(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="all">All Chronic Domains</option>
                    <option value="cardiovascular">Cardiovascular</option>
                    <option value="respiratory">Respiratory / Asthma / COPD</option>
                    <option value="metabolic">Metabolic / Type 2 Diabetes</option>
                    <option value="renal">Chronic Kidney Disease</option>
                    <option value="neurological">Neurological</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('timeRange')}</span>
                  <select
                    value={selectedTimeRange}
                    onChange={(e) => setSelectedTimeRange(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="2020-2025">2020–2025</option>
                    <option value="2025-2026">2025–2026</option>
                    <option value="2015-2025">2015–2025</option>
                    <option value="2025">2025</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-bold text-slate-600 dark:text-slate-300 block">{t('settingsComparisonMode')}</span>
                  <select
                    value={comparisonMode}
                    onChange={(e) => setComparisonMode(e.target.value as 'tr_only' | 'tr_uk')}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="tr_uk">{t('settingsCompareTrUk')}</option>
                    <option value="tr_only">{t('settingsCompareTrOnly')}</option>
                  </select>
                </label>
              </div>
            </div>
          )}

          {/* H. Accessibility */}
          {activeSection === 'accessibility' && (
            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Accessibility className="w-5 h-5 text-teal-600" />
                  {t('settingsSecAccessibility')}
                </h2>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">{t('settingsFontSizeLabel')}</span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'normal' as const, label: t('settingsFontNormal') },
                      { id: 'large' as const, label: t('settingsFontLarge') },
                      { id: 'xlarge' as const, label: t('settingsFontXLarge') }
                    ]
                  ).map((fs) => (
                    <button
                      key={fs.id}
                      type="button"
                      onClick={() => setFontScale(fs.id)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                        fontScale === fs.id
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {fs.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 cursor-pointer">
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">{t('settingsHighContrast')}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{t('settingsHighContrastDesc')}</span>
                </div>
                <input
                  type="checkbox"
                  checked={highContrast}
                  onChange={(e) => setHighContrast(e.target.checked)}
                  className="w-5 h-5 rounded text-teal-600"
                />
              </label>

              <label className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 cursor-pointer">
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">{t('settingsReducedMotion')}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{t('settingsReducedMotionDesc')}</span>
                </div>
                <input
                  type="checkbox"
                  checked={reducedMotion}
                  onChange={(e) => setReducedMotion(e.target.checked)}
                  className="w-5 h-5 rounded text-teal-600"
                />
              </label>

              <div className="p-3.5 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/60 text-xs text-teal-900 dark:text-teal-200 leading-relaxed">
                {t('settingsKeyboardHint')}
              </div>
            </div>
          )}

          {/* I. About CLIMED */}
          {activeSection === 'about' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <ClimedLogo size="lg" />
                <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-cyan-300 border border-teal-200 dark:border-cyan-800/60">
                  {t('settingsIdentityBadge')}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                  <div>
                    <span className="text-slate-400 block text-[10.5px]">{t('supervisorLabel')}</span>
                    <strong className="text-teal-600 dark:text-teal-400 text-sm">Prof. Dr. Vugar Ali TÜRKSOY</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10.5px]">{t('researchTeamLabel')}</span>
                    <strong className="text-slate-800 dark:text-slate-200">Şehmus AYKUT, Fatma Nur AYKUT</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10.5px]">Platform</span>
                    <strong className="text-slate-800 dark:text-slate-200">{t('appFullName')}</strong>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                  <div className="font-bold text-slate-900 dark:text-white">{t('limitations')}</div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{t('demoBannerText')}</p>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{t('scientificCallout')}</p>
                </div>
              </div>
            </div>
          )}

          {/* J. Data & Application Management */}
          {activeSection === 'management' && (
            <div className="space-y-4 text-xs">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <HardDrive className="w-5 h-5 text-teal-600" />
                  {t('settingsSecManagement')}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700">
                  <span className="text-slate-400 block text-[10.5px]">{t('settingsStorageUsage')}</span>
                  <strong className="text-base font-black font-mono text-slate-900 dark:text-white">
                    {(storageBytes / 1024).toFixed(2)} KB
                  </strong>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700">
                  <span className="text-slate-400 block text-[10.5px]">{t('settingsAppVersion')}</span>
                  <strong className="text-base font-black font-mono text-teal-600 dark:text-teal-400">
                    CLIMED v2.1 (PWA-Ready)
                  </strong>
                </div>
              </div>

              {/* iPhone / PWA Install Guide */}
              <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/60 flex items-start gap-3">
                <Smartphone className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{t('settingsInstallGuideTitle')}</h3>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {t('settingsInstallGuideDesc')}
                  </p>
                </div>
              </div>

              {/* Actions: Export JSON + Refresh + Clear Local Data with confirmation */}
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleExportLocalData}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{t('exportData')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRefreshNotice(t('settingsRefreshDone'));
                    setTimeout(() => setRefreshNotice(null), 3000);
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{t('settingsRefreshBtn')}</span>
                </button>
              </div>

              {refreshNotice && (
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{refreshNotice}</span>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/60 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{t('settingsResetTitle')}</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{t('settingsResetDesc')}</span>
                  </div>
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t('resetData')}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          resetSyntheticData();
                          setConfirmReset(false);
                          setResetNotice(t('settingsResetSuccess'));
                          setTimeout(() => setResetNotice(null), 3500);
                        }}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
                      >
                        {t('settingsResetConfirm')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold cursor-pointer"
                      >
                        {t('cancel')}
                      </button>
                    </div>
                  )}
                </div>

                {resetNotice && (
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{resetNotice}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
