import { Link } from 'react-router-dom';
import { HeartPulse, PhoneCall } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="container-app flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-emerald-500 text-white">
            <HeartPulse size={16} />
          </span>
          <div>
            <p className="text-sm font-extrabold text-slate-900">
              Med<span className="text-primary-600">Link</span>
            </p>
            <p className="text-xs text-slate-400">Sog‘liqni saqlash platformasi · O‘zbekiston</p>
          </div>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
          <Link to="/pharmacies" className="hover:text-primary-700">Dorixonalar</Link>
          <Link to="/hospitals" className="hover:text-primary-700">Klinikalar</Link>
          <Link to="/map" className="hover:text-primary-700">Xarita</Link>
          <a href="tel:103" className="flex items-center gap-1.5 font-semibold text-red-500 hover:text-red-600">
            <PhoneCall size={14} /> Tez yordam: 103
          </a>
        </nav>
      </div>
    </footer>
  );
}
