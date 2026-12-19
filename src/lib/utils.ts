import type { Pharmacy, Hospital } from './types';

export const CITIES = [
  'Barcha shaharlar',
  'Toshkent',
  'Samarqand',
  'Urganch',
  'Buxoro',
  "Farg'ona",
  'Namangan',
] as const;

export function formatSum(value: number): string {
  return new Intl.NumberFormat('uz-UZ').format(value) + " so'm";
}

export function isCurrentlyOpen(item: { open_time: string; close_time: string; is_247: boolean }): boolean {
  if (item.is_247) return true;
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const [oh, om] = item.open_time.split(':').map(Number);
  const [ch, cm] = item.close_time.split(':').map(Number);
  return minutes >= oh * 60 + om && minutes < ch * 60 + cm;
}

export function workingHoursLabel(item: { open_time: string; close_time: string; is_247: boolean }): string {
  return item.is_247 ? '24/7 ishlaydi' : `${item.open_time} – ${item.close_time}`;
}

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function cityCenter(city: string): { lat: number; lng: number } {
  switch (city) {
    case 'Toshkent':
      return { lat: 41.3111, lng: 69.2797 };
    case 'Samarqand':
      return { lat: 39.6547, lng: 66.9758 };
    case 'Urganch':
      return { lat: 41.5345, lng: 60.6219 };
    case 'Buxoro':
      return { lat: 39.7677, lng: 64.4231 };
    case "Farg'ona":
      return { lat: 40.3864, lng: 71.7864 };
    case 'Namangan':
      return { lat: 40.9983, lng: 71.6726 };
    default:
      return { lat: 41.3111, lng: 69.2797 };
  }
}

export function distanceLabel(item: Pharmacy | Hospital, city: string): number {
  const center = cityCenter(city);
  return haversineKm(center.lat, center.lng, item.lat, item.lng);
}

export function generateBookingCode(): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `ML-${code}`;
}

export const HOSPITAL_TYPE_LABELS: Record<string, string> = {
  public: 'Davlat',
  private: 'Xususiy',
  diagnostic: 'Diagnostika markazi',
};

export const SPECIALTIES = [
  'Stomatologiya',
  'Jarrohlik',
  'Pediatriya',
  'Ginekologiya',
  'Laboratoriya',
  'Kardiologiya',
  'Terapiya',
  'Nevrologiya',
  'Diagnostika',
  'Travmatologiya',
] as const;
