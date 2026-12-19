import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  Clock,
  ListChecks,
  Loader2,
  MapPin,
  MessageSquareText,
  Phone,
  Stethoscope,
  Users,
} from 'lucide-react';
import RatingStars from '@/components/ui/RatingStars';
import BookingModal from '@/components/BookingModal';
import AnimatedBackground from '@/components/AnimatedBackground';
import { supabase } from '@/lib/supabase';
import { formatSum, HOSPITAL_TYPE_LABELS, isCurrentlyOpen, workingHoursLabel } from '@/lib/utils';
import type { Doctor, Hospital, HospitalReview, HospitalService } from '@/lib/types';

type Tab = 'services' | 'doctors' | 'reviews';

const TABS: { key: Tab; label: string; icon: typeof ListChecks }[] = [
  { key: 'services', label: 'Xizmatlar va narxlar', icon: ListChecks },
  { key: 'doctors', label: 'Shifokorlar', icon: Stethoscope },
  { key: 'reviews', label: 'Sharhlar', icon: MessageSquareText },
];

export default function HospitalDetail() {
  const { id } = useParams<{ id: string }>();
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [services, setServices] = useState<HospitalService[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [reviews, setReviews] = useState<HospitalReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('services');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    (async () => {
      const [hRes, sRes, dRes, rRes] = await Promise.all([
        supabase.from('hospitals').select('*').eq('id', id).maybeSingle(),
        supabase.from('hospital_services').select('*').eq('hospital_id', id).order('price'),
        supabase.from('doctors').select('*').eq('hospital_id', id).order('rating', { ascending: false }),
        supabase.from('hospital_reviews').select('*').eq('hospital_id', id).order('created_at', { ascending: false }),
      ]);
      setHospital((hRes.data as Hospital) ?? null);
      setServices((sRes.data ?? []) as HospitalService[]);
      setDoctors((dRes.data ?? []) as Doctor[]);
      setReviews((rRes.data ?? []) as HospitalReview[]);
      setLoading(false);
    })();
  }, [id]);

  if (loading) {
    return (
      <div className="relative flex items-center justify-center py-32">
        <AnimatedBackground />
        <Loader2 size={32} className="relative animate-spin text-primary-500" />
      </div>
    );
  }

  if (!hospital) {
    return (
      <div className="container-app py-24 text-center">
        <Building2 size={40} className="mx-auto text-slate-300" />
        <h1 className="mt-4 text-xl font-bold text-slate-800">Klinika topilmadi</h1>
        <p className="mt-2 text-sm text-slate-500">Bunday manzilli klinika mavjud emas.</p>
        <Link to="/hospitals" className="btn-primary mt-6">
          Barcha klinikalarga qaytish
        </Link>
      </div>
    );
  }

  const open = isCurrentlyOpen(hospital);

  return (
    <div className="relative animate-fade-up pb-24">
      <AnimatedBackground />
      <div className="relative">
      <div className="border-b border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="container-app py-6">
          <Link
            to="/hospitals"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-primary-700"
          >
            <ArrowLeft size={15} /> Klinikalar ro‘yxati
          </Link>
          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900">{hospital.name}</h1>
                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700 ring-1 ring-inset ring-primary-600/20">
                  {HOSPITAL_TYPE_LABELS[hospital.type]}
                </span>
                {open ? <span className="badge-open">Ochiq</span> : <span className="badge-closed">Yopiq</span>}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-slate-500">
                <RatingStars rating={hospital.rating} />
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-slate-400" /> {hospital.city}, {hospital.address}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-slate-400" /> {workingHoursLabel(hospital)}
                </span>
                <a
                  href={`tel:${hospital.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-1.5 font-medium text-primary-700 hover:text-primary-800"
                >
                  <Phone size={14} /> {hospital.phone}
                </a>
              </div>
            </div>
            <div className="flex gap-2">
              <a href={`tel:${hospital.phone.replace(/[^+\d]/g, '')}`} className="btn-secondary">
                <Phone size={16} /> Qo‘ng‘iroq
              </a>
              <button
                onClick={() => {
                  setBookingDoctor(null);
                  setBookingOpen(true);
                }}
                className="btn-primary"
              >
                <CalendarCheck size={16} /> Qabulga yozilish
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-app mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="flex gap-1 overflow-x-auto rounded-xl bg-white p-1.5 shadow-card ring-1 ring-slate-100">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                  tab === t.key ? 'bg-primary-600 text-white shadow-md shadow-primary-600/25' : 'text-slate-500 hover:text-primary-700'
                }`}
              >
                <t.icon size={15} /> {t.label}
                {t.key === 'doctors' && ` (${doctors.length})`}
                {t.key === 'reviews' && ` (${reviews.length})`}
              </button>
            ))}
          </div>

          <div className="mt-4">
            {tab === 'services' && (
              <div className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-slate-100">
                {services.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-400">Xizmatlar ro‘yxati hali kiritilmagan.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {services.map((s) => (
                      <div key={s.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                        <span className="text-sm text-slate-700">{s.name}</span>
                        <span className="shrink-0 rounded-lg bg-surface px-3 py-1 text-sm font-bold text-primary-700 ring-1 ring-inset ring-primary-100">
                          {formatSum(s.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'doctors' && (
              <div className="grid gap-4 sm:grid-cols-2">
                {doctors.length === 0 && (
                  <p className="col-span-full rounded-2xl bg-white p-8 text-center text-sm text-slate-400 shadow-card">
                    Shifokorlar ro‘yxati hali kiritilmagan.
                  </p>
                )}
                {doctors.map((d) => (
                  <div key={d.id} className="card p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                          <Users size={20} />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{d.name}</p>
                          <p className="text-xs text-slate-500">{d.specialty}</p>
                        </div>
                      </div>
                      <RatingStars rating={d.rating} size={13} showValue={false} />
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-xs text-slate-500">{d.experience_years} yil staj</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-800">{formatSum(d.consultation_price)}</span>
                        <button
                          onClick={() => {
                            setBookingDoctor(d);
                            setBookingOpen(true);
                          }}
                          className="btn-primary px-3.5 py-1.5 text-xs"
                        >
                          Yozilish
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'reviews' && (
              <div className="space-y-3">
                {reviews.length === 0 && (
                  <p className="rounded-2xl bg-white p-8 text-center text-sm text-slate-400 shadow-card">
                    Hali sharh qoldirilmagan.
                  </p>
                )}
                {reviews.map((r) => (
                  <div key={r.id} className="card p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-800">{r.author}</p>
                      <RatingStars rating={r.rating} size={13} showValue={false} />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.comment}</p>
                    <p className="mt-2 text-xs text-slate-400">
                      {new Date(r.created_at).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">Umumiy ma'lumot</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{hospital.description}</p>
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">Yo‘nalishlar</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {hospital.specialties.map((s) => (
                <span
                  key={s}
                  className="rounded-lg bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700 ring-1 ring-inset ring-primary-100"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="card bg-gradient-to-br from-primary-600 to-primary-700 p-5 text-white">
            <CalendarCheck size={24} />
            <h3 className="mt-3 text-base font-bold">Onlayn navbat</h3>
            <p className="mt-1 text-sm text-primary-100">
              Qulay sana va vaqtni tanlab, shifokor qabuliga bir necha daqiqada yoziling.
            </p>
            <button
              onClick={() => {
                setBookingDoctor(null);
                setBookingOpen(true);
              }}
              className="mt-4 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-primary-700 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Yozilish
            </button>
          </div>
        </aside>
      </div>

      {bookingOpen && (
        <BookingModal
          open
          onClose={() => setBookingOpen(false)}
          hospital={hospital}
          preselectedDoctor={bookingDoctor}
        />
      )}
      </div>
    </div>
  );
}
