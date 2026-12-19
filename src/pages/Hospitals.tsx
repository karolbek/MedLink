import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Building2, Loader2, Stethoscope } from 'lucide-react';
import HospitalCard from '@/components/HospitalCard';
import BookingModal from '@/components/BookingModal';
import AnimatedBackground from '@/components/AnimatedBackground';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { distanceLabel, HOSPITAL_TYPE_LABELS, SPECIALTIES } from '@/lib/utils';
import type { Doctor, Hospital } from '@/lib/types';

type TypeFilter = 'all' | 'public' | 'private' | 'diagnostic';

const TYPE_TABS: { key: TypeFilter; label: string }[] = [
  { key: 'all', label: 'Barchasi' },
  { key: 'public', label: 'Davlat' },
  { key: 'private', label: 'Xususiy' },
  { key: 'diagnostic', label: 'Diagnostika markazi' },
];

export default function Hospitals() {
  const { city } = useApp();
  const [searchParams] = useSearchParams();
  const autoBook = searchParams.get('book') === '1';

  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('all');
  const [bookingHospital, setBookingHospital] = useState<Hospital | null>(null);
  const [autoBookOpened, setAutoBookOpened] = useState(false);

  useEffect(() => {
    (async () => {
      const [hRes, dRes] = await Promise.all([
        supabase.from('hospitals').select('*'),
        supabase.from('doctors').select('*'),
      ]);
      setHospitals((hRes.data ?? []) as Hospital[]);
      setDoctors((dRes.data ?? []) as Doctor[]);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (autoBook && !autoBookOpened && hospitals.length > 0) {
      const first = [...hospitals]
        .filter((h) => city === 'Barcha shaharlar' || h.city === city)
        .sort((a, b) => b.rating - a.rating)[0];
      if (first) {
        setBookingHospital(first);
        setAutoBookOpened(true);
      }
    }
  }, [autoBook, autoBookOpened, hospitals, city]);

  const visible = useMemo(() => {
    let list = [...hospitals];
    if (city !== 'Barcha shaharlar') list = list.filter((h) => h.city === city);
    if (typeFilter !== 'all') list = list.filter((h) => h.type === typeFilter);
    if (specialtyFilter !== 'all') {
      list = list.filter((h) => h.specialties.includes(specialtyFilter));
    }
    return list.sort((a, b) => distanceLabel(a, city) - distanceLabel(b, city));
  }, [hospitals, city, typeFilter, specialtyFilter]);

  const doctorCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const d of doctors) {
      counts.set(d.hospital_id, (counts.get(d.hospital_id) ?? 0) + 1);
    }
    return counts;
  }, [doctors]);

  return (
    <div className="relative animate-fade-up">
      <AnimatedBackground />
      <div className="container-app relative py-8 pb-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
              <Building2 size={20} />
            </span>
            Shifoxonalar va klinikalar
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {city === 'Barcha shaharlar' ? 'Butun O‘zbekiston bo‘ylab' : city} · {visible.length} ta muassasa
          </p>
        </div>
      </div>

      <div className="card sticky top-16 z-10 space-y-3 p-4 sm:top-[4.5rem]">
        <div className="flex flex-wrap items-center gap-2">
          {TYPE_TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTypeFilter(t.key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ring-1 transition-all active:scale-95 ${
                typeFilter === t.key
                  ? 'bg-primary-600 text-white ring-primary-600 shadow-md shadow-primary-600/25'
                  : 'bg-white text-slate-600 ring-slate-200 hover:ring-primary-300 hover:text-primary-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Stethoscope size={13} /> Yo‘nalish:
          </span>
          <button
            onClick={() => setSpecialtyFilter('all')}
            className={`rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition-all ${
              specialtyFilter === 'all'
                ? 'bg-slate-800 text-white ring-slate-800'
                : 'bg-white text-slate-500 ring-slate-200 hover:text-slate-700'
            }`}
          >
            Barchasi
          </button>
          {SPECIALTIES.map((s) => (
            <button
              key={s}
              onClick={() => setSpecialtyFilter(s)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition-all ${
                specialtyFilter === s
                  ? 'bg-slate-800 text-white ring-slate-800'
                  : 'bg-white text-slate-500 ring-slate-200 hover:text-slate-700'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 size={32} className="animate-spin text-primary-500" />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((h) => (
            <HospitalCard
              key={h.id}
              hospital={h}
              distanceKm={distanceLabel(h, city)}
              onBook={setBookingHospital}
            />
          ))}
          {visible.length === 0 && (
            <div className="col-span-full flex flex-col items-center gap-3 rounded-2xl bg-white p-12 text-center shadow-card">
              <Building2 size={36} className="text-slate-300" />
              <p className="text-sm text-slate-500">
                {HOSPITAL_TYPE_LABELS[typeFilter] ?? 'Tanlangan'} filtrga mos klinika topilmadi.
              </p>
            </div>
          )}
        </div>
      )}

      {bookingHospital && (
        <BookingModal open onClose={() => setBookingHospital(null)} hospital={bookingHospital} />
      )}
      </div>
    </div>
  );
}
