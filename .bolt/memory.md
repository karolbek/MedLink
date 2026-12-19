# Project memory

## Product intent & audience

- **MedLink** (rebranded from MedHub) — Uzbekistan healthcare web app unifying pharmacies and hospitals (public + private clinics).
- Audience: Uzbek-speaking users searching medications, doctors, clinics; booking appointments; emergency (103) access.
- Fully interactive UI required — no dead buttons/filters/tabs/modals.

## Brand personality & voice

- Clinical & clean, trust-evoking, modern production-quality feel.
- Interface language: Uzbek (all labels, filters, copy).

## Visual design & UX direction

- Palette: white `#FFFFFF` / near-white bg `#F8FAFC`; accents — medical blue `#0284C7` (clinics), emerald `#10B981` (pharmacies + "Ochiq/open" status), red `#EF4444` (emergency).
- **Dual theme: light + dark**, toggle (sun/moon) in Navbar right side next to city picker; theme choice persisted in browser (localStorage). Dark mode darkens cards, modals, filters, and map tiles.
- **Animated background** on all pages: large soft floating blue/green blobs, slowly moving, overlaid with subtle grid pattern; pointer-events disabled so it never blocks interaction.
- shadcn/ui-style clean components, Lucide React icons; stack per `.bolt/prompt`.
- Mobile-first, responsive across phone/tablet/desktop.
- Map view: split-screen (list left, map right), green markers = pharmacies, blue = hospitals; popups with "Yo'nalish olish" (directions) action.
- Floating SOS button fixed bottom-right on all screens.

## Decisions, constraints & rationale

- Framework: Vite + React + TypeScript, Tailwind, `@/` path alias (per `.bolt/prompt`; no extra UI/icon packages unless needed).
- Rebrand MedHub → MedLink applied across Navbar, document title, descriptions; booking codes use "ML-" prefix.
- Theme implemented with CSS variables / dark class strategy; dark map tiles matched to dark mode.
- Data lives in Supabase with migrations + seed: 10 pharmacies, 30 medications, 10 clinics, 16 doctors, reviews, bookings. Prices in UZS (so'm), sorted cheapest→most expensive for drug search.
- Routes: `/` (hero search + 4 quick categories + city picker), `/pharmacies`, `/hospitals`, `/hospitals/[id]`, `/map`.
- Filters: pharmacies — "Hozir ochiq", "24/7", "Yetkazib berish bor", "Eng yaqin masofada"; hospitals — Davlat/Xususiy/Diagnostika tabs + 10 specialty filters.
- Booking modal: doctor, date (7 days), time, name, phone → confirmation with booking code; saved to DB.
- Modular components (Navbar with theme toggle, SearchBar, PharmacyCard, HospitalCard, BookingModal, MapView, SOS button).
- Map structured for Leaflet with mock coordinates; directions link out to Google Maps.

## Open questions & assumptions

- Possible next steps (user not yet confirmed): adding medications to pharmacies, user accounts/cabinet.
- No authentication implemented yet; if added later, credentials must go in secure storage, never in memory.
- Map integration scaffolded with mock data; real provider keys/config TBD.