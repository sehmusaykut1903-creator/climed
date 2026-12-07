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
import { ALL_INDICATORS, getIndicatorMeta } from '../data/indicatorsMetadata';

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

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem('climed_lang') as AppLanguage;
    if (['tr', 'en', 'fr', 'es', 'de'].includes(saved)) {
      return saved;
    }
    return 'tr';
  });

  const [theme, setThemeState] = useState<AppTheme>(() => {
    return (localStorage.getItem('climed_theme') as AppTheme) || 'system';
  });

  const [role, setRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem('climed_role') as UserRole) || 'user';
  });

  // 5 primary tabs: 'overview' (Map-first Home), 'map', 'analysis', 'profile', 'settings'
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [analysisSubTab, setAnalysisSubTab] = useState<string>('indicators');

  // International Country Selection
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>('TR');
  const [selectedUkAuthorityId, setSelectedUkAuthorityId] = useState<string | null>('GB-ENG-E09000033');

  // Map-First & Dynamic Chart Synchronized Filters
  const [selectedCategory, setSelectedCategory] = useState<IndicatorCategory>('toxic');
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string>('pm25');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedTimeRange, setSelectedTimeRange] = useState<string>('30d');
  const [selectedProvinceId, setSelectedProvinceId] = useState<number>(6); // Default Ankara
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>('06-01');
  const [mapTileMode, setMapTileMode] = useState<MapTileMode>('street');
  const [chartType, setChartType] = useState<'line' | 'bar' | 'scatter'>('line');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Cross-App Scientific Knowledge & AI Interconnection State
  const [activeKnowledgeTopicId, setActiveKnowledgeTopicId] = useState<string | null>(null);
  const [focusedRegionProfileId, setFocusedRegionProfileId] = useState<string | null>(null);
  const [pendingAiPrompt, setPendingAiPrompt] = useState<string | null>(null);

  const openKnowledgeTopic = (topicId: string) => {
    setActiveKnowledgeTopicId(topicId);
  };

  const closeKnowledgeTopic = () => {
    setActiveKnowledgeTopicId(null);
  };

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
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    applyTheme();

    const listener = () => {
      if (theme === 'system') applyTheme();
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, [theme]);

  const toggleTheme = () => {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    setThemeState(isCurrentlyDark ? 'light' : 'dark');
  };

  useEffect(() => {
    localStorage.setItem('climed_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('climed_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('climed_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  const t = (key: string): string => {
    const langDict = translations[language] || translations.tr;
    return langDict[key] || translations.tr[key] || key;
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
      disclaimer: 'Bu dosya yalnızca akademik/gösterim amaçlı kişisel sağlık verilerini içerir.',
      profile: userProfile
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CLIMED_Saglik_Profili_${userProfile.fullName.replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    updateUserProfile({ lastExportDate: new Date().toISOString().split('T')[0] });
  };

  const resetSyntheticData = () => {
    setUserProfile(DEFAULT_PROFILE);
    localStorage.removeItem('climed_profile');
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
