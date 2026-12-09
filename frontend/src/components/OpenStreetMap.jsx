import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom Modern Sports Pin for OpenStreetMap
const createSportsIcon = (color = '#1F7A45', label = '🏟️') => {
  return L.divIcon({
    className: 'custom-leaflet-sports-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 38px;
        height: 38px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        border: 2px solid #FFFFFF;
      ">
        <span style="transform: rotate(45deg); font-size: 16px;">${label}</span>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -38]
  });
};

export const OpenStreetMap = ({
  center = [31.5204, 74.3587], // Default: Lahore center
  zoom = 12,
  markers = [],
  height = '380px',
  onMarkerClick
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Initialize Leaflet Map
      const map = L.map(mapContainerRef.current, {
        center,
        zoom,
        zoomControl: true,
        scrollWheelZoom: false
      });

      // OpenStreetMap standard tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Pakistan Sports Portal',
        maxZoom: 19
      }).addTo(map);

      markersLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    } else {
      mapInstanceRef.current.setView(center, zoom);
    }

    return () => {
      // Cleanup on unmount
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update markers when props change
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    markers.forEach((m) => {
      if (!m.latitude || !m.longitude) return;

      const icon = createSportsIcon(
        m.color || '#1F7A45',
        m.sport === 'Football / Futsal' ? '⚽' : m.sport === 'Badminton' ? '🏸' : '🏏'
      );

      const marker = L.marker([m.latitude, m.longitude], { icon });

      const popupContent = `
        <div style="font-family: sans-serif; min-width: 180px; padding: 4px;">
          <h4 style="margin: 0 0 4px 0; font-size: 14px; color: #1F7A45; font-weight: 700;">${m.title || m.name}</h4>
          <p style="margin: 0 0 6px 0; font-size: 12px; color: #1F7A45;">📍 ${m.venue || m.address || m.city}</p>
          ${m.fee ? `<p style="margin: 0 0 6px 0; font-size: 12px; font-weight: 600; color: #1F7A45;">PKR ${m.fee}</p>` : ''}
          ${m.hourlyRate ? `<p style="margin: 0 0 6px 0; font-size: 12px; font-weight: 600; color: #1F7A45;">PKR ${m.hourlyRate}/hr</p>` : ''}
          <div style="margin-top: 6px; font-size: 11px; color: #1F7A45; font-weight: 600;">Click to inspect details</div>
        </div>
      `;

      marker.bindPopup(popupContent);

      if (onMarkerClick) {
        marker.on('click', () => onMarkerClick(m));
      }

      markersLayerRef.current.addLayer(marker);
    });

    // Auto-fit bounds if multiple markers
    if (markers.length > 1) {
      const group = L.featureGroup(markersLayerRef.current.getLayers());
      try {
        mapInstanceRef.current.fitBounds(group.getBounds().pad(0.15));
      } catch (e) {
        // Fallback silently if bounds invalid
      }
    }
  }, [markers, onMarkerClick]);

  return (
    <div
      ref={mapContainerRef}
      style={{
        height,
        width: '100%',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        zIndex: 1
      }}
    />
  );
};

export default OpenStreetMap;
