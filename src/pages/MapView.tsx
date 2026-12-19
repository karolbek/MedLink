import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, Phone, X } from 'lucide-react';
import RatingStars from '@/components/ui/RatingStars';
import AnimatedBackground from '@/components/AnimatedBackground';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { cityCenter, HOSPITAL_TYPE_LABELS, isCurrentlyOpen, workingHoursLabel } from '@/lib/utils';
import type { Hospital, Pharmacy } from '@/lib/types';

type Place =
  | ({ kind: 'pharmacy' } & Pharmacy)
  | ({ kind: 'hospital' } & Hospital);

function markerIcon(color: string) {
  return L.divIcon({
    className: '',
    html: `<span style="display:block;width:16px;height:16px;border-radius:50%;background:${color};border:3px solid #fff;box-shadow:0 1px 6px rgba(15,23,42,.35)"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

export default function MapView() {
  const { city } = useApp();
  const [searchParams] = useSearchParams();
  const focusKey = searchParams.get('focus');

  const mapRef = useRef<L.Map | null>(null);
  const markerLayerRef = useRef<L.LayerGroup | null>(null);

  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [kindFilter, setKindFilter] = useState<'all' | 'pharmacy' | 'hospital'>('all');
  const [selected, setSelected] = useState<Place | null>(null);

  useEffect(() => {
    (async () => {
      const [pRes, hRes] = await Promise.all([
        supabase.from('pharmacies').select('*'),
        supabase.from('hospitals').select('*'),
      ]);
      const list: Place[] = [
        ...((pRes.data ?? []) as Pharmacy[]).map((p) => ({ kind: 'pharmacy' as const, ...p })),
        ...((hRes.data ?? []) as Hospital[]).map((h) => ({ kind: 'hospital' as const, ...h })),
      ];
      setPlaces(list);
      setLoading(false);
    })();
  }, []);

  const visible = useMemo(() => {
    let list = places;
    if (kindFilter !== 'all') list = list.filter((p) => p.kind === kindFilter);
    if (city !== 'Barcha shaharlar') list = list.filter((p) => p.city === city);
    return list;
  }, [places, kindFilter, city]);

  // Xarita bir marta yaratiladi
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (mapRef.current) return;
    const el = document.getElementById('medlink-map');
    if (!el) return;
    const m = L.map(el, { scrollWheelZoom: true });
    const start = cityCenter(city);
    m.setView([start.lat, start.lng], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(m);
    markerLayerRef.current = L.layerGroup().addTo(m);
    mapRef.current = m;
  }, []);

  // Marker va fokusni yangilash
  useEffect(() => {
    const map = mapRef.current;
    const layer = markerLayerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();

    visible.forEach((p) => {
      const color = p.kind === 'pharmacy' ? '#10B981' : '#0284C7';
      const marker = L.marker([p.lat, p.lng], { icon: markerIcon(color) }).addTo(layer);
      marker.on('click', () => setSelected(p));
    });

    const focusPlace = focusKey
      ? places.find((p) => `${p.kind}-${p.id}` === focusKey)
      : null;
    if (focusPlace) {
      map.setView([focusPlace.lat, focusPlace.lng], 15);
      setSelected(focusPlace);
    } else if (visible.length > 0) {
      const center = cityCenter(city);
      map.setView([center.lat, center.lng], 12);
    }
  }, [visible, focusKey, places, city]);
  const selectAndFly = (p: Place) => {
    setSelected(p);
    mapRef.current?.flyTo([p.lat, p.lng], 15, { duration: 0.6 });
  };

  return (
    <div className="relative">
      <AnimatedBackground />
      <div className="relative flex flex-col lg:h-[calc(100vh-4rem)] lg:flex-row">
      {/* Chap panel — ro‘yxat */}
      <div className="order-2 w-full shrink-0 overflow-y-auto border-r border-slate-100 bg-surface p-4 dark:border-slate-800 dark:bg-slate-950 lg:order-1 lg:w-[380px] lg:p-5">
        <h1 className="text-xl font-extrabold text-slate-900">Interaktiv xarita</h1>
        <p className="mt-1 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Dorixona
          </span>
          <span className="ml-3 inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary-600" /> Shifoxona / klinika
          </span>
        </p>

        <div className="mt-4 flex gap-2">
          {(
            [
              { key: 'all', label: 'Barchasi' },
              { key: 'pharmacy', label: 'Dorixonalar' },
              { key: 'hospital', label: 'Klinikalar' },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              onClick={() => setKindFilter(t.key)}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold ring-1 transition-all active:scale-95 ${
                kindFilter === t.key
                  ? 'bg-primary-600 text-white ring-primary-600 shadow-md shadow-primary-600/25'
                  : 'bg-white text-slate-600 ring-slate-200 hover:ring-primary-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="mt-10 text-center text-sm text-slate-400">Yuklanmoqda...</p>
        ) : (
          <div className="mt-4 space-y-2.5 pb-6">
            {visible.map((p) => (
              <button
                key={`${p.kind}-${p.id}`}
                onClick={() => selectAndFly(p)}
                className={`w-full rounded-2xl bg-white p-4 text-left shadow-card ring-1 transition-all hover:shadow-card-hover ${
                  selected && selected.id === p.id && selected.kind === p.kind
                    ? 'ring-2 ring-primary-500'
                    : 'ring-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        p.kind === 'pharmacy' ? 'bg-emerald-500' : 'bg-primary-600'
                      }`}
                    />
                    {p.name}
                  </span>
                  {isCurrentlyOpen(p) ? (
                    <span className="badge-open">Ochiq</span>
                  ) : (
                    <span className="badge-closed">Yopiq</span>
                  )}
                </div>
                <p className="mt-1.5 truncate text-xs text-slate-500">
                  {p.city}, {p.address} · {workingHoursLabel(p)}
                </p>
              </button>
            ))}
            {visible.length === 0 && <p className="mt-6 text-center text-sm text-slate-400">Natija topilmadi.</p>}
          </div>
        )}
      </div>

      {/* O‘ng panel — xarita */}
      <div className="relative order-1 h-[420px] flex-1 lg:order-2 lg:h-auto">
        <div id="medlink-map" className="h-full w-full" />

        {selected && (
          <div className="absolute bottom-5 left-1/2 z-[400] w-[92%] max-w-sm -translate-x-1/2 animate-scale-in rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-slate-900/10">
            <button
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
              aria-label="Yopish"
            >
              <X size={15} />
            </button>
            <div className="flex items-center gap-2">
              <span
                className={`h-3 w-3 shrink-0 rounded-full ${
                  selected.kind === 'pharmacy' ? 'bg-emerald-500' : 'bg-primary-600'
                }`}
              />
              <h3 className="truncate pr-6 text-sm font-bold text-slate-900">{selected.name}</h3>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              {selected.city}, {selected.address}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <RatingStars rating={selected.rating} size={12} />
              <span>{workingHoursLabel(selected)}</span>
              {selected.kind === 'hospital' && <span>{HOSPITAL_TYPE_LABELS[selected.type]}</span>}
            </div>
            <div className="mt-3 flex gap-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lng}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary flex-1 px-3 py-2 text-xs"
              >
                <Navigation size={14} /> Yo‘nalish olish
              </a>
              <a href={`tel:${selected.phone.replace(/[^+\d]/g, '')}`} className="btn-secondary px-3 py-2 text-xs">
                <Phone size={14} /> Qo‘ng‘iroq
              </a>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
