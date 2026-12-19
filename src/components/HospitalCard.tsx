import { Link } from 'react-router-dom';
import { Clock, Map, MapPin, Phone } from 'lucide-react';
import RatingStars from '@/components/ui/RatingStars';
import type { Hospital } from '@/lib/types';
import { HOSPITAL_TYPE_LABELS, isCurrentlyOpen, workingHoursLabel } from '@/lib/utils';

const TYPE_STYLES: Record<string, string> = {
  public: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  private: 'bg-primary-50 text-primary-700 ring-primary-600/20',
  diagnostic: 'bg-amber-50 text-amber-700 ring-amber-600/20',
};

interface HospitalCardProps {
  hospital: Hospital;
  distanceKm?: number;
  onBook?: (hospital: Hospital) => void;
}

export default function HospitalCard({ hospital, distanceKm, onBook }: HospitalCardProps) {
  const open = isCurrentlyOpen(hospital);

  return (
    <div className="card group flex flex-col p-5 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link to={`/hospitals/${hospital.id}`} className="text-base font-bold text-slate-900 hover:text-primary-700">
            {hospital.name}
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                TYPE_STYLES[hospital.type] ?? 'bg-slate-50 text-slate-600 ring-slate-500/20'
              }`}
            >
              {HOSPITAL_TYPE_LABELS[hospital.type]}
            </span>
            {hospital.is_247 && (
              <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600 ring-1 ring-inset ring-red-500/20">
                24/7
              </span>
            )}
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin size={14} className="shrink-0 text-slate-400" />
            {hospital.address}
            {distanceKm !== undefined && <span className="text-slate-400">· {distanceKm.toFixed(1)} km</span>}
          </p>
        </div>
        {open ? <span className="badge-open">Ochiq</span> : <span className="badge-closed">Yopiq</span>}
      </div>

      <div className="mt-3 flex flex-wrap flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600">
        <RatingStars rating={hospital.rating} />
        <span className="flex items-center gap-1.5">
          <Clock size={14} className="text-slate-400" /> {workingHoursLabel(hospital)}
        </span>
        <a href={`tel:${hospital.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-1.5 hover:text-primary-700">
          <Phone size={14} className="text-slate-400" /> {hospital.phone}
        </a>
      </div>

      {hospital.specialties.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {hospital.specialties.slice(0, 4).map((s) => (
            <span key={s} className="rounded-lg bg-surface px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
              {s}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-1 items-end gap-2">
        <Link to={`/hospitals/${hospital.id}`} className="btn-secondary flex-1">
          Batafsil
        </Link>
        <Link to={`/map?focus=hospital-${hospital.id}`} className="btn-secondary flex-1">
          <Map size={16} /> Xarita
        </Link>
        {onBook && (
          <button onClick={() => onBook(hospital)} className="btn-primary flex-1">
            Yozilish
          </button>
        )}
      </div>
    </div>
  );
}
