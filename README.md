# SUMMITRA — MOUNTAIN & HIKING EXPLORER
> ### *"RISE ABOVE LIMITS."*

SUMMITRA adalah platform ekosistem digital bagi pendaki gunung di Indonesia. Dirancang untuk menemani pendaki mulai dari tahap perencanaan sebelum berangkat, navigasi dan keselamatan selama di jalur, hingga pencatatan prestasi serta berbagi cerita pengalaman setelah turun gunung.

---

## 🏔️ Fitur Utama

1. **Database 31 Gunung Indonesia:**
   - Mencakup The Seven Summits of Indonesia (Puncak Jaya/Carstensz, Kerinci, Rinjani, Semeru, Latimojong, Bukit Raya, Binaiya) serta gunung ikonik di Jawa, Sumatera, Bali, NTB, NTT, Kalimantan, Sulawesi, Maluku, hingga Papua (termasuk Gunung Luhur Sukamakmur Bogor).
   - Dilengkapi foto lanskap asli, informasi elevasi (MDPL), tarif Simaksi, fasilitas basecamp, musim terbaik, aturan pengelola, serta filter wilayah, tingkat kesulitan, dan status jalur.
2. **Prakiraan Cuaca Resmi BMKG Real-Time:**
   - Terintegrasi dengan API Terbuka BMKG (`api.bmkg.go.id`) menggunakan kode wilayah desa/kecamatan (`adm4`) masing-masing basecamp.
   - Menghitung estimasi suhu puncak menggunakan model *Atmospheric Lapse Rate* (-0,65°C per 100 m kenaikan elevasi), lengkap dengan arah/kecepatan angin, tutupan awan, prakiraan 3 hari per 3 jam, serta penanda khusus **Summit Window** (02:00–05:00 WIB).
3. **Trail Navigator & Topografi (Peta Leaflet + Profil Elevasi + Export GPX):**
   - Peta interaktif berbasis Leaflet, pemilihan beberapa rute pendakian per gunung, daftar pos-ke-pos (*checkpoint*) asli lengkap dengan elevasi, jarak, estimasi durasi, dan jenis medan.
   - Grafik profil elevasi topografi SVG dinamis dan fitur unduh file **`.gpx`** untuk navigasi offline.
4. **Hiking Budget Calculator & Planner:**
   - Kalkulator anggaran 7 pos biaya (Transportasi, Simaksi, Logistik, Sewa Alat, Homestay, Guide/Porter, Dana Darurat) dengan format input Rupiah berpemisah titik dan desimal sen (contoh: `8.000.000,00`).
   - Preset cepat (*Ultralight, Standard, Luxury*), pembagian biaya patungan per anggota tim, dan penyimpanan rencana pendakian.
5. **Profil Pendaki & Upload Foto Wajah Sendiri:**
   - Pengaturan identitas pendaki, golongan darah, dan kontak darurat (*ICE Contact*) untuk kebutuhan Simaksi.
   - Mendukung penggantian foto profil menggunakan **upload foto dari perangkat** atau **kamera selfie langsung** (*auto-crop* 400×400).
6. **Cerita Pengalaman Pendaki & Komunitas:**
   - Pendaki dapat menulis *trip report* pengalaman mendaki (rute yang ditempuh, kondisi sumber air, rating, tingkat kesulitan, foto, dan tips lapangan) langsung di halaman Detail Gunung maupun halaman Komunitas.
7. **Mountain Passport Digital & Achievements:**
   - Koleksi stempel digital untuk setiap puncak yang berhasil ditaklukkan, total akumulasi elevasi MDPL, galeri *Summit Moments*, dan lencana prestasi (*badges*).
8. **Smart Gear Checklist & AI Hiking Assistant:**
   - Daftar perlengkapan pendakian terstruktur dalam 6 kategori dengan *progress bar* kesiapan dan estimasi bobot carrier, serta asisten AI untuk konsultasi jalur, logistik, dan persiapan pendakian.
9. **Emergency & Safety Protocols:**
   - Panduan penanganan darurat (hipotermia, badai petir, protokol S.T.O.P saat tersesat), direktori kontak darurat SAR/BASARNAS, serta generator sinyal suara peluit darurat SOS berbasis Web Audio API.

---

## 🎨 Design System

- **Forest Green:** `#183D32` (Karakter alam mendalam, bold, petualangan)
- **Sage Green:** `#82977B` (Aksen sekunder, badge aktif, status terverifikasi)
- **Cream:** `#F4F1E8` (Latar belakang natural & nyaman di mata)
- **Dark:** `#242B27` (Night Expedition — Dark Mode)
- **White:** `#FFFFFF` (Elemen kartu bersih)
- **Dark Mode & Light Mode:** Mendukung peralihan tema instan satu klik dan pencarian cepat (*Command Palette*).

---

## 💻 Teknologi yang Digunakan

- **Frontend Core:** React 18 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v3 + Google Fonts (`Plus Jakarta Sans` & `Space Grotesk`)
- **Maps & Icons:** Leaflet (`leaflet`) + Lucide Icons (`lucide-react`)
- **Weather Data:** API Terbuka Prakiraan Cuaca Resmi BMKG
- **Backend / Database Ready:** Supabase Client (`@supabase/supabase-js`) dengan fallback penyimpanan lokal (`localStorage`)
- **Interactive Effects:** Canvas Confetti & Web Audio API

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
   http://127.0.0.1:3000
   ```
   *(atau `http://localhost:3000`)*

---

## ☁️ Deployment (Non-Vercel)

- **Netlify:** Sudah tersedia konfigurasi `netlify.toml`. Build command: `npm run build`, publish directory: `dist`.
- **Cloudflare Pages:** Pilih preset `Vite`, build command `npm run build`, output directory `dist`.
- **GitHub Pages:** Jalankan `npm run build` dan deploy isi folder `dist`.

---

**SUMMITRA — RISE ABOVE LIMITS.**
