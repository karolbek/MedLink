# MedLink

O‘zbekistondagi dorixonalar, shifoxonalar va klinikalarni yagona platformada birlashtiruvchi veb-ilova.

🌐 **Jonli demo:** https://medhub-healthcare-we-ygqb.bolt.host

## Imkoniyatlar

- **Dorixonalar va dorilar:** dori qidirish, narxlarni solishtirish, `Hozir ochiq`, `24/7`, `Yetkazib berish` va masofa bo‘yicha filtrlash.
- **Klinikalar va shifokorlar:** davlat, xususiy va diagnostika markazlari, 10 ta mutaxassislik bo‘yicha filtrlash, shifokorlar, xizmatlar narxi va sharhlar.
- **Onlayn qabulga yozilish:** shifokor, sana va vaqtni tanlab bron kodi (`ML-...`) bilan yozilish.
- **Xarita:** dorixonalar va shifoxonalarni Leaflet xaritasida ko‘rish va Google Maps orqali yo‘nalish olish.
- **Shoshilinch yordam:** har bir sahifada `103` tezkor tugmasi va navbatchi shifoxonalar ro‘yxati.
- **Yorug‘ va qorong‘i rejim:** interfeys va xarita mavzusi avtomatik moslashadi (`localStorage` da saqlanadi).

## Texnologiyalar

- React 18, TypeScript, Vite
- Tailwind CSS, Lucide Icons
- Leaflet (xarita)
- Supabase (PostgreSQL; `.env` kalitlari bo‘lmasa mahalliy seed ma'lumotlari ishlaydi)

## Mahalliy ishga tushirish

```bash
npm install
npm run dev
```

Haqiqiy Supabase ga ulash uchun `.env` faylida quyidagi o‘zgaruvchilarni ko‘rsating:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
