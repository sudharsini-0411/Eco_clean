import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CHENNAI_CENTER, SAMPLE_COMPLAINTS, HEATMAP_POINTS, SEVERITY_COLORS, STATUS_COLORS } from '../services/mapData';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const BASE_TILE = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTR = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

function createComplaintIcon(severity) {
  const color = SEVERITY_COLORS[severity] || '#3b82f6';
  return L.divIcon({
    className: '',
    html: `<div style="width:28px;height:28px;background:${color};border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;">
      <div style="width:8px;height:8px;background:white;border-radius:50%;"></div>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -16],
  });
}

function createOfficerIcon() {
  return L.divIcon({
    className: '',
    html: `<div style="width:34px;height:34px;background:#3b82f6;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;font-size:16px;">👮</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -18],
  });
}

function initMap(container, center, zoom) {
  const map = L.map(container, { zoomControl: true, scrollWheelZoom: true });
  L.tileLayer(BASE_TILE, { attribution: TILE_ATTR, maxZoom: 19 }).addTo(map);
  map.setView(center, zoom);
  return map;
}

async function addHeatLayer(map, points) {
  if (!window.L || !window.L.heatLayer) {
    await import('leaflet.heat');
  }
  return L.heatLayer(points, { radius: 35, blur: 25, maxZoom: 17, gradient: { 0.3: '#22c55e', 0.6: '#f59e0b', 0.8: '#f97316', 1.0: '#ef4444' } }).addTo(map);
}

// ─── Dashboard Map ────────────────────────────────────────────────────────────
export function DashboardMap() {
  const ref = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (mapRef.current) return;
    const map = initMap(ref.current, CHENNAI_CENTER, 12);
    mapRef.current = map;

    addHeatLayer(map, HEATMAP_POINTS);

    SAMPLE_COMPLAINTS.forEach(c => {
      const statusColor = STATUS_COLORS[c.status] || '#94a3b8';
      const marker = L.marker([c.lat, c.lng], { icon: createComplaintIcon(c.severity) }).addTo(map);
      marker.bindPopup(`
        <div style="background:#1e293b;color:#f1f5f9;border-radius:10px;padding:14px;min-width:200px;font-family:Inter,sans-serif;">
          <div style="font-weight:700;font-size:14px;color:#22c55e;margin-bottom:8px;">🗑️ ${c.id}</div>
          <div style="display:grid;gap:5px;font-size:12px;">
            <div><span style="color:#94a3b8;">Waste Type:</span> <b>${c.wasteType}</b></div>
            <div><span style="color:#94a3b8;">Severity:</span> <b style="color:${SEVERITY_COLORS[c.severity]}">${c.severity}</b></div>
            <div><span style="color:#94a3b8;">Status:</span> <b style="color:${statusColor}">${c.status}</b></div>
            <div><span style="color:#94a3b8;">Area:</span> ${c.area}</div>
            <div><span style="color:#94a3b8;">Reported:</span> ${c.time}</div>
          </div>
        </div>
      `, { className: 'eco-popup' });
    });

    return () => { map.remove(); mapRef.current = null; };
  }, []);

  return (
    <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', height: '380px' }}>
      <div ref={ref} style={{ height: '100%', width: '100%' }} />
      <div style={{ position: 'absolute', top: 10, right: 10, zIndex: 1000, background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(8px)', borderRadius: '10px', padding: '10px 14px', border: '1px solid rgba(148,163,184,0.15)', fontSize: '11px', color: '#f1f5f9' }}>
        <div style={{ fontWeight: 700, marginBottom: 6, color: '#22c55e' }}>Severity Legend</div>
        {Object.entries(SEVERITY_COLORS).map(([k, v]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: v }} />
            <span>{k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Report Waste Map ─────────────────────────────────────────────────────────
export function ReportWasteMap({ onLocationChange }) {
  const ref = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [locStatus, setLocStatus] = useState('Detecting location…');

  useEffect(() => {
    if (mapRef.current) return;
    const map = initMap(ref.current, CHENNAI_CENTER, 13);
    mapRef.current = map;

    const draggableIcon = L.divIcon({
      className: '',
      html: `<div style="width:36px;height:36px;background:#22c55e;border:3px solid white;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 3px 10px rgba(0,0,0,0.4);"></div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -38],
    });

    function placeMarker(latlng) {
      if (markerRef.current) markerRef.current.setLatLng(latlng);
      else {
        markerRef.current = L.marker(latlng, { icon: draggableIcon, draggable: true }).addTo(map);
        markerRef.current.on('dragend', e => {
          const { lat, lng } = e.target.getLatLng();
          onLocationChange?.({ lat, lng });
          setLocStatus(`📍 ${lat.toFixed(5)}, ${lng.toFixed(5)}`);
        });
      }
      onLocationChange?.({ lat: latlng.lat, lng: latlng.lng });
      setLocStatus(`📍 ${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}`);
    }

    map.on('click', e => placeMarker(e.latlng));

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          const latlng = L.latLng(pos.coords.latitude, pos.coords.longitude);
          map.setView(latlng, 15);
          placeMarker(latlng);
        },
        () => {
          const fallback = L.latLng(13.0827, 80.2707);
          map.setView(fallback, 13);
          placeMarker(fallback);
          setLocStatus('📍 Default: Chennai (drag to adjust)');
        }
      );
    } else {
      const fallback = L.latLng(13.0827, 80.2707);
      placeMarker(fallback);
      setLocStatus('📍 Default: Chennai (drag to adjust)');
    }

    return () => { map.remove(); mapRef.current = null; markerRef.current = null; };
  }, []);

  return (
    <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', height: '320px' }}>
      <div ref={ref} style={{ height: '100%', width: '100%' }} />
      <div style={{ position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)', zIndex: 1000, background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(8px)', borderRadius: '20px', padding: '6px 16px', border: '1px solid rgba(34,197,94,0.3)', fontSize: '12px', color: '#f1f5f9', whiteSpace: 'nowrap' }}>
        {locStatus} · <span style={{ color: '#94a3b8' }}>Click map or drag pin to adjust</span>
      </div>
    </div>
  );
}

// ─── Complaint Tracking Map ───────────────────────────────────────────────────
export function ComplaintTrackingMap({ complaint }) {
  const ref = useRef(null);
  const mapRef = useRef(null);

  const complaintLatLng = [complaint?.lat || 13.0850, complaint?.lng || 80.2101];
  const officerLatLng = [complaintLatLng[0] - 0.012, complaintLatLng[1] + 0.015];

  useEffect(() => {
    if (mapRef.current) return;
    const midLat = (complaintLatLng[0] + officerLatLng[0]) / 2;
    const midLng = (complaintLatLng[1] + officerLatLng[1]) / 2;
    const map = initMap(ref.current, [midLat, midLng], 14);
    mapRef.current = map;

    // Complaint marker
    L.marker(complaintLatLng, { icon: createComplaintIcon('High') })
      .addTo(map)
      .bindPopup(`<div style="background:#1e293b;color:#f1f5f9;border-radius:8px;padding:10px;font-family:Inter,sans-serif;font-size:12px;"><b style="color:#ef4444;">🗑️ Complaint Location</b><br/>${complaint?.area || 'Anna Nagar'}</div>`, { className: 'eco-popup' })
      .openPopup();

    // Officer marker
    L.marker(officerLatLng, { icon: createOfficerIcon() })
      .addTo(map)
      .bindPopup(`<div style="background:#1e293b;color:#f1f5f9;border-radius:8px;padding:10px;font-family:Inter,sans-serif;font-size:12px;"><b style="color:#3b82f6;">👮 Officer: Ramesh Kumar</b><br/>En route to complaint</div>`, { className: 'eco-popup' });

    // Route line
    L.polyline([officerLatLng, complaintLatLng], {
      color: '#22c55e', weight: 4, opacity: 0.85, dashArray: '10, 8',
    }).addTo(map);

    // Midpoint ETA badge
    L.marker([(complaintLatLng[0] + officerLatLng[0]) / 2, (complaintLatLng[1] + officerLatLng[1]) / 2], {
      icon: L.divIcon({
        className: '',
        html: `<div style="background:#22c55e;color:#0f172a;font-weight:700;font-size:11px;padding:4px 10px;border-radius:12px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.3);">ETA ~8 min</div>`,
        iconAnchor: [40, 12],
      }),
    }).addTo(map);

    return () => { map.remove(); mapRef.current = null; };
  }, []);

  return (
    <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', height: '340px' }}>
      <div ref={ref} style={{ height: '100%', width: '100%' }} />
      <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 1000, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {[['#ef4444', '🗑️ Complaint'], ['#3b82f6', '👮 Officer'], ['#22c55e', '── Route']].map(([color, label]) => (
          <div key={label} style={{ background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(8px)', borderRadius: '8px', padding: '5px 10px', border: '1px solid rgba(148,163,184,0.15)', fontSize: '11px', color: '#f1f5f9', display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Analytics Map ────────────────────────────────────────────────────────────
export function AnalyticsMap({ filters }) {
  const ref = useRef(null);
  const mapRef = useRef(null);
  const heatRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (mapRef.current) return;
    const map = initMap(ref.current, CHENNAI_CENTER, 12);
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    if (heatRef.current) { heatRef.current.remove(); heatRef.current = null; }

    let filtered = SAMPLE_COMPLAINTS;
    if (filters?.wasteType) filtered = filtered.filter(c => c.wasteType === filters.wasteType);
    if (filters?.severity) filtered = filtered.filter(c => c.severity === filters.severity);
    if (filters?.status) filtered = filtered.filter(c => c.status === filters.status);
    if (filters?.area) filtered = filtered.filter(c => c.area === filters.area);

    const intensityMap = { Critical: 1.0, High: 0.8, Medium: 0.5, Low: 0.3 };
    const heatPoints = filtered.map(c => [c.lat, c.lng, intensityMap[c.severity] || 0.5]);

    if (heatPoints.length > 0) {
      addHeatLayer(map, heatPoints).then(layer => { heatRef.current = layer; });
    }

    filtered.forEach(c => {
      const m = L.marker([c.lat, c.lng], { icon: createComplaintIcon(c.severity) }).addTo(map);
      m.bindPopup(`
        <div style="background:#1e293b;color:#f1f5f9;border-radius:10px;padding:14px;min-width:190px;font-family:Inter,sans-serif;">
          <div style="font-weight:700;font-size:13px;color:#22c55e;margin-bottom:8px;">${c.id}</div>
          <div style="display:grid;gap:4px;font-size:12px;">
            <div><span style="color:#94a3b8;">Type:</span> <b>${c.wasteType}</b></div>
            <div><span style="color:#94a3b8;">Severity:</span> <b style="color:${SEVERITY_COLORS[c.severity]}">${c.severity}</b></div>
            <div><span style="color:#94a3b8;">Status:</span> <b style="color:${STATUS_COLORS[c.status]}">${c.status}</b></div>
            <div><span style="color:#94a3b8;">Area:</span> ${c.area}</div>
          </div>
        </div>
      `, { className: 'eco-popup' });
      markersRef.current.push(m);
    });
  }, [filters]);

  return (
    <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', height: '460px' }}>
      <div ref={ref} style={{ height: '100%', width: '100%' }} />
      <div style={{ position: 'absolute', top: 10, right: 10, zIndex: 1000, background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(8px)', borderRadius: '10px', padding: '10px 14px', border: '1px solid rgba(148,163,184,0.15)', fontSize: '11px', color: '#f1f5f9' }}>
        <div style={{ fontWeight: 700, marginBottom: 6, color: '#22c55e' }}>Heatmap Intensity</div>
        <div style={{ width: 120, height: 10, borderRadius: 5, background: 'linear-gradient(to right,#22c55e,#f59e0b,#f97316,#ef4444)', marginBottom: 4 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#94a3b8' }}>
          <span>Low</span><span>High</span>
        </div>
      </div>
    </div>
  );
}
