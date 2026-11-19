# SUMMITRA — MOUNTAIN & HIKING EXPLORER
> ### *"RISE ABOVE LIMITS."*

SUMMITRA adalah platform digital penjelajah gunung terlengkap di Indonesia yang dirancang untuk pendaki modern. Menyediakan katalog gunung se-Indonesia, Mountain Passport digital, navigasi jalur (Trail Navigator), Smart Gear Checklist, kalkulator anggaran pendakian (Hiking Budget), informasi cuaca puncak real-time, protokol darurat & SOS SAR, asisten AI pendakian, serta komunitas pecinta alam.

---

## 🏔️ Fitur Unggulan

1. **Database Gunung Se-Indonesia (50+ Gunung):**
   - Meliputi The Seven Summits of Indonesia, gunung berapi aktif, dan jalur populer di Jawa Barat, Jawa Tengah, Jawa Timur, Sumatera, Bali, NTB, NTT, Kalimantan, Sulawesi, Maluku, hingga Papua.
   - Filter cerdas berdasarkan pulau/wilayah, tingkat kesulitan, ketinggian MDPL, dan status gunung api.
2. **Mountain Passport Digital:**
   - Pencatatan resmi paspor digital untuk merekam riwayat pendakian yang berhasil diselesaikan lengkap dengan stempel verifikasi, tanggal, ketinggian kumulatif, dan foto dokumentasi.
3. **Hiking Budget Calculator:**
   - Hitung estimasi biaya pendakian otomatis (transportasi, tiket Simaksi, logistik, sewa tenda, homestay, porter/guide, dan dana darurat). Dilengkapi kalkulator patungan per anggota tim.
4. **Smart Gear Checklist (6 Kategori):**
   - Checklist perlengkapan standar ekspedisi (*Clothing, Navigation, Camping Equipment, Food & Drink, First Aid, Personal Items*) dengan progress bar kesiapan dan kalkulasi bobot tas carrier.
5. **Trail Navigator & Topografi:**
   - Panduan titik pos pendakian, koordinat basecamp GPS, sumber mata air, dan estimasi jam tempuh.
6. **Weather Information (Real-Time):**
   - Data suhu puncak, kecepatan angin, kelembaban, dan prakiraan cuaca 5 hari kedepan langsung dari Open-Meteo API.
7. **Emergency & Safety Protocols:**
   - Akses cepat nomor darurat BASARNAS (115), SOP medis penanganan hipotermia, protokol tersesat (S.T.O.P), dan kode sinyal peluit darurat.
8. **SUMMITRA AI Hiking Assistant:**
   - Asisten cerdas untuk konsultasi logistik, rute pemula, dan tips keselamatan gunung.
9. **Komunitas & Summit Moments:**
   - Forum diskusi interaktif pendaki dan galeri dokumentasi foto puncak.
10. **Summit Achievements (Badges):**
    - Sistem badge pencapaian (*First Summit, Mountain Explorer, Seven Summits, Trail Master, Adventure Legend*).

---

## 🎨 Design System

- **Forest Green:** `#183D32` (Karakter alam mendalam, bold, petualangan)
- **Sage Green:** `#82977B` (Aksen sekunder, badge aktif, status terverifikasi)
- **Cream:** `#F4F1E8` (Latar belakang natural & nyaman di mata)
- **Dark:** `#242B27` (Night Expedition - Dark Mode)
- **White:** `#FFFFFF` (Elemen kartu bersih)
- **Dark Mode & Light Mode:** Mendukung peralihan tema instan satu klik.

---

## 💻 Teknologi yang Digunakan

- **Frontend Core:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS (v3) dengan palet kustom SUMMITRA
- **Icons:** Lucide Icons (`lucide-react`)
- **Backend / Database Ready:** Supabase Client (`@supabase/supabase-js`)
- **Weather API:** Open-Meteo Weather Service
- **Interactive Animations:** Canvas Confetti

---

## 🚀 Cara Menjalankan di Komputer Lokal

1. Buka folder proyek ini di terminal / PowerShell.
2. Pastikan dependensi sudah terinstall:
   ```bash
   npm install
   ```
3. Jalankan server lokal:
   ```bash
   npm run dev
   ```
4. Buka browser di alamat:
   ```
   http://localhost:3000
   ```

---

## ☁️ Cara Memasukkan ke GitHub & Deployment (Tanpa Vercel)

### 1. Upload ke Repository GitHub
Aplikasi ini sudah dilengkapi `.gitignore` dan konfigurasi rapi:
```bash
git init
git add .
git commit -m "feat: initial release of SUMMITRA - Mountain & Hiking Explorer"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/summitra.git
git push -u origin main
```

### 2. Opsi Deployment Gratis (Non-Vercel)
- **Netlify:** Sudah tersedia konfigurasi `netlify.toml`. Cukup hubungkan repo GitHub ke Netlify, dan klik Deploy!
- **Cloudflare Pages:** Pilih framework preset `Vite`, build command `npm run build`, output directory `dist`.
- **GitHub Pages:** Jalankan `npm run build` dan upload folder `dist` atau aktifkan GitHub Actions untuk GitHub Pages.

---

**SUMMITRA — RISE ABOVE LIMITS.**
