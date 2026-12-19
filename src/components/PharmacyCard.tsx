import { Link } from 'react-router-dom';
import { Clock, Map, MapPin, Phone, Truck } from 'lucide-react';
import RatingStars from '@/components/ui/RatingStars';
import type { Pharmacy } from '@/lib/types';
import { isCurrentlyOpen, workingHoursLabel } from '@/lib/utils';

interface PharmacyCardProps {
  pharmacy: Pharmacy;
  distanceKm?: number;
}

export default function PharmacyCard({ pharmacy, distanceKm }: PharmacyCardProps) {
  const open = isCurrentlyOpen(pharmacy);

  return (
    <div className="card group p-5 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-slate-900">{pharmacy.name}</h3>
            {pharmacy.is_247 && (
              <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700 ring-1 ring-inset ring-primary-600/20">
                24/7
              </span>
            )}
            {pharmacy.has_delivery && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                <Truck size={12} /> Yetkazib berish
              </span>
            )}
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin size={14} className="shrink-0 text-slate-400" />
            {pharmacy.address}
            {distanceKm !== undefined && <span className="text-slate-400">· {distanceKm.toFixed(1)} km</span>}
          </p>
        </div>
        {open ? <span className="badge-open">Ochiq</span> : <span className="badge-closed">Yopiq</span>}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600">
        <RatingStars rating={pharmacy.rating} />
        <span className="flex items-center gap-1.5">
          <Clock size={14} className="text-slate-400" /> {workingHoursLabel(pharmacy)}
        </span>
        <a href={`tel:${pharmacy.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-1.5 hover:text-primary-700">
          <Phone size={14} className="text-slate-400" /> {pharmacy.phone}
        </a>
      </div>

      <div className="mt-4 flex gap-2">
        <Link to={`/map?focus=pharmacy-${pharmacy.id}`} className="btn-secondary flex-1">
          <Map size={16} /> Xaritada ko‘rish
        </Link>
        <a
          href={`tel:${pharmacy.phone.replace(/[^+\d]/g, '')}`}
          className="btn-primary flex-1"
        >
          <Phone size={16} /> Qo‘ng‘iroq
        </a>
      </div>
    </div>
  );
}
