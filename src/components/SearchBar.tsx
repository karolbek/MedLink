import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Loader2, MapPin, Pill, PhoneCall, Search, Stethoscope, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import type { Hospital, Pharmacy } from '@/lib/types';

interface SearchHit {
  kind: 'pharmacy' | 'hospital';
  id: string;
  label: string;
  sublabel: string;
}

export default function SearchBar() {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, city, setCity } = useApp();
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) {
      setHits([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(async () => {
      const like = `%${q}%`;
      const [phRes, hRes] = await Promise.all([
        supabase.from('pharmacies').select('*').ilike('name', like).limit(5),
        supabase.from('hospitals').select('*').ilike('name', like).limit(5),
      ]);
      const pharmacyHits: SearchHit[] = (phRes.data ?? []).map((p: Pharmacy) => ({
        kind: 'pharmacy',
        id: p.id,
        label: p.name,
        sublabel: `${p.city}, ${p.address}`,
      }));
      const hospitalHits: SearchHit[] = (hRes.data ?? []).map((h: Hospital) => ({
        kind: 'hospital',
        id: h.id,
        label: h.name,
        sublabel: `${h.city}, ${h.address}`,
      }));
      setHits([...pharmacyHits, ...hospitalHits]);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const go = (hit: SearchHit) => {
    setFocused(false);
    if (hit.kind === 'pharmacy') navigate(`/pharmacies?q=${encodeURIComponent(searchQuery.trim())}`);
    else navigate(`/hospitals/${hit.id}`);
  };

  return (
    <div className="w-full" ref={boxRef}>
      <div className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl shadow-primary-900/10 ring-1 ring-slate-900/5 sm:flex-row">
        <div className="relative flex flex-1 items-center">
          <Search size={20} className="absolute left-4 text-slate-400" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchQuery.trim()) {
                navigate(`/pharmacies?q=${encodeURIComponent(searchQuery.trim())}`);
                setFocused(false);
              }
            }}
            placeholder="Dori nomi, shifokor yoki klinika nomi..."
            className="w-full rounded-xl bg-transparent py-3.5 pl-12 pr-10 text-sm text-slate-800 placeholder-slate-400 outline-none"
          />
          {loading && <Loader2 size={18} className="absolute right-4 animate-spin text-primary-500" />}
          {!loading && searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Tozalash"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="relative flex items-center rounded-xl bg-surface sm:border-l sm:border-slate-100">
          <MapPin size={18} className="absolute left-3.5 text-primary-600" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full cursor-pointer appearance-none rounded-xl bg-transparent py-3 pl-11 pr-9 text-sm font-semibold text-slate-700 outline-none"
          >
            {['Barcha shaharlar', 'Toshkent', 'Samarqand', 'Urganch', 'Buxoro', "Farg'ona", 'Namangan'].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <button
          onClick={() => {
            if (searchQuery.trim()) navigate(`/pharmacies?q=${encodeURIComponent(searchQuery.trim())}`);
          }}
          className="btn-primary shrink-0 px-7 py-3.5"
        >
          Qidirish
        </button>
      </div>

      {focused && searchQuery.trim().length >= 2 && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/10 sm:mx-8">
          {hits.length === 0 && !loading && (
            <p className="px-5 py-4 text-sm text-slate-500">«{searchQuery.trim()}» bo‘yicha natija topilmadi</p>
          )}
          {hits.map((hit) => (
            <button
              key={`${hit.kind}-${hit.id}`}
              onClick={() => go(hit)}
              className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-primary-50"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  hit.kind === 'pharmacy' ? 'bg-emerald-50 text-emerald-600' : 'bg-primary-50 text-primary-600'
                }`}
              >
                {hit.kind === 'pharmacy' ? <Pill size={17} /> : <Building2 size={17} />}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-slate-800">{hit.label}</span>
                <span className="block truncate text-xs text-slate-500">{hit.sublabel}</span>
              </span>
            </button>
          ))}
          <div className="flex items-center justify-between border-t border-slate-100 bg-surface px-5 py-2.5 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Stethoscope size={12} /> Shifokor mutaxassisligi bo‘yicha — Klinikalar bo‘limida
            </span>
            <span className="flex items-center gap-1">
              <PhoneCall size={12} /> Shoshilinch: 103
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
