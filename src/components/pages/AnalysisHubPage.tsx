import React from 'react';
import { useApp } from '../../context/AppContext';
import { DemoBadge } from '../common/DemoBadge';
import { InternationalComparisonPage } from './InternationalComparisonPage';
import { NutritionDiseasesPage } from './NutritionDiseasesPage';
import { MedicationsPage } from './MedicationsPage';
import { ScientificEvidencePage } from './ScientificEvidencePage';
import { ScientificKnowledgeHubPage } from './ScientificKnowledgeHubPage';
import { AiAssistantPage } from './AiAssistantPage';
import { ResearchCenterPage } from './ResearchCenterPage';
import { CategorySelector } from '../map/CategorySelector';
import { SingleDynamicChart } from '../map/SingleDynamicChart';
import { ScientificSubInfo } from '../map/ScientificSubInfo';
import {
  Globe,
  Layers,
  Apple,
  Pill,
  BookOpen,
  Library,
  Bot,
  FlaskConical,
  Sparkles
} from 'lucide-react';

export const AnalysisHubPage: React.FC = () => {
  const { analysisSubTab, setAnalysisSubTab, t } = useApp();

  const subTabs = [
    { id: 'comparison', label: t('subComparison'), icon: Globe, highlight: true },
    { id: 'knowledge_base', label: t('subKnowledgeHub'), icon: Library, highlight: true },
    { id: 'indicators', label: t('subIndicators'), icon: Layers },
    { id: 'nutrition_diseases', label: t('subNutritionDiseases'), icon: Apple },
    { id: 'medications', label: t('subMedications'), icon: Pill },
    { id: 'evidence', label: t('subEvidence'), icon: BookOpen },
    { id: 'ai', label: t('subAiAssistant'), icon: Bot, isAi: true },
    { id: 'research', label: t('subResearchCenter'), icon: FlaskConical },
  ];

  const renderContent = () => {
    switch (analysisSubTab) {
      case 'comparison':
        return <InternationalComparisonPage />;
      case 'knowledge_base':
        return <ScientificKnowledgeHubPage />;
      case 'indicators':
        return (
          <div className="space-y-5">
            <CategorySelector />
            <SingleDynamicChart />
            <ScientificSubInfo />
          </div>
        );
      case 'nutrition_diseases':
        return <NutritionDiseasesPage />;
      case 'medications':
        return <MedicationsPage />;
      case 'evidence':
        return <ScientificEvidencePage />;
      case 'ai':
        return <AiAssistantPage />;
      case 'research':
        return <ResearchCenterPage />;
      default:
        return <InternationalComparisonPage />;
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Banner Notice (shown here only for indicators view; other sub-pages render their own) */}
      {analysisSubTab === 'indicators' && <DemoBadge variant="banner" />}

      {/* Analysis Sub-Navigation Tabs */}
      <div className="bg-white/80 dark:bg-[#17263D]/80 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-1 overflow-x-auto">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = analysisSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setAnalysisSubTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? tab.highlight
                    ? 'bg-indigo-600 text-white shadow-xs font-bold'
                    : 'bg-teal-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${tab.isAi && !isActive ? 'text-teal-600 dark:text-teal-400' : ''}`} />
              <span>{tab.label}</span>
              {tab.isAi && (
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content Area */}
      <div>{renderContent()}</div>
    </div>
  );
};
