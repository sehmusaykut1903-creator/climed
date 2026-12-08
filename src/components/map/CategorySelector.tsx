import React from 'react';
import { useApp } from '../../context/AppContext';
import { IndicatorCategory } from '../../types';
import { CATEGORIES_CONFIG, getIndicatorsByCategory } from '../../data/indicatorsMetadata';
import { getLocalizedCategoryLabel, getLocalizedIndicatorName } from '../../utils/i18nHelpers';
import {
  Skull,
  Apple,
  HeartPulse,
  CloudSun,
  Trees,
  Check,
  Sparkles
} from 'lucide-react';

export const CategorySelector: React.FC = () => {
  const {
    t,
    language,
    selectedCategory,
    setSelectedCategory,
    selectedIndicatorId,
    setSelectedIndicatorId
  } = useApp();

  const getCategoryIcon = (catId: IndicatorCategory) => {
    switch (catId) {
      case 'toxic':
        return Skull;
      case 'nutrition':
        return Apple;
      case 'diseases':
        return HeartPulse;
      case 'climate':
        return CloudSun;
      case 'environment':
        return Trees;
      default:
        return Sparkles;
    }
  };

  const currentCategoryIndicators = getIndicatorsByCategory(selectedCategory);

  const handleSelectCategory = (catId: IndicatorCategory) => {
    setSelectedCategory(catId);
    const subIndicators = getIndicatorsByCategory(catId);
    if (!subIndicators.some((ind) => ind.id === selectedIndicatorId)) {
      if (subIndicators.length > 0) {
        setSelectedIndicatorId(subIndicators[0].id);
      }
    }
  };

  return (
    <div className="bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 transition-colors">
      {/* 5 Main Categories Header */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {CATEGORIES_CONFIG.map((cat) => {
          const Icon = getCategoryIcon(cat.id);
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelectCategory(cat.id)}
              className={`min-h-[42px] p-2.5 sm:p-3 rounded-xl border text-left transition-all duration-200 flex items-center justify-between gap-1.5 group ${
                isSelected
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white border-transparent shadow-md shadow-teal-500/20'
                  : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/70 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110 ${
                    isSelected ? 'text-white' : 'text-teal-600 dark:text-teal-400'
                  }`}
                />
                <span className="text-xs font-bold truncate">
                  {getLocalizedCategoryLabel(cat.id, language)}
                </span>
              </div>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md font-bold shrink-0 ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200/70 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sub-Indicators Horizontal Chip Scroller */}
      <div className="pt-1 border-t border-slate-100 dark:border-slate-800 overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max py-1">
          <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider mr-1">
            {t('subIndicatorsLabel')}:
          </span>
          {currentCategoryIndicators.map((ind) => {
            const isSelected = selectedIndicatorId === ind.id;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndicatorId(ind.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-teal-700 text-white shadow-xs font-bold'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                }`}
              >
                <span>{getLocalizedIndicatorName(ind.id, language, ind.shortName)}</span>
                <span className={`text-[10px] font-normal ${isSelected ? 'text-teal-200' : 'text-slate-400'}`}>
                  ({ind.unit})
                </span>
                {isSelected && <Check className="w-3 h-3 text-teal-200 ml-0.5" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
