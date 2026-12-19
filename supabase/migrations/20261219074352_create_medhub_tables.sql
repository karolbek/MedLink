/*
# MedLink — dorixonalar, shifoxonalar va qabulga yozilish jadvallari

1. Yangi jadvallar
- `pharmacies` — dorixonalar (nomi, manzili, shahri, telefon, reyting, ish vaqti, 24/7, yetkazib berish, koordinata)
- `medications` — dorixonadagi dorilar (nomi, farmatsevtika nomi, shakli, narxi so‘mda, mavjudligi, dorixona FK)
- `hospitals` — shifoxonalar va klinikalar (turi: davlat/xususiy/diagnostika, yo‘nalishlar, manzil, ish vaqti, koordinata, tavsif)
- `hospital_services` — klinika xizmatlari va narxlari (prayz-list)
- `doctors` — shifokorlar (mutaxassislik, staji, reyting, qabul narxi, klinika FK)
- `hospital_reviews` — bemorlar sharhlari
- `bookings` — onlayn qabulga yozilish zayavkalari (ism, telefon, shifokor, sana, soat, bron kodi)

2. Xavfsizlik
- Barcha jadvallarda RLS yoqildi.
- Ilova tizimga kirishsiz (anon) ishlaydi, shuning uchun barcha siyosatlar `anon, authenticated` uchun.
- Kataloglar (dorixonalar, shifoxonalar, dorilar, shifokorlar, xizmatlar, sharhlar) — ochiq ma'lumot: SELECT uchun `USING (true)`.
- `bookings` — har kim yozilish yubora oladi (INSERT), o‘qish uchun esa bron kodi bilan alohida amalga oshirilmaydi (faqat INSERT).
- Data API uchun zarur GRANT lar berildi.

3. Izohlar
- Primary key lar barqaror text id (`ph-1`, `h-1`) — mock data qayta tiklanadigan bo‘ladi.
- Yo‘nalishlar `text[]` massiv sifatida saqlanadi.
*/

CREATE TABLE IF NOT EXISTS pharmacies (
  id text PRIMARY KEY,
  name text NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  phone text NOT NULL,
  rating numeric(2,1) NOT NULL DEFAULT 4.0,
  open_time text NOT NULL DEFAULT '08:00',
  close_time text NOT NULL DEFAULT '22:00',
  is_247 boolean NOT NULL DEFAULT false,
  has_delivery boolean NOT NULL DEFAULT false,
  lat double precision NOT NULL,
  lng double precision NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS medications (
  id text PRIMARY KEY,
  pharmacy_id text NOT NULL REFERENCES pharmacies(id) ON DELETE CASCADE,
  name text NOT NULL,
  generic_name text,
  form text NOT NULL DEFAULT 'tabletkа',
  price integer NOT NULL,
  in_stock boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS hospitals (
  id text PRIMARY KEY,
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('public', 'private', 'diagnostic')),
  city text NOT NULL,
  address text NOT NULL,
  phone text NOT NULL,
  rating numeric(2,1) NOT NULL DEFAULT 4.0,
  open_time text NOT NULL DEFAULT '08:00',
  close_time text NOT NULL DEFAULT '20:00',
  is_247 boolean NOT NULL DEFAULT false,
  specialties text[] NOT NULL DEFAULT '{}',
  description text NOT NULL DEFAULT '',
  lat double precision NOT NULL,
  lng double precision NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS hospital_services (
  id text PRIMARY KEY,
  hospital_id text NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
  name text NOT NULL,
  price integer NOT NULL
);

CREATE TABLE IF NOT EXISTS doctors (
  id text PRIMARY KEY,
  hospital_id text NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
  name text NOT NULL,
  specialty text NOT NULL,
  experience_years integer NOT NULL DEFAULT 5,
  rating numeric(2,1) NOT NULL DEFAULT 4.5,
  consultation_price integer NOT NULL DEFAULT 100000
);

CREATE TABLE IF NOT EXISTS hospital_reviews (
  id text PRIMARY KEY,
  hospital_id text NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
  author text NOT NULL,
  rating integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  hospital_id text NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
  doctor_id text REFERENCES doctors(id) ON DELETE SET NULL,
  patient_name text NOT NULL,
  phone text NOT NULL,
  date text NOT NULL,
  time text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_medications_pharmacy ON medications(pharmacy_id);
CREATE INDEX IF NOT EXISTS idx_medications_name ON medications(name);
CREATE INDEX IF NOT EXISTS idx_services_hospital ON hospital_services(hospital_id);
CREATE INDEX IF NOT EXISTS idx_doctors_hospital ON doctors(hospital_id);
CREATE INDEX IF NOT EXISTS idx_reviews_hospital ON hospital_reviews(hospital_id);

ALTER TABLE pharmacies ENABLE ROW LEVEL SECURITY;
ALTER TABLE medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospital_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospital_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON pharmacies, medications, hospitals, hospital_services, doctors, hospital_reviews TO anon, authenticated;
GRANT INSERT ON bookings TO anon, authenticated;
GRANT SELECT ON bookings TO service_role;

DROP POLICY IF EXISTS "catalog_select_pharmacies" ON pharmacies;
CREATE POLICY "catalog_select_pharmacies" ON pharmacies FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "catalog_select_medications" ON medications;
CREATE POLICY "catalog_select_medications" ON medications FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "catalog_select_hospitals" ON hospitals;
CREATE POLICY "catalog_select_hospitals" ON hospitals FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "catalog_select_services" ON hospital_services;
CREATE POLICY "catalog_select_services" ON hospital_services FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "catalog_select_doctors" ON doctors;
CREATE POLICY "catalog_select_doctors" ON doctors FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "catalog_select_reviews" ON hospital_reviews;
CREATE POLICY "catalog_select_reviews" ON hospital_reviews FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anyone_insert_bookings" ON bookings;
CREATE POLICY "anyone_insert_bookings" ON bookings FOR INSERT TO anon, authenticated WITH CHECK (true);
