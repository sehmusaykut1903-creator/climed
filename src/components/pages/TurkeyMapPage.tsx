import React from 'react';
import { DemoBadge } from '../common/DemoBadge';
import { MapTopFilterBar } from '../map/MapTopFilterBar';
import { CategorySelector } from '../map/CategorySelector';
import { LeafletMainMap } from '../map/LeafletMainMap';
import { SingleDynamicChart } from '../map/SingleDynamicChart';
import { ScientificSubInfo } from '../map/ScientificSubInfo';
import { RegionalIntelligencePanel } from '../common/RegionalIntelligencePanel';

export const TurkeyMapPage: React.FC = () => {
  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Top Banner Notice */}
      <DemoBadge variant="banner" />

      {/* 1. Map-First Top Controls (Country, Region, Province, District, Time Range, Indicator) */}
      <MapTopFilterBar />

      {/* 2. 5 Analysis Categories & Sub-Indicator Selector */}
      <CategorySelector />

      {/* 3. Centerpiece: Large Interactive Leaflet Health Map (Free OpenStreetMap Infrastructure) */}
      <LeafletMainMap />

      {/* 4. Single Dynamic Chart (One large synchronized chart: Time Series or Province Ranking with WHO bands) */}
      <SingleDynamicChart />

      {/* 5. Context-Sensitive Regional Environmental Health Intelligence */}
      <RegionalIntelligencePanel />

      {/* 6. Sub-Explanation & Scientific Evidence Area */}
      <ScientificSubInfo />
    </div>
  );
};
