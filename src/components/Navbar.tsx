import { Link } from 'react-router-dom';
import { MapPin, Moon, Pill, Stethoscope, Sun } from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { CITIES } from '@/lib/utils';

export default function Navbar() {
  const { city, setCity, theme, toggleTheme } = useApp();

  return (
    <header className="sticky top-0 z-[600] border-b border-slate-100 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-emerald-500 text-white shadow-md shadow-primary-600/30">
            <Stethoscope size={20} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            Med<span className="text-primary-600">Link</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            to="/pharmacies"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-700 dark:text-slate-300 dark:hover:bg-primary-500/10 dark:hover:text-primary-300"
          >
            <Pill size={16} /> Dorixonalar
          </Link>
          <Link
            to="/hospitals"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-700 dark:text-slate-300 dark:hover:bg-primary-500/10 dark:hover:text-primary-300"
          >
            <Stethoscope size={16} /> Shifoxonalar
          </Link>
          <Link
            to="/map"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-700 dark:text-slate-300 dark:hover:bg-primary-500/10 dark:hover:text-primary-300"
          >
            <MapPin size={16} /> Xarita
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 transition-all hover:border-primary-300 hover:text-primary-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-primary-500/50 dark:hover:text-primary-300"
            aria-label={theme === 'dark' ? 'Kunduzgi mavzu' : 'Tungi mavzu'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <label className="relative flex items-center">
            <MapPin size={15} className="pointer-events-none absolute left-3 text-primary-600" />
            <span className="sr-only">Shaharni tanlash</span>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm font-semibold text-slate-700 outline-none transition-all hover:border-primary-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'Barcha shaharlar' ? c : c}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <nav className="flex items-center justify-around border-t border-slate-100 bg-white px-2 py-2 dark:border-slate-800 dark:bg-slate-950 md:hidden">
        <Link to="/pharmacies" className="flex flex-col items-center gap-0.5 px-3 py-1 text-xs font-medium text-slate-600">
          <Pill size={18} /> Dorixonalar
        </Link>
        <Link to="/hospitals" className="flex flex-col items-center gap-0.5 px-3 py-1 text-xs font-medium text-slate-600">
          <Stethoscope size={18} /> Klinikalar
        </Link>
        <Link to="/map" className="flex flex-col items-center gap-0.5 px-3 py-1 text-xs font-medium text-slate-600">
          <MapPin size={18} /> Xarita
        </Link>
      </nav>
    </header>
  );
}
