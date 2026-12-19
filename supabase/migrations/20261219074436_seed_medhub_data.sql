/*
# MedLink — namunaviy ma'lumotlar (seed)

1. Ma'lumot
- 10 dorixona (Toshkent, Samarqand, Urganch, Buxoro, Farg'ona, Namangan), har birida 4-6 dori.
- 10 shifoxona/klinika (davlat, xususiy, diagnostika), xizmat narxlari, shifokorlar va sharhlar bilan.
- Narxlar so‘mda, koordinatalar haqiqiy shahar markazlari atrofida.

2. Xavfsizlik
- Faqat INSERT; jadvallar bo‘sh bo‘lsa qo‘shadi, `ON CONFLICT DO NOTHING` — qayta ishga tushirish xavfsiz.
*/

INSERT INTO pharmacies (id, name, address, city, phone, rating, open_time, close_time, is_247, has_delivery, lat, lng) VALUES
  ('ph-1', 'Oq-yor Dorixona', 'Amir Temur shoh ko‘chasi 108', 'Toshkent', '+998 71 200-11-22', 4.8, '08:00', '23:00', false, true, 41.3111, 69.2797),
  ('ph-2', 'Farmatsevtika Plus', 'Shota Rustaveli ko‘chasi 42', 'Toshkent', '+998 71 233-45-67', 4.5, '00:00', '23:59', true, true, 41.3225, 69.2242),
  ('ph-3', 'Sog‘lom Avlod Aptekasi', 'Mirzo Ulug‘bek tumani, Buyuk ipak yo‘li 210', 'Toshkent', '+998 71 262-33-10', 4.2, '08:00', '21:00', false, false, 41.3455, 69.3352),
  ('ph-4', 'Shifo Dorixona 24', 'Chilonzor, Bunyodkor ko‘chasi 15', 'Toshkent', '+998 71 255-77-88', 4.6, '00:00', '23:59', true, false, 41.2855, 69.2035),
  ('ph-5', 'Registon Farm', 'Registon maydoni yonida, Ko‘k masjid ko‘chasi 3', 'Samarqand', '+998 66 233-10-10', 4.7, '08:00', '22:00', false, true, 39.6547, 66.9758),
  ('ph-6', 'Samarqand Apteka №7', 'Rudakiy ko‘chasi 55', 'Samarqand', '+998 66 221-45-90', 4.1, '08:00', '20:00', false, false, 39.6700, 66.9450),
  ('ph-7', 'Xorazm Shifo Dorixonasi', 'Al-Xorazmiy ko‘chasi 12', 'Urganch', '+998 62 223-56-78', 4.4, '07:00', '23:00', false, true, 41.5345, 60.6219),
  ('ph-8', 'Buxoro Dorixona 24/7', 'Navoiy shoh ko‘chasi 9', 'Buxoro', '+998 65 224-88-66', 4.3, '00:00', '23:59', true, true, 39.7677, 64.4231),
  ('ph-9', 'Farg‘ona Farm Market', 'Murob xo‘ppog‘i 1-uy', 'Farg‘ona', '+998 73 244-12-34', 4.0, '08:00', '21:00', false, false, 40.3864, 71.7864),
  ('ph-10', 'Namangan Sog‘liq Uyi', 'Davlat ko‘chasi 5', 'Namangan', '+998 69 231-67-89', 4.5, '08:00', '22:00', false, true, 40.9983, 71.6726)
ON CONFLICT (id) DO NOTHING;

INSERT INTO medications (id, pharmacy_id, name, generic_name, form, price, in_stock) VALUES
  ('m-1', 'ph-1', 'Парацетамол 500мг', 'Paratsetamol', 'tabletkа', 12000, true),
  ('m-2', 'ph-1', 'Нурофен 200мг', 'Ibuprofen', 'kapsula', 45000, true),
  ('m-3', 'ph-1', 'Аугментин 625мг', 'Amoksitsillin + klavulanat', 'tabletkа', 89000, true),
  ('m-4', 'ph-1', 'Тамифлю 75мг', 'Oseltamivir', 'kapsula', 145000, false),
  ('m-5', 'ph-2', 'Парацетамол 500мг', 'Paratsetamol', 'tabletkа', 9500, true),
  ('m-6', 'ph-2', 'Нурофен 200мг', 'Ibuprofen', 'kapsula', 39000, true),
  ('m-7', 'ph-2', 'Энтеросгель 150г', 'Polimetilsiloksan', 'gel', 56000, true),
  ('m-8', 'ph-3', 'Парацетамол 500мг', 'Paratsetamol', 'tabletkа', 11000, true),
  ('m-9', 'ph-3', 'Цетрин 10мг', 'Sitirizin', 'tabletkа', 38000, true),
  ('m-10', 'ph-3', 'Омепразол 20мг', 'Omeprazol', 'kapsula', 24000, true),
  ('m-11', 'ph-4', 'Нурофен 200мг', 'Ibuprofen', 'kapsula', 42000, true),
  ('m-12', 'ph-4', 'Аугментин 625мг', 'Amoksitsillin + klavulanat', 'tabletkа', 85000, true),
  ('m-13', 'ph-4', 'Аспирин 100мг', 'Atsetilsalitsilat kislota', 'tabletkа', 18000, true),
  ('m-14', 'ph-4', 'Валидол', 'Validol', 'tabletkа', 9000, true),
  ('m-15', 'ph-5', 'Парацетамол 500мг', 'Paratsetamol', 'tabletkа', 13000, true),
  ('m-16', 'ph-5', 'Лоратадин 10мг', 'Loratadin', 'tabletkа', 15000, true),
  ('m-17', 'ph-5', 'Аугментин 625мг', 'Amoksitsillin + klavulanat', 'tabletkа', 92000, true),
  ('m-18', 'ph-6', 'Нурофен 200мг', 'Ibuprofen', 'kapsula', 47000, true),
  ('m-19', 'ph-6', 'Цетрин 10мг', 'Sitirizin', 'tabletkа', 41000, false),
  ('m-20', 'ph-7', 'Парацетамол 500мг', 'Paratsetamol', 'tabletkа', 14000, true),
  ('m-21', 'ph-7', 'Омепразол 20мг', 'Omeprazol', 'kapsula', 26000, true),
  ('m-22', 'ph-7', 'Аспирин 100мг', 'Atsetilsalitsilat kislota', 'tabletkа', 20000, true),
  ('m-23', 'ph-8', 'Нурофен 200мг', 'Ibuprofen', 'kapsula', 44000, true),
  ('m-24', 'ph-8', 'Энтеросгель 150г', 'Polimetilsiloksan', 'gel', 59000, true),
  ('m-25', 'ph-8', 'Валидол', 'Validol', 'tabletkа', 10000, true),
  ('m-26', 'ph-9', 'Парацетамол 500мг', 'Paratsetamol', 'tabletkа', 10500, true),
  ('m-27', 'ph-9', 'Лоратадин 10мг', 'Loratadin', 'tabletkа', 17000, true),
  ('m-28', 'ph-10', 'Цетрин 10мг', 'Sitirizin', 'tabletkа', 36000, true),
  ('m-29', 'ph-10', 'Аугментин 625мг', 'Amoksitsillin + klavulanat', 'tabletkа', 96000, true),
  ('m-30', 'ph-10', 'Омепразол 20мг', 'Omeprazol', 'kapsula', 22000, true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO hospitals (id, name, type, city, address, phone, rating, open_time, close_time, is_247, specialties, description, lat, lng) VALUES
  ('h-1', 'Toshkent Tibbiyot Akademiyasi Klinikasi', 'public', 'Toshkent', 'Farobiy ko‘chasi 38', '+998 71 214-71-71', 4.4, '08:00', '18:00', true, ARRAY['Terapiya', 'Jarrohlik', 'Kardiologiya', 'Nevrologiya'], 'O‘zbekistondagi eng yirik davlat tibbiyot muassasalaridan biri. Yuqori malakali shifokorlar va zamonaviy uskunalar.', 41.3555, 69.2880),
  ('h-2', 'Shifo NUR Xususiy Klinikasi', 'private', 'Toshkent', 'Mirzo Ulug‘bek ko‘chasi 76', '+998 71 235-40-40', 4.8, '08:00', '21:00', false, ARRAY['Stomatologiya', 'Pediatriya', 'Ginekologiya', 'Laboratoriya'], 'Xizmat ko‘rsatish sifati bilan ajralib turuvchi zamonaviy xususiy klinika. Onlayn qabulga yozilish mavjud.', 41.3123, 69.2890),
  ('h-3', 'Chilonzorning oilaviy poliklinikasi', 'public', 'Toshkent', 'Chilonzor 9-kvartal, 4-uy', '+998 71 276-22-11', 4.0, '08:00', '17:00', false, ARRAY['Terapiya', 'Pediatriya', 'Kardiologiya'], 'Oilaviy shifokorlar tizimi asosida ishlaydigan davlat poliklinikasi.', 41.2765, 69.2045),
  ('h-4', 'International Clinic MedLine', 'private', 'Toshkent', 'Yusuf Xos Hojib ko‘chasi 22', '+998 71 250-70-70', 4.9, '00:00', '23:59', true, ARRAY['Kardiologiya', 'Jarrohlik', 'Diagnostika', 'Laboratoriya'], 'Xalqaro standartlardagi ko‘p tarmoqli xususiy klinika, 24/7 shoshilinch yordam.', 41.3280, 69.2440),
  ('h-5', 'Samarqand Viloyat Ko‘p tarmoqli Shifoxonasi', 'public', 'Samarqand', 'Ibn Sino ko‘chasi 117', '+998 66 233-30-30', 4.2, '08:00', '19:00', true, ARRAY['Jarrohlik', 'Travmatologiya', 'Terapiya', 'Nevrologiya'], 'Viloyat miqyosidagi yirik ko‘p tarmoqli davlat shifoxonasi.', 39.6600, 66.9560),
  ('h-6', 'MedSamarqand Diagnostika Markazi', 'diagnostic', 'Samarqand', 'Registon ko‘chasi 45', '+998 66 221-15-15', 4.6, '08:00', '20:00', false, ARRAY['Laboratoriya', 'Diagnostika'], 'MRT, KT va ultrasovdi tekshiruvlarga ixtisoslashgan zamonaviy diagnostika markazi.', 39.6620, 66.9700),
  ('h-7', 'Urganch Shifo Klinikasi', 'private', 'Urganch', 'Xorazm ko‘chasi 5', '+998 62 224-40-40', 4.5, '08:00', '20:00', false, ARRAY['Stomatologiya', 'Terapiya', 'Laboratoriya'], 'Xorazm viloyatidagi mashhur xususiy klinika, stomatologiya bo‘limi kuchli.', 41.5380, 60.6300),
  ('h-8', 'Buxoro Viloyat Tibbiyot Markazi', 'public', 'Buxoro', 'Navoiy ko‘chasi 21', '+998 65 223-11-11', 4.1, '08:00', '18:00', true, ARRAY['Jarrohlik', 'Kardiologiya', 'Ginekologiya'], 'Buxoro viloyatining asosiy davlat tibbiyot markazi.', 39.7720, 64.4150),
  ('h-9', 'Farg‘ona Family Med Klinika', 'private', 'Farg‘ona', 'Mustaqillik ko‘chasi 88', '+998 73 245-55-55', 4.7, '08:00', '21:00', false, ARRAY['Pediatriya', 'Terapiya', 'Laboratoriya', 'Diagnostika'], 'Oilaviy yondashuvga e‘tiborli zamonaviy klinika, bolalar shifokorlari yetakchi.', 40.3820, 71.7900),
  ('h-10', 'Namangan Diagnostika va Konsultatsiya Markazi', 'diagnostic', 'Namangan', 'Davlat ko‘chasi 19', '+998 69 232-20-20', 4.3, '09:00', '18:00', false, ARRAY['Laboratoriya', 'Diagnostika', 'Terapiya'], 'Kompleks tekshiruv va mutaxassis konsultatsiyasi markazi.', 40.9990, 71.6800)
ON CONFLICT (id) DO NOTHING;

INSERT INTO hospital_services (id, hospital_id, name, price) VALUES
  ('s-1', 'h-1', 'Kardiolog konsultatsiyasi', 120000),
  ('s-2', 'h-1', 'Umumiy qon tahlili', 45000),
  ('s-3', 'h-1', 'Ultratovdi tekshiruvi (UST)', 150000),
  ('s-4', 'h-1', 'Jarrohlik maslahati', 100000),
  ('s-5', 'h-2', 'Stomatolog konsultatsiyasi', 150000),
  ('s-6', 'h-2', 'Diş to‘ldirish (kompozit)', 350000),
  ('s-7', 'h-2', 'Pediatriya shifokori qabuli', 130000),
  ('s-8', 'h-2', 'Ginekolog qabuli', 160000),
  ('s-9', 'h-2', 'Umumiy qon tahlili', 55000),
  ('s-10', 'h-3', 'Terapevt qabuli', 60000),
  ('s-11', 'h-3', 'Pediatr qabuli', 55000),
  ('s-12', 'h-3', 'EMG (elektrokardiogramma)', 40000),
  ('s-13', 'h-4', 'Kardiolog konsultatsiyasi (prof.)', 350000),
  ('s-14', 'h-4', 'MRT 1.5 Tesla (bitta soha)', 1200000),
  ('s-15', 'h-4', 'Kardiologik skleroz check-up', 2500000),
  ('s-16', 'h-4', 'Umumiy qon tahlili (ekspert)', 90000),
  ('s-17', 'h-5', 'Jarroh qabuli', 90000),
  ('s-18', 'h-5', 'Rentgen tekshiruvi', 85000),
  ('s-19', 'h-5', 'Nevrolog qabuli', 85000),
  ('s-20', 'h-6', 'MRT 1.5 Tesla', 950000),
  ('s-21', 'h-6', 'KT (kompyuter tomografiya)', 780000),
  ('s-22', 'h-6', 'Ultratovdi tekshiruvi (UST)', 130000),
  ('s-23', 'h-7', 'Diş olib tashlash', 180000),
  ('s-24', 'h-7', 'Diş protezlash (birlаshtirilgan)', 900000),
  ('s-25', 'h-7', 'Terapevt qabuli', 90000),
  ('s-26', 'h-8', 'Kardiolog qabuli', 75000),
  ('s-27', 'h-8', 'Ginekolog qabuli', 80000),
  ('s-28', 'h-9', 'Pediatr qabuli', 120000),
  ('s-29', 'h-9', 'Bolalar UST si', 140000),
  ('s-30', 'h-9', 'Umumiy qon tahlili', 50000),
  ('s-31', 'h-10', 'MRT tekshiruvi', 850000),
  ('s-32', 'h-10', 'Terapevt konsultatsiyasi', 80000)
ON CONFLICT (id) DO NOTHING;

INSERT INTO doctors (id, hospital_id, name, specialty, experience_years, rating, consultation_price) VALUES
  ('d-1', 'h-1', 'Sanjar Toshpulatov', 'Kardiolog', 15, 4.7, 120000),
  ('d-2', 'h-1', 'Gulnora Rasulova', 'Nevrolog', 21, 4.9, 140000),
  ('d-3', 'h-1', 'Bekzod Xoliqov', 'Jarroh', 12, 4.5, 110000),
  ('d-4', 'h-2', 'Dilshoda Ergasheva', 'Stomatolog', 8, 4.8, 150000),
  ('d-5', 'h-2', 'Oybek Karimov', 'Pediatr', 10, 4.9, 130000),
  ('d-6', 'h-2', 'Nilufar Sobirova', 'Ginekolog', 14, 4.8, 160000),
  ('d-7', 'h-3', 'Alisher Nazarov', 'Terapevt', 18, 4.3, 60000),
  ('d-8', 'h-3', 'Xurshida Qodirova', 'Pediatr', 11, 4.4, 55000),
  ('d-9', 'h-4', 'Rustam Abdullayev', 'Kardiolog', 25, 5.0, 350000),
  ('d-10', 'h-4', 'Jasuraxon Ismoilova', 'Kardiolog', 9, 4.7, 280000),
  ('d-11', 'h-5', 'Sherzod Ergashev', 'Jarroh', 16, 4.4, 90000),
  ('d-12', 'h-5', 'Zuhra Ahmedova', 'Nevrolog', 13, 4.5, 85000),
  ('d-13', 'h-7', 'Ulug‘bek Sultonov', 'Stomatolog', 7, 4.6, 150000),
  ('d-14', 'h-7', 'Malika Tursunova', 'Terapevt', 12, 4.5, 90000),
  ('d-15', 'h-9', 'Farhod Sattorov', 'Pediatr', 19, 4.9, 120000),
  ('d-16', 'h-9', 'Zilola Yo‘ldosheva', 'Terapevt', 6, 4.4, 100000)
ON CONFLICT (id) DO NOTHING;

INSERT INTO hospital_reviews (id, hospital_id, author, rating, comment, created_at) VALUES
  ('r-1', 'h-1', 'Aziz R.', 5, 'Shifokorlar juda e‘tiborli, tashxis aniq qo‘yildi. Navbat bilan yozilish qulay.', now() - interval '12 days'),
  ('r-2', 'h-1', 'Feruza M.', 4, 'Davlat klinikasiga qaraganda ancha tartibli, lekin kechqurun navbat ko‘p.', now() - interval '1 month'),
  ('r-3', 'h-2', 'Kamola T.', 5, 'Bolamni pediatrga olib bordim, juda samimiy qabul qildilar. Tavsiya qilaman!', now() - interval '7 days'),
  ('r-4', 'h-2', 'Sardor B.', 5, 'Stomatologiya bo‘limi ajoyib, dişni og‘ritmay to‘ldirdilar.', now() - interval '3 weeks'),
  ('r-5', 'h-4', 'Nodira X.', 5, 'Xalqaro darajadagi xizmat. MRT natijasini shu kuni berishdi.', now() - interval '5 days'),
  ('r-6', 'h-4', 'Bekzod A.', 4, 'Narxlar yuqori, lekin sifatiga to‘g‘ri keladi.', now() - interval '2 months'),
  ('r-7', 'h-5', 'Doniyor S.', 4, 'Shifoxona yirik, shifokorlari tajribali, shunchaki navbat uzun.', now() - interval '2 weeks'),
  ('r-8', 'h-6', 'Umid J.', 5, 'MRT qilish uchun eng yaxshi joy, qo‘shimcha tahlil ham o‘sha joyda berishdi.', now() - interval '9 days'),
  ('r-9', 'h-9', 'Iroda N.', 5, 'Bolalar shifokori juda e‘tiborli, hozir bu yerga boramiz.', now() - interval '3 days')
ON CONFLICT (id) DO NOTHING;
