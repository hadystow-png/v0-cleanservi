import React, { useEffect, useRef } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';

export interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
  color?: string;
  label?: string;
  isUser?: boolean;
}

interface AppMapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  markers?: MapMarker[];
  height?: number | string;
  width?: number | string;
  style?: any;
  draggable?: boolean;
  onLocationChange?: (lat: number, lng: number) => void;
  showRoute?: { from: { lat: number; lng: number }; to: { lat: number; lng: number } };
  interactive?: boolean;
  borderRadius?: number;
}

let leafletPromise: Promise<any> | null = null;

function ensureLeaflet(): Promise<any> {
  if (Platform.OS !== 'web') return Promise.resolve(null);
  const w = window as any;
  if (w.L) return Promise.resolve(w.L);
  if (leafletPromise) return leafletPromise;

  leafletPromise = new Promise((resolve, reject) => {
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      link.crossOrigin = '';
      document.head.appendChild(link);
    }
    if (!document.getElementById('leaflet-js')) {
      const script = document.createElement('script');
      script.id = 'leaflet-js';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      script.crossOrigin = '';
      script.onload = () => resolve((window as any).L);
      script.onerror = (e) => reject(e);
      document.head.appendChild(script);
    } else {
      const check = () => {
        if ((window as any).L) resolve((window as any).L);
        else setTimeout(check, 50);
      };
      check();
    }
  });
  return leafletPromise;
}

export default function AppMap({
  latitude,
  longitude,
  zoom = 15,
  markers = [],
  height = 200,
  width = '100%',
  style,
  draggable = false,
  onLocationChange,
  showRoute,
  interactive = true,
  borderRadius = 16,
}: AppMapProps) {
  const { theme, colors, t } = useApp();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markerLayerRef = useRef<any>(null);
  const centerMarkerRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const routeRef = useRef<any>(null);
  const onChangeRef = useRef(onLocationChange);
  onChangeRef.current = onLocationChange;

  // Init map (web only)
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    let cancelled = false;
    ensureLeaflet().then((L) => {
      if (cancelled || !L || !containerRef.current) return;
      if (mapRef.current) return;

      const map = L.map(containerRef.current, {
        zoomControl: interactive,
        dragging: interactive,
        scrollWheelZoom: interactive,
        doubleClickZoom: interactive,
        boxZoom: interactive,
        keyboard: interactive,
        touchZoom: interactive,
        attributionControl: false,
      }).setView([latitude, longitude], zoom);

      mapRef.current = map;
      markerLayerRef.current = L.layerGroup().addTo(map);
      addTileLayer(L, map);

      if (draggable) {
        const updateFromCenter = () => {
          const c = map.getCenter();
          if (centerMarkerRef.current) centerMarkerRef.current.setLatLng(c);
          if (onChangeRef.current) onChangeRef.current(c.lat, c.lng);
        };
        map.on('move', () => {
          if (centerMarkerRef.current) centerMarkerRef.current.setLatLng(map.getCenter());
        });
        map.on('moveend', updateFromCenter);

        const pinIcon = L.divIcon({
          className: 'app-center-pin',
          html: `<div style="
            width:32px;height:32px;border-radius:50% 50% 50% 0;
            background:${colors.primary.green};
            transform:rotate(-45deg);
            border:3px solid #fff;
            box-shadow:0 4px 12px rgba(0,0,0,0.3);
          "></div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
        });
        centerMarkerRef.current = L.marker([latitude, longitude], {
          icon: pinIcon,
          interactive: false,
        }).addTo(map);
      }
    });
    return () => {
      cancelled = true;
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch {}
        mapRef.current = null;
        markerLayerRef.current = null;
        centerMarkerRef.current = null;
        tileLayerRef.current = null;
        routeRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draggable, interactive]);

  // Update center
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (!mapRef.current) return;
    const cur = mapRef.current.getCenter();
    if (Math.abs(cur.lat - latitude) > 0.0001 || Math.abs(cur.lng - longitude) > 0.0001) {
      mapRef.current.setView([latitude, longitude], zoom);
    }
  }, [latitude, longitude, zoom]);

  // Update tiles when theme changes
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (!mapRef.current) return;
    ensureLeaflet().then((L) => {
      if (!mapRef.current) return;
      addTileLayer(L, mapRef.current);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  function addTileLayer(L: any, map: any) {
    if (tileLayerRef.current) {
      try {
        map.removeLayer(tileLayerRef.current);
      } catch {}
    }
    const url =
      theme === 'dark'
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
    tileLayerRef.current = L.tileLayer(url, {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);
  }

  // Update markers
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (!mapRef.current || !markerLayerRef.current) return;
    ensureLeaflet().then((L) => {
      if (!markerLayerRef.current) return;
      markerLayerRef.current.clearLayers();
      markers.forEach((m) => {
        const color = m.color || (m.isUser ? colors.primary.blue : colors.primary.green);
        const icon = L.divIcon({
          className: 'app-marker',
          html: `<div style="
            position:relative;
            width:36px;height:36px;
          ">
            <div style="
              position:absolute;inset:0;
              background:${color};
              border:3px solid #fff;
              border-radius:50%;
              box-shadow:0 2px 8px rgba(0,0,0,0.3);
              display:flex;align-items:center;justify-content:center;
              color:#fff;font-weight:bold;font-size:14px;
            ">${m.isUser ? '●' : '✓'}</div>
            ${
              m.isUser
                ? `<div style="position:absolute;inset:-12px;border-radius:50%;background:${color};opacity:0.2;animation:pulse 2s infinite"></div>`
                : ''
            }
          </div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        });
        const marker = L.marker([m.latitude, m.longitude], { icon });
        if (m.label) marker.bindTooltip(m.label, { direction: 'top', offset: [0, -10] });
        marker.addTo(markerLayerRef.current);
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markers, theme]);

  // Show route
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (!mapRef.current) return;
    ensureLeaflet().then((L) => {
      if (!mapRef.current) return;
      if (routeRef.current) {
        try {
          mapRef.current.removeLayer(routeRef.current);
        } catch {}
        routeRef.current = null;
      }
      if (!showRoute) return;
      routeRef.current = L.polyline(
        [
          [showRoute.from.lat, showRoute.from.lng],
          [showRoute.to.lat, showRoute.to.lng],
        ],
        {
          color: colors.primary.green,
          weight: 4,
          opacity: 0.8,
          dashArray: '10, 8',
        },
      ).addTo(mapRef.current);
      mapRef.current.fitBounds(routeRef.current.getBounds(), { padding: [40, 40] });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showRoute, theme]);

  // Inject pulse keyframes once
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (document.getElementById('app-map-keyframes')) return;
    const s = document.createElement('style');
    s.id = 'app-map-keyframes';
    s.innerHTML = `@keyframes pulse {
      0%{transform:scale(1);opacity:0.4}
      70%{transform:scale(2);opacity:0}
      100%{transform:scale(2);opacity:0}
    }
    .leaflet-control-attribution{display:none!important}
    .leaflet-container{font-family:inherit;background:${
      theme === 'dark' ? '#0F172A' : '#E5E7EB'
    }}`;
    document.head.appendChild(s);
  }, [theme]);

  if (Platform.OS !== 'web') {
    return (
      <View
        style={[
          {
            height: height as any,
            width: width as any,
            borderRadius,
            backgroundColor: colors.background.lightTeal,
            justifyContent: 'center',
            alignItems: 'center',
          },
          style,
        ]}
      >
        <Text style={{ color: colors.text.dark }}>{t('map')}</Text>
      </View>
    );
  }

  return (
    <View
      style={[
        {
          height: height as any,
          width: width as any,
          borderRadius,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <div
        ref={containerRef}
        style={{
          height: '100%',
          width: '100%',
          borderRadius,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
