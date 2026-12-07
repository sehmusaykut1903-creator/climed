/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { BottomNav } from './components/common/BottomNav';
import { OverviewPage } from './components/pages/OverviewPage';
import { TurkeyMapPage } from './components/pages/TurkeyMapPage';
import { AnalysisHubPage } from './components/pages/AnalysisHubPage';
import { HealthProfilePage } from './components/pages/HealthProfilePage';
import { SettingsPage } from './components/pages/SettingsPage';
import { KnowledgeRecordModal } from './components/common/KnowledgeRecordModal';
import { GraduationCap } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { activeTab } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewPage />;
      case 'map':
        return <TurkeyMapPage />;
      case 'analysis':
      case 'nutrition':
      case 'medications':
      case 'evidence':
      case 'ai':
      case 'research':
      case 'environment':
        return <AnalysisHubPage />;
      case 'profile':
        return <HealthProfilePage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] dark:bg-[#101B2D] text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Top Header */}
      <Header
        onToggleSidebarMobile={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        isSidebarOpenMobile={mobileSidebarOpen}
      />

      <div className="flex-1 flex w-full max-w-7xl mx-auto">
        {/* Left Sidebar */}
        <Sidebar
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          isMobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 px-3 sm:px-6 py-5 pb-24 lg:pb-12 min-w-0">
          {renderActiveTab()}
        </main>
      </div>

      {/* Global Academic Footer */}
      <footer className="hidden lg:block border-t border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-[#101B2D]/70 py-3.5 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-teal-600 flex-shrink-0" />
            <span>
              <strong>CLIMED</strong> — Climate, Environment, Medicine & Individualized Health
            </span>
          </div>
          <div className="text-center sm:text-right text-[11px]">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Proje Danışmanı: Prof. Dr. Vugar Ali TÜRKSOY
            </span>{' '}
            • Araştırma Ekibi: Şehmus AYKUT, Fatma Nur AYKUT
          </div>
        </div>
      </footer>

      {/* Mobile Floating Bottom Nav */}
      <BottomNav />

      {/* Global Scientific Knowledge Dossier Slide-Over */}
      <KnowledgeRecordModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
