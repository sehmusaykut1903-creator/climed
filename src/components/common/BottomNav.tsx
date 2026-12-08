import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Map,
  BarChart2,
  UserCheck,
  Settings
} from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, t } = useApp();

  const navItems = [
    { id: 'overview', label: t('navOverview'), icon: LayoutDashboard },
    { id: 'map', label: t('navMap'), icon: Map },
    { id: 'analysis', label: t('navAnalysis'), icon: BarChart2 },
    { id: 'profile', label: t('navProfile'), icon: UserCheck },
    { id: 'settings', label: t('navSettings'), icon: Settings },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#101B2D]/95 backdrop-blur-lg border-t border-slate-200/80 dark:border-slate-800/80 px-1.5 pt-1.5 safe-pb shadow-xl"
    >
      <div className="grid grid-cols-5 gap-0.5 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[46px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60 ${
                isActive
                  ? 'text-teal-600 dark:text-cyan-400 font-bold bg-teal-50/70 dark:bg-teal-950/40'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-[10px] mt-0.5 tracking-tight font-semibold truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
