import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';

interface MiniPinMapProps {
  coords: { lat: number; lng: number };
  onChange: (coords: { lat: number; lng: number }) => void;
  hintText?: string;
}

const LIBERTY_MAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty';

export const MiniPinMap: React.FC<MiniPinMapProps> = ({ coords, onChange, hintText }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: LIBERTY_MAP_STYLE,
      center: [coords.lng, coords.lat],
      zoom: 16,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

    const el = document.createElement('div');
    el.style.width = '24px';
    el.style.height = '24px';
    el.style.borderRadius = '9999px';
    el.style.background = '#C81E28';
    el.style.border = '3px solid #FFFFFF';
    el.style.boxShadow = '0 0 0 6px rgba(200,30,40,0.22), 0 4px 12px rgba(0,0,0,0.28)';
    el.style.cursor = 'grab';

    const marker = new maplibregl.Marker({ element: el, draggable: true })
      .setLngLat([coords.lng, coords.lat])
      .addTo(map);

    marker.on('dragend', () => {
      const lngLat = marker.getLngLat();
      onChangeRef.current({ lat: lngLat.lat, lng: lngLat.lng });
    });

    map.on('click', (e) => {
      marker.setLngLat(e.lngLat);
      onChangeRef.current({ lat: e.lngLat.lat, lng: e.lngLat.lng });
    });

    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  // Keep pin & viewport synced when GPS autofill or LGU changes
  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;
    const current = marker.getLngLat();
    const moved =
      Math.abs(current.lat - coords.lat) > 0.00005 || Math.abs(current.lng - coords.lng) > 0.00005;
    if (moved) {
      marker.setLngLat([coords.lng, coords.lat]);
      map.easeTo({ center: [coords.lng, coords.lat], duration: 450 });
    }
  }, [coords.lat, coords.lng]);

  return (
    <div className="space-y-1.5">
      <div className="relative h-[190px] w-full rounded-2xl overflow-hidden border border-[#15171A]/15 bg-[#EAE7DF]">
        <div ref={containerRef} className="w-full h-full" aria-label="Drag pin to exact location" />
      </div>
      {hintText && <p className="text-[11.5px] text-[#5F5C55]">{hintText}</p>}
    </div>
  );
};
