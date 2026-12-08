import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { MapTileMode } from '../../types';
import { ALL_INTERNATIONAL_ADMIN_UNITS } from '../../data/internationalDataset';
import {
  getLocalizedIndicatorName,
  getLocalizedRegionName,
  getLocalizedDataQuality,
  getLocaleTag
} from '../../utils/i18nHelpers';
import L from 'leaflet';
import {
  MapPin,
  AlertTriangle,
  Building,
  Maximize2,
  Minimize2,
  RefreshCw,
  Globe,
  Navigation,
  Crosshair,
  Eye,
  EyeOff,
  Layers,
  Map as MapIcon,
  Activity,
  CheckCircle2,
  ChevronUp,
  ChevronDown,
  FileText,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { DemoBadge } from '../common/DemoBadge';

interface UserLocationState {
  lat: number;
  lng: number;
  accuracy: number;
  timestamp: number;
}

interface TileProviderDef {
  id: MapTileMode;
  labelKey: string;
  url: string;
  overlayUrl?: string;
  attribution: string;
  plainAttribution: string;
  maxZoom: number;
  subdomains?: string | string[];
}

// 100% Free, Reliable, No-API-Key Tile Providers
const TILE_PROVIDERS: Record<MapTileMode, TileProviderDef> = {
  street: {
    id: 'street',
    labelKey: 'mapTileStreet',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    plainAttribution: '© OpenStreetMap contributors',
    maxZoom: 19,
    subdomains: ['a', 'b', 'c']
  },
  satellite: {
    id: 'satellite',
    labelKey: 'mapTileSatellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Esri, Maxar, Earthstar Geographics, GIS User Community',
    plainAttribution: 'Tiles © Esri — World Imagery',
    maxZoom: 18
  },
  satellite_labels: {
    id: 'satellite_labels',
    labelKey: 'mapTileSatelliteLabels',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    overlayUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Imagery + Boundaries & Places',
    plainAttribution: 'Tiles © Esri — Imagery + Boundaries & Places',
    maxZoom: 18
  },
  topo: {
    id: 'topo',
    labelKey: 'mapTileTopo',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; World Topographic Map',
    plainAttribution: 'Tiles © Esri — World Topographic Map',
    maxZoom: 18
  }
};

export const LeafletMainMap: React.FC = () => {
  const {
    language,
    allProvincesList,
    selectedProvinceId,
    setSelectedProvinceId,
    selectedProvince,
    selectedDistrictId,
    setSelectedDistrictId,
    currentIndicatorMeta,
    selectedRegion,
    selectedCountry,
    setSelectedCountry,
    selectedUkAuthorityId,
    setSelectedUkAuthorityId,
    mapTileMode,
    setMapTileMode,
    locationAccessEnabled,
    openRegionalReport,
    t
  } = useApp();

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const baseTileLayerRef = useRef<L.TileLayer | null>(null);
  const overlayTileLayerRef = useRef<L.TileLayer | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const userLocationGroupRef = useRef<L.LayerGroup | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [mapError, setMapError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Mobile-specific UI toggles (keeps map clean and interactive on iPhone/mobile)
  const [mobileSheetExpanded, setMobileSheetExpanded] = useState<boolean>(false);
  const [mobileLegendOpen, setMobileLegendOpen] = useState<boolean>(false);

  // User Geolocation States
  const [userLocation, setUserLocation] = useState<UserLocationState | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [showLocation, setShowLocation] = useState<boolean>(true);
  const [inspectedCoord, setInspectedCoord] = useState<{ lat: number; lng: number } | null>(null);

  const mapTileModeRef = useRef<MapTileMode>(mapTileMode);
  mapTileModeRef.current = mapTileMode;
  const fallbackTriggeredRef = useRef<boolean>(false);

  const localizedIndicatorName = getLocalizedIndicatorName(
    currentIndicatorMeta.id,
    language,
    currentIndicatorMeta.name
  );
  const localeTag = getLocaleTag(language);

  // UK units filtered by current UK country selection
  const ukUnits = useMemo(() => {
    return selectedCountry === 'GB'
      ? ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode.startsWith('GB'))
      : ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode === selectedCountry);
  }, [selectedCountry]);

  const selectedUkUnit = useMemo(() => {
    const match = ukUnits.find((u) => u.id === selectedUkAuthorityId);
    return match || ukUnits[0] || ALL_INTERNATIONAL_ADMIN_UNITS[0];
  }, [ukUnits, selectedUkAuthorityId]);

  // Color calculation based on indicator meta
  const getColor = useCallback((val: number): string => {
    const { min, max, lowColor, midColor, highColor } = currentIndicatorMeta.colorScale;
    const clamped = Math.max(min, Math.min(max, val));
    const ratio = (clamped - min) / (max - min || 1);

    if (ratio < 0.35) {
      return lowColor;
    } else if (ratio < 0.70) {
      return midColor;
    } else {
      return highColor;
    }
  }, [currentIndicatorMeta]);

  // Tile layer manager: seamlessly updates base + overlay without tearing down map
  const updateTileLayers = useCallback((mode: MapTileMode) => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const provider = TILE_PROVIDERS[mode] || TILE_PROVIDERS.street;
    fallbackTriggeredRef.current = false;

    if (overlayTileLayerRef.current) {
      map.removeLayer(overlayTileLayerRef.current);
      overlayTileLayerRef.current = null;
    }

    if (baseTileLayerRef.current) {
      map.removeLayer(baseTileLayerRef.current);
      baseTileLayerRef.current = null;
    }

    const baseLayer = L.tileLayer(provider.url, {
      maxZoom: provider.maxZoom,
      subdomains: provider.subdomains || 'abc',
      attribution: provider.attribution
    });

    baseLayer.on('tileerror', () => {
      if (mode !== 'street' && !fallbackTriggeredRef.current) {
        fallbackTriggeredRef.current = true;
        baseLayer.setUrl(TILE_PROVIDERS.street.url);
      }
    });

    baseLayer.addTo(map);
    baseLayer.bringToBack();
    baseTileLayerRef.current = baseLayer;

    if (provider.overlayUrl) {
      const overlay = L.tileLayer(provider.overlayUrl, {
        maxZoom: provider.maxZoom,
        attribution: ''
      });
      overlay.addTo(map);
      overlayTileLayerRef.current = overlay;
    }
  }, []);

  // Map initialization
  const initMap = useCallback(() => {
    if (!mapContainerRef.current) return;

    try {
      setIsLoading(true);
      setMapError(null);

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        baseTileLayerRef.current = null;
        overlayTileLayerRef.current = null;
      }

      const container = mapContainerRef.current;
      const isUk = selectedCountry.startsWith('GB');
      const ukCenters: Record<string, { center: L.LatLngExpression; zoom: number }> = {
        'GB': { center: [54.5, -2.8], zoom: 5 },
        'GB-ENG': { center: [52.6, -1.5], zoom: 6 },
        'GB-SCT': { center: [56.5, -4.2], zoom: 6 },
        'GB-WLS': { center: [52.2, -3.7], zoom: 7 },
        'GB-NIR': { center: [54.6, -6.5], zoom: 8 }
      };
      const initialCenter: L.LatLngExpression = isUk
        ? (ukCenters[selectedCountry]?.center || [54.5, -2.8])
        : [39.1, 35.3];
      const initialZoom = isUk ? (ukCenters[selectedCountry]?.zoom || 6) : 6;

      const map = L.map(container, {
        center: initialCenter,
        zoom: initialZoom,
        minZoom: 4,
        maxZoom: 18,
        zoomControl: true,
        attributionControl: false
      });

      const activeMode = mapTileModeRef.current;
      const provider = TILE_PROVIDERS[activeMode] || TILE_PROVIDERS.street;
      fallbackTriggeredRef.current = false;
      const baseLayer = L.tileLayer(provider.url, {
        maxZoom: provider.maxZoom,
        subdomains: provider.subdomains || 'abc',
        attribution: provider.attribution
      });

      baseLayer.on('tileerror', () => {
        if (activeMode !== 'street' && !fallbackTriggeredRef.current) {
          fallbackTriggeredRef.current = true;
          baseLayer.setUrl(TILE_PROVIDERS.street.url);
        }
      });

      baseLayer.addTo(map);
      baseTileLayerRef.current = baseLayer;

      if (provider.overlayUrl) {
        const overlay = L.tileLayer(provider.overlayUrl, {
          maxZoom: provider.maxZoom,
          attribution: ''
        });
        overlay.addTo(map);
        overlayTileLayerRef.current = overlay;
      }

      const markersGroup = L.layerGroup().addTo(map);
      markersGroupRef.current = markersGroup;

      const userLocGroup = L.layerGroup().addTo(map);
      userLocationGroupRef.current = userLocGroup;

      mapInstanceRef.current = map;

      map.on('click', (e: L.LeafletMouseEvent) => {
        setInspectedCoord({ lat: Number(e.latlng.lat.toFixed(4)), lng: Number(e.latlng.lng.toFixed(4)) });
      });

      requestAnimationFrame(() => {
        map.invalidateSize();
      });
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
          setIsLoading(false);
        }
      }, 160);
    } catch (err) {
      console.error('Leaflet initialization error:', err);
      setMapError(t('mapErrorTitle'));
      setIsLoading(false);
    }
  }, [selectedCountry, t]);

  useEffect(() => {
    initMap();

    let observer: ResizeObserver | null = null;
    if (mapContainerRef.current && window.ResizeObserver) {
      observer = new ResizeObserver(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      });
      observer.observe(mapContainerRef.current);
    }

    return () => {
      if (observer) observer.disconnect();
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        baseTileLayerRef.current = null;
        overlayTileLayerRef.current = null;
      }
    };
  }, [initMap]);

  // Recalculate map size on fullscreen toggle
  useEffect(() => {
    const timer = setTimeout(() => {
      mapInstanceRef.current?.invalidateSize();
    }, 200);
    return () => clearTimeout(timer);
  }, [isFullscreen]);

  // React to mapTileMode changes dynamically
  useEffect(() => {
    updateTileLayers(mapTileMode);
  }, [mapTileMode, updateTileLayers]);

  // Geolocation Handler: Requests real browser position only if enabled in Settings
  const handleRequestUserLocation = useCallback(() => {
    if (!locationAccessEnabled) {
      setLocationError(t('mapGeoDisabledInSettings'));
      return;
    }
    if (!navigator.geolocation) {
      setLocationError(t('mapGeoUnsupported'));
      return;
    }

    setIsLocating(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        const newLoc: UserLocationState = {
          lat: latitude,
          lng: longitude,
          accuracy,
          timestamp: pos.timestamp
        };
        setUserLocation(newLoc);
        setShowLocation(true);
        setIsLocating(false);

        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo([latitude, longitude], 12, {
            duration: 1.3
          });
        }
      },
      (err) => {
        setIsLocating(false);
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setLocationError(t('mapGeoDenied'));
            break;
          case err.POSITION_UNAVAILABLE:
            setLocationError(t('mapGeoUnavailable'));
            break;
          case err.TIMEOUT:
            setLocationError(t('mapGeoTimeout'));
            break;
          default:
            setLocationError(t('mapGeoUnknown'));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 30000
      }
    );
  }, [locationAccessEnabled, t]);

  const handleFlyToUserLocation = () => {
    if (userLocation && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([userLocation.lat, userLocation.lng], 13, {
        duration: 1.2
      });
    }
  };

  // Render User Location Pulsing Marker & Accuracy Circle
  useEffect(() => {
    const userLocGroup = userLocationGroupRef.current;
    if (!userLocGroup) return;

    userLocGroup.clearLayers();
    if (!userLocation || !showLocation) return;

    const accuracyCircle = L.circle([userLocation.lat, userLocation.lng], {
      radius: Math.min(Math.max(userLocation.accuracy, 50), 3000),
      color: '#3b82f6',
      fillColor: '#60a5fa',
      fillOpacity: 0.15,
      weight: 1.5,
      dashArray: '4, 4'
    });

    const pulseIcon = L.divIcon({
      className: 'user-geolocation-icon-wrapper',
      html: `
        <div class="user-geolocation-marker">
          <div class="user-geolocation-pulse"></div>
          <div class="user-geolocation-dot"></div>
        </div>
      `,
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

    const userMarker = L.marker([userLocation.lat, userLocation.lng], {
      icon: pulseIcon,
      zIndexOffset: 1000
    });

    userMarker.bindPopup(`
      <div style="padding: 6px; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 190px;">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 4px;">
          <span style="display: inline-block; width: 8px; height: 8px; border-radius: 9999px; background: #3b82f6;"></span>
          <strong style="font-size: 13px; color: #fff;">${t('mapYourGpsLocation')}</strong>
        </div>
        <div style="font-size: 11px; color: #cbd5e1; line-height: 1.4;">
          <div>• WGS84: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}</div>
          <div>• &plusmn;${Math.round(userLocation.accuracy)} m</div>
          <div>• ${new Date(userLocation.timestamp).toLocaleTimeString(localeTag)}</div>
        </div>
      </div>
    `, { offset: [0, -10] });

    userLocGroup.addLayer(accuracyCircle);
    userLocGroup.addLayer(userMarker);
  }, [userLocation, showLocation, localeTag, t]);

  // Auto-pan / fly to selected province, district, or UK authority
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (selectedCountry === 'TR') {
      if (selectedDistrictId && selectedProvince.districts) {
        const foundDistrict = selectedProvince.districts.find((d) => d.id === selectedDistrictId);
        if (foundDistrict && foundDistrict.lat && foundDistrict.lng) {
          map.flyTo([foundDistrict.lat, foundDistrict.lng], 10, { duration: 0.9 });
          return;
        }
      }
      if (selectedProvince && selectedProvince.lat && selectedProvince.lng) {
        map.flyTo([selectedProvince.lat, selectedProvince.lng], 8, { duration: 0.9 });
      }
    } else if (selectedUkUnit) {
      map.flyTo([selectedUkUnit.lat, selectedUkUnit.lng], 8, { duration: 0.9 });
    }
  }, [selectedProvinceId, selectedDistrictId, selectedCountry, selectedProvince, selectedUkUnit]);

  // Render province, district, or UK authority markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersGroup = markersGroupRef.current;
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();

    if (selectedCountry === 'TR') {
      const filtered = selectedRegion === 'All'
        ? allProvincesList
        : allProvincesList.filter((p) => p.region === selectedRegion);

      filtered.forEach((prov) => {
        const val = prov.indicators[currentIndicatorMeta.id] ?? 0;
        const color = getColor(val);
        const isSelected = prov.id === selectedProvinceId;
        const isSynthetic = prov.dataQuality === 'Sentetik / Demo';
        const markerBorder = isSelected
          ? '3px solid #ffffff'
          : isSynthetic
            ? '2px dashed rgba(255,255,255,0.85)'
            : '2px solid rgba(255,255,255,0.95)';

        const customIcon = L.divIcon({
          className: 'custom-leaflet-marker',
          html: `
            <div style="
              background-color: ${color};
              color: #ffffff;
              width: ${isSelected ? '40px' : '30px'};
              height: ${isSelected ? '40px' : '30px'};
              border-radius: 9999px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 800;
              font-size: ${isSelected ? '11px' : '9.5px'};
              border: ${markerBorder};
              box-shadow: 0 4px 12px rgba(0,0,0,0.38);
              cursor: pointer;
            ">
              <span style="line-height: 1">${prov.plate}</span>
            </div>
          `,
          iconSize: [isSelected ? 40 : 30, isSelected ? 40 : 30],
          iconAnchor: [isSelected ? 20 : 15, isSelected ? 20 : 15]
        });

        const marker = L.marker([prov.lat, prov.lng], { icon: customIcon });

        marker.on('click', () => {
          setSelectedProvinceId(prov.id);
          const firstValidDistrict = prov.districts.find((d) => d.hasReliableData) || prov.districts[0];
          setSelectedDistrictId(firstValidDistrict ? firstValidDistrict.id : null);
        });

        const statusBadge = `<span style="background: rgba(245,158,11,0.22); color: #fbbf24; padding: 2px 6px; border-radius: 4px; font-size: 9.5px; font-weight: 700;">${t('mapSyntheticModelBadge')}</span>`;
        const popupContent = `
          <div style="padding: 6px; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 225px; max-width: 270px;">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 4px;">
              <strong style="font-size: 13.5px; color: #fff;">${prov.name} (${prov.plate})</strong>
              <span style="font-size: 10px; color: #5eead4; text-transform: uppercase;">${getLocalizedRegionName(prov.region, language)}</span>
            </div>
            <div style="margin: 6px 0; background: rgba(0,0,0,0.3); padding: 6px 8px; border-radius: 8px;">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                <span style="font-size: 10.5px; color: #94a3b8;">${localizedIndicatorName}</span>
                ${statusBadge}
              </div>
              <span style="font-size: 19px; font-weight: 800; color: ${color}; display: block; margin-top: 2px; font-variant-numeric: tabular-nums;">
                ${val} ${currentIndicatorMeta.unit}
              </span>
            </div>
            <div style="font-size: 10px; color: #cbd5e1; line-height: 1.45;">
              <div>• <strong>${t('dataQuality')}:</strong> ${getLocalizedDataQuality(prov.dataQuality, language)}</div>
              <div>• <strong>${t('mapPeriodLabel')}:</strong> ${prov.observationPeriod}</div>
              <div>• WGS84: ${prov.lat.toFixed(4)}, ${prov.lng.toFixed(4)}</div>
            </div>
          </div>
        `;
        marker.bindPopup(popupContent, { offset: [0, -10] });
        markersGroup.addLayer(marker);
      });

      if (selectedProvince && selectedProvince.districts) {
        selectedProvince.districts.forEach((dist) => {
          if (!dist.lat || !dist.lng) return;
          const isDistSelected = dist.id === selectedDistrictId;
          const distColor = dist.hasReliableData ? '#0d9488' : '#64748b';

          const distIcon = L.divIcon({
            className: 'custom-district-marker',
            html: `
              <div style="
                background-color: ${isDistSelected ? '#f59e0b' : distColor};
                color: #ffffff;
                width: ${isDistSelected ? '26px' : '20px'};
                height: ${isDistSelected ? '26px' : '20px'};
                border-radius: 9999px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 700;
                font-size: ${isDistSelected ? '9px' : '8px'};
                border: ${isDistSelected ? '2px solid #ffffff' : '1.5px solid rgba(255,255,255,0.9)'};
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                cursor: pointer;
              ">
                <span>${dist.hasReliableData ? '✓' : '•'}</span>
              </div>
            `,
            iconSize: [isDistSelected ? 26 : 20, isDistSelected ? 26 : 20],
            iconAnchor: [isDistSelected ? 13 : 10, isDistSelected ? 13 : 10]
          });

          const dMarker = L.marker([dist.lat, dist.lng], { icon: distIcon });
          dMarker.on('click', () => {
            setSelectedDistrictId(dist.id);
          });

          dMarker.bindPopup(`
            <div style="padding: 6px; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 210px; max-width: 260px;">
              <strong style="font-size: 13px; color: #fff;">${dist.name} (${selectedProvince.name})</strong>
              <div style="margin: 4px 0; font-size: 10px; color: #fbbf24; font-weight: 600;">
                ○ ${t('mapDistrictSchematicPin')}
              </div>
              <p style="font-size: 10px; color: #cbd5e1; margin-top: 4px; line-height: 1.4;">${t('riLocationUnavailableAtRes')}</p>
            </div>
          `, { offset: [0, -8] });

          markersGroup.addLayer(dMarker);
        });
      }
    } else {
      ukUnits.forEach((unit) => {
        const val = unit.indicators[currentIndicatorMeta.id] ?? 0;
        const color = getColor(val);
        const isSelected = unit.id === selectedUkUnit?.id;

        const customIcon = L.divIcon({
          className: 'custom-leaflet-marker-uk',
          html: `
            <div style="
              background-color: ${color};
              color: #ffffff;
              width: ${isSelected ? '40px' : '32px'};
              height: ${isSelected ? '40px' : '32px'};
              border-radius: 9999px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 800;
              font-size: ${isSelected ? '10px' : '9px'};
              border: ${isSelected ? '3px solid #ffffff' : '2px dashed rgba(255,255,255,0.9)'};
              box-shadow: 0 4px 12px rgba(0,0,0,0.35);
              cursor: pointer;
            ">
              <span>${unit.code.substring(0, 3)}</span>
            </div>
          `,
          iconSize: [isSelected ? 40 : 32, isSelected ? 40 : 32],
          iconAnchor: [isSelected ? 20 : 16, isSelected ? 20 : 16]
        });

        const marker = L.marker([unit.lat, unit.lng], { icon: customIcon });
        marker.on('click', () => {
          setSelectedUkAuthorityId(unit.id);
        });

        const popupContent = `
          <div style="padding: 6px; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 220px; max-width: 265px;">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 4px;">
              <strong style="font-size: 13.5px; color: #fff;">${unit.name}</strong>
              <span style="font-size: 10px; color: #818cf8; text-transform: uppercase;">${unit.countryName}</span>
            </div>
            <div style="margin: 6px 0; background: rgba(0,0,0,0.25); padding: 6px 8px; border-radius: 8px;">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                <span style="font-size: 10.5px; color: #94a3b8;">${localizedIndicatorName}</span>
                <span style="background: rgba(245,158,11,0.22); color: #fbbf24; padding: 1.5px 5px; border-radius: 4px; font-size: 9px; font-weight: 700;">${t('mapSyntheticModelBadge')}</span>
              </div>
              <span style="font-size: 19px; font-weight: 800; color: ${color};">${val} ${currentIndicatorMeta.unit}</span>
            </div>
            <div style="font-size: 10px; color: #cbd5e1; line-height: 1.45;">
              <div>• <strong>ONS/GSS:</strong> ${unit.code}</div>
              <div>• <strong>${t('dataQuality')}:</strong> ${getLocalizedDataQuality(unit.dataQuality, language)}</div>
            </div>
          </div>
        `;
        marker.bindPopup(popupContent, { offset: [0, -10] });
        markersGroup.addLayer(marker);
      });
    }
  }, [
    allProvincesList,
    currentIndicatorMeta,
    selectedProvinceId,
    selectedDistrictId,
    selectedRegion,
    selectedCountry,
    selectedProvince,
    ukUnits,
    selectedUkUnit,
    getColor,
    setSelectedProvinceId,
    setSelectedDistrictId,
    setSelectedUkAuthorityId,
    localizedIndicatorName,
    language,
    t
  ]);

  const activeMetricValue = selectedCountry === 'TR'
    ? (selectedProvince.indicators[currentIndicatorMeta.id] ?? 0)
    : (selectedUkUnit?.indicators[currentIndicatorMeta.id] ?? 0);
  const activeColor = getColor(activeMetricValue);
  const activeTileDef = TILE_PROVIDERS[mapTileMode] || TILE_PROVIDERS.street;
  const activeDistrict = selectedProvince.districts.find((d) => d.id === selectedDistrictId);

  const renderLegendContent = () => (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between gap-4 font-bold text-slate-800 dark:text-slate-200 text-[11px] border-b border-slate-100 dark:border-slate-800 pb-1.5">
        <span>{currentIndicatorMeta.shortName} {t('mapScaleLabel')}</span>
        <span className="font-mono text-[10px] opacity-75">{currentIndicatorMeta.unit}</span>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-1.5">
          <div
            className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-xs shrink-0"
            style={{ backgroundColor: currentIndicatorMeta.colorScale.lowColor }}
          />
          <span className="text-[10px] text-slate-600 dark:text-slate-300 font-medium">
            {currentIndicatorMeta.colorScale.invert ? t('mapLegendLowInvert') : t('mapLegendLow')} (&lt; {currentIndicatorMeta.colorScale.min})
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-xs shrink-0"
            style={{ backgroundColor: currentIndicatorMeta.colorScale.midColor }}
          />
          <span className="text-[10px] text-slate-600 dark:text-slate-300 font-medium">
            {t('mapLegendMid')}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-xs shrink-0"
            style={{ backgroundColor: currentIndicatorMeta.colorScale.highColor }}
          />
          <span className="text-[10px] text-slate-600 dark:text-slate-300 font-medium">
            {currentIndicatorMeta.colorScale.invert ? t('mapLegendHighInvert') : t('mapLegendHigh')} (&gt; {currentIndicatorMeta.colorScale.max})
          </span>
        </div>
      </div>

      <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 space-y-1 text-[9.5px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full border-2 border-dashed border-amber-500 shrink-0" />
          <span>{t('mapSyntheticModelBadge')}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full border border-slate-400 bg-slate-200 dark:bg-slate-700 shrink-0" />
          <span>{t('mapDistrictSchematicPin')}</span>
        </div>
        <div className="text-[9px] text-slate-400 dark:text-slate-500 leading-snug pt-0.5">
          {t('mapMarkerBasedNote')}
        </div>
        {userLocation && (
          <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0" />
            <span>{t('mapYourGpsLocation')}</span>
          </div>
        )}
      </div>
    </div>
  );

  const renderLocationDetailBody = () => {
    if (selectedCountry === 'TR') {
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <div className="min-w-0">
              <span className="text-[10px] font-mono text-teal-600 dark:text-teal-400 font-bold uppercase tracking-wider block">
                {t('mapSelectedProvinceHeader')}
              </span>
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5 truncate">
                <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="truncate">{selectedProvince.name}</span>
                <span className="text-xs font-mono font-normal text-slate-400">({selectedProvince.plate})</span>
              </h3>
            </div>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold shrink-0">
              {getLocalizedRegionName(selectedProvince.region, language)}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                {localizedIndicatorName}
              </span>
              <DemoBadge variant="compact" />
            </div>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-2xl font-black tabular-nums" style={{ color: activeColor }}>
                {activeMetricValue}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {currentIndicatorMeta.unit}
              </span>
            </div>
            {currentIndicatorMeta.whoStandard && (
              <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block mt-1">
                {t('mapWhoThreshold')}: <strong>{currentIndicatorMeta.whoStandard}</strong>
              </span>
            )}
          </div>

          {selectedProvince.environmentalFocus && (
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 text-[11px] space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 block">
                {t('mapProvinceFocusTitle')}
              </span>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedProvince.environmentalFocus}
              </p>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span>{t('mapDistrictSelectLabel')} ({selectedProvince.districts.length})</span>
              <span className="text-[9.5px] text-teal-600 dark:text-teal-400 font-normal font-mono tabular-nums">
                {selectedProvince.districts.filter((d) => d.hasReliableData).length} {t('mapDistrictWithStation')}
              </span>
            </label>
            <select
              value={selectedDistrictId || ''}
              onChange={(e) => setSelectedDistrictId(e.target.value || null)}
              className="w-full min-h-[40px] px-2.5 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
            >
              <option value="">{t('allDistricts')}</option>
              {selectedProvince.districts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} {d.hasReliableData ? `✓ (${t('mapStationAvailable')})` : `— (${t('mapProvinceLevel')})`}
                </option>
              ))}
            </select>
          </div>

          {activeDistrict && (
            <div className="p-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200/60 dark:border-teal-800/60 text-[11px] text-teal-900 dark:text-teal-200 space-y-1">
              <div className="font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>{t('mapSelectedDistrict')}: {activeDistrict.name}</span>
              </div>
              <p className="text-[10.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('riLocationUnavailableAtRes')}
              </p>
            </div>
          )}

          {inspectedCoord && (
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-[10.5px] font-mono tabular-nums text-slate-600 dark:text-slate-300 flex items-center justify-between">
              <span>{t('mapClickedPoint')}: {inspectedCoord.lat}, {inspectedCoord.lng}</span>
              <button
                type="button"
                onClick={() => setInspectedCoord(null)}
                className="text-slate-400 hover:text-slate-200 font-bold ml-2 p-1"
                aria-label={t('close')}
              >
                ✕
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={openRegionalReport}
            className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t('riGenerateReportBtn')}</span>
          </button>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[10.5px] text-slate-500 dark:text-slate-400 space-y-1">
            <div>• <strong>{t('dataQuality')}:</strong> <span className="font-semibold text-amber-700 dark:text-amber-300">{getLocalizedDataQuality(selectedProvince.dataQuality, language)}</span> • <strong>{t('mapPeriodLabel')}:</strong> {selectedProvince.observationPeriod}</div>
            <div className="text-[10px] text-slate-400 dark:text-slate-500 leading-snug">
              {t('mapApproxDistrictCoordNote')}
            </div>
          </div>
        </div>
      );
    }

    if (!selectedUkUnit) return null;

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
          <div className="min-w-0">
            <span className="text-[10px] font-mono text-indigo-500 font-bold uppercase block">
              {t('mapUkRepresentativeHeader')}
            </span>
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5 truncate">
              <Building className="w-4 h-4 text-indigo-500 shrink-0" />
              <span className="truncate">{selectedUkUnit.name}</span>
            </h3>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono font-medium shrink-0">
            {selectedUkUnit.code}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
              {localizedIndicatorName}
            </span>
            <DemoBadge variant="compact" />
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl font-black tabular-nums" style={{ color: activeColor }}>
              {selectedUkUnit.indicators[currentIndicatorMeta.id] ?? '—'}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {currentIndicatorMeta.unit}
            </span>
          </div>
        </div>

        <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
          <div>• <strong>{t('region')}:</strong> {selectedUkUnit.regionName} ({selectedUkUnit.countryName})</div>
          <div>• <strong>{t('dataQuality')}:</strong> <span className="font-semibold text-amber-700 dark:text-amber-300">{getLocalizedDataQuality(selectedUkUnit.dataQuality, language)}</span></div>
          <div>• <strong>{t('mapPopulation')}:</strong> {selectedUkUnit.population.toLocaleString(localeTag)}</div>
        </div>

        <button
          type="button"
          onClick={openRegionalReport}
          className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>{t('riGenerateReportBtn')}</span>
        </button>

        <div className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60 text-[10px] text-indigo-900 dark:text-indigo-200 leading-relaxed">
          {t('mapUkRepresentativeNote')}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md bg-white dark:bg-[#101B2D] transition-all duration-300 ${
        isFullscreen ? 'fixed inset-2 sm:inset-4 z-50 rounded-2xl shadow-2xl flex flex-col' : 'w-full'
      }`}
    >
      {/* Top Map Header / Country, Tile Switcher & Action Controls */}
      <div className="px-3 sm:px-4 py-2.5 sm:py-3 bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 z-20 relative">
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-1.5 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 shrink-0">
            <Globe className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex flex-wrap items-center gap-1.5">
              <span className="truncate">
                {selectedCountry === 'TR' ? t('mapTitleTr') : t('mapTitleUk')}
              </span>
              <DemoBadge variant="compact" />
            </h2>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
              {t('mapSelectedIndicator')}: <strong>{localizedIndicatorName} ({currentIndicatorMeta.unit})</strong>
            </span>
          </div>
        </div>

        {/* Scrollable Action Bar on Mobile, Wrapped on Desktop */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 sm:pb-0 -mx-1 px-1 no-scrollbar">
          {/* Map Tile Mode Selector */}
          <div className="flex items-center shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800/90 p-1 border border-slate-200 dark:border-slate-700 text-xs">
            {(
              [
                { id: 'street' as MapTileMode, icon: MapIcon },
                { id: 'satellite' as MapTileMode, icon: Globe },
                { id: 'satellite_labels' as MapTileMode, icon: Layers },
                { id: 'topo' as MapTileMode, icon: Activity }
              ]
            ).map((mode) => {
              const Icon = mode.icon;
              const isActive = mapTileMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setMapTileMode(mode.id)}
                  className={`min-h-[34px] px-2 sm:px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{t(TILE_PROVIDERS[mode.id].labelKey)}</span>
                </button>
              );
            })}
          </div>

          {/* User Geolocation Controls */}
          <div className="flex items-center shrink-0 gap-1 bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={handleRequestUserLocation}
              disabled={isLocating}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                userLocation
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-900/40'
              }`}
              title={t('mapLocateMe')}
            >
              <Navigation className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin text-blue-400' : ''}`} />
              <span>{isLocating ? t('mapLocating') : userLocation ? t('mapLocationActive') : t('mapLocateMe')}</span>
            </button>

            {userLocation && (
              <>
                <button
                  type="button"
                  onClick={handleFlyToUserLocation}
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition cursor-pointer"
                  title={t('mapFlyToLocation')}
                  aria-label={t('mapFlyToLocation')}
                >
                  <Crosshair className="w-3.5 h-3.5 text-blue-500" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowLocation(!showLocation)}
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition cursor-pointer"
                  title={t('mapToggleLocationPin')}
                  aria-label={t('mapToggleLocationPin')}
                >
                  {showLocation ? <Eye className="w-3.5 h-3.5 text-emerald-500" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              </>
            )}
          </div>

          {/* Country Quick Switcher */}
          <div className="flex items-center shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 text-xs">
            <button
              type="button"
              onClick={() => setSelectedCountry('TR')}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                selectedCountry === 'TR'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setSelectedCountry('GB')}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                selectedCountry.startsWith('GB')
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              UK
            </button>
          </div>

          {selectedCountry.startsWith('GB') && (
            <div className="flex items-center shrink-0 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 p-1 border border-indigo-200 dark:border-indigo-800 text-[11px]">
              {[
                { code: 'GB' as const, label: 'ALL' },
                { code: 'GB-ENG' as const, label: 'ENG' },
                { code: 'GB-SCT' as const, label: 'SCT' },
                { code: 'GB-WLS' as const, label: 'WLS' },
                { code: 'GB-NIR' as const, label: 'NIR' }
              ].map((uk) => (
                <button
                  key={uk.code}
                  type="button"
                  onClick={() => setSelectedCountry(uk.code)}
                  className={`min-h-[32px] px-2 py-0.5 rounded-lg font-bold transition cursor-pointer ${
                    selectedCountry === uk.code
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60'
                  }`}
                >
                  {uk.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => initMap()}
            className="min-h-[38px] min-w-[38px] shrink-0 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
            title={t('mapRefreshTitle')}
            aria-label={t('mapRefreshTitle')}
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="min-h-[38px] min-w-[38px] shrink-0 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
            title={isFullscreen ? t('mapFullscreenExit') : t('mapFullscreenEnter')}
            aria-label={isFullscreen ? t('mapFullscreenExit') : t('mapFullscreenEnter')}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Geolocation Alert or Error Notification Banner */}
      {locationError && (
        <div className="px-3 sm:px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 text-amber-800 dark:text-amber-200 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="leading-snug">{locationError}</span>
          </div>
          <button
            type="button"
            onClick={() => setLocationError(null)}
            className="text-[11px] underline font-semibold hover:opacity-80 shrink-0"
          >
            {t('close')}
          </button>
        </div>
      )}

      {/* Main Map Canvas Area (Adaptive mobile height so controls are never obscured) */}
      <div
        className={`relative w-full bg-slate-100 dark:bg-slate-900 ${
          isFullscreen ? 'flex-1 min-h-[360px]' : 'h-[52vh] min-h-[320px] max-h-[480px] lg:h-[620px] lg:max-h-none'
        }`}
      >
        {isLoading && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-white/75 dark:bg-[#101B2D]/85 backdrop-blur-xs px-4 text-center">
            <RefreshCw className="w-8 h-8 text-teal-600 animate-spin mb-2" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {t('mapLoadingText')}
            </span>
          </div>
        )}

        {mapError && (
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-white dark:bg-[#101B2D] p-6 text-center space-y-3">
            <AlertTriangle className="w-10 h-10 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{mapError}</h3>
            <p className="text-xs text-slate-500 max-w-md">{t('mapErrorHint')}</p>
            <button
              type="button"
              onClick={() => {
                setMapTileMode('street');
                initMap();
              }}
              className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold shadow-md hover:bg-teal-700 transition"
            >
              {t('mapLoadNormalBtn')}
            </button>
          </div>
        )}

        {/* Dedicated Leaflet DOM Container */}
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* DESKTOP ONLY: Floating Detail Panel (Right Top) */}
        <div className="hidden lg:block absolute top-4 right-4 z-20 w-80 p-4 rounded-2xl bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 shadow-xl pointer-events-auto max-h-[560px] overflow-y-auto">
          {renderLocationDetailBody()}
        </div>

        {/* DESKTOP ONLY: Map Legend Overlay (Left Bottom) */}
        <div className="hidden lg:block absolute bottom-6 left-4 z-20 p-3 rounded-2xl bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 shadow-lg pointer-events-auto max-w-[280px]">
          {renderLegendContent()}
        </div>

        {/* MOBILE ONLY: Collapsible Legend Toggle Pill (Bottom Left, unobtrusive) */}
        <div className="lg:hidden absolute bottom-8 left-2.5 z-20 pointer-events-auto">
          {!mobileLegendOpen ? (
            <button
              type="button"
              onClick={() => setMobileLegendOpen(true)}
              className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-md text-[11px] font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" />
              <span>{t('mapLegendToggle')}</span>
            </button>
          ) : (
            <div className="w-[260px] max-w-[calc(100vw-2.5rem)] p-3 rounded-2xl bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-xl relative">
              <button
                type="button"
                onClick={() => setMobileLegendOpen(false)}
                aria-label={t('close')}
                className="absolute top-2 right-2 p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
              {renderLegendContent()}
            </div>
          )}
        </div>

        {/* Dynamic Legal & License Attribution Badge (Right Bottom) */}
        <div className="absolute bottom-1.5 right-1.5 z-20 px-2 py-0.5 rounded-md bg-black/70 text-white text-[9px] pointer-events-none max-w-[72%] sm:max-w-sm truncate">
          <span>{t('mapLayerLabel')}: {t(activeTileDef.labelKey)} &bull; {activeTileDef.plainAttribution}</span>
        </div>
      </div>

      {/* MOBILE / TABLET ONLY: Clean Expandable Location Bottom Sheet (never overlaps map canvas) */}
      <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#17263D]">
        {/* Always-visible compact summary bar */}
        <div className="px-3.5 py-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileSheetExpanded((prev) => !prev)}
            className="flex-1 min-w-0 text-left flex items-center gap-2.5"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-xs shrink-0 shadow-xs"
              style={{ backgroundColor: activeColor }}
            >
              {selectedCountry === 'TR' ? selectedProvince.plate : selectedUkUnit?.code.substring(0, 3)}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-black text-slate-900 dark:text-white truncate">
                {selectedCountry === 'TR'
                  ? `${selectedProvince.name}${activeDistrict ? ` • ${activeDistrict.name}` : ''}`
                  : selectedUkUnit?.name}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {currentIndicatorMeta.shortName}: <strong style={{ color: activeColor }}>{activeMetricValue} {currentIndicatorMeta.unit}</strong>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={openRegionalReport}
              className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-teal-600 text-white text-[11px] font-bold flex items-center gap-1 shadow-xs"
              title={t('riGenerateReportBtn')}
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileSheetExpanded((prev) => !prev)}
              className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-bold flex items-center gap-1 border border-slate-200 dark:border-slate-700"
            >
              <span>{mobileSheetExpanded ? t('mapSheetCollapse') : t('mapSheetOpenDetails')}</span>
              {mobileSheetExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Expanded detail sheet */}
        {mobileSheetExpanded && (
          <div className="px-3.5 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            {renderLocationDetailBody()}
          </div>
        )}
      </div>
    </div>
  );
};
