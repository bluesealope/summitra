import { Mountain } from '../types';

export const INDONESIA_MOUNTAINS: Mountain[] = [
  {
    id: 'carstensz-pyramid',
    name: 'Puncak Jaya (Carstensz Pyramid)',
    slug: 'puncak-jaya-carstensz',
    heightMdpl: 4884,
    region: 'Maluku & Papua',
    province: 'Papua Tengah',
    island: 'Papua',
    isSevenSummits: true,
    isActiveVolcano: false,
    trailStatus: 'Warning',
    statusReason: 'Izin khusus ekspedisi & aklimatisasi ketat diberlakukan',
    difficulty: 'Extreme',
    simaksiFee: 35000000,
    simaksiBookingUrl: 'https://papua-tourism.com/carstensz',
    basecampPhone: '0812-4000-8899',
    basecampFacilities: ['Pemandu UIAA Bersertifikasi', 'Helipad Evakuasi', 'Peralatan Rock Climbing', 'Tenda Dome Ekspedisi'],
    estimatedDays: '10 - 14 Hari',
    thumbnail: '/mountains/01_puncak_jaya_carstensz.jpg',
    coverImage: '/mountains/01_puncak_jaya_carstensz.jpg',
    description: 'Puncak tertinggi di Indonesia dan satu-satunya puncak bersalju abadi di kawasan tropis Oseania. Bagian dari World Seven Summits yang membutuhkan keahlian rock climbing dan peralatan teknis khusus.',
    coordinates: { lat: -4.0833, lng: 137.1833 },
    routes: [
      {
        name: 'Jalur Sugapa - Ugimba',
        basecamp: 'Desa Sugapa, Intan Jaya',
        durationHours: 120,
        distanceKm: 45,
        description: 'Ekspedisi trekking hutan belantara melewati lembah dan tebing karst sebelum mencapai basecamp Danau-Danau.',
        waterSources: ['Sungai Carstensz', 'Danau-Danau'],
        difficulty: 'Extreme',
        checkpoints: [
          { name: 'Basecamp Sugapa', elevation: 2200, distanceKm: 0, terrain: 'Perkampungan & Jalan Setapak', durationMin: 0 },
          { name: 'Camp Lembah Ugimba', elevation: 2800, distanceKm: 14, terrain: 'Hutan Tropis Basah & Akar', durationMin: 420 },
          { name: 'Danau-Danau Basecamp', elevation: 4200, distanceKm: 28, terrain: 'Bebatuan Karst & Rawa Salju', durationMin: 540 },
          { name: 'Tyrolean Traverse', elevation: 4700, distanceKm: 38, terrain: 'Tebing Vertikal Tali Baja', durationMin: 360 },
          { name: 'Puncak Carstensz', elevation: 4884, distanceKm: 45, terrain: 'Puncak Karst & Salju Abadi', durationMin: 240 }
        ]
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Wajib izin resmi kepolisian & militer', 'Wajib didampingi mountain guide bersertifikasi UIAA', 'Wajib tes medis aklimatisasi']
  },

  {
    id: 'kerinci',
    name: 'Gunung Kerinci',
    slug: 'gunung-kerinci',
    heightMdpl: 3805,
    region: 'Sumatera',
    province: 'Jambi & Sumatera Barat',
    island: 'Sumatera',
    isSevenSummits: true,
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Jalur resmi dibuka normal dengan kuota Simaksi online',
    difficulty: 'Expert',
    simaksiFee: 35000,
    simaksiBookingUrl: 'https://tnks.menlhk.go.id',
    basecampPhone: '0852-6677-1234',
    basecampFacilities: ['Homestay Kersik Tuo', 'Warung Makan 24 Jam', 'Mushola', 'Penyewaan Alat Outdoor', 'Jasa Porter & Guide'],
    estimatedDays: '2 - 3 Hari',
    thumbnail: '/mountains/02_gunung_kerinci.jpg',
    coverImage: '/mountains/02_gunung_kerinci.jpg',
    description: 'Gunung berapi tertinggi di Indonesia dan puncak tertinggi di Pulau Sumatera. Berada di kawasan Taman Nasional Kerinci Seblat yang menjadi habitat harimau sumatera dan flora langka.',
    coordinates: { lat: -1.6970, lng: 101.2642 },
    routes: [
      {
        name: 'Jalur Kersik Tuo',
        basecamp: 'Desa Kersik Tuo, Kayu Aro',
        durationHours: 14,
        distanceKm: 12.5,
        description: 'Jalur resmi terpopuler melewati perkebunan teh tertua, Pintu Rimba, Pos 1-3, dan Shelter 1-3 sebelum summit attack.',
        waterSources: ['Pos 2', 'Shelter 1', 'Shelter 3 (musiman)'],
        difficulty: 'Expert',
        checkpoints: [
          { name: 'Pintu Rimba', elevation: 1800, distanceKm: 2, terrain: 'Perkebunan Teh & Jalan Tanah', durationMin: 45 },
          { name: 'Pos 1 (Bangku Panjang)', elevation: 1900, distanceKm: 4, terrain: 'Tanah Padat Hutan Hujan', durationMin: 60 },
          { name: 'Pos 2 (Batu Lumut)', elevation: 2010, distanceKm: 6, terrain: 'Akar Pohon & Sumber Air', durationMin: 60 },
          { name: 'Shelter 1', elevation: 2505, distanceKm: 8, terrain: 'Akar Terjal & Tanah Liat', durationMin: 120 },
          { name: 'Shelter 2', elevation: 3056, distanceKm: 10, terrain: 'Lorong Air & Hutan Lumut', durationMin: 180 },
          { name: 'Shelter 3', elevation: 3300, distanceKm: 11, terrain: 'Batas Vegetasi & Savana Kerdil', durationMin: 90 },
          { name: 'Puncak Indrapura', elevation: 3805, distanceKm: 12.5, terrain: 'Bebatuan Pasir Kawah Berbelerang', durationMin: 120 }
        ]
      }
    ],
    bestSeason: 'Juni - September',
    rules: ['Dilarang mendaki tanpa registrasi TNKS', 'Batas akhir summit attack jam 09.00 pagi karena asap belerang', 'Wajib membawa kembali sampah']
  },

  {
    id: 'rinjani',
    name: 'Gunung Rinjani',
    slug: 'gunung-rinjani',
    heightMdpl: 3726,
    region: 'Bali & Nusa Tenggara',
    province: 'Nusa Tenggara Barat',
    island: 'Lombok',
    isSevenSummits: true,
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal via e-Rinjani App, batas kuota harian diberlakukan',
    difficulty: 'Challenging',
    simaksiFee: 50000,
    simaksiBookingUrl: 'https://erinjani.id',
    basecampPhone: '0811-2826-666',
    basecampFacilities: ['Homestay Sembalun & Senaru', 'Medical Check Point', 'Penyewaan Porter & Guide Berlisensi', 'Warung Makan & Kafe Pendaki'],
    estimatedDays: '3 - 4 Hari',
    thumbnail: '/mountains/03_gunung_rinjani.jpg',
    coverImage: '/mountains/03_gunung_rinjani.jpg',
    description: 'Mahakarya geopark dunia di Pulau Lombok. Dikelilingi Danau Segara Anak berair toska dan anak gunung api Gunung Barujari yang berada di tengah kaldera.',
    coordinates: { lat: -8.4113, lng: 116.4573 },
    routes: [
      {
        name: 'Jalur Sembalun',
        basecamp: 'Desa Sembalun Lawang',
        durationHours: 16,
        distanceKm: 18.5,
        description: 'Padang savana terbuka luas melewati Pos 1-3, Bukit Penyesalan, hingga Plawangan Sembalun sebelum summit ridge.',
        waterSources: ['Pos 2', 'Danau Segara Anak', 'Mata air Plawangan Sembalun'],
        difficulty: 'Challenging',
        checkpoints: [
          { name: 'Pintu Masuk Sembalun', elevation: 1156, distanceKm: 0, terrain: 'Jalan Tanah Datar Savana', durationMin: 0 },
          { name: 'Pos 1 (Pemantauan)', elevation: 1300, distanceKm: 4.5, terrain: 'Padang Rumput Terbuka Panas', durationMin: 90 },
          { name: 'Pos 2 (Tengengean)', elevation: 1500, distanceKm: 8, terrain: 'Jembatan Kayu & Sumber Air', durationMin: 90 },
          { name: 'Pos 3 (Pada Balong)', elevation: 1800, distanceKm: 11.5, terrain: 'Padang Savana Luas', durationMin: 90 },
          { name: 'Plawangan Sembalun', elevation: 2639, distanceKm: 15, terrain: 'Bukit Penyesalan Terjal (7 Bukit)', durationMin: 240 },
          { name: 'Puncak Dewi Anjani', elevation: 3726, distanceKm: 18.5, terrain: 'Punggungan Pasir Krikil Curam 45°', durationMin: 240 }
        ]
      },
      {
        name: 'Jalur Senaru',
        basecamp: 'Desa Senaru, Lombok Utara',
        durationHours: 18,
        distanceKm: 17,
        description: 'Jalur hutan rindang teduh menembus kanopi tropis hingga Plawangan Senaru dengan pemandangan danau terbaik.',
        waterSources: ['Pos 2 (Montong Satas)', 'Pos 3 (Mondokan Lokak)'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'April - November',
    rules: ['Booking tiket via e-Rinjani resmi', 'Pemeriksaan perlengkapan & kantong sampah di check-point', 'Dilarang buang sampah di Segara Anak']
  },

  {
    id: 'semeru',
    name: 'Gunung Semeru (Mahameru)',
    slug: 'gunung-semeru',
    heightMdpl: 3676,
    region: 'Jawa Timur',
    province: 'Jawa Timur',
    island: 'Jawa',
    isSevenSummits: true,
    isActiveVolcano: true,
    trailStatus: 'Closed',
    statusReason: 'Ditutup sementara karena peningkatan aktivitas vulkanik kawah Jonggring Saloka (Level III Siaga)',
    difficulty: 'Expert',
    simaksiFee: 32000,
    simaksiBookingUrl: 'https://bookingsemeru.bromotenggersemeru.org',
    basecampPhone: '0812-3238-1212',
    basecampFacilities: ['Pos Ranupani Modern', 'Parkiran Luas', 'Warung Hangat Mbok Yem Ranupani', 'Mushola', 'Balai Briefing Pendaki'],
    estimatedDays: '3 - 4 Hari',
    thumbnail: '/mountains/04_gunung_semeru.jpg',
    coverImage: '/mountains/04_gunung_semeru.jpg',
    description: 'Puncak abadi para dewa, atap tertinggi Pulau Jawa. Terkenal dengan keindahan magis Danau Ranu Kumbolo dan padang savana Oro-oro Ombo.',
    coordinates: { lat: -8.1080, lng: 112.9220 },
    routes: [
      {
        name: 'Jalur Ranupani',
        basecamp: 'Desa Ranupani, Senduro, Lumajang',
        durationHours: 18,
        distanceKm: 19,
        description: 'Jalur resmi melewati Pos 1-4, Ranu Kumbolo, Tanjakan Cinta, Oro-oro Ombo, Kalimati, dan batas vegetasi Arcopodo.',
        waterSources: ['Ranu Kumbolo', 'Sumber Mani (dekat Kalimati)'],
        difficulty: 'Expert',
        checkpoints: [
          { name: 'Pos Ranupani', elevation: 2100, distanceKm: 0, terrain: 'Paving Stone & Gerbang Pendaftaran', durationMin: 0 },
          { name: 'Pos 1 & 2', elevation: 2250, distanceKm: 5, terrain: 'Jalur Tanah Landai Rindang', durationMin: 120 },
          { name: 'Danau Ranu Kumbolo', elevation: 2389, distanceKm: 10, terrain: 'Tepi Danau Indah & Camp Area', durationMin: 120 },
          { name: 'Oro-Oro Ombo', elevation: 2460, distanceKm: 12, terrain: 'Tanjakan Cinta & Padang Verbena', durationMin: 45 },
          { name: 'Camp Kalimati', elevation: 2700, distanceKm: 15, terrain: 'Hutan Pinus & Batas Akhir Tenda', durationMin: 90 },
          { name: 'Puncak Mahameru', elevation: 3676, distanceKm: 19, terrain: 'Tanjakan Pasir Tengkorak Sangat Curam', durationMin: 300 }
        ]
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Surat keterangan sehat resmi dokter', 'Dilarang berenang di Ranu Kumbolo', 'Patuhi rekomendasi status PVMBG']
  },

  {
    id: 'latimojong',
    name: 'Gunung Latimojong (Rante Mario)',
    slug: 'gunung-latimojong-rante-mario',
    heightMdpl: 3478,
    region: 'Sulawesi',
    province: 'Sulawesi Selatan',
    island: 'Sulawesi',
    isSevenSummits: true,
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Buka via Karangan Enrekang',
    difficulty: 'Expert',
    simaksiFee: 40000,
    basecampPhone: '0821-9988-1234',
    basecampFacilities: ['Basecamp Karangan', 'Warung Kopi Toraja Enrekang', 'Penyewaan Porter'],
    estimatedDays: '3 - 4 Hari',
    thumbnail: '/mountains/05_gunung_latimojong.jpg',
    coverImage: '/mountains/05_gunung_latimojong.jpg',
    description: 'Puncak tertinggi di daratan Pulau Sulawesi. Membentang di punggungan Pegunungan Latimojong dengan kekayaan hutan lumut purba dan anggrek endemik Sulawesi.',
    coordinates: { lat: -3.3833, lng: 120.0167 },
    routes: [
      {
        name: 'Jalur Karangan',
        basecamp: 'Desa Karangan, Enrekang',
        durationHours: 20,
        distanceKm: 14.5,
        description: 'Start dari desa kopi Karangan, melewati Pos 1 hingga Pos 7 (Kolong Bapa) di ketinggian 3.100 mdpl.',
        waterSources: ['Pos 2', 'Pos 5', 'Pos 7'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Wajib lapor di pos registrasi Karangan', 'Gunakan pakaian anti-dingin tebal (suhu malam mencapai 2°C)']
  },

  {
    id: 'slamet',
    name: 'Gunung Slamet',
    slug: 'gunung-slamet',
    heightMdpl: 3432,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal via Bambangan, Dipajaya, dan Permadi Guci',
    difficulty: 'Expert',
    simaksiFee: 30000,
    simaksiBookingUrl: 'https://slametbambangan.id',
    basecampPhone: '0857-4780-9990',
    basecampFacilities: ['Basecamp Bambangan 24 Jam', 'Mushola Nyaman', 'Ojek Menuju Pos Bayangan', 'Warung Gorengan & Teh Hangat'],
    estimatedDays: '2 - 3 Hari',
    thumbnail: '/mountains/06_gunung_slamet.jpg',
    coverImage: '/mountains/06_gunung_slamet.jpg',
    description: 'Atap tertinggi Provinsi Jawa Tengah dan gunung tunggal terbesar di Pulau Jawa. Terkenal dengan trek pasir kawah merah dan hawa dingin menusuk tulang.',
    coordinates: { lat: -7.2425, lng: 109.2081 },
    routes: [
      {
        name: 'Jalur Bambangan',
        basecamp: 'Kutabawa, Karangreja, Purbalingga',
        durationHours: 10,
        distanceKm: 9.8,
        description: 'Jalur tertua dan paling populer dengan 9 pos pendakian sebelum mencapai batas kawah Segoro Wedi.',
        waterSources: ['Pos 5 (Mata Air Samarantu)'],
        difficulty: 'Expert'
      },
      {
        name: 'Jalur Permadi Guci',
        basecamp: 'Guci, Tegal',
        durationHours: 11,
        distanceKm: 11,
        description: 'Jalur rimbun dengan pemandangan lembah hijau dan air terjun pemandian air panas Guci di kaki gunung.',
        waterSources: ['Pos 4 Permadi'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Gunakan kacamata dan masker debu di batas kawah', 'Wajib patuhi batas aman rekomendasi PVMBG']
  },

  {
    id: 'sumbing',
    name: 'Gunung Sumbing',
    slug: 'gunung-sumbing',
    heightMdpl: 3371,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal di semua basecamp (Garung, Butuh Nepal Van Java, Bowongso, Mangli)',
    difficulty: 'Challenging',
    simaksiFee: 30000,
    simaksiBookingUrl: 'https://sumbingeastroute.com',
    basecampPhone: '0813-2899-7788',
    basecampFacilities: ['Nepal Van Java Tourist Village', 'Ojek Perkebunan Sayur', 'Homestay Lengkap', 'Pusat Oleh-oleh'],
    estimatedDays: '2 Hari',
    thumbnail: '/mountains/07_gunung_sumbing.jpg',
    coverImage: '/mountains/07_gunung_sumbing.jpg',
    description: 'Puncak tertinggi kedua di Jawa Tengah. Terkenal dengan Kawah Segoro Banjaran dan pemukiman bertingkat Nepal Van Java di lereng Dusun Butuh.',
    coordinates: { lat: -7.3842, lng: 110.0700 },
    routes: [
      {
        name: 'Jalur Garung',
        basecamp: 'Garung, Kalikajar, Wonosobo',
        durationHours: 8,
        distanceKm: 8.5,
        description: 'Tersedia pilihan jalur lama dan jalur baru melewati tanjakan Pasar Setan dan Pestan.',
        waterSources: ['Pos 1 (Mata Air Kali Mati)'],
        difficulty: 'Challenging'
      },
      {
        name: 'Jalur Butuh (Nepal Van Java)',
        basecamp: 'Dusun Butuh, Kaliangkrik, Magelang',
        durationHours: 8,
        distanceKm: 8,
        description: 'Start dari desa penuh warna Nepal Van Java menyusuri perkebunan sayur hingga batas hutan pinus.',
        waterSources: ['Pos 2 Butuh'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Dilarang memotong jalur switchback demi mencegah longsor']
  },

  {
    id: 'raung',
    name: 'Gunung Raung',
    slug: 'gunung-raung',
    heightMdpl: 3344,
    region: 'Jawa Timur',
    province: 'Jawa Timur',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka via Kalibaru Banyuwangi, wajib sertifikasi alat climbing tebing',
    difficulty: 'Extreme',
    simaksiFee: 40000,
    basecampPhone: '0812-3499-8800',
    basecampFacilities: ['Basecamp Kalibaru Guide Bersertifikat', 'Persewaan Harness & Tali Kermantle', 'Homestay'],
    estimatedDays: '3 Hari',
    thumbnail: '/mountains/08_gunung_raung.jpg',
    coverImage: '/mountains/08_gunung_raung.jpg',
    description: 'Trek paling ekstrem dan memacu adrenalin di Pulau Jawa. Melewati jalur Jembatan Shiratal Mustaqim selebar satu telapak kaki dengan jurang ribuan meter di kiri kanan.',
    coordinates: { lat: -8.1250, lng: 114.0439 },
    routes: [
      {
        name: 'Jalur Kalibaru',
        basecamp: 'Kalibaru, Banyuwangi',
        durationHours: 15,
        distanceKm: 14,
        description: 'Jalur resmi teknis. Dari Camp 9 menuju Puncak Sejati wajib menggunakan alat pemanjatan tebing (harness, carabinier, helm).',
        waterSources: ['Hanya sampai Pos 1, setelah itu tidak ada sumber air sama sekali'],
        difficulty: 'Extreme'
      }
    ],
    bestSeason: 'Juli - Oktober',
    rules: ['Wajib didampingi pemandu pemanjatan profesional (Guide Raung)', 'Wajib membawa set peralatan safety climbing']
  },

  {
    id: 'arjunowelirang',
    name: 'Gunung Arjuno - Welirang',
    slug: 'gunung-arjuno-welirang',
    heightMdpl: 3339,
    region: 'Jawa Timur',
    province: 'Jawa Timur',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal di semua pintu masuk Tahura R. Soerjo (Tretes, Sumber Brantas, Lawang)',
    difficulty: 'Challenging',
    simaksiFee: 30000,
    simaksiBookingUrl: 'https://tahuraradensoerjo.jatimprov.go.id',
    basecampPhone: '0341-591144',
    basecampFacilities: ['Pos Tretes Bersejarah', 'Pondokan Penambang Belerang', 'Warung Pos Kopkopan'],
    estimatedDays: '3 Hari',
    thumbnail: '/mountains/09_gunung_arjuno_welirang.jpg',
    coverImage: '/mountains/09_gunung_arjuno_welirang.jpg',
    description: 'Dua puncak raksasa kembar di kompleks Tahura Raden Soerjo. Memiliki kawah belerang aktif Welirang dan situs peninggalan era Majapahit di lereng Arjuno.',
    coordinates: { lat: -7.7661, lng: 112.5892 },
    routes: [
      {
        name: 'Jalur Tretes',
        basecamp: 'Prigen, Pasuruan',
        durationHours: 12,
        distanceKm: 13.5,
        description: 'Jalur lebar bekas tambang belerang melewati Pos Kopkopan dan Pos Pondokan.',
        waterSources: ['Pos Kopkopan', 'Pos Pondokan'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Waspada petir di puncak Ogal-agil saat cuaca mendung']
  },

  {
    id: 'merbabu',
    name: 'Gunung Merbabu',
    slug: 'gunung-merbabu',
    heightMdpl: 3145,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah',
    island: 'Jawa',
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Wajib booking online Si-Keling Taman Nasional Gunung Merbabu',
    difficulty: 'Moderate',
    simaksiFee: 30000,
    simaksiBookingUrl: 'https://tngunungmerbabu.org',
    basecampPhone: '0858-6933-2111',
    basecampFacilities: ['Basecamp Selo Ber-WiFi', 'Pemeriksaan Barcode Digital', 'Homestay Ramah Pendaki', 'Mushola Bersih'],
    estimatedDays: '2 Hari',
    thumbnail: '/mountains/12_gunung_merbabu.jpg',
    coverImage: '/mountains/12_gunung_merbabu.jpg',
    description: 'Surga savana bergelombang yang memukau. Dari puncaknya terbentang lanskap Gunung Merapi yang berdiri megah gagah di sisi selatan.',
    coordinates: { lat: -7.4550, lng: 110.4397 },
    routes: [
      {
        name: 'Jalur Selo',
        basecamp: 'Genting, Tarubatang, Selo, Boyolali',
        durationHours: 7,
        distanceKm: 6.8,
        description: 'Jalur paling populer dengan hamparan Savana 1 dan Savana 2 yang luas luar biasa.',
        waterSources: ['Pos 3 (musiman, sebaiknya bawa dari basecamp)'],
        difficulty: 'Moderate'
      },
      {
        name: 'Jalur Suwanting',
        basecamp: 'Suwanting, Sawangan, Magelang',
        durationHours: 8,
        distanceKm: 7.5,
        description: 'Jalur dengan tantangan tanjakan fisik mantap dan vegetasi pinus rindang.',
        waterSources: ['Pos 2 Suwanting'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Wajib booking via website resmi BTNGMb', 'Wajib membawa logistik air penuh', 'Dilarang membuat api unggun di savana']
  },

  {
    id: 'lawu',
    name: 'Gunung Lawu',
    slug: 'gunung-lawu',
    heightMdpl: 3265,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah & Jawa Timur',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal di semua jalur (Cemoro Sewu, Cemoro Kandang, Candi Cetho, Singolangu)',
    difficulty: 'Moderate',
    simaksiFee: 25000,
    basecampPhone: '0813-9333-2211',
    basecampFacilities: ['Warung Mbok Yem Puncak', 'Homestay Cemoro Sewu', 'Ojek Basecamp', 'Warung Makan 24 Jam'],
    estimatedDays: '2 Hari',
    thumbnail: '/mountains/10_gunung_lawu.jpg',
    coverImage: '/mountains/10_gunung_lawu.jpg',
    description: 'Gunung sarat sejarah dan spiritualitas di perbatasan Jateng dan Jatim. Puncaknya Hargo Dumilah dan terkenal dengan Warung Mbok Yem, warung makan tertinggi di Indonesia.',
    coordinates: { lat: -7.6258, lng: 111.1925 },
    routes: [
      {
        name: 'Jalur Candi Cetho',
        basecamp: 'Candi Cetho, Karanganyar',
        durationHours: 9,
        distanceKm: 9.5,
        description: 'Jalur mistis dan terindah melintasi Candi Kethek, Hutan Gupokan Menjangan, dan Sabana Bulak Peperangan.',
        waterSources: ['Pos 3', 'Pos Gupokan Menjangan'],
        difficulty: 'Challenging'
      },
      {
        name: 'Jalur Cemoro Sewu',
        basecamp: 'Cemoro Sewu, Magetan',
        durationHours: 6.5,
        distanceKm: 6.2,
        description: 'Jalur bebatuan rapi dengan waktu tempuh paling singkat menuju Sendang Drajat dan Hargo Dumilah.',
        waterSources: ['Pos 3', 'Sendang Drajat'],
        difficulty: 'Moderate'
      }
    ],
    bestSeason: 'Sepanjang Tahun (hindari badai musim hujan)',
    rules: ['Menjaga sopan santun dan tata krama tutur kata di area sakral']
  },

  {
    id: 'prau',
    name: 'Gunung Prau',
    slug: 'gunung-prau',
    heightMdpl: 2590,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah',
    island: 'Jawa',
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Buka normal di seluruh pintu masuk Dieng & Wonosobo',
    difficulty: 'Beginner',
    simaksiFee: 30000,
    simaksiBookingUrl: 'https://praupatakbanteng.com',
    basecampPhone: '0852-2800-1122',
    basecampFacilities: ['Basecamp Patakbanteng Modern', 'Tempat Penitipan Tas & Helm', 'Penyewaan Alat Camping', 'Kantin Hangat'],
    estimatedDays: '1 - 2 Hari',
    thumbnail: '/mountains/22_gunung_prau.jpg',
    coverImage: '/mountains/22_gunung_prau.jpg',
    description: 'Spot matahari terbit (*Golden Sunrise*) terbaik di Asia Tenggara. Menghadap langsung panorama megah Gunung Sindoro dan Gunung Sumbing yang berdampingan.',
    coordinates: { lat: -7.1867, lng: 109.9219 },
    routes: [
      {
        name: 'Jalur Patakbanteng',
        basecamp: 'Patakbanteng, Kejajar, Wonosobo',
        durationHours: 3.5,
        distanceKm: 3.8,
        description: 'Jalur terdekat dan terfavorit dengan tangga batu buatan hingga punggungan bukit Teletubbies.',
        waterSources: ['Basecamp Patakbanteng'],
        difficulty: 'Beginner'
      },
      {
        name: 'Jalur Dieng Kulon',
        basecamp: 'Dieng Kulon, Banjarnegara',
        durationHours: 4,
        distanceKm: 4.5,
        description: 'Jalur landai santai menyusuri perbukitan hijau dataran tinggi Dieng.',
        waterSources: ['Basecamp Dieng'],
        difficulty: 'Beginner'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Patuhi batas area camp', 'Wajib membawa turun sampah hingga ditimbang di basecamp']
  },

  {
    id: 'sindoro',
    name: 'Gunung Sindoro',
    slug: 'gunung-sindoro',
    heightMdpl: 3153,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal via Kledung, Ndoro Arum, Bansari, Sigedang',
    difficulty: 'Challenging',
    simaksiFee: 30000,
    simaksiBookingUrl: 'https://sindorokledung.com',
    basecampPhone: '0852-9211-4455',
    basecampFacilities: ['Ojek Motor Trail Pos 1', 'Basecamp Modern Kledung', 'Warung Kopi Temanggung', 'Penyewaan Tenda'],
    estimatedDays: '2 Hari',
    thumbnail: '/mountains/11_gunung_sindoro.jpg',
    coverImage: '/mountains/11_gunung_sindoro.jpg',
    description: 'Gunung kembar gagah berpasangan dengan Sumbing. Memiliki kawah aktif berpasir putih dan padang bunga edelweiss mekar di bibir kaldera.',
    coordinates: { lat: -7.3014, lng: 109.9983 },
    routes: [
      {
        name: 'Jalur Kledung',
        basecamp: 'Kledung, Temanggung',
        durationHours: 7,
        distanceKm: 7.2,
        description: 'Dapat memanfaatkan jasa ojek lokal hingga Pos 1, dilanjutkan trek batu kerikil menuju Sunrise Camp dan Puncak.',
        waterSources: ['Hanya di Basecamp'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Waspada arah hembusan angin kawah belerang', 'Gunakan masker debu saat melintasi jalur bebatuan']
  },

  {
    id: 'argopuro',
    name: 'Gunung Argopuro',
    slug: 'gunung-argopuro',
    heightMdpl: 3088,
    region: 'Jawa Timur',
    province: 'Jawa Timur',
    island: 'Jawa',
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Jalur lintas Baderan - Bremi buka dengan kuota terdaftar BBKSDA',
    difficulty: 'Challenging',
    simaksiFee: 35000,
    basecampPhone: '0331-487639',
    basecampFacilities: ['Ojek Rawa Embik Baderan', 'Homestay Desa Baderan & Bremi', 'Jasa Porter'],
    estimatedDays: '4 - 5 Hari',
    thumbnail: '/mountains/14_gunung_argopuro.jpg',
    coverImage: '/mountains/14_gunung_argopuro.jpg',
    description: 'Jalur pendakian terpanjang di Pulau Jawa (+- 40 km). Menyusuri Danau Taman Hidup yang tenang dan bekas reruntuhan situs sejarah Dewi Rengganis.',
    coordinates: { lat: -7.9656, lng: 113.5683 },
    routes: [
      {
        name: 'Lintas Baderan - Bremi',
        basecamp: 'Baderan, Situbondo',
        durationHours: 35,
        distanceKm: 42,
        description: 'Rute lintas melintasi Sabana Cisentor, Rawa Embik, Puncak Rengganis, Puncak Hyang, dan turun di Bremi Probolinggo.',
        waterSources: ['Mata Air Cisentor', 'Rawa Embik', 'Danau Taman Hidup'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Wajib membawa persediaan makanan logistik minimal untuk 5 hari', 'Dilarang merusak artefak kuno']
  },

  {
    id: 'ciremai',
    name: 'Gunung Ciremai',
    slug: 'gunung-ciremai',
    heightMdpl: 3078,
    region: 'Jawa Barat & Banten',
    province: 'Jawa Barat',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal via booking online TNGC (Apuy, Palutungan, Linggajati, Linggasana)',
    difficulty: 'Challenging',
    simaksiFee: 50000,
    simaksiBookingUrl: 'https://bookingciremai.menlhk.go.id',
    basecampPhone: '0232-613158',
    basecampFacilities: ['Sistem Gelang RFID TNGC', 'Basecamp Apuy Ber-WiFi', 'Warung Makan', 'Parkir Aman'],
    estimatedDays: '2 Hari',
    thumbnail: '/mountains/15_gunung_ciremai.jpg',
    coverImage: '/mountains/15_gunung_ciremai.jpg',
    description: 'Atap tertinggi Jawa Barat dengan kawah ganda mengagumkan. Terkenal dengan tanjakan tanpa henti dan jalur bebatuan yang menantang stamina.',
    coordinates: { lat: -6.8925, lng: 108.4069 },
    routes: [
      {
        name: 'Jalur Apuy',
        basecamp: 'Argalingga, Majalengka',
        durationHours: 8,
        distanceKm: 7.8,
        description: 'Jalur terpendek dan terfavorit melewati Berod, Arban, Tegal Masawa, dan Goa Walet.',
        waterSources: ['Pos Berod', 'Goa Walet (musiman)'],
        difficulty: 'Challenging'
      },
      {
        name: 'Jalur Palutungan',
        basecamp: 'Cisantana, Kuningan',
        durationHours: 9,
        distanceKm: 8.8,
        description: 'Jalur landai dengan banyak pos istirahat, melewati Cigowong dan Tanjakan Assoy.',
        waterSources: ['Pos Cigowong'],
        difficulty: 'Moderate'
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Wajib membawa kuota logistik air minimal 3 liter per orang', 'Registrasi barcode online TNGC']
  },

  {
    id: 'binaiya',
    name: 'Gunung Binaiya',
    slug: 'gunung-binaiya',
    heightMdpl: 3027,
    region: 'Maluku & Papua',
    province: 'Maluku',
    island: 'Pulau Seram',
    isSevenSummits: true,
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Buka dengan upacara adat Cuci Kaki Negeri Piliana',
    difficulty: 'Extreme',
    simaksiFee: 75000,
    basecampPhone: '0812-4700-1122',
    basecampFacilities: ['Balai Adat Piliana', 'Pemandu Adat Pulau Seram', 'Penginapan Warga'],
    estimatedDays: '6 - 8 Hari',
    thumbnail: '/mountains/16_gunung_binaiya.jpg',
    coverImage: '/mountains/16_gunung_binaiya.jpg',
    description: 'Atap Kepulauan Maluku di jantung Pulau Seram. Memiliki 5 zona ekosistem unik mulai dari pesisir pantai laut hingga hutan lumut pegunungan sub-alpin.',
    coordinates: { lat: -3.1706, lng: 129.4533 },
    routes: [
      {
        name: 'Jalur Piliana (Selatan)',
        basecamp: 'Negeri Piliana, Tehoru',
        durationHours: 50,
        distanceKm: 26,
        description: 'Melewati mata air ajaib Yaune Ninivala, Pos Yaputih, Pos Isilali, hingga Puncak Sialele.',
        waterSources: ['Mata Air Ninivala', 'Pos Isilali', 'Sungai Wai Fulan'],
        difficulty: 'Extreme'
      }
    ],
    bestSeason: 'September - Desember',
    rules: ['Upacara adat Cuci Kaki bersama tetua adat Piliana', 'Dilarang mengenakan baju merah di area sakral tertentu']
  },

  {
    id: 'gede',
    name: 'Gunung Gede',
    slug: 'gunung-gede-pangrango',
    heightMdpl: 2958,
    region: 'Jawa Barat & Banten',
    province: 'Jawa Barat',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Wajib booking online resmi Balai Besar TNGGP',
    difficulty: 'Moderate',
    simaksiFee: 29000,
    simaksiBookingUrl: 'https://gedepangrango.org',
    basecampPhone: '0263-512776',
    basecampFacilities: ['Klinik Cek Kesehatan Mandiri', 'Penyewaan Alat Outdoor', 'Warung 24 Jam Cibodas & Putri', 'Parkiran Luas'],
    estimatedDays: '2 Hari',
    thumbnail: '/mountains/17_gunung_gede_pangrango.jpg',
    coverImage: '/mountains/17_gunung_gede_pangrango.jpg',
    description: 'Favorit pendaki Jabodetabek. Menampilkan Alun-alun Surya Kencana seluas 50 hektar yang dipenuhi hamparan bunga abadi Edelweiss.',
    coordinates: { lat: -6.7844, lng: 106.9839 },
    routes: [
      {
        name: 'Jalur Cibodas',
        basecamp: 'Cibodas, Cianjur',
        durationHours: 8,
        distanceKm: 9.6,
        description: 'Jalur bebatuan rapi melewati Telaga Warna, Air Terjun Cibeureum, Panyancangan, Air Panas, dan Kandang Badak.',
        waterSources: ['Pos Air Panas', 'Kandang Badak'],
        difficulty: 'Moderate'
      },
      {
        name: 'Jalur Gunung Putri',
        basecamp: 'Gunung Putri, Cianjur',
        durationHours: 6,
        distanceKm: 6.8,
        description: 'Trek lebih curam dan cepat tembus langsung ke barat Alun-alun Suryakencana.',
        waterSources: ['Pos 3', 'Alun-Alun Suryakencana'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Wajib booking online TNGGP', 'Dilarang memetik Edelweiss', 'Pemeriksaan botol plastik sekali pakai']
  },

  {
    id: 'tambora',
    name: 'Gunung Tambora',
    slug: 'gunung-tambora',
    heightMdpl: 2851,
    region: 'Bali & Nusa Tenggara',
    province: 'Nusa Tenggara Barat',
    island: 'Sumbawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal di Jalur Pancasila & Doro Ncanga',
    difficulty: 'Challenging',
    simaksiFee: 50000,
    basecampPhone: '0852-3788-9900',
    basecampFacilities: ['Ojek Motor Trail Kaldera', 'Homestay Kopi Pancasila', 'Jasa Pemandu'],
    estimatedDays: '3 Hari',
    thumbnail: '/mountains/19_gunung_tambora.jpg',
    coverImage: '/mountains/19_gunung_tambora.jpg',
    description: 'Situs letusan vulkanik terbesar dalam sejarah modern dunia (1815) yang menciptakan kaldera terluas di dunia dengan diameter 7 km dan kedalaman lebih dari 1.000 meter.',
    coordinates: { lat: -8.2500, lng: 118.0000 },
    routes: [
      {
        name: 'Jalur Pancasila',
        basecamp: 'Desa Pancasila, Dompu',
        durationHours: 14,
        distanceKm: 16,
        description: 'Melewati perkebunan kopi, Pos 1-5 di tengah hutan lebat Nusa Tenggara hingga bibir kaldera.',
        waterSources: ['Pos 2', 'Pos 5'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Dilarang menuruni bibir kaldera tanpa tali pengaman ekspedisi']
  },

  {
    id: 'cikuray',
    name: 'Gunung Cikuray',
    slug: 'gunung-cikuray',
    heightMdpl: 2821,
    region: 'Jawa Barat & Banten',
    province: 'Jawa Barat',
    island: 'Jawa',
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Buka normal di jalur Pemancar, Bayongbong, dan Cikajang',
    difficulty: 'Challenging',
    simaksiFee: 25000,
    basecampPhone: '0853-2000-4499',
    basecampFacilities: ['Basecamp Pemancar', 'Mushola & Toilet', 'Warung Nasi Liwet Garut'],
    estimatedDays: '1 - 2 Hari',
    thumbnail: '/mountains/20_gunung_cikuray.jpg',
    coverImage: '/mountains/20_gunung_cikuray.jpg',
    description: 'Kerucut simetris raksasa di Garut yang terkenal dengan pemandangan samudera di atas awan (*sea of clouds*) 360 derajat terbaik di Jawa Barat.',
    coordinates: { lat: -7.3206, lng: 107.8600 },
    routes: [
      {
        name: 'Jalur Pemancar',
        basecamp: 'Dayeuhmanggung, Cilawu, Garut',
        durationHours: 7,
        distanceKm: 6.2,
        description: 'Trek akar pohon dan tanah liat terjal tanpa bonus dari Pos 1 hingga Pos 7.',
        waterSources: ['Hanya ada di Basecamp Pemancar'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Tidak ada sumber air di jalur pendakian, wajib membawa suplai penuh dari basecamp']
  },

  {
    id: 'bawakaraeng',
    name: 'Gunung Bawakaraeng',
    slug: 'gunung-bawakaraeng',
    heightMdpl: 2830,
    region: 'Sulawesi',
    province: 'Sulawesi Selatan',
    island: 'Sulawesi',
    isSevenSummits: false,
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Jalur pendakian resmi via Dusun Lembanna dibuka normal',
    difficulty: 'Challenging',
    simaksiFee: 20000,
    simaksiBookingUrl: 'https://disbudpar.sulselprov.go.id/bawakaraeng',
    basecampPhone: '0852-9988-1122',
    basecampFacilities: ['Registrasi Lembanna', 'Warung Logistik 24 Jam', 'Mushola & Toilet', 'Sewa Tenda & Porter', 'Area Parkir Luas'],
    estimatedDays: '2 Hari 1 Malam',
    thumbnail: '/mountains/20_gunung_bawakaraeng.jpg',
    coverImage: '/mountains/20_gunung_bawakaraeng.jpg',
    description: 'Gunung keramat nan megah di Kabupaten Gowa, Sulawesi Selatan. Terkenal dengan pemandangan lembah Ramma yang dramatis, hutan lumut mistis, dan tradisi spiritual masyarakat setempat.',
    coordinates: { lat: -5.3183, lng: 119.9417 },
    routes: [
      {
        name: 'Jalur Lembanna',
        basecamp: 'Dusun Lembanna, Tinggimoncong, Gowa',
        durationHours: 8,
        distanceKm: 9.5,
        description: 'Jalur klasik paling populer melintasi perkebunan sayur, hutan pinus teduh, sungai berbatu, hingga tanjakan tanah terjal menuju Pos 10.',
        waterSources: ['Pos 2 (Aliran Sungai)', 'Pos 5 (Mata Air Hutan Lumut)', 'Pos 8 (Musiman)'],
        difficulty: 'Challenging',
        checkpoints: [
          { name: 'Basecamp Lembanna', elevation: 1500, distanceKm: 0, terrain: 'Perkampungan & Kebun Sayur', durationMin: 0 },
          { name: 'Pos 1 (Hutan Pinus)', elevation: 1650, distanceKm: 1.5, terrain: 'Jalan Tanah Rindang Landai', durationMin: 45 },
          { name: 'Pos 2 (Sungai Jernih)', elevation: 1800, distanceKm: 3.0, terrain: 'Bebatuan Sungai & Sumber Air', durationMin: 50 },
          { name: 'Pos 5 (Batas Hutan Lumut)', elevation: 2200, distanceKm: 5.5, terrain: 'Akar Pohon Lembap & Tanjakan', durationMin: 90 },
          { name: 'Pos 8 (Punggungan Savana)', elevation: 2650, distanceKm: 8.0, terrain: 'Punggungan Terbuka Berangin', durationMin: 80 },
          { name: 'Pos 10 (Puncak Bawakaraeng)', elevation: 2830, distanceKm: 9.5, terrain: 'Puncak Batu Karang & Tugu Triangulasi', durationMin: 60 }
        ]
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Wajib registrasi di Pos Dusun Lembanna', 'Bawa turun seluruh sampah plastik dan logistik']
  },

  {
    id: 'papandayan',
    name: 'Gunung Papandayan',
    slug: 'gunung-papandayan',
    heightMdpl: 2665,
    region: 'Jawa Barat & Banten',
    province: 'Jawa Barat',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka setiap hari untuk wisatawan & pendaki',
    difficulty: 'Beginner',
    simaksiFee: 35000,
    basecampPhone: '0262-577666',
    basecampFacilities: ['Pondok Saladah Camping Ground', 'Toilet di Setiap Pos', 'Warung Makan di Ketinggian 2400m', 'Taman Bunga Edelweiss'],
    estimatedDays: '1 - 2 Hari',
    thumbnail: '/mountains/21_gunung_papandayan.jpg',
    coverImage: '/mountains/21_gunung_papandayan.jpg',
    description: 'Gunung berapi ramah keluarga dan pendaki pemula. Menampilkan kawah aktif belerang yang eksotis, Hutan Mati, dan padang edelweiss Tegal Alun.',
    coordinates: { lat: -7.3200, lng: 107.7300 },
    routes: [
      {
        name: 'Jalur Camp David',
        basecamp: 'Cisurupan, Garut',
        durationHours: 4,
        distanceKm: 5.5,
        description: 'Jalur relatif landai dan beraspal di awal, melintasi Kawah Mas, Pos Gardu Pandang, hingga Pondok Saladah.',
        waterSources: ['Pondok Saladah', 'Gober Hut'],
        difficulty: 'Beginner'
      }
    ],
    bestSeason: 'Sepanjang Tahun',
    rules: ['Dilarang mendirikan tenda di Hutan Mati dan Tegal Alun demi konservasi']
  },

  {
    id: 'bukit-raya',
    name: 'Gunung Bukit Raya',
    slug: 'gunung-bukit-raya',
    heightMdpl: 2278,
    region: 'Kalimantan',
    province: 'Kalimantan Tengah & Barat',
    island: 'Kalimantan',
    isSevenSummits: true,
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Wajib izin adat Dayak Ot Danum & balai TN Bukit Baka Bukit Raya',
    difficulty: 'Extreme',
    simaksiFee: 150000,
    basecampPhone: '0811-5322-111',
    basecampFacilities: ['Perahu Klotok Hulu Sungai', 'Pemandu Adat Dayak', 'Balai Pertemuan Adat'],
    estimatedDays: '7 - 10 Hari',
    thumbnail: '/mountains/23_gunung_bukit_raya_kalimantan.jpg',
    coverImage: '/mountains/23_gunung_bukit_raya_kalimantan.jpg',
    description: 'Atap rimba Kalimantan yang tersembunyi di jantung Taman Nasional Bukit Baka Bukit Raya. Ekspedisi perahu klotok hulu sungai dan trek hutan hujan lebat khas Kalimantan.',
    coordinates: { lat: -0.6631, lng: 112.7058 },
    routes: [
      {
        name: 'Jalur Rantau Malam',
        basecamp: 'Desa Rantau Malam, Katingan',
        durationHours: 72,
        distanceKm: 32,
        description: 'Menyusuri hulu sungai Katingan, hutan lumut primer, melewati Pos Koridor hingga Puncak Kakam.',
        waterSources: ['Sungai Samba', 'Pos Sungai Katingan', 'Camp Hulu'],
        difficulty: 'Extreme'
      }
    ],
    bestSeason: 'Juli - September',
    rules: ['Upacara adat Ngukir Kayu sebelum mendaki', 'Wajib didampingi porter/pemandu adat Dayak']
  },

  {
    id: 'salak',
    name: 'Gunung Salak',
    slug: 'gunung-salak',
    heightMdpl: 2211,
    region: 'Jawa Barat & Banten',
    province: 'Jawa Barat',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Warning',
    statusReason: 'Waspada cuaca ekstrem kabut pekat & gas belerang Kawah Ratu',
    difficulty: 'Expert',
    simaksiFee: 25000,
    basecampPhone: '0251-8666777',
    basecampFacilities: ['Basecamp Pasir Reungit', 'Pemandian Air Panas Alami', 'Warung Makan'],
    estimatedDays: '1 - 2 Hari',
    thumbnail: '/mountains/24_gunung_salak.jpg',
    coverImage: '/mountains/24_gunung_salak.jpg',
    description: 'Hutan hujan basah dengan vegetasi lebat, jurang terjal, dan kabut tebal mistis. Uji mental dan navigasi orienteering sejati bagi pendaki kawakan.',
    coordinates: { lat: -6.7167, lng: 106.7333 },
    routes: [
      {
        name: 'Jalur Pasir Reungit',
        basecamp: 'Pamijahan, Bogor',
        durationHours: 8,
        distanceKm: 7.2,
        description: 'Melintasi Kawah Ratu dengan kepulan uap belerang sebelum mendaki punggungan terjal Salak 1.',
        waterSources: ['Pos Bajuri', 'Sungai dekat Kawah Ratu'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Juni - September',
    rules: ['Wajib membawa kompas & GPS navigasi offline', 'Dilarang menghirup gas beracun di ceruk Kawah Ratu']
  },

  {
    id: 'halimun',
    name: 'Gunung Halimun',
    slug: 'gunung-halimun',
    heightMdpl: 1929,
    region: 'Jawa Barat & Banten',
    province: 'Jawa Barat',
    island: 'Jawa',
    isSevenSummits: false,
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Jalur trekking hutan rimba tropis dan perkebunan teh Nirmala beroperasi normal',
    difficulty: 'Moderate',
    simaksiFee: 30000,
    simaksiBookingUrl: 'https://halimunsalak.menlhk.go.id/',
    basecampPhone: '0813-8822-4411',
    basecampFacilities: ['Pusat Riset Cikaniki', 'Canopy Trail Suspension Bridge', 'Homestay Citalahab', 'Pemandu Ekosistem'],
    estimatedDays: '2 Hari 1 Malam',
    thumbnail: '/mountains/24_gunung_halimun.jpg',
    coverImage: '/mountains/24_gunung_halimun.jpg',
    description: 'Pusat kawasan konservasi hutan hujan tropis dataran rendah terluas di Pulau Jawa. Rumah bagi Owa Jawa, Macan Tutul, dan jembatan kanopi gantung legendaris.',
    coordinates: { lat: -6.7117, lng: 106.4583 },
    routes: [
      {
        name: 'Jalur Citalahab - Perkebunan Teh Nirmala',
        basecamp: 'Kampung Citalahab Sentral, Malasari, Bogor',
        durationHours: 6,
        distanceKm: 8,
        description: 'Trekking menyusuri hamparan hijau kebun teh Nirmala berlanjut ke hutan tropis primer yang lebat dan lembap.',
        waterSources: ['Sungai Cikaniki', 'Curug Macan', 'Mata Air Nirmala'],
        difficulty: 'Moderate',
        checkpoints: [
          { name: 'Gerbang Cikaniki Research Center', elevation: 950, distanceKm: 0, terrain: 'Jalan Batu Makadam & Canopy Walk', durationMin: 0 },
          { name: 'Camp Citalahab', elevation: 1100, distanceKm: 2.5, terrain: 'Perkampungan Tradisional & Hutan Teh', durationMin: 60 },
          { name: 'Pos Curug Macan', elevation: 1450, distanceKm: 5.0, terrain: 'Hutan Hujan Lebat Berlumut', durationMin: 90 },
          { name: 'Puncak Halimun Utara', elevation: 1929, distanceKm: 8.0, terrain: 'Puncak Rimbun Vegetasi Tertutup', durationMin: 120 }
        ]
      }
    ],
    bestSeason: 'Juni - September',
    rules: ['Kawasan konservasi ketat: dilarang mengganggu flora dan fauna liar', 'Wajib didampingi ranger/guide lokal']
  },

  {
    id: 'luhur',
    name: 'Gunung Luhur (Sukamakmur)',
    slug: 'gunung-luhur-sukamakmur',
    heightMdpl: 1090,
    region: 'Jawa Barat & Banten',
    province: 'Jawa Barat',
    island: 'Jawa',
    isSevenSummits: false,
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Jalur camp & wisata panorama Puncak 2 Sukamakmur dibuka setiap hari',
    difficulty: 'Beginner',
    simaksiFee: 25000,
    simaksiBookingUrl: 'https://disbudpar.bogorkab.go.id/gunung-luhur-sukamakmur',
    basecampPhone: '0857-7722-9900',
    basecampFacilities: ['Area Camping Ground Sukawangi', 'Warung Kopi & Logistik 24 Jam', 'Penyewaan Tenda & Matras', 'Mushola & Toilet Bersih', 'Parkir Motor & Mobil Puncak 2'],
    estimatedDays: '1 - 2 Hari (Camp Sunrise Puncak 2)',
    thumbnail: '/mountains/25_gunung_luhur.jpg',
    coverImage: '/mountains/25_gunung_luhur.jpg',
    description: 'Puncak panorama alam yang berada di kawasan Jalur Puncak Dua, Sukamakmur, Kabupaten Bogor, Jawa Barat. Menjadi destinasi favorit pendaki dan camper karena suguhan pemandangan perbukitan hijau, sunrise menakjubkan, dan hamparan kabut pagi khas Bogor.',
    coordinates: { lat: -6.6186, lng: 106.9942 },
    routes: [
      {
        name: 'Jalur Sukawangi - Puncak Dua',
        basecamp: 'Desa Sukawangi, Sukamakmur, Bogor, Jawa Barat',
        durationHours: 2,
        distanceKm: 3.5,
        description: 'Trek berundak melintasi perkebunan kopi dan lereng perbukitan hijau Sukamakmur dengan pemandangan terbuka lembah Jonggol dan Gunung Batu.',
        waterSources: ['Mata Air Warung Sukawangi', 'Kran Air Camping Ground'],
        difficulty: 'Beginner',
        checkpoints: [
          { name: 'Basecamp Sukawangi Puncak 2', elevation: 750, distanceKm: 0, terrain: 'Jalan Beton & Perkebunan Warga', durationMin: 0 },
          { name: 'Pos 1 (Kebun Kopi Catang Malang)', elevation: 900, distanceKm: 1.5, terrain: 'Jalan Tanah Merah & Rumput', durationMin: 35 },
          { name: 'Plataran Camp & Puncak Luhur', elevation: 1090, distanceKm: 3.5, terrain: 'Bukit Terbuka Berumput & Dek Sunrise', durationMin: 45 }
        ]
      }
    ],
    bestSeason: 'Sepanjang tahun (terbaik musim kemarau saat sunrise 05.30 WIB)',
    rules: ['Wajib menjaga kebersihan dan membuang sampah pada tempatnya', 'Dilarang membuat api unggun di sembarang titik rumput']
  },

  {
    id: 'gamalama',
    name: 'Gunung Gamalama',
    slug: 'gunung-gamalama',
    heightMdpl: 1715,
    region: 'Maluku & Papua',
    province: 'Maluku Utara',
    island: 'Maluku',
    isSevenSummits: false,
    isActiveVolcano: true,
    trailStatus: 'Warning',
    statusReason: 'Status Waspada (Level II) - Rekomendasi PVMBG tidak mendekati kawah aktif radius 1.5 km',
    difficulty: 'Challenging',
    simaksiFee: 25000,
    simaksiBookingUrl: 'https://pariwisata.ternatekota.go.id/gamalama',
    basecampPhone: '0812-9911-3344',
    basecampFacilities: ['Pos Pengamatan Gunung Api Moya', 'Basecamp Komunitas Pendaki Ternate', 'Pemandu Adat Kesultanan Ternate'],
    estimatedDays: '1 - 2 Hari',
    thumbnail: '/mountains/26_gunung_gamalama.jpg',
    coverImage: '/mountains/26_gunung_gamalama.jpg',
    description: 'Gunung stratovulkan kerucut megah yang mendominasi seluruh Pulau Ternate. Menyimpan sejarah rempah-rempah dunia, perkebunan cengkeh pala berusia ratusan tahun, dan pemandangan laut Maluku 360 derajat.',
    coordinates: { lat: 0.8000, lng: 127.3333 },
    routes: [
      {
        name: 'Jalur Moya',
        basecamp: 'Kelurahan Moya, Ternate Tengah',
        durationHours: 5,
        distanceKm: 6.2,
        description: 'Jalur pendakian utama melintasi hutan pala, pohon cengkeh tua, vegetasi semak pegunungan hingga bibir kaldera belerang.',
        waterSources: ['Pos 1 (Mata Air Moya)', 'Batas Akhir Air Pos 2'],
        difficulty: 'Challenging',
        checkpoints: [
          { name: 'Basecamp Moya', elevation: 350, distanceKm: 0, terrain: 'Kebun Cengkeh & Jalan Tanah', durationMin: 0 },
          { name: 'Pos 1 (Bak Air)', elevation: 650, distanceKm: 1.8, terrain: 'Hutan Tropis Rindang', durationMin: 50 },
          { name: 'Pos 2 (Pondok Pohon)', elevation: 1100, distanceKm: 3.5, terrain: 'Tanjakan Tanah Berakar Curam', durationMin: 70 },
          { name: 'Batas Vegetasi (Pos 3)', elevation: 1450, distanceKm: 5.0, terrain: 'Pasir Vulkanik & Bebatuan Andesit', durationMin: 60 },
          { name: 'Puncak Gamalama (Bibir Kawah)', elevation: 1715, distanceKm: 6.2, terrain: 'Bebatuan Belerang & Pemandangan Laut', durationMin: 50 }
        ]
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Patuhi instruksi pos PVMBG Ternate', 'Wajib membawa masker respirator gas belerang']
  },

  {
    id: 'agung',
    name: 'Gunung Agung',
    slug: 'gunung-agung',
    heightMdpl: 3142,
    region: 'Bali & Nusa Tenggara',
    province: 'Bali',
    island: 'Bali',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka normal, wajib didampingi pemandu lokal (guide Bali) berlisensi',
    difficulty: 'Expert',
    simaksiFee: 150000,
    basecampPhone: '0812-3677-8899',
    basecampFacilities: ['Pos Pura Besakih', 'Penyewaan Senter & Tongkat', 'Warung Kopi Bali'],
    estimatedDays: '1 - 2 Hari',
    thumbnail: '/mountains/13_gunung_agung_bali.jpg',
    coverImage: '/mountains/13_gunung_agung_bali.jpg',
    description: 'Titik tertinggi dan paling disakralkan oleh umat Hindu di Pulau Dewata. Menawarkan pemandangan kawah raksasa dan siluet Pulau Lombok di cakrawala timur.',
    coordinates: { lat: -8.3433, lng: 115.5083 },
    routes: [
      {
        name: 'Jalur Pura Besakih',
        basecamp: 'Besakih, Rendang, Karangasem',
        durationHours: 12,
        distanceKm: 7.5,
        description: 'Rute langsung menuju titik tertinggi 3.142 mdpl melewati hutan suci dan lereng bebatuan terjal.',
        waterSources: ['Tidak ada di jalur, wajib bawa dari Besakih'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Wajib berpakaian sopan dan menghormati hari suci keagamaan Hindu Bali', 'Wajib dipandu guide lokal berlisensi']
  },

  {
    id: 'inerie',
    name: 'Gunung Inerie',
    slug: 'gunung-inerie',
    heightMdpl: 2245,
    region: 'Bali & Nusa Tenggara',
    province: 'Nusa Tenggara Timur',
    island: 'Nusa Tenggara',
    isSevenSummits: false,
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Jalur pendakian piramida alam Flores via Watumeze dibuka resmi',
    difficulty: 'Challenging',
    simaksiFee: 50000,
    simaksiBookingUrl: 'https://pariwisata.ngadakab.go.id/inerie',
    basecampPhone: '0813-3922-8877',
    basecampFacilities: ['Basecamp Desa Wisata Watumeze', 'Homestay Tradisional Bena', 'Pemandu Lokal Bajawa', 'Parkir Area'],
    estimatedDays: '1 Hari (Tektok 6 - 8 Jam)',
    thumbnail: '/mountains/28_gunung_inerie.jpg',
    coverImage: '/mountains/28_gunung_inerie.jpg',
    description: 'Dikenal sebagai Piramida Alam Flores karena bentuk kerucutnya yang sangat simetris menyerupai piramida raksasa. Menghadap langsung ke Laut Sawu dan kampung adat megalitikum Bena.',
    coordinates: { lat: -8.8750, lng: 120.9500 },
    routes: [
      {
        name: 'Jalur Watumeze',
        basecamp: 'Desa Watumeze, Bajawa, Ngada, NTT',
        durationHours: 6,
        distanceKm: 5.5,
        description: 'Trek menanjak konstan tanpa henti melewati savana rumput dan punggungan kerikil curam bersudut hingga 45 derajat.',
        waterSources: ['Basecamp Watumeze (Tidak ada air di sepanjang jalur atas)'],
        difficulty: 'Challenging',
        checkpoints: [
          { name: 'Basecamp Watumeze', elevation: 1100, distanceKm: 0, terrain: 'Padang Rumput & Perkebunan Kopi Bajawa', durationMin: 0 },
          { name: 'Batas Savana (Shelter Kayu)', elevation: 1550, distanceKm: 2.2, terrain: 'Rumput Tinggi Terik Terbuka', durationMin: 60 },
          { name: 'Punggung Kerikil (Kawah Kering)', elevation: 1950, distanceKm: 4.0, terrain: 'Kerikil Lepas Curam & Pasir Hitam', durationMin: 90 },
          { name: 'Puncak Piramida Inerie', elevation: 2245, distanceKm: 5.5, terrain: 'Punggung Sempit Batu Karang & Salib Puncak', durationMin: 60 }
        ]
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Wajib membawa air minum minimal 3 liter per orang', 'Gunakan sepatu trekking ber-grip tajam untuk lereng kerikil']
  },

  {
    id: 'merapi',
    name: 'Gunung Merapi',
    slug: 'gunung-merapi',
    heightMdpl: 2930,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah & D.I. Yogyakarta',
    island: 'Jawa',
    isActiveVolcano: true,
    trailStatus: 'Closed',
    statusReason: 'Ditutup untuk pendakian umum karena status aktivitas vulkanik Level III (Siaga)',
    difficulty: 'Expert',
    simaksiFee: 25000,
    basecampPhone: '0274-869614',
    basecampFacilities: ['Pos Selo New Selo', 'Gardu Pandang Merapi', 'Pusat Informasi Vulkanologi'],
    estimatedDays: '1 - 2 Hari',
    thumbnail: '/mountains/18_gunung_merapi.jpg',
    coverImage: '/mountains/18_gunung_merapi.jpg',
    description: 'Gunung api teraktif di Indonesia dengan kubah lava yang terus bertumbuh. Jalur pendakian Selo saat ini ditutup total demi keselamatan.',
    coordinates: { lat: -7.5407, lng: 110.4457 },
    routes: [
      {
        name: 'Jalur Selo (Tutup)',
        basecamp: 'New Selo, Boyolali',
        durationHours: 6,
        description: 'Trek bebatuan terjal menuju Pasar Bubrah sebelum batas kubah lava puncak.',
        waterSources: ['Tidak ada'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Menunggu status PVMBG Normal',
    rules: ['Dilarang keras melintasi radius bahaya 3 km dari puncak']
  },

  {
    id: 'batur',
    name: 'Gunung Batur',
    slug: 'gunung-batur',
    heightMdpl: 1717,
    region: 'Bali & Nusa Tenggara',
    province: 'Bali',
    island: 'Bali',
    isActiveVolcano: true,
    trailStatus: 'Open',
    statusReason: 'Buka setiap hari untuk sunrise trekking turis & pendaki',
    difficulty: 'Beginner',
    simaksiFee: 50000,
    basecampPhone: '0819-3600-1122',
    basecampFacilities: ['Pemandian Air Panas Toya Bungkah', 'Warung Sunrise Puncak', 'Pemandu Lokal', 'Kafe Kintamani'],
    estimatedDays: '1 Hari (2 Jam)',
    thumbnail: '/mountains/25_gunung_batur_bali.jpg',
    coverImage: '/mountains/25_gunung_batur_bali.jpg',
    description: 'Kaldera purba mempesona di Kintamani dengan Danau Batur di dasarnya. Trek favorit untuk menyaksikan matahari terbit berlatar belakang Gunung Abang dan Rinjani.',
    coordinates: { lat: -8.2417, lng: 115.3750 },
    routes: [
      {
        name: 'Jalur Toya Bungkah',
        basecamp: 'Toya Bungkah, Kintamani',
        durationHours: 2,
        distanceKm: 3.5,
        description: 'Trek berpasir dan batuan vulkanik hitam dengan tingkat kemiringan moderat.',
        waterSources: ['Warung Puncak'],
        difficulty: 'Beginner'
      }
    ],
    bestSeason: 'Sepanjang Tahun',
    rules: ['Gunakan alas kaki anti-selip di pasir vulkanik']
  },

  {
    id: 'andong',
    name: 'Gunung Andong',
    slug: 'gunung-andong',
    heightMdpl: 1726,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah',
    island: 'Jawa',
    isActiveVolcano: false,
    trailStatus: 'Open',
    statusReason: 'Buka 24 jam untuk pendakian tektok & camping keluarga',
    difficulty: 'Beginner',
    simaksiFee: 20000,
    basecampPhone: '0857-2900-3344',
    basecampFacilities: ['Warung Puncak 24 Jam', 'Toilet & Kamar Mandi Basecamp', 'Mushola Nyaman', 'Parkir Luas'],
    estimatedDays: '1 Hari (Tektok 2 Jam)',
    thumbnail: '/mountains/26_gunung_andong.jpg',
    coverImage: '/mountains/26_gunung_andong.jpg',
    description: 'Puncak ramah keluarga dan pendaki tektok pemula di Magelang. Trek hanya 1,5 hingga 2 jam dengan 4 puncak berjajar dan warung makan di atas.',
    coordinates: { lat: -7.3872, lng: 110.3667 },
    routes: [
      {
        name: 'Jalur Sawit',
        basecamp: 'Dusun Sawit, Girirejo, Ngablak',
        durationHours: 2,
        distanceKm: 2.2,
        description: 'Jalur bertangga batu dan tanah rapi melewati hutan pinus rimbun.',
        waterSources: ['Basecamp & Warung Puncak'],
        difficulty: 'Beginner'
      }
    ],
    bestSeason: 'Sepanjang Tahun',
    rules: ['Dilarang membuang puntung rokok sembarangan']
  }
];

export const REGIONS_LIST = [
  'Semua Wilayah',
  'Sumatera',
  'Jawa Barat & Banten',
  'Jawa Tengah & DIY',
  'Jawa Timur',
  'Bali & Nusa Tenggara',
  'Kalimantan',
  'Sulawesi',
  'Maluku & Papua'
];
