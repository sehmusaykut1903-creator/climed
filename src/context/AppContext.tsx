import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AppLanguage,
  AppTheme,
  UserRole,
  UserHealthProfile,
  MedicationRecord,
  ProvinceData,
  IndicatorCategory,
  IndicatorMeta,
  CountryCode,
  MapTileMode
} from '../types';
import { allProvinces } from '../data/provincesData';
import { translations } from '../data/translations';
import { getIndicatorMeta } from '../data/indicatorsMetadata';

export type FontScaleOption = 'normal' | 'large' | 'xlarge';
export type ComparisonModeOption = 'tr_only' | 'tr_uk';

export interface ExtendedNotificationPreferences {
  airQualityAlerts: boolean;
  extremeHeatAlerts: boolean;
  extremeColdAlerts: boolean;
  environmentalExposureAlerts: boolean;
  dataUpdateNotifications: boolean;
  researchPlatformNotifications: boolean;
}

const DEFAULT_NOTIFICATIONS: ExtendedNotificationPreferences = {
  airQualityAlerts: true,
  extremeHeatAlerts: true,
  extremeColdAlerts: false,
  environmentalExposureAlerts: true,
  dataUpdateNotifications: false,
  researchPlatformNotifications: true
};

const DEFAULT_PROFILE: UserHealthProfile = {
  id: 'usr-synthetic-01',
  fullName: 'Ahmet Yılmaz (Gösterim Profili)',
  ageGroup: '55-64',
  province: 'Ankara',
  district: 'Çankaya',
  biologicalSex: 'Erkek',
  conditions: ['Hipertansiyon', 'Hafif Astım'],
  allergies: ['Polen', 'Penisilin (Hafif Döküntü)'],
  medications: [
    {
      id: 'm1',
      name: 'Delix Protect 5 mg',
      genericName: 'Ramipril',
      drugClass: 'ACE İnhibitörü',
      dosage: '5 mg',
      frequency: 'Günde 1 kez (Sabah)',
      startDate: '2023-04-12',
      notes: 'Sıcak havalarda tansiyon 110/70 mmHg altına düşerse hekim kontrolü'
    },
    {
      id: 'm2',
      name: 'Ventolin İnhaler',
      genericName: 'Salbutamol Sülfat',
      drugClass: 'Kısa Etkili Beta-2 Agonist',
      dosage: '100 mcg / puf',
      frequency: 'İhtiyaç halinde (S.O.S)',
      startDate: '2022-09-10',
      notes: 'Hava kirliliği ve polen yoğun günlerde açık havaya çıkarken yanında bulundur'
    }
  ],
  lifestyle: {
    smokingStatus: 'Eski İçici',
    physicalActivity: 'Orta',
    outdoorExposureHours: 2.5,
    dietType: 'Akdeniz Tipi'
  },
  notificationPreferences: {
    airQualityAlerts: true,
    heatwaveAlerts: true,
    pollenAlerts: true,
    scientificUpdates: false
  },
  lastExportDate: '2026-11-01'
};

interface AppContextType {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: (key: string) => string;

  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;

  // Accessibility & UI Preferences
  fontScale: FontScaleOption;
  setFontScale: (scale: FontScaleOption) => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;

  // Notifications & Privacy Preferences
  notificationPrefs: ExtendedNotificationPreferences;
  updateNotificationPrefs: (patch: Partial<ExtendedNotificationPreferences>) => void;
  locationAccessEnabled: boolean;
  setLocationAccessEnabled: (val: boolean) => void;

  // Research Preferences
  diseaseFocus: string;
  setDiseaseFocus: (disease: string) => void;
  comparisonMode: ComparisonModeOption;
  setComparisonMode: (mode: ComparisonModeOption) => void;

  role: UserRole;
  setRole: (role: UserRole) => void;

  activeTab: string;
  setActiveTab: (tab: string) => void;

  analysisSubTab: string;
  setAnalysisSubTab: (sub: string) => void;

  // International Geography States
  selectedCountry: CountryCode;
  setSelectedCountry: (code: CountryCode) => void;
  selectedUkAuthorityId: string | null;
  setSelectedUkAuthorityId: (id: string | null) => void;

  // Map-first Global Filter States
  selectedCategory: IndicatorCategory;
  setSelectedCategory: (cat: IndicatorCategory) => void;
  selectedIndicatorId: string;
  setSelectedIndicatorId: (id: string) => void;
  currentIndicatorMeta: IndicatorMeta;

  selectedRegion: string;
  setSelectedRegion: (region: string) => void;

  selectedTimeRange: string;
  setSelectedTimeRange: (range: string) => void;

  selectedProvinceId: number;
  setSelectedProvinceId: (id: number) => void;
  selectedProvince: ProvinceData;
  allProvincesList: ProvinceData[];

  selectedDistrictId: string | null;
  setSelectedDistrictId: (id: string | null) => void;

  mapTileMode: MapTileMode;
  setMapTileMode: (mode: MapTileMode) => void;

  chartType: 'line' | 'bar' | 'scatter';
  setChartType: (type: 'line' | 'bar' | 'scatter') => void;

  searchTerm: string;
  setSearchTerm: (term: string) => void;

  // Global Regional Report Generator Modal
  isRegionalReportOpen: boolean;
  openRegionalReport: () => void;
  closeRegionalReport: () => void;

  // Cross-App Scientific Knowledge & AI Interconnection
  activeKnowledgeTopicId: string | null;
  openKnowledgeTopic: (topicId: string) => void;
  closeKnowledgeTopic: () => void;
  focusedRegionProfileId: string | null;
  setFocusedRegionProfileId: (id: string | null) => void;
  openRegionProfile: (regionIdOrName: string) => void;
  pendingAiPrompt: string | null;
  setPendingAiPrompt: (prompt: string | null) => void;
  askAiTopic: (prompt: string) => void;

  // Profile Management
  userProfile: UserHealthProfile;
  updateUserProfile: (data: Partial<UserHealthProfile>) => void;
  addMedication: (med: Omit<MedicationRecord, 'id'>) => void;
  updateMedication: (id: string, med: Partial<MedicationRecord>) => void;
  deleteMedication: (id: string) => void;
  exportHealthProfileJson: () => void;
  resetSyntheticData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function readBool(key: string, fallback: boolean): boolean {
  try {
    const val = localStorage.getItem(key);
    if (val === 'true') return true;
    if (val === 'false') return false;
  } catch {
    // ignore storage errors
  }
  return fallback;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem('climed_lang') as AppLanguage;
    if (['tr', 'en', 'fr', 'es', 'de'].includes(saved)) {
      return saved;
    }
    return 'tr';
  });

  const [theme, setThemeState] = useState<AppTheme>(() => {
    const saved = localStorage.getItem('climed_theme') as AppTheme;
    return ['light', 'dark', 'system'].includes(saved) ? saved : 'system';
  });

  const [fontScale, setFontScale] = useState<FontScaleOption>(() => {
    const saved = localStorage.getItem('climed_font_scale') as FontScaleOption;
    return ['normal', 'large', 'xlarge'].includes(saved) ? saved : 'normal';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => readBool('climed_reduced_motion', false));
  const [highContrast, setHighContrast] = useState<boolean>(() => readBool('climed_high_contrast', false));
  const [locationAccessEnabled, setLocationAccessEnabled] = useState<boolean>(() =>
    readBool('climed_location_enabled', true)
  );

  const [notificationPrefs, setNotificationPrefs] = useState<ExtendedNotificationPreferences>(() => {
    try {
      const saved = localStorage.getItem('climed_notifications');
      if (saved) return { ...DEFAULT_NOTIFICATIONS, ...JSON.parse(saved) };
    } catch {
      // fallback
    }
    return DEFAULT_NOTIFICATIONS;
  });

  const [diseaseFocus, setDiseaseFocus] = useState<string>(() => {
    return localStorage.getItem('climed_disease_focus') || 'cardio_disease';
  });

  const [comparisonMode, setComparisonMode] = useState<ComparisonModeOption>(() => {
    const saved = localStorage.getItem('climed_comparison_mode') as ComparisonModeOption;
    return saved === 'tr_only' || saved === 'tr_uk' ? saved : 'tr_uk';
  });

  const [role, setRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem('climed_role') as UserRole) || 'user';
  });

  // 5 primary tabs: 'overview', 'map', 'analysis', 'profile', 'settings'
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [analysisSubTab, setAnalysisSubTab] = useState<string>('comparison');

  // International Country Selection (persisted)
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>(() => {
    const saved = localStorage.getItem('climed_country') as CountryCode;
    return ['TR', 'GB', 'GB-ENG', 'GB-SCT', 'GB-WLS', 'GB-NIR'].includes(saved) ? saved : 'TR';
  });
  const [selectedUkAuthorityId, setSelectedUkAuthorityId] = useState<string | null>(() => {
    return localStorage.getItem('climed_uk_authority') || 'GB-ENG-E09000033';
  });

  // Map-First & Dynamic Chart Synchronized Filters
  const [selectedCategory, setSelectedCategory] = useState<IndicatorCategory>('toxic');
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string>('pm25');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedTimeRange, setSelectedTimeRange] = useState<string>('30d');
  const [selectedProvinceId, setSelectedProvinceId] = useState<number>(() => {
    const saved = Number(localStorage.getItem('climed_province_id'));
    return saved >= 1 && saved <= 81 ? saved : 6; // Default Ankara
  });
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>('06-01');
  const [mapTileMode, setMapTileMode] = useState<MapTileMode>('street');
  const [chartType, setChartType] = useState<'line' | 'bar' | 'scatter'>('line');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Regional Report Modal
  const [isRegionalReportOpen, setIsRegionalReportOpen] = useState<boolean>(false);
  const openRegionalReport = () => setIsRegionalReportOpen(true);
  const closeRegionalReport = () => setIsRegionalReportOpen(false);

  // Cross-App Scientific Knowledge & AI Interconnection State
  const [activeKnowledgeTopicId, setActiveKnowledgeTopicId] = useState<string | null>(null);
  const [focusedRegionProfileId, setFocusedRegionProfileId] = useState<string | null>(null);
  const [pendingAiPrompt, setPendingAiPrompt] = useState<string | null>(null);

  const openKnowledgeTopic = (topicId: string) => setActiveKnowledgeTopicId(topicId);
  const closeKnowledgeTopic = () => setActiveKnowledgeTopicId(null);

  const openRegionProfile = (regionIdOrName: string) => {
    setActiveKnowledgeTopicId(null);
    setFocusedRegionProfileId(regionIdOrName);
    setActiveTab('analysis');
    setAnalysisSubTab('knowledge_base');
  };

  const askAiTopic = (prompt: string) => {
    setActiveKnowledgeTopicId(null);
    setPendingAiPrompt(prompt);
    setActiveTab('analysis');
    setAnalysisSubTab('ai');
  };

  const [userProfile, setUserProfile] = useState<UserHealthProfile>(() => {
    const saved = localStorage.getItem('climed_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  // Theme synchronization (including 'system')
  useEffect(() => {
    localStorage.setItem('climed_theme', theme);
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && mediaQuery.matches);
      document.documentElement.classList.toggle('dark', isDark);
    };

    applyTheme();

    const listener = () => {
      if (theme === 'system') applyTheme();
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, [theme]);

  // Accessibility classes synchronization
  useEffect(() => {
    localStorage.setItem('climed_font_scale', fontScale);
    document.documentElement.classList.remove('climed-font-large', 'climed-font-xlarge');
    if (fontScale === 'large') document.documentElement.classList.add('climed-font-large');
    if (fontScale === 'xlarge') document.documentElement.classList.add('climed-font-xlarge');
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem('climed_reduced_motion', String(reducedMotion));
    document.documentElement.classList.toggle('climed-reduced-motion', reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    localStorage.setItem('climed_high_contrast', String(highContrast));
    document.documentElement.classList.toggle('climed-high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem('climed_location_enabled', String(locationAccessEnabled));
  }, [locationAccessEnabled]);

  useEffect(() => {
    localStorage.setItem('climed_notifications', JSON.stringify(notificationPrefs));
  }, [notificationPrefs]);

  useEffect(() => {
    localStorage.setItem('climed_disease_focus', diseaseFocus);
  }, [diseaseFocus]);

  useEffect(() => {
    localStorage.setItem('climed_comparison_mode', comparisonMode);
  }, [comparisonMode]);

  useEffect(() => {
    localStorage.setItem('climed_country', selectedCountry);
  }, [selectedCountry]);

  useEffect(() => {
    if (selectedUkAuthorityId) {
      localStorage.setItem('climed_uk_authority', selectedUkAuthorityId);
    }
  }, [selectedUkAuthorityId]);

  useEffect(() => {
    localStorage.setItem('climed_province_id', String(selectedProvinceId));
  }, [selectedProvinceId]);

  const toggleTheme = () => {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    setThemeState(isCurrentlyDark ? 'light' : 'dark');
  };

  useEffect(() => {
    localStorage.setItem('climed_lang', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('climed_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('climed_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  const t = (key: string): string => {
    const langDict = translations[language] || translations.en;
    return langDict[key] || translations.en[key] || translations.tr[key] || key;
  };

  const updateNotificationPrefs = (patch: Partial<ExtendedNotificationPreferences>) => {
    setNotificationPrefs((prev) => ({ ...prev, ...patch }));
  };

  const selectedProvince =
    allProvinces.find((p) => p.id === selectedProvinceId) ||
    allProvinces.find((p) => p.id === 6) ||
    allProvinces[0];

  const currentIndicatorMeta = getIndicatorMeta(selectedIndicatorId);

  const updateUserProfile = (data: Partial<UserHealthProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...data }));
  };

  const addMedication = (med: Omit<MedicationRecord, 'id'>) => {
    const newMed: MedicationRecord = {
      ...med,
      id: 'med-' + Date.now()
    };
    setUserProfile((prev) => ({
      ...prev,
      medications: [newMed, ...prev.medications]
    }));
  };

  const updateMedication = (id: string, updated: Partial<MedicationRecord>) => {
    setUserProfile((prev) => ({
      ...prev,
      medications: prev.medications.map((m) => (m.id === id ? { ...m, ...updated } : m))
    }));
  };

  const deleteMedication = (id: string) => {
    setUserProfile((prev) => ({
      ...prev,
      medications: prev.medications.filter((m) => m.id !== id)
    }));
  };

  const exportHealthProfileJson = () => {
    const exportData = {
      platform: 'CLIMED Environmental Health Intelligence Prototype',
      exportDate: new Date().toISOString(),
      language,
      disclaimer: t('demoNotice'),
      profile: userProfile,
      preferences: {
        theme,
        fontScale,
        reducedMotion,
        highContrast,
        notificationPrefs,
        locationAccessEnabled,
        diseaseFocus,
        comparisonMode
      }
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CLIMED_Profile_${userProfile.fullName.replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    updateUserProfile({ lastExportDate: new Date().toISOString().split('T')[0] });
  };

  const resetSyntheticData = () => {
    setUserProfile(DEFAULT_PROFILE);
    setNotificationPrefs(DEFAULT_NOTIFICATIONS);
    setFontScale('normal');
    setReducedMotion(false);
    setHighContrast(false);
    setLocationAccessEnabled(true);
    setDiseaseFocus('cardio_disease');
    setComparisonMode('tr_uk');
    localStorage.removeItem('climed_profile');
    localStorage.removeItem('climed_notifications');
    localStorage.removeItem('climed_font_scale');
    localStorage.removeItem('climed_reduced_motion');
    localStorage.removeItem('climed_high_contrast');
    localStorage.removeItem('climed_location_enabled');
    localStorage.removeItem('climed_disease_focus');
    localStorage.removeItem('climed_comparison_mode');
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage: setLanguageState,
        t,
        theme,
        setTheme: setThemeState,
        toggleTheme,
        fontScale,
        setFontScale,
        reducedMotion,
        setReducedMotion,
        highContrast,
        setHighContrast,
        notificationPrefs,
        updateNotificationPrefs,
        locationAccessEnabled,
        setLocationAccessEnabled,
        diseaseFocus,
        setDiseaseFocus,
        comparisonMode,
        setComparisonMode,
        role,
        setRole: setRoleState,
        activeTab,
        setActiveTab,
        analysisSubTab,
        setAnalysisSubTab,
        selectedCountry,
        setSelectedCountry,
        selectedUkAuthorityId,
        setSelectedUkAuthorityId,
        selectedCategory,
        setSelectedCategory,
        selectedIndicatorId,
        setSelectedIndicatorId,
        currentIndicatorMeta,
        selectedRegion,
        setSelectedRegion,
        selectedTimeRange,
        setSelectedTimeRange,
        selectedProvinceId,
        setSelectedProvinceId,
        selectedProvince,
        allProvincesList: allProvinces,
        selectedDistrictId,
        setSelectedDistrictId,
        mapTileMode,
        setMapTileMode,
        chartType,
        setChartType,
        searchTerm,
        setSearchTerm,
        isRegionalReportOpen,
        openRegionalReport,
        closeRegionalReport,
        activeKnowledgeTopicId,
        openKnowledgeTopic,
        closeKnowledgeTopic,
        focusedRegionProfileId,
        setFocusedRegionProfileId,
        openRegionProfile,
        pendingAiPrompt,
        setPendingAiPrompt,
        askAiTopic,
        userProfile,
        updateUserProfile,
        addMedication,
        updateMedication,
        deleteMedication,
        exportHealthProfileJson,
        resetSyntheticData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
