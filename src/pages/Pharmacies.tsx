import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Loader2, PackageSearch, Pill, Search, SlidersHorizontal, Truck, X } from 'lucide-react';
import PharmacyCard from '@/components/PharmacyCard';
import AnimatedBackground from '@/components/AnimatedBackground';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { distanceLabel, formatSum } from '@/lib/utils';
import type { Medication, Pharmacy } from '@/lib/types';

type FilterKey = 'open' | '247' | 'delivery' | 'near';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'open', label: 'Hozir ochiq' },
  { key: '247', label: '24/7 ishlaydi' },
  { key: 'delivery', label: 'Yetkazib berish bor' },
  { key: 'near', label: 'Eng yaqin masofada' },
];

interface PriceRow {
  pharmacy: Pharmacy;
  medication: Medication;
}

export default function Pharmacies() {
  const { city } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const urlFilter = searchParams.get('filter');

  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);
  const [localQuery, setLocalQuery] = useState(query);
  const [activeFilters, setActiveFilters] = useState<Set<FilterKey>>(
    () => new Set(urlFilter === '247' ? ['247'] : [])
  );

  useEffect(() => {
    setLocalQuery(query);
    if (urlFilter === '247') setActiveFilters((prev) => new Set([...prev, '247']));
  }, [query, urlFilter]);

  useEffect(() => {
    (async () => {
      const [pRes, mRes] = await Promise.all([
        supabase.from('pharmacies').select('*'),
        supabase.from('medications').select('*'),
      ]);
      setPharmacies((pRes.data ?? []) as Pharmacy[]);
      setMedications((mRes.data ?? []) as Medication[]);
      setLoading(false);
    })();
  }, []);

  const byId = useMemo(() => new Map(pharmacies.map((p) => [p.id, p])), [pharmacies]);

  // Dori qidiruvi: qidiruv so‘ziga mos dorilar va ularning narxlari arzondan qimmatga
  const priceRows: PriceRow[] = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const matches = medications
      .filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          (m.generic_name ?? '').toLowerCase().includes(q)
      )
      .map((m) => ({ pharmacy: byId.get(m.pharmacy_id), medication: m }))
      .filter((r): r is PriceRow => Boolean(r.pharmacy))
      .filter((r) => city === 'Barcha shaharlar' || r.pharmacy.city === city)
      .sort((a, b) => a.medication.price - b.medication.price);
    return matches;
  }, [medications, byId, localQuery, city]);

  const searchedPharmacyIds = useMemo(() => new Set(priceRows.map((r) => r.pharmacy.id)), [priceRows]);

  const visiblePharmacies = useMemo(() => {
    let list = [...pharmacies];
    if (city !== 'Barcha shaharlar') list = list.filter((p) => p.city === city);
    if (localQuery.trim().length >= 2 && priceRows.length > 0) {
      list = list.filter((p) => searchedPharmacyIds.has(p.id));
    }
    if (activeFilters.has('open')) list = list.filter((p) => p.is_247 || isOverlappingNow(p.open_time, p.close_time));
    if (activeFilters.has('247')) list = list.filter((p) => p.is_247);
    if (activeFilters.has('delivery')) list = list.filter((p) => p.has_delivery);
    if (activeFilters.has('near')) {
      list = [...list].sort((a, b) => distanceLabel(a, city) - distanceLabel(b, city)).slice(0, 5);
    }
    return list;
  }, [pharmacies, city, localQuery, priceRows, searchedPharmacyIds, activeFilters]);

  const toggleFilter = (key: FilterKey) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className="relative animate-fade-up pb-24">
      <AnimatedBackground />
      <div className="relative container-app py-8">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Pill size={20} />
          </span>
          Dorixonalar
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Dori nomini yozing — qaysi dorixonalarda borligi va narxi arzondan qimmatga qarab chiqadi.
        </p>
      </div>

      <div className="card sticky top-16 z-10 flex flex-wrap items-center gap-3 p-4 sm:top-[4.5rem]">
        <div className="relative min-w-[220px] flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Dori nomi yozing: Paratsetamol, Nurofen..."
            className="input-base pl-11 pr-9"
          />
          {localQuery && (
            <button
              onClick={() => setLocalQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100"
              aria-label="Tozalash"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal size={16} className="mr-1 hidden text-slate-400 sm:block" />
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => toggleFilter(f.key)}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold ring-1 transition-all active:scale-95 ${
                activeFilters.has(f.key)
                  ? 'bg-primary-600 text-white ring-primary-600 shadow-md shadow-primary-600/25'
                  : 'bg-white text-slate-600 ring-slate-200 hover:ring-primary-300 hover:text-primary-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 size={32} className="animate-spin text-primary-500" />
        </div>
      ) : (
        <>
          {localQuery.trim().length >= 2 && (
            <section className="mt-6">
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
                «{localQuery.trim()}» dori narxlari — arzondan qimmatga
              </h2>
              {priceRows.length > 0 ? (
                <div className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-slate-100">
                  <div className="divide-y divide-slate-100">
                    {priceRows.map(({ pharmacy, medication }, idx) => (
                      <div
                        key={`${pharmacy.id}-${medication.id}`}
                        className="flex flex-wrap items-center gap-3 px-5 py-4 transition-colors hover:bg-emerald-50/40"
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                            idx === 0 ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {pharmacy.name}
                            {medication.in_stock ? (
                              <span className="ml-2 inline-flex items-center gap-0.5 align-middle text-xs font-medium text-emerald-600">
                                <CheckCircle2 size={12} /> Mavjud
                              </span>
                            ) : (
                              <span className="ml-2 text-xs font-medium text-slate-400">Yo‘q</span>
                            )}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {medication.name} · {pharmacy.address}
                            {city === 'Barcha shaharlar' ? `, ${pharmacy.city}` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          {pharmacy.has_delivery && (
                            <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 sm:inline-flex">
                              <Truck size={11} /> Yetkazish
                            </span>
                          )}
                          <span className={`text-sm font-extrabold ${idx === 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                            {formatSum(medication.price)}
                          </span>
                          <a href={`tel:${pharmacy.phone.replace(/[^+\d]/g, '')}`} className="btn-secondary px-4 py-1.5 text-xs">
                            Qo‘ng‘iroq
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-10 text-center shadow-card">
                  <PackageSearch size={36} className="text-slate-300" />
                  <p className="text-sm text-slate-500">
                    «{localQuery.trim()}» dori topilmadi. Boshqa nom bilan urinib ko‘ring (masalan: Paratsetamol).
                  </p>
                </div>
              )}
            </section>
          )}

          <section className="mt-8">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
              Dorixonalar ro‘yxati ({visiblePharmacies.length})
            </h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visiblePharmacies.map((p) => (
                <PharmacyCard key={p.id} pharmacy={p} distanceKm={distanceLabel(p, city)} />
              ))}
            </div>
            {visiblePharmacies.length === 0 && (
              <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-12 text-center shadow-card">
                <Pill size={36} className="text-slate-300" />
                <p className="text-sm text-slate-500">Filtrlarga mos dorixona topilmadi. Filtrlarni o‘zgartiring.</p>
              </div>
            )}
          </section>
        </>
      )}
      </div>
    </div>
  );
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function isOverlappingNow(open: string, close: string): boolean {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  return mins >= toMinutes(open) && mins < toMinutes(close);
}
