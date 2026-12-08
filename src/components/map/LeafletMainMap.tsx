import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { ProvinceData, MapTileMode } from '../../types';
import { UniversalAdminUnit } from '../../types/geography';
import { ALL_INTERNATIONAL_ADMIN_UNITS } from '../../data/internationalDataset';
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
  Radio,
  Activity,
  CheckCircle2,
  HelpCircle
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
  name: string;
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
    name: 'Normal Harita',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    plainAttribution: '© OpenStreetMap contributors',
    maxZoom: 19,
    subdomains: ['a', 'b', 'c']
  },
  satellite: {
    id: 'satellite',
    name: 'Uydu Görünümü',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Esri, Maxar, Earthstar Geographics, GIS User Community',
    plainAttribution: 'Tiles © Esri — World Imagery',
    maxZoom: 18
  },
  satellite_labels: {
    id: 'satellite_labels',
    name: 'Uydu + Etiketler',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    overlayUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Imagery + Boundaries & Places',
    plainAttribution: 'Tiles © Esri — Imagery + Boundaries & Places',
    maxZoom: 18
  },
  topo: {
    id: 'topo',
    name: 'Arazi / Topografik',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; World Topographic Map',
    plainAttribution: 'Tiles © Esri — World Topographic Map',
    maxZoom: 18
  }
};

export const LeafletMainMap: React.FC = () => {
  const {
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
    mapTileMode,
    setMapTileMode,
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
  const [selectedUnit, setSelectedUnit] = useState<UniversalAdminUnit | null>(null);

  // User Geolocation States
  const [userLocation, setUserLocation] = useState<UserLocationState | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [showLocation, setShowLocation] = useState<boolean>(true);
  const [isInspectorMode, setIsInspectorMode] = useState<boolean>(false);
  const [inspectedCoord, setInspectedCoord] = useState<{ lat: number; lng: number } | null>(null);

  const mapTileModeRef = useRef<MapTileMode>(mapTileMode);
  mapTileModeRef.current = mapTileMode;
  const fallbackTriggeredRef = useRef<boolean>(false);

  // Color calculation based on indicator meta
  // Note: indicators with `invert: true` already define lowColor as high-risk (red) and highColor as ideal (green),
  // so mapping ratio directly to lowColor -> midColor -> highColor produces the accurate semantic scale.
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

    // Remove existing overlay if any
    if (overlayTileLayerRef.current) {
      map.removeLayer(overlayTileLayerRef.current);
      overlayTileLayerRef.current = null;
    }

    // Replace base layer cleanly so subdomains and maxZoom always match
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
        console.warn(`Tile provider ${mode} failed, falling back to OSM Street`);
        baseLayer.setUrl(TILE_PROVIDERS.street.url);
      }
    });

    baseLayer.addTo(map);
    baseLayer.bringToBack();
    baseTileLayerRef.current = baseLayer;

    // Add overlay if configured (e.g. satellite + labels)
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
      if (container.clientHeight === 0) {
        container.style.minHeight = '600px';
      }

      const isUk = selectedCountry.startsWith('GB');
      const ukCenters: Record<string, { center: L.LatLngExpression; zoom: number }> = {
        'GB': { center: [54.5, -2.8], zoom: 6 },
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

      // Apply initial tile layers using ref so mode changes don't destroy the map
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

      // Handle map click for inspector mode
      map.on('click', (e: L.LeafletMouseEvent) => {
        setInspectedCoord({ lat: Number(e.latlng.lat.toFixed(4)), lng: Number(e.latlng.lng.toFixed(4)) });
      });

      // Layout stabilization & invalidateSize
      requestAnimationFrame(() => {
        map.invalidateSize();
      });
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
          setIsLoading(false);
        }
      }, 150);

    } catch (err: any) {
      console.error('Leaflet initialization error:', err);
      setMapError('Açık harita altyapısı başlatılırken bir sorun oluştu.');
      setIsLoading(false);
    }
  }, [selectedCountry]);

  // Run initialization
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

  // React to mapTileMode changes dynamically
  useEffect(() => {
    updateTileLayers(mapTileMode);
  }, [mapTileMode, updateTileLayers]);

  // Geolocation Handler: Requests real browser position
  const handleRequestUserLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationError('Tarayıcınız konum servisini (Geolocation API) desteklemiyor.');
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

        // Auto zoom to user location smoothly
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo([latitude, longitude], 12, {
            duration: 1.5
          });
        }
      },
      (err) => {
        setIsLocating(false);
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setLocationError('Konum izni reddedildi. Dilerseniz listeden veya haritadan manuel seçim yapabilirsiniz.');
            break;
          case err.POSITION_UNAVAILABLE:
            setLocationError('Mevcut coğrafi konum bilgisine ulaşılamadı. Lütfen GPS/şebeke bağlantısını kontrol edin.');
            break;
          case err.TIMEOUT:
            setLocationError('Konum isteği zaman aşımına uğradı. Lütfen tekrar deneyin.');
            break;
          default:
            setLocationError('Konum alınırken bilinmeyen bir hata oluştu.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 30000
      }
    );
  }, []);

  // Fly to user location if already acquired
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

    // Semi-transparent accuracy circle in meters
    const accuracyCircle = L.circle([userLocation.lat, userLocation.lng], {
      radius: Math.min(Math.max(userLocation.accuracy, 50), 3000),
      color: '#3b82f6',
      fillColor: '#60a5fa',
      fillOpacity: 0.15,
      weight: 1.5,
      dashArray: '4, 4'
    });

    // Pulsating blue marker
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
      <div style="padding: 6px; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 200px;">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 4px;">
          <span style="display: inline-block; width: 8px; height: 8px; border-radius: 9999px; background: #3b82f6;"></span>
          <strong style="font-size: 13px; color: #fff;">Mevcut Konumunuz</strong>
        </div>
        <div style="font-size: 11px; color: #cbd5e1; line-height: 1.4;">
          <div>• <strong>Enlem / Boylam:</strong> ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}</div>
          <div>• <strong>Konum Hassasiyeti:</strong> &plusmn;${Math.round(userLocation.accuracy)} metre</div>
          <div>• <strong>Tespit Zamanı:</strong> ${new Date(userLocation.timestamp).toLocaleTimeString('tr-TR')}</div>
          <div style="margin-top: 4px; padding: 4px; background: rgba(59,130,246,0.15); border-radius: 6px; color: #93c5fd; font-size: 10px;">
            En yakın çevre ve hava kalitesi verileri otomatik eşleştirilir.
          </div>
        </div>
      </div>
    `, { offset: [0, -10] });

    userLocGroup.addLayer(accuracyCircle);
    userLocGroup.addLayer(userMarker);
  }, [userLocation, showLocation]);

  // Auto-pan / fly to selected province or district when selections change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (selectedCountry === 'TR') {
      if (selectedDistrictId && selectedProvince.districts) {
        const foundDistrict = selectedProvince.districts.find(d => d.id === selectedDistrictId);
        if (foundDistrict && foundDistrict.lat && foundDistrict.lng) {
          map.flyTo([foundDistrict.lat, foundDistrict.lng], 11, { duration: 1.0 });
          return;
        }
      }

      // Fallback or province default
      if (selectedProvince && selectedProvince.lat && selectedProvince.lng) {
        map.flyTo([selectedProvince.lat, selectedProvince.lng], 8, { duration: 1.0 });
      }
    }
  }, [selectedProvinceId, selectedDistrictId, selectedCountry, selectedProvince]);

  // Render province & district station markers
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

        // Visual distinction: marker-based synthetic demo indicators (never mislabeled as in-situ verified stations)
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
              width: ${isSelected ? '42px' : '32px'};
              height: ${isSelected ? '42px' : '32px'};
              border-radius: 9999px;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              font-weight: 800;
              font-size: ${isSelected ? '11px' : '9.5px'};
              border: ${markerBorder};
              box-shadow: 0 4px 14px rgba(0,0,0,0.4);
              transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
              cursor: pointer;
            ">
              <span style="line-height: 1">${prov.plate}</span>
            </div>
          `,
          iconSize: [isSelected ? 42 : 32, isSelected ? 42 : 32],
          iconAnchor: [isSelected ? 21 : 16, isSelected ? 21 : 16]
        });

        const marker = L.marker([prov.lat, prov.lng], { icon: customIcon });

        marker.on('click', () => {
          setSelectedProvinceId(prov.id);
          const firstValidDistrict = prov.districts.find((d) => d.hasReliableData) || prov.districts[0];
          setSelectedDistrictId(firstValidDistrict ? firstValidDistrict.id : null);
        });

        const statusBadge = `<span style="background: rgba(245,158,11,0.22); color: #fbbf24; padding: 2px 6px; border-radius: 4px; font-size: 9.5px; font-weight: 700;">${t('mapSyntheticModelBadge')}</span>`;

        const popupContent = `
          <div style="padding: 6px; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 245px; max-width: 300px;">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 4px;">
              <strong style="font-size: 14px; color: #fff;">${prov.name} (${prov.plate})</strong>
              <span style="font-size: 10px; color: #5eead4; text-transform: uppercase;">${prov.region}</span>
            </div>
            <div style="margin: 6px 0; background: rgba(0,0,0,0.3); padding: 6px 8px; border-radius: 8px;">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                <span style="font-size: 10.5px; color: #94a3b8;">${currentIndicatorMeta.name}</span>
                ${statusBadge}
              </div>
              <span style="font-size: 20px; font-weight: 800; color: ${color}; display: block; margin-top: 2px; font-variant-numeric: tabular-nums;">
                ${val} ${currentIndicatorMeta.unit}
              </span>
            </div>
            ${prov.environmentalFocus ? `<div style="font-size: 10.5px; color: #e2e8f0; background: rgba(20,184,166,0.12); border: 1px solid rgba(20,184,166,0.28); padding: 6px 8px; border-radius: 7px; margin-bottom: 6px; line-height: 1.4;"><strong style="color: #5eead4;">İl Çevresel Odağı (Nitel Profil):</strong> ${prov.environmentalFocus}</div>` : ''}
            <div style="font-size: 10px; color: #cbd5e1; line-height: 1.45;">
              <div>• <strong>${t('dataSource')}:</strong> ${prov.dataSource}</div>
              <div>• <strong>${t('dataQuality')}:</strong> ${prov.dataQuality} • <strong>Periyot:</strong> ${prov.observationPeriod}</div>
              <div>• <strong>Görselleştirme:</strong> İşaretçi Tabanlı WGS84 İl Merkezi (${prov.lat.toFixed(4)}, ${prov.lng.toFixed(4)}) — Poligon Değildir</div>
            </div>
          </div>
        `;
        marker.bindPopup(popupContent, { offset: [0, -10] });

        markersGroup.addLayer(marker);
      });

      // Render district child pins when a province is active and has districts with schematic visualization coords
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
            <div style="padding: 6px; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 230px; max-width: 280px;">
              <strong style="font-size: 13px; color: #fff;">${dist.name} (${selectedProvince.name})</strong>
              ${dist.researchGroup ? `<div style="margin-top: 3px; font-size: 10px; color: #5eead4; font-weight: 600;">Araştırma Grubu: ${dist.researchGroup}</div>` : ''}
              <div style="margin: 4px 0; font-size: 10px; color: #fbbf24; font-weight: 600;">
                ○ Yaklaşık Görselleştirme Koordinatı (Şematik Ofset — Doğrulanmış Sentroid/Poligon Değildir)
              </div>
              <p style="font-size: 10.5px; color: #cbd5e1; margin-top: 4px; line-height: 1.4;">${dist.notes || ''}</p>
              ${dist.dataLevelNote ? `<p style="font-size: 9.5px; color: #94a3b8; margin-top: 4px; border-top: 1px solid rgba(255,255,255,0.12); padding-top: 4px;">${dist.dataLevelNote}</p>` : ''}
            </div>
          `, { offset: [0, -8] });

          markersGroup.addLayer(dMarker);
        });
      }

    } else {
      // United Kingdom Representative Local Authority Marker Locations (9 total: 5 ENG, 2 SCT, 1 WLS, 1 NIR)
      // Full official UK administrative reference lists (9+32+22+11) are in UK_ADMIN_HIERARCHY (International Comparison).
      const ukUnits = selectedCountry === 'GB'
        ? ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode.startsWith('GB'))
        : ALL_INTERNATIONAL_ADMIN_UNITS.filter((u) => u.countryCode === selectedCountry);

      if (ukUnits.length > 0) {
        setSelectedUnit((prev) =>
          prev && ukUnits.some((u) => u.id === prev.id) ? prev : ukUnits[0]
        );
      }

      ukUnits.forEach((unit) => {
        const val = unit.indicators[currentIndicatorMeta.id] ?? 0;
        const color = getColor(val);

        const customIcon = L.divIcon({
          className: 'custom-leaflet-marker-uk',
          html: `
            <div style="
              background-color: ${color};
              color: #ffffff;
              width: 32px;
              height: 32px;
              border-radius: 9999px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 800;
              font-size: 9px;
              border: 2px dashed rgba(255,255,255,0.9);
              box-shadow: 0 4px 10px rgba(0,0,0,0.3);
              cursor: pointer;
            ">
              <span>${unit.code.substring(0, 3)}</span>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });

        const marker = L.marker([unit.lat, unit.lng], { icon: customIcon });

        marker.on('click', () => {
          setSelectedUnit(unit);
          map.setView([unit.lat, unit.lng], 9, { animate: true });
        });

        const popupContent = `
          <div style="padding: 6px; font-family: 'Plus Jakarta Sans', sans-serif; min-width: 230px; max-width: 280px;">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 4px;">
              <strong style="font-size: 14px; color: #fff;">${unit.name}</strong>
              <span style="font-size: 10px; color: #818cf8; text-transform: uppercase;">${unit.countryName}</span>
            </div>
            <div style="margin: 6px 0; background: rgba(0,0,0,0.25); padding: 6px 8px; border-radius: 8px;">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                <span style="font-size: 10.5px; color: #94a3b8;">${currentIndicatorMeta.name}</span>
                <span style="background: rgba(245,158,11,0.22); color: #fbbf24; padding: 1.5px 5px; border-radius: 4px; font-size: 9px; font-weight: 700;">${t('mapSyntheticModelBadge')}</span>
              </div>
              <span style="font-size: 20px; font-weight: 800; color: ${color};">${val} ${currentIndicatorMeta.unit}</span>
            </div>
            <div style="font-size: 10px; color: #cbd5e1; line-height: 1.45;">
              <div>• <strong>ONS/GSS Code:</strong> ${unit.code}</div>
              <div>• <strong>Bölge:</strong> ${unit.regionName || 'N/A'}</div>
              <div>• <strong>Veri Kalitesi:</strong> ${unit.dataQuality} (Canlı AURN akışı değildir)</div>
              <div>• <strong>Harita Kapsamı:</strong> Temsili BK İşaretçisi (9 temsili nokta; tüm BK yerel otoriteleri çizili değildir)</div>
            </div>
          </div>
        `;
        marker.bindPopup(popupContent, { offset: [0, -10] });

        markersGroup.addLayer(marker);
      });
    }
  }, [allProvincesList, currentIndicatorMeta, selectedProvinceId, selectedDistrictId, selectedRegion, selectedCountry, getColor, setSelectedProvinceId, setSelectedDistrictId, selectedProvince, t]);

  const activeProvinceValue = selectedProvince.indicators[currentIndicatorMeta.id] ?? 0;
  const activeColor = getColor(activeProvinceValue);
  const activeTileDef = TILE_PROVIDERS[mapTileMode] || TILE_PROVIDERS.street;

  return (
    <div className={`relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md bg-white dark:bg-[#101B2D] transition-all duration-300 ${
      isFullscreen ? 'fixed inset-4 z-50 rounded-2xl shadow-2xl' : 'w-full'
    }`}>
      {/* Top Map Header / Country, Tile Switcher & Action Controls */}
      <div className="px-4 py-3 bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 z-20 relative">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span>{selectedCountry === 'TR' ? 'Türkiye Çevresel Sağlık Haritası' : 'Birleşik Krallık Çevresel Sağlık Haritası'}</span>
              <DemoBadge variant="compact" />
            </h2>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
              Seçili Gösterge: <strong>{currentIndicatorMeta.name} ({currentIndicatorMeta.unit})</strong>
            </span>
          </div>
        </div>

        {/* Right Action Bar: Map Mode Selector + Geolocation + Utility Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Map Tile Mode Selector (Normal, Uydu, Uydu+Etiketler, Topo) */}
          <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800/90 p-1 border border-slate-200 dark:border-slate-700 text-xs">
            <button
              onClick={() => setMapTileMode('street')}
              className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1.5 transition ${
                mapTileMode === 'street'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="OpenStreetMap Standard"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>{t('mapTileStreet')}</span>
            </button>

            <button
              onClick={() => setMapTileMode('satellite')}
              className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1.5 transition ${
                mapTileMode === 'satellite'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Esri World Imagery"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{t('mapTileSatellite')}</span>
            </button>

            <button
              onClick={() => setMapTileMode('satellite_labels')}
              className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1.5 transition ${
                mapTileMode === 'satellite_labels'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Esri Imagery + Boundaries & Places"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t('mapTileSatelliteLabels')}</span>
            </button>

            <button
              onClick={() => setMapTileMode('topo')}
              className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1.5 transition ${
                mapTileMode === 'topo'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Esri World Topographic Map"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{t('mapTileTopo')}</span>
            </button>
          </div>

          {/* User Geolocation Controls */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              onClick={handleRequestUserLocation}
              disabled={isLocating}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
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
                  onClick={handleFlyToUserLocation}
                  className="p-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition"
                  title="Konumuma Git"
                >
                  <Crosshair className="w-3.5 h-3.5 text-blue-500" />
                </button>
                <button
                  onClick={() => setShowLocation(!showLocation)}
                  className="p-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition"
                  title={showLocation ? 'Konum İşaretçisini Gizle' : 'Konum İşaretçisini Göster'}
                >
                  {showLocation ? <Eye className="w-3.5 h-3.5 text-emerald-500" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              </>
            )}
          </div>

          {/* Country Quick Switcher */}
          <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 text-xs">
            <button
              onClick={() => setSelectedCountry('TR')}
              className={`px-2 py-1 rounded-lg font-semibold transition ${
                selectedCountry === 'TR'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              🇹🇷 TR
            </button>
            <button
              onClick={() => setSelectedCountry('GB')}
              className={`px-2 py-1 rounded-lg font-semibold transition ${
                selectedCountry.startsWith('GB')
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              🇬🇧 UK
            </button>
          </div>

          {selectedCountry.startsWith('GB') && (
            <div className="flex items-center rounded-xl bg-indigo-50 dark:bg-indigo-950/50 p-1 border border-indigo-200 dark:border-indigo-800 text-[11px]">
              {[
                { code: 'GB' as const, label: 'Tümü' },
                { code: 'GB-ENG' as const, label: 'ENG' },
                { code: 'GB-SCT' as const, label: 'SCT' },
                { code: 'GB-WLS' as const, label: 'WLS' },
                { code: 'GB-NIR' as const, label: 'NIR' }
              ].map((uk) => (
                <button
                  key={uk.code}
                  onClick={() => setSelectedCountry(uk.code)}
                  className={`px-2 py-0.5 rounded-lg font-bold transition ${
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
            onClick={() => initMap()}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            title="Haritayı Yenile"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            title={isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Geolocation Alert or Error Notification Banner */}
      {locationError && (
        <div className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 text-amber-800 dark:text-amber-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{locationError}</span>
          </div>
          <button
            onClick={() => setLocationError(null)}
            className="text-[11px] underline font-semibold hover:opacity-80"
          >
            Kapat
          </button>
        </div>
      )}

      {/* Main Map Canvas Area */}
      <div className="relative w-full h-[620px] bg-slate-100 dark:bg-slate-900">
        {isLoading && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-white/75 dark:bg-[#101B2D]/85 backdrop-blur-xs">
            <RefreshCw className="w-8 h-8 text-teal-600 animate-spin mb-2" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Açık Harita Altlığı ve İşaretçi Katmanları Yükleniyor...
            </span>
          </div>
        )}

        {mapError && (
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-white dark:bg-[#101B2D] p-6 text-center space-y-3">
            <AlertTriangle className="w-10 h-10 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{mapError}</h3>
            <p className="text-xs text-slate-500 max-w-md">
              Açık harita sunucusu yanıt vermemiş olabilir. Normal OpenStreetMap görünümüne geçebilirsiniz.
            </p>
            <button
              onClick={() => {
                setMapTileMode('street');
                initMap();
              }}
              className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold shadow-md hover:bg-teal-700 transition"
            >
              Normal Haritayı Yükle
            </button>
          </div>
        )}

        {/* Dedicated Leaflet DOM Container */}
        <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: '620px' }} />

        {/* Floating Detail Panel (Right Top) */}
        {selectedCountry === 'TR' ? (
          <div className="absolute top-4 right-4 z-20 w-80 p-4 rounded-2xl bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 shadow-xl space-y-3 pointer-events-auto max-h-[560px] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <div>
                <span className="text-[10px] font-mono text-teal-600 dark:text-teal-400 font-bold uppercase tracking-wider">
                  Seçili İl & İstasyon Ağı
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-teal-600" />
                  {selectedProvince.name}
                  <span className="text-xs font-mono font-normal text-slate-400">({selectedProvince.plate})</span>
                </h3>
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                {selectedProvince.region}
              </span>
            </div>

            {/* Active Indicator Metric Card */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  {currentIndicatorMeta.shortName} ({currentIndicatorMeta.category.toUpperCase()})
                </span>
                <DemoBadge variant="compact" />
              </div>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-2xl font-black text-slate-900 dark:text-white" style={{ color: activeColor }}>
                  {activeProvinceValue}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {currentIndicatorMeta.unit}
                </span>
              </div>
              {currentIndicatorMeta.whoStandard && (
                <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block mt-1">
                  DSÖ Eşiği: <strong>{currentIndicatorMeta.whoStandard}</strong>
                </span>
              )}
            </div>

            {/* Individualized Province Environmental Focus */}
            {selectedProvince.environmentalFocus && (
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 text-[11px] space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 block">
                  İle Özgü Çevresel Sağlık Odağı
                </span>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedProvince.environmentalFocus}
                </p>
              </div>
            )}

            {/* District level selector with verified station indicators */}
            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>İlçe Seçimi ({selectedProvince.districts.length} İlçe):</span>
                <span className="text-[9.5px] text-teal-600 dark:text-teal-400 font-normal font-mono tabular-nums">
                  {selectedProvince.districts.filter(d => d.hasReliableData).length} İstasyonlu
                </span>
              </label>
              <select
                value={selectedDistrictId || ''}
                onChange={(e) => setSelectedDistrictId(e.target.value || null)}
                className="w-full px-2.5 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
              >
                {selectedProvince.districts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} {d.hasReliableData ? '✓ (İstasyon Mevcut)' : '— (İl / Grid Düzeyi)'}
                  </option>
                ))}
              </select>
            </div>

            {/* Active District Notes & Honest Administrative Data Level */}
            {selectedDistrictId && (() => {
              const activeDist = selectedProvince.districts.find(d => d.id === selectedDistrictId);
              if (!activeDist) return null;
              return (
                <div className="p-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200/60 dark:border-teal-800/60 text-[11px] text-teal-900 dark:text-teal-200 space-y-1">
                  <div className="font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Seçili İlçe: {activeDist.name}</span>
                  </div>
                  {activeDist.researchGroup && (
                    <div className="text-[10px] font-mono text-teal-700 dark:text-teal-300 font-semibold">
                      Araştırma Grubu: {activeDist.researchGroup}
                    </div>
                  )}
                  <p className="text-[10.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeDist.notes}
                  </p>
                  {activeDist.dataLevelNote && (
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 pt-1 border-t border-teal-200/50 dark:border-teal-800/50">
                      {activeDist.dataLevelNote}
                    </p>
                  )}
                </div>
              );
            })()}

            {/* Inspected Coordinate info if user clicked */}
            {inspectedCoord && (
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-[10.5px] font-mono tabular-nums text-slate-600 dark:text-slate-300 flex items-center justify-between">
                <span>Tıklanan Nokta: {inspectedCoord.lat}, {inspectedCoord.lng}</span>
                <button
                  onClick={() => setInspectedCoord(null)}
                  className="text-slate-400 hover:text-slate-200 font-bold ml-2"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[10.5px] text-slate-500 dark:text-slate-400 space-y-1">
              <div>• <strong>{t('dataSource')}:</strong> {selectedProvince.dataSource}</div>
              <div>• <strong>{t('dataQuality')}:</strong> <span className="font-semibold text-amber-700 dark:text-amber-300">{selectedProvince.dataQuality}</span> • <strong>Periyot:</strong> {selectedProvince.observationPeriod}</div>
              <div className="text-[10px] text-slate-400 dark:text-slate-500 leading-snug pt-0.5">
                {selectedProvince.coordinateNote || t('mapApproxDistrictCoordNote')}
              </div>
            </div>
          </div>
        ) : (
          selectedUnit && (
            <div className="absolute top-4 right-4 z-20 w-80 p-4 rounded-2xl bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 shadow-xl space-y-3 pointer-events-auto">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <div>
                  <span className="text-[10px] font-mono text-indigo-500 font-bold uppercase">
                    UK Representative Marker (9 Points)
                  </span>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-indigo-500" />
                    {selectedUnit.name}
                  </h3>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                  {selectedUnit.code}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    {currentIndicatorMeta.shortName}
                  </span>
                  <DemoBadge variant="compact" />
                </div>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-2xl font-black text-slate-900 dark:text-white">
                    {selectedUnit.indicators[currentIndicatorMeta.id] ?? 'N/A'}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {currentIndicatorMeta.unit}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                <div>• <strong>Bölge:</strong> {selectedUnit.regionName} ({selectedUnit.countryName})</div>
                <div>• <strong>{t('dataQuality')}:</strong> <span className="font-semibold text-amber-700 dark:text-amber-300">{selectedUnit.dataQuality}</span></div>
                <div>• <strong>Nüfus:</strong> {selectedUnit.population.toLocaleString('tr-TR')}</div>
              </div>

              <div className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60 text-[10px] text-indigo-900 dark:text-indigo-200 leading-relaxed">
                {t('mapUkRepresentativeNote')}
              </div>
            </div>
          )
        )}

        {/* Map Legend Overlay & Station Type Distinction (Left Bottom) */}
        <div className="absolute bottom-6 left-4 z-20 p-3 rounded-2xl bg-white/95 dark:bg-[#17263D]/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 shadow-lg text-xs space-y-2 pointer-events-auto max-w-[280px]">
          <div className="flex items-center justify-between gap-4 font-bold text-slate-800 dark:text-slate-200 text-[11px] border-b border-slate-100 dark:border-slate-800 pb-1.5">
            <span>{currentIndicatorMeta.shortName} Skalası</span>
            <span className="font-mono text-[10px] opacity-75">{currentIndicatorMeta.unit}</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <div
                className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-xs shrink-0"
                style={{ backgroundColor: currentIndicatorMeta.colorScale.lowColor }}
              />
              <span className="text-[10px] text-slate-600 dark:text-slate-300 font-medium">
                {currentIndicatorMeta.colorScale.invert ? 'Olumsuz / Düşük' : 'Düşük Risk'} (&lt; {currentIndicatorMeta.colorScale.min})
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <div
                className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-xs shrink-0"
                style={{ backgroundColor: currentIndicatorMeta.colorScale.midColor }}
              />
              <span className="text-[10px] text-slate-600 dark:text-slate-300 font-medium">
                Orta Seviye
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <div
                className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-xs shrink-0"
                style={{ backgroundColor: currentIndicatorMeta.colorScale.highColor }}
              />
              <span className="text-[10px] text-slate-600 dark:text-slate-300 font-medium">
                {currentIndicatorMeta.colorScale.invert ? 'İdeal / Yüksek' : 'Yüksek Eşik'} (&gt; {currentIndicatorMeta.colorScale.max})
              </span>
            </div>
          </div>

          {/* Marker-based Visualization & Synthetic Provenance Guide */}
          <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 space-y-1 text-[9.5px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-dashed border-amber-500 shrink-0"></span>
              <span>{t('mapSyntheticModelBadge')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border border-slate-400 bg-slate-200 dark:bg-slate-700 shrink-0"></span>
              <span>İlçe Şematik Noktası (Yaklaşık Koordinat)</span>
            </div>
            <div className="text-[9px] text-slate-400 dark:text-slate-500 leading-snug pt-0.5">
              {t('mapMarkerBasedNote')}
            </div>
            {userLocation && (
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0"></span>
                <span>Mevcut GPS Konumunuz</span>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Legal & License Attribution Badge (Right Bottom) */}
        <div className="absolute bottom-2 right-2 z-20 px-2.5 py-1 rounded-md bg-black/70 text-white text-[9.5px] pointer-events-none max-w-sm truncate">
          <span>Harita Katmanı: {activeTileDef.name} &bull; {activeTileDef.plainAttribution}</span>
        </div>
      </div>
    </div>
  );
};
