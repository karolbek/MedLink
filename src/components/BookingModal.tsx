import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, MapPin, Phone, User } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { supabase } from '@/lib/supabase';
import type { Doctor, Hospital } from '@/lib/types';
import { formatSum, generateBookingCode } from '@/lib/utils';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  hospital: Hospital;
  preselectedDoctor?: Doctor | null;
}

const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

function nextDays(count: number): Date[] {
  const days: Date[] = [];
  const today = new Date();
  for (let i = 1; i <= count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

const DAY_NAMES = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
const MONTH_NAMES = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];

export default function BookingModal({ open, onClose, hospital, preselectedDoctor }: BookingModalProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [doctorId, setDoctorId] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const days = useMemo(() => nextDays(7), []);

  useEffect(() => {
    if (!open) return;
    setBookingCode(null);
    setError(null);
    setDoctorId(preselectedDoctor?.id ?? '');
    setDate('');
    setTime('');
    (async () => {
      const { data, error: err } = await supabase
        .from('doctors')
        .select('*')
        .eq('hospital_id', hospital.id)
        .order('rating', { ascending: false });
      if (!err && data) setDoctors(data as Doctor[]);
    })();
  }, [open, hospital.id, preselectedDoctor]);

  const selectedDoctor = doctors.find((d) => d.id === doctorId) ?? null;
  const canSubmit = doctorId && date && time && name.trim().length >= 3 && phone.trim().length >= 9 && !submitting;

  const submit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);
    const code = generateBookingCode();
    const { error: err } = await supabase.from('bookings').insert({
      code,
      hospital_id: hospital.id,
      doctor_id: doctorId,
      patient_name: name.trim(),
      phone: phone.trim(),
      date,
      time,
    });
    if (err) {
      setError('Yozilishni yuborishda xatolik yuz berdi. Qaytadan urinib ko‘ring.');
      setSubmitting(false);
      return;
    }
    setBookingCode(code);
    setSubmitting(false);
  };

  const close = () => {
    onClose();
  };

  return (
    <Modal open={open} onClose={close} title={bookingCode ? 'Qabulga yozildingiz' : 'Qabulga onlayn yozilish'}>
      {bookingCode ? (
        <div className="py-4 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/60">
            <CheckCircle2 size={44} className="text-emerald-500" />
          </div>
          <h4 className="mt-5 text-xl font-bold text-slate-900">Tabriklaymiz, {name.trim()}!</h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Siz <span className="font-semibold text-slate-700">{hospital.name}</span> klinika
            {selectedDoctor ? `, ${selectedDoctor.name} (${selectedDoctor.specialty})` : ''} qabuliga yozildingiz.
          </p>
          <div className="mx-auto mt-5 w-fit rounded-2xl border-2 border-dashed border-primary-200 bg-primary-50 px-8 py-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">Bron kodingiz</p>
            <p className="mt-1 text-2xl font-extrabold tracking-widest text-primary-700">{bookingCode}</p>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Sana: <span className="font-semibold text-slate-700">{date}</span> — Soat:{' '}
            <span className="font-semibold text-slate-700">{time}</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">Kodni Clinikaga kelganda ko‘rsatasiz.</p>
          <button onClick={close} className="btn-primary mt-6 w-full sm:w-auto">
            Yopish
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-xl bg-surface p-3">
            <MapPin size={18} className="mt-0.5 shrink-0 text-primary-600" />
            <div>
              <p className="text-sm font-semibold text-slate-800">{hospital.name}</p>
              <p className="text-xs text-slate-500">
                {hospital.city}, {hospital.address}
              </p>
            </div>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <User size={15} className="text-primary-600" /> Shifokorni tanlang
            </label>
            {doctors.length === 0 ? (
              <p className="text-sm text-slate-400">Shifokorlar yuklanmoqda...</p>
            ) : (
              <div className="grid max-h-48 gap-2 overflow-y-auto pr-1">
                {doctors.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDoctorId(d.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all ${
                      doctorId === d.id
                        ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500/20'
                        : 'border-slate-200 bg-white hover:border-primary-300'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{d.name}</p>
                      <p className="text-xs text-slate-500">
                        {d.specialty} · {d.experience_years} yil staj
                      </p>
                    </div>
                    <span className="text-sm font-bold text-primary-700">{formatSum(d.consultation_price)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <CalendarDays size={15} className="text-primary-600" /> Sana
            </label>
            <div className="grid grid-cols-7 gap-1.5">
              {days.map((d) => {
                const iso = d.toISOString().slice(0, 10);
                const active = date === iso;
                return (
                  <button
                    key={iso}
                    onClick={() => setDate(iso)}
                    className={`flex flex-col items-center rounded-lg border px-1 py-2 transition-all ${
                      active
                        ? 'border-primary-500 bg-primary-600 text-white shadow-md shadow-primary-600/25'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-primary-300'
                    }`}
                  >
                    <span className="text-[10px] font-medium">{DAY_NAMES[d.getDay()]}</span>
                    <span className="text-sm font-bold">{d.getDate()}</span>
                    <span className="text-[10px]">{MONTH_NAMES[d.getMonth()]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Clock size={15} className="text-primary-600" /> Soat
            </label>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={`rounded-lg border px-2 py-2 text-sm font-semibold transition-all ${
                    time === t
                      ? 'border-primary-500 bg-primary-600 text-white shadow-md shadow-primary-600/25'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-primary-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">Ismingiz</label>
              <input
                className="input-base"
                placeholder="Masalan: Aziz Rahimov"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">Telefon raqamingiz</label>
              <input
                className="input-base"
                placeholder="+998 90 123 45 67"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputMode="tel"
              />
            </div>
          </div>

          {selectedDoctor && (
            <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 ring-1 ring-inset ring-emerald-600/20">
              <span className="text-sm font-medium text-emerald-800">Qabul narxi</span>
              <span className="text-sm font-bold text-emerald-700">{formatSum(selectedDoctor.consultation_price)}</span>
            </div>
          )}

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 ring-1 ring-inset ring-red-500/20">
              {error}
            </p>
          )}

          <button onClick={submit} disabled={!canSubmit} className="btn-primary w-full">
            {submitting ? 'Yuborilmoqda...' : 'Qabulga yozilish'}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <Phone size={12} /> Yoki qo‘ng‘iroq qiling: {hospital.phone}
          </p>
        </div>
      )}
    </Modal>
  );
}
