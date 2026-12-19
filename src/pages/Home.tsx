import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Clock,
  Cross,
  HeartPulse,
  MapPin,
  Pill,
  PhoneCall,
  ShieldCheck,
  Star,
  Stethoscope,
  Syringe,
  CalendarCheck,
} from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import AnimatedBackground from '@/components/AnimatedBackground';
import PharmacyCard from '@/components/PharmacyCard';
import HospitalCard from '@/components/HospitalCard';
import BookingModal from '@/components/BookingModal';
import { supabase } from '@/lib/supabase';
import { useApp } from '@/lib/AppContext';
import { distanceLabel } from '@/lib/utils';
import type { Hospital, Pharmacy } from '@/lib/types';

const CATEGORIES = [
  {
    icon: Clock,
    title: '24/7 Dorixonalar',
    desc: 'Kecha-kunduz ishlaydigan dorixonalar',
    to: '/pharmacies?filter=247',
    color: 'bg-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: MapPin,
    title: 'Yaqin atrofdagi klinikalar',
    desc: 'Sizga eng yaqin tibbiyot muassasalari',
    to: '/hospitals',
    color: 'bg-primary-600',
    bg: 'bg-primary-50',
  },
  {
    icon: PhoneCall,
    title: 'Tez yordam (103)',
    desc: 'Shoshilinch tibbiy yordam chaqirish',
    href: 'tel:103',
    color: 'bg-red-500',
    bg: 'bg-red-50',
  },
  {
    icon: CalendarCheck,
    title: 'Shifokor qabuliga yozilish',
    desc: 'Onlayn navbat — navbatsiz qabul',
    to: '/hospitals?book=1',
    color: 'bg-amber-500',
    bg: 'bg-amber-50',
  },
];

const STATS = [
  { icon: Pill, value: '120+', label: 'dorixona' },
  { icon: Building2, value: '85+', label: 'klinika va shifoxona' },
  { icon: Stethoscope, value: '400+', label: 'shifokor' },
  { icon: HeartPulse, value: '50K+', label: 'xizmat ko‘rsatilgan murojaat' },
];

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: 'Ishonchli ma\'lumot',
    desc: 'Barcha klinikalar va dorixonalar tekshiruvdan o‘tgan, litsenziyaga ega muassasalar.',
  },
  {
    icon: Cross,
    title: 'Narxlarni solishtirish',
    desc: 'Bir dori uchun turli dorixonalardagi narxlarni arzondan qimmatgacha taqqoslang.',
  },
  {
    icon: Clock,
    title: 'Onlayn navbat',
    desc: 'Shifokor qabuliga uda yoziling — navbatda turish shart emas.',
  },
];

export default function Home() {
  const { city } = useApp();
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [bookingHospital, setBookingHospital] = useState<Hospital | null>(null);

  useEffect(() => {
    (async () => {
      const [phRes, hRes] = await Promise.all([
        supabase.from('pharmacies').select('*').order('rating', { ascending: false }),
        supabase.from('hospitals').select('*').order('rating', { ascending: false }),
      ]);
      setPharmacies((phRes.data ?? []) as Pharmacy[]);
      setHospitals((hRes.data ?? []) as Hospital[]);
    })();
  }, []);

  const filteredCity = <T extends Pharmacy | Hospital>(items: T[]): T[] =>
    city === 'Barcha shaharlar' ? items : items.filter((i) => i.city === city);

  const topPharmacies = filteredCity(pharmacies).slice(0, 3);
  const topHospitals = filteredCity(hospitals).slice(0, 3);

  return (
    <div className="relative animate-fade-up">
      <AnimatedBackground />
      <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-surface to-surface dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />
        <div className="container-app relative py-14 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-primary-700 shadow-sm ring-1 ring-primary-600/10">
              <Syringe size={13} /> O‘zbekistondagi eng qulay tibbiyot platformasi
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Sog‘liqingiz — <span className="text-primary-600">bitta platformada</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
              Dorixonalar, davlat va xususiy klinikalar, shifokorlar qabuliga onlayn yozilish — hammasi bir joyda,
              O‘zbekiston bo‘ylab.
            </p>
          </div>
          <div className="relative mx-auto mt-8 max-w-3xl">
            <SearchBar />
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {CATEGORIES.map((c) =>
              c.href ? (
                <a
                  key={c.title}
                  href={c.href}
                  className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-4 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${c.bg} ${c.color} text-white`}>
                    <c.icon size={22} />
                  </span>
                  <span className="text-sm font-bold text-slate-800 group-hover:text-primary-700">{c.title}</span>
                  <span className="text-xs leading-snug text-slate-400">{c.desc}</span>
                </a>
              ) : (
                <Link
                  key={c.title}
                  to={c.to!}
                  className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-4 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${c.bg} ${c.color} text-white`}>
                    <c.icon size={22} />
                  </span>
                  <span className="text-sm font-bold text-slate-800 group-hover:text-primary-700">{c.title}</span>
                  <span className="text-xs leading-snug text-slate-400">{c.desc}</span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-app">
        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-900 px-6 py-8 sm:grid-cols-4 sm:px-10">
          {STATS.map((s) => (
            <div key={s.label} className="flex items-center gap-3 sm:flex-col sm:text-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-primary-300">
                <s.icon size={20} />
              </span>
              <div>
                <p className="text-xl font-extrabold text-white sm:text-2xl">{s.value}</p>
                <p className="text-xs text-slate-400">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top pharmacies */}
      <section className="container-app mt-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Pill size={20} />
              </span>
              Yuqori reytingli dorixonalar
            </h2>
            <p className="mt-1 text-sm text-slate-500">{city === 'Barcha shaharlar' ? 'Butun O‘zbekiston bo‘ylab' : city}</p>
          </div>
          <Link to="/pharmacies" className="group flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800">
            Barchasi <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {topPharmacies.map((p) => (
            <PharmacyCard key={p.id} pharmacy={p} distanceKm={distanceLabel(p, city)} />
          ))}
          {topPharmacies.length === 0 && (
            <p className="col-span-3 rounded-2xl bg-white p-8 text-center text-sm text-slate-400 shadow-card">
              Bu shaharda dorixona topilmadi.
            </p>
          )}
        </div>
      </section>

      {/* Top hospitals */}
      <section className="container-app mt-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <Building2 size={20} />
              </span>
              Mashhur klinikalar
            </h2>
            <p className="mt-1 text-sm text-slate-500">{city === 'Barcha shaharlar' ? 'Butun O‘zbekiston bo‘ylab' : city}</p>
          </div>
          <Link to="/hospitals" className="group flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800">
            Barchasi <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {topHospitals.map((h) => (
            <HospitalCard key={h.id} hospital={h} distanceKm={distanceLabel(h, city)} onBook={setBookingHospital} />
          ))}
          {topHospitals.length === 0 && (
            <p className="col-span-3 rounded-2xl bg-white p-8 text-center text-sm text-slate-400 shadow-card">
              Bu shaharda klinika topilmadi.
            </p>
          )}
        </div>
      </section>

      {/* Advantages */}
      <section className="container-app mt-14 mb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {ADVANTAGES.map((a) => (
            <div key={a.title} className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <a.icon size={22} />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900">{a.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{a.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-10 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-xl font-extrabold text-white">Shifokor qabuliga hoziroq yoziling</h3>
            <p className="mt-1 text-sm text-primary-100">Onlayn navbat — bepul, navbatda turish shart emas.</p>
          </div>
          <Link
            to="/hospitals?book=1"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-700 shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Star size={16} className="text-amber-400" fill="currentColor" strokeWidth={0} />
            Yozilishni boshlash
          </Link>
        </div>
      </section>

      {bookingHospital && (
        <BookingModal open onClose={() => setBookingHospital(null)} hospital={bookingHospital} />
      )}
      </div>
    </div>
  );
}
