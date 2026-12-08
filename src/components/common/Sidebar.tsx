import React from 'react';
import { useApp } from '../../context/AppContext';
import { ClimedLogo } from './ClimedLogo';
import {
  LayoutDashboard,
  Map,
  BarChart2,
  UserCheck,
  Settings,
  ChevronLeft,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  setCollapsed,
  isMobileOpen,
  onCloseMobile
}) => {
  const { activeTab, setActiveTab, t } = useApp();

  const navItems = [
    { id: 'overview', label: t('navOverview'), icon: LayoutDashboard, badge: t('sidebarBadgeOverview') },
    { id: 'map', label: t('navMap'), icon: Map, badge: t('sidebarBadgeMap') },
    { id: 'analysis', label: t('navAnalysis'), icon: BarChart2, badge: t('sidebarBadgeAnalysis') },
    { id: 'profile', label: t('navProfile'), icon: UserCheck, badge: null },
    { id: 'settings', label: t('navSettings'), icon: Settings, badge: null },
  ];

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-16 z-50 lg:z-30 h-full lg:h-[calc(100vh-4rem)] bg-white dark:bg-[#101B2D] border-r border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between transition-all duration-300 ease-in-out ${
          collapsed ? 'lg:w-20' : 'lg:w-60'
        } ${isMobileOpen ? 'left-0 w-72 shadow-2xl' : '-left-72 lg:left-0'}`}
      >
        {/* Navigation Section */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1.5">
          {/* Mobile Drawer Header */}
          <div className="flex lg:hidden items-center justify-between gap-2 pb-3 mb-2 border-b border-slate-100 dark:border-slate-800 px-1">
            <button
              type="button"
              onClick={() => handleSelectTab('overview')}
              aria-label="CLIMED – Climate, Environment, Medicine & Individualized Health"
              className="flex items-center min-w-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60"
            >
              <ClimedLogo size="sm" showSubtitle={false} />
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              className="px-2 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 flex-shrink-0"
              aria-label={t('sidebarCloseMenu')}
            >
              ✕
            </button>
          </div>

          {/* Collapse Toggle for Desktop */}
          <div className="hidden lg:flex items-center justify-end pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title={collapsed ? t('sidebarExpand') : t('sidebarCollapse')}
              aria-label={collapsed ? t('sidebarExpand') : t('sidebarCollapse')}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* 5 Nav Items */}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                title={collapsed ? item.label : undefined}
                className={`w-full group flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all relative ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                }`}
              >
                {/* Active Indicator Bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 rounded-r-full bg-white" />
                )}

                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'
                  }`}
                />

                {(!collapsed || isMobileOpen) && (
                  <div className="flex-1 flex items-center justify-between text-left truncate">
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span
                        className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md uppercase font-bold tracking-wider ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Academic Project Identity & Supervisor Badge Footer */}
        {(!collapsed || isMobileOpen) ? (
          <div className="p-3 m-3 rounded-2xl bg-gradient-to-br from-slate-50 to-teal-50/40 dark:from-[#17263D] dark:to-teal-950/20 border border-slate-200/80 dark:border-slate-800/80 text-[11px]">
            <button
              type="button"
              onClick={() => handleSelectTab('overview')}
              aria-label="CLIMED – Climate, Environment, Medicine & Individualized Health"
              className="w-full flex items-center gap-2.5 text-left mb-2 pb-2 border-b border-slate-200/60 dark:border-slate-700/60 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60"
            >
              <ClimedLogo size="sm" showText={false} />
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-teal-800 dark:text-cyan-300 font-bold leading-tight">
                  <GraduationCap className="w-3.5 h-3.5 flex-shrink-0 text-teal-600 dark:text-emerald-400" />
                  <span className="truncate">{t('sidebarAcademicProject')}</span>
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                  CLIMED • TR &amp; UK
                </span>
              </div>
            </button>
            <p className="font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">
              Prof. Dr. Vugar Ali TÜRKSOY
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
              Şehmus AYKUT, Fatma Nur AYKUT
            </p>
            <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
              <span>Prototip v2.0</span>
              <span className="font-mono text-teal-600 dark:text-cyan-400 font-bold">TR • UK</span>
            </div>
          </div>
        ) : (
          <div className="p-3 flex justify-center border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => handleSelectTab('overview')}
              title="CLIMED • Danışman: Prof. Dr. Vugar Ali TÜRKSOY"
              aria-label="CLIMED – Climate, Environment, Medicine & Individualized Health"
              className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60"
            >
              <ClimedLogo size="sm" showText={false} />
            </button>
          </div>
        )}
      </aside>
    </>
  );
};
