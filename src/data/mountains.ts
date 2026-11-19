import { Mountain } from '../types';

export const INDONESIA_MOUNTAINS: Mountain[] = [
  // =================== THE SEVEN SUMMITS & HIGHEST PEAKS ===================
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
    difficulty: 'Extreme',
    simaksiFee: 35000000,
    estimatedDays: '10 - 14 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    description: 'Puncak tertinggi di Indonesia dan satu-satunya puncak bersalju abadi di kawasan tropis Oseania. Bagian dari World Seven Summits yang membutuhkan keahlian rock climbing dan peralatan teknis khusus.',
    coordinates: { lat: -4.0833, lng: 137.1833 },
    routes: [
      {
        name: 'Jalur Sugapa - Ugimba',
        basecamp: 'Desa Sugapa, Intan Jaya',
        durationHours: 120,
        description: 'Ekspedisi trekking hutan belantara melewati lembah dan tebing karst sebelum mencapai basecamp Danau-Danau.',
        waterSources: ['Sungai Carstensz', 'Danau-Danau'],
        difficulty: 'Extreme'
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
    difficulty: 'Expert',
    simaksiFee: 35000,
    estimatedDays: '2 - 3 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80',
    description: 'Gunung berapi tertinggi di Indonesia dan puncak tertinggi di Pulau Sumatera. Berada di kawasan Taman Nasional Kerinci Seblat yang menjadi habitat harimau sumatera dan flora langka.',
    coordinates: { lat: -1.6970, lng: 101.2642 },
    routes: [
      {
        name: 'Jalur Kersik Tuo',
        basecamp: 'Desa Kersik Tuo, Kayu Aro',
        durationHours: 14,
        description: 'Jalur resmi terpopuler melewati perkebunan teh tertua, Pintu Rimba, Pos 1-3, dan Shelter 1-3 sebelum summit attack.',
        waterSources: ['Pos 2', 'Shelter 1', 'Shelter 3 (musiman)'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Juni - September',
    rules: ['Dilarang mendaki tanpa registrasi TNKS', 'Batas akhir summit attack jam 09.00 pagi karena asap belerang', 'Wajib membawa kembali sampah']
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
    difficulty: 'Expert',
    simaksiFee: 32000,
    estimatedDays: '3 - 4 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1579618218290-24a26f63a708?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1600&q=80',
    description: 'Puncak abadi para dewa, atap tertinggi Pulau Jawa. Terkenal dengan keindahan magis Danau Ranu Kumbolo dan padang savana Oro-oro Ombo.',
    coordinates: { lat: -8.1080, lng: 112.9220 },
    routes: [
      {
        name: 'Jalur Ranupani',
        basecamp: 'Desa Ranupani, Senduro, Lumajang',
        durationHours: 18,
        description: 'Jalur resmi melewati Pos 1-4, Ranu Kumbolo, Tanjakan Cinta, Oro-oro Ombo, Kalimati, dan batas vegetasi Arcopodo.',
        waterSources: ['Ranu Kumbolo', 'Sumber Mani (dekat Kalimati)'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Surat keterangan sehat resmi dokter', 'Dilarang berenang di Ranu Kumbolo', 'Patuhi rekomendasi status PVMBG']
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
    difficulty: 'Challenging',
    simaksiFee: 50000,
    estimatedDays: '3 - 4 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',
    description: 'Mahakarya geopark dunia di Pulau Lombok. Dikelilingi Danau Segara Anak berair toska dan anak gunung api Gunung Barujari yang berada di tengah kaldera.',
    coordinates: { lat: -8.4113, lng: 116.4573 },
    routes: [
      {
        name: 'Jalur Sembalun',
        basecamp: 'Desa Sembalun Lawang',
        durationHours: 16,
        description: 'Padang savana terbuka luas melewati Pos 1-3, Bukit Penyesalan, hingga Plawangan Sembalun sebelum summit ridge.',
        waterSources: ['Pos 2', 'Danau Segara Anak', 'Mata air Plawangan Sembalun'],
        difficulty: 'Challenging'
      },
      {
        name: 'Jalur Senaru',
        basecamp: 'Desa Senaru',
        durationHours: 18,
        description: 'Jalur hutan rindang teduh menembus kanopi tropis hingga Plawangan Senaru dengan pemandangan danau terbaik.',
        waterSources: ['Pos 2 (Montong Satas)', 'Pos 3 (Mondokan Lokak)'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'April - November',
    rules: ['Booking tiket via e-Rinjani resmi', 'Pemeriksaan perlengkapan & kantong sampah di check-point', 'Dilarang buang sampah di Segara Anak']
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
    difficulty: 'Extreme',
    simaksiFee: 150000,
    estimatedDays: '7 - 10 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80',
    description: 'Atap rimba Kalimantan yang tersembunyi di jantung Taman Nasional Bukit Baka Bukit Raya. Ekspedisi perahu klotok hulu sungai dan trek hutan hujan lebat khas Kalimantan.',
    coordinates: { lat: -0.6631, lng: 112.7058 },
    routes: [
      {
        name: 'Jalur Rantau Malam',
        basecamp: 'Desa Rantau Malam, Katingan',
        durationHours: 72,
        description: 'Menyusuri hulu sungai Katingan, hutan lumut primer, melewati Pos Koridor hingga Puncak Kakam.',
        waterSources: ['Sungai Samba', 'Pos Sungai Katingan', 'Camp Hulu'],
        difficulty: 'Extreme'
      }
    ],
    bestSeason: 'Juli - September',
    rules: ['Upacara adat Ngukir Kayu sebelum mendaki', 'Wajib didampingi porter/pemandu adat Dayak', 'Pencegahan ketat gigitan pacet & lintah rimba']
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
    difficulty: 'Expert',
    simaksiFee: 40000,
    estimatedDays: '3 - 4 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    description: 'Puncak tertinggi di daratan Pulau Sulawesi. Membentang di punggungan Pegunungan Latimojong dengan kekayaan hutan lumut purba dan anggrek endemik Sulawesi.',
    coordinates: { lat: -3.3833, lng: 120.0167 },
    routes: [
      {
        name: 'Jalur Karangan',
        basecamp: 'Desa Karangan, Enrekang',
        durationHours: 20,
        description: 'Start dari desa kopi Karangan, melewati Pos 1 hingga Pos 7 (Kolong Bapa) di ketinggian 3.100 mdpl.',
        waterSources: ['Pos 2', 'Pos 5', 'Pos 7'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Wajib lapor di pos registrasi Karangan', 'Gunakan pakaian anti-dingin tebal (suhu malam mencapai 2°C)']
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
    difficulty: 'Extreme',
    simaksiFee: 75000,
    estimatedDays: '6 - 8 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=1600&q=80',
    description: 'Atap Kepulauan Maluku di jantung Pulau Seram. Memiliki 5 zona ekosistem unik mulai dari pesisir pantai laut hingga hutan lumut pegunungan sub-alpin.',
    coordinates: { lat: -3.1706, lng: 129.4533 },
    routes: [
      {
        name: 'Jalur Piliana (Selatan)',
        basecamp: 'Negeri Piliana, Tehoru',
        durationHours: 50,
        description: 'Melewati mata air ajaib Yaune Ninivala, Pos Yaputih, Pos Isilali, hingga Puncak Sialele.',
        waterSources: ['Mata Air Ninivala', 'Pos Isilali', 'Sungai Wai Fulan'],
        difficulty: 'Extreme'
      }
    ],
    bestSeason: 'September - Desember',
    rules: ['Upacara adat Cuci Kaki bersama tetua adat Piliana', 'Dilarang mengenakan baju merah di area sakral tertentu']
  },

  // =================== JAWA BARAT & BANTEN ===================
  {
    id: 'gede-pangrango',
    name: 'Gunung Gede',
    slug: 'gunung-gede',
    heightMdpl: 2958,
    region: 'Jawa Barat & Banten',
    province: 'Jawa Barat',
    island: 'Jawa',
    isActiveVolcano: true,
    difficulty: 'Moderate',
    simaksiFee: 29000,
    estimatedDays: '2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80',
    description: 'Favorit pendaki Jabodetabek. Menampilkan Alun-alun Surya Kencana seluas 50 hektar yang dipenuhi hamparan bunga abadi Edelweiss.',
    coordinates: { lat: -6.7844, lng: 106.9839 },
    routes: [
      {
        name: 'Jalur Cibodas',
        basecamp: 'Cibodas, Cianjur',
        durationHours: 8,
        description: 'Jalur bebatuan rapi melewati Telaga Warna, Air Terjun Cibeureum, Panyancangan, Air Panas, dan Kandang Badak.',
        waterSources: ['Pos Air Panas', 'Kandang Badak'],
        difficulty: 'Moderate'
      },
      {
        name: 'Jalur Gunung Putri',
        basecamp: 'Gunung Putri, Cianjur',
        durationHours: 6,
        description: 'Trek lebih curam dan cepat tembus langsung ke barat Alun-alun Suryakencana.',
        waterSources: ['Pos 3', 'Alun-Alun Suryakencana'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Wajib booking online TNGGP', 'Dilarang memetik Edelweiss', 'Pemeriksaan botol plastik sekali pakai']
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
    difficulty: 'Challenging',
    simaksiFee: 50000,
    estimatedDays: '2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1434394354979-a235cd36269d?auto=format&fit=crop&w=1600&q=80',
    description: 'Atap tertinggi Jawa Barat dengan kawah ganda mengagumkan. Terkenal dengan tanjakan tanpa henti dan jalur bebatuan yang menantang stamina.',
    coordinates: { lat: -6.8925, lng: 108.4069 },
    routes: [
      {
        name: 'Jalur Apuy',
        basecamp: 'Argalingga, Majalengka',
        durationHours: 8,
        description: 'Jalur terpendek dan terfavorit melewati Berod, Arban, Tegal Masawa, dan Goa Walet.',
        waterSources: ['Pos Berod', 'Goa Walet (musiman)'],
        difficulty: 'Challenging'
      },
      {
        name: 'Jalur Palutungan',
        basecamp: 'Cisantana, Kuningan',
        durationHours: 9,
        description: 'Jalur landai dengan banyak pos istirahat, melewati Cigowong dan Tanjakan Assoy.',
        waterSources: ['Pos Cigowong'],
        difficulty: 'Moderate'
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Wajib membawa kuota logistik air minimal 3 liter per orang', 'Registrasi barcode online TNGC']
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
    difficulty: 'Challenging',
    simaksiFee: 25000,
    estimatedDays: '1 - 2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80',
    description: 'Kerucut simetris raksasa di Garut yang terkenal dengan pemandangan samudera di atas awan (*sea of clouds*) 360 derajat terbaik di Jawa Barat.',
    coordinates: { lat: -7.3206, lng: 107.8600 },
    routes: [
      {
        name: 'Jalur Pemancar',
        basecamp: 'Dayeuhmanggung, Cilawu, Garut',
        durationHours: 7,
        description: 'Trek akar pohon dan tanah liat terjal tanpa bonus dari Pos 1 hingga Pos 7.',
        waterSources: ['Hanya ada di Basecamp Pemancar'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Tidak ada sumber air di jalur pendakian, wajib membawa suplai penuh dari basecamp']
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
    difficulty: 'Beginner',
    simaksiFee: 35000,
    estimatedDays: '1 - 2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80',
    description: 'Gunung berapi ramah keluarga dan pendaki pemula. Menampilkan kawah aktif belerang yang eksotis, Hutan Mati, dan padang edelweiss Tegal Alun.',
    coordinates: { lat: -7.3200, lng: 107.7300 },
    routes: [
      {
        name: 'Jalur Camp David',
        basecamp: 'Cisurupan, Garut',
        durationHours: 4,
        description: 'Jalur relatif landai dan beraspal di awal, melintasi Kawah Mas, Pos Gardu Pandang, hingga Pondok Saladah.',
        waterSources: ['Pondok Saladah', 'Gober Hut'],
        difficulty: 'Beginner'
      }
    ],
    bestSeason: 'Sepanjang Tahun',
    rules: ['Dilarang mendirikan tenda di Hutan Mati dan Tegal Alun demi konservasi']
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
    difficulty: 'Expert',
    simaksiFee: 25000,
    estimatedDays: '1 - 2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1600&q=80',
    description: 'Hutan hujan basah dengan vegetasi lebat, jurang terjal, dan kabut tebal mistis. Uji mental dan navigasi orienteering sejati bagi pendaki kawakan.',
    coordinates: { lat: -6.7167, lng: 106.7333 },
    routes: [
      {
        name: 'Jalur Pasir Reungit',
        basecamp: 'Pamijahan, Bogor',
        durationHours: 8,
        description: 'Melintasi Kawah Ratu dengan kepulan uap belerang sebelum mendaki punggungan terjal Salak 1.',
        waterSources: ['Pos Bajuri', 'Sungai dekat Kawah Ratu'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Juni - September',
    rules: ['Wajib membawa kompas & GPS navigasi offline', 'Dilarang menghirup gas beracun di ceruk Kawah Ratu']
  },

  // =================== JAWA TENGAH & DIY ===================
  {
    id: 'slamet',
    name: 'Gunung Slamet',
    slug: 'gunung-slamet',
    heightMdpl: 3428,
    region: 'Jawa Tengah & DIY',
    province: 'Jawa Tengah',
    island: 'Jawa',
    isActiveVolcano: true,
    difficulty: 'Expert',
    simaksiFee: 30000,
    estimatedDays: '2 - 3 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    description: 'Atap tertinggi Provinsi Jawa Tengah dan gunung tunggal terbesar di Pulau Jawa. Terkenal dengan trek pasir kawah merah dan hawa dingin menusuk tulang.',
    coordinates: { lat: -7.2425, lng: 109.2081 },
    routes: [
      {
        name: 'Jalur Bambangan',
        basecamp: 'Kutabawa, Karangreja, Purbalingga',
        durationHours: 10,
        description: 'Jalur tertua dan paling populer dengan 9 pos pendakian sebelum mencapai batas kawah Segoro Wedi.',
        waterSources: ['Pos 5 (Mata Air Samarantu)'],
        difficulty: 'Expert'
      },
      {
        name: 'Jalur Permadi Guci',
        basecamp: 'Guci, Tegal',
        durationHours: 11,
        description: 'Jalur rimbun dengan pemandangan lembah hijau dan air terjun pemandian air panas Guci di kaki gunung.',
        waterSources: ['Pos 4 Permadi'],
        difficulty: 'Expert'
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Gunakan kacamata dan masker debu di batas kawah', 'Wajib patuhi batas aman rekomendasi PVMBG']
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
    difficulty: 'Moderate',
    simaksiFee: 30000,
    estimatedDays: '2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1600&q=80',
    description: 'Surga savana bergelombang yang memukau. Dari puncaknya terbentang lanskap Gunung Merapi yang berdiri megah gagah di sisi selatan.',
    coordinates: { lat: -7.4550, lng: 110.4397 },
    routes: [
      {
        name: 'Jalur Selo',
        basecamp: 'Genting, Tarubatang, Selo, Boyolali',
        durationHours: 7,
        description: 'Jalur paling populer dengan hamparan Savana 1 dan Savana 2 yang luas luar biasa.',
        waterSources: ['Pos 3 (musiman, sebaiknya bawa dari basecamp)'],
        difficulty: 'Moderate'
      },
      {
        name: 'Jalur Suwanting',
        basecamp: 'Suwanting, Sawangan, Magelang',
        durationHours: 8,
        description: 'Jalur dengan tantangan tanjakan fisik mantap dan vegetasi pinus rindang.',
        waterSources: ['Pos 2 Suwanting'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Wajib booking via website resmi BTNGMb', 'Wajib membawa logistik air penuh', 'Dilarang membuat api unggun di savana']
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
    difficulty: 'Beginner',
    simaksiFee: 30000,
    estimatedDays: '1 - 2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1579618218290-24a26f63a708?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',
    description: 'Spot matahari terbit (*Golden Sunrise*) terbaik di Asia Tenggara. Menghadap langsung panorama megah Gunung Sindoro dan Gunung Sumbing yang berdampingan.',
    coordinates: { lat: -7.1867, lng: 109.9219 },
    routes: [
      {
        name: 'Jalur Patakbanteng',
        basecamp: 'Patakbanteng, Kejajar, Wonosobo',
        durationHours: 3.5,
        description: 'Jalur terdekat dan terfavorit dengan tangga batu buatan hingga punggungan bukit Teletubbies.',
        waterSources: ['Basecamp Patakbanteng'],
        difficulty: 'Beginner'
      },
      {
        name: 'Jalur Dieng Kulon',
        basecamp: 'Dieng Kulon, Banjarnegara',
        durationHours: 4,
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
    difficulty: 'Challenging',
    simaksiFee: 30000,
    estimatedDays: '2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1600&q=80',
    description: 'Gunung kembar gagah berpasangan dengan Sumbing. Memiliki kawah aktif berpasir putih dan padang bunga edelweiss mekar di bibir kaldera.',
    coordinates: { lat: -7.3014, lng: 109.9983 },
    routes: [
      {
        name: 'Jalur Kledung',
        basecamp: 'Kledung, Temanggung',
        durationHours: 7,
        description: 'Dapat memanfaatkan jasa ojek lokal hingga Pos 1, dilanjutkan trek batu kerikil menuju Sunrise Camp dan Puncak.',
        waterSources: ['Hanya di Basecamp'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Waspada arah hembusan angin kawah belerang', 'Gunakan masker debu saat melintasi jalur bebatuan']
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
    difficulty: 'Challenging',
    simaksiFee: 30000,
    estimatedDays: '2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80',
    description: 'Puncak tertinggi kedua di Jawa Tengah. Terkenal dengan Kawah Segoro Banjaran dan pemukiman bertingkat Nepal Van Java di lereng Dusun Butuh.',
    coordinates: { lat: -7.3842, lng: 110.0700 },
    routes: [
      {
        name: 'Jalur Garung',
        basecamp: 'Garung, Kalikajar, Wonosobo',
        durationHours: 8,
        description: 'Tersedia pilihan jalur lama dan jalur baru melewati tanjakan Pasar Setan dan Pestan.',
        waterSources: ['Pos 1 (Mata Air Kali Mati)'],
        difficulty: 'Challenging'
      },
      {
        name: 'Jalur Butuh (Nepal Van Java)',
        basecamp: 'Dusun Butuh, Kaliangkrik, Magelang',
        durationHours: 8,
        description: 'Start dari desa penuh warna Nepal Van Java menyusuri perkebunan sayur hingga batas hutan pinus.',
        waterSources: ['Pos 2 Butuh'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Dilarang memotong jalur switchback demi mencegah longsor']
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
    difficulty: 'Moderate',
    simaksiFee: 25000,
    estimatedDays: '2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    description: 'Gunung sarat sejarah dan spiritualitas di perbatasan Jateng dan Jatim. Puncaknya Hargo Dumilah dan terkenal dengan Warung Mbok Yem, warung makan tertinggi di Indonesia.',
    coordinates: { lat: -7.6258, lng: 111.1925 },
    routes: [
      {
        name: 'Jalur Candi Cetho',
        basecamp: 'Candi Cetho, Karanganyar',
        durationHours: 9,
        description: 'Jalur mistis dan terindah melintasi Candi Kethek, Hutan Gupokan Menjangan, dan Sabana Bulak Peperangan.',
        waterSources: ['Pos 3', 'Pos Gupokan Menjangan'],
        difficulty: 'Challenging'
      },
      {
        name: 'Jalur Cemoro Sewu',
        basecamp: 'Cemoro Sewu, Magetan',
        durationHours: 6.5,
        description: 'Jalur bebatuan rapi dengan waktu tempuh paling singkat menuju Sendang Drajat dan Hargo Dumilah.',
        waterSources: ['Pos 3', 'Sendang Drajat'],
        difficulty: 'Moderate'
      }
    ],
    bestSeason: 'Sepanjang Tahun (hindari badai musim hujan)',
    rules: ['Menjaga sopan santun dan tata krama tutur kata di area sakral']
  },

  // =================== JAWA TIMUR ===================
  {
    id: 'arjunowelirang',
    name: 'Gunung Arjuno - Welirang',
    slug: 'gunung-arjuno-welirang',
    heightMdpl: 3339,
    region: 'Jawa Timur',
    province: 'Jawa Timur',
    island: 'Jawa',
    isActiveVolcano: true,
    difficulty: 'Challenging',
    simaksiFee: 30000,
    estimatedDays: '3 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1600&q=80',
    description: 'Dua puncak raksasa kembar di kompleks Tahura Raden Soerjo. Memiliki kawah belerang aktif Welirang dan situs peninggalan era Majapahit di lereng Arjuno.',
    coordinates: { lat: -7.7661, lng: 112.5892 },
    routes: [
      {
        name: 'Jalur Tretes',
        basecamp: 'Prigen, Pasuruan',
        durationHours: 12,
        description: 'Jalur lebar bekas tambang belerang melewati Pos Kopkopan dan Pos Pondokan.',
        waterSources: ['Pos Kopkopan', 'Pos Pondokan'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - Oktober',
    rules: ['Waspada petir di puncak Ogal-agil saat cuaca mendung']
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
    difficulty: 'Extreme',
    simaksiFee: 40000,
    estimatedDays: '3 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    description: 'Trek paling ekstrem dan memacu adrenalin di Pulau Jawa. Melewati jalur Jembatan Shiratal Mustaqim selebar satu telapak kaki dengan jurang ribuan meter di kiri kanan.',
    coordinates: { lat: -8.1250, lng: 114.0439 },
    routes: [
      {
        name: 'Jalur Kalibaru',
        basecamp: 'Kalibaru, Banyuwangi',
        durationHours: 15,
        description: 'Jalur resmi teknis. Dari Camp 9 menuju Puncak Sejati wajib menggunakan alat pemanjatan tebing (harness, carabinier, helm).',
        waterSources: ['Hanya sampai Pos 1, setelah itu tidak ada sumber air sama sekali'],
        difficulty: 'Extreme'
      }
    ],
    bestSeason: 'Juli - Oktober',
    rules: ['Wajib didampingi pemandu pemanjatan profesional (Guide Raung)', 'Wajib membawa set peralatan safety climbing']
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
    difficulty: 'Challenging',
    simaksiFee: 35000,
    estimatedDays: '4 - 5 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80',
    description: 'Jalur pendakian terpanjang di Pulau Jawa (+- 40 km). Menyusuri Danau Taman Hidup yang tenang dan bekas reruntuhan situs sejarah Dewi Rengganis.',
    coordinates: { lat: -7.9656, lng: 113.5683 },
    routes: [
      {
        name: 'Lintas Baderan - Bremi',
        basecamp: 'Baderan, Situbondo',
        durationHours: 35,
        description: 'Rute lintas melintasi Sabana Cisentor, Rawa Embik, Puncak Rengganis, Puncak Hyang, dan turun di Bremi Probolinggo.',
        waterSources: ['Mata Air Cisentor', 'Rawa Embik', 'Danau Taman Hidup'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Wajib membawa persediaan makanan logistik minimal untuk 5 hari', 'Dilarang merusak artefak kuno']
  },

  // =================== BALI & NUSA TENGGARA ===================
  {
    id: 'agung',
    name: 'Gunung Agung',
    slug: 'gunung-agung',
    heightMdpl: 3142,
    region: 'Bali & Nusa Tenggara',
    province: 'Bali',
    island: 'Bali',
    isActiveVolcano: true,
    difficulty: 'Expert',
    simaksiFee: 150000,
    estimatedDays: '1 - 2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1600&q=80',
    description: 'Titik tertinggi dan paling disakralkan oleh umat Hindu di Pulau Dewata. Menawarkan pemandangan kawah raksasa dan siluet Pulau Lombok di cakrawala timur.',
    coordinates: { lat: -8.3433, lng: 115.5083 },
    routes: [
      {
        name: 'Jalur Pura Besakih',
        basecamp: 'Besakih, Rendang, Karangasem',
        durationHours: 12,
        description: 'Rute langsung menuju titik tertinggi 3.142 mdpl melewati hutan suci dan lereng bebatuan terjal.',
        waterSources: ['Tidak ada di jalur, wajib bawa dari Besakih'],
        difficulty: 'Expert'
      },
      {
        name: 'Jalur Pasar Agung',
        basecamp: 'Pura Pasar Agung, Selat',
        durationHours: 8,
        description: 'Rute lebih singkat menuju bibir kawah selatan (ketinggian 2.850 mdpl).',
        waterSources: ['Basecamp Pasar Agung'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'April - Oktober',
    rules: ['Wajib berpakaian sopan dan menghormati hari suci keagamaan Hindu Bali', 'Wajib dipandu guide lokal berlisensi']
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
    difficulty: 'Challenging',
    simaksiFee: 50000,
    estimatedDays: '3 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80',
    description: 'Situs letusan vulkanik terbesar dalam sejarah modern dunia (1815) yang menciptakan kaldera terluas di dunia dengan diameter 7 km dan kedalaman lebih dari 1.000 meter.',
    coordinates: { lat: -8.2500, lng: 118.0000 },
    routes: [
      {
        name: 'Jalur Pancasila',
        basecamp: 'Desa Pancasila, Dompu',
        durationHours: 14,
        description: 'Melewati perkebunan kopi, Pos 1-5 di tengah hutan lebat Nusa Tenggara hingga bibir kaldera.',
        waterSources: ['Pos 2', 'Pos 5'],
        difficulty: 'Challenging'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Dilarang menuruni bibir kaldera tanpa izin khusus dan tali pengaman ekspedisi']
  },
  {
    id: 'inerie',
    name: 'Gunung Inerie',
    slug: 'gunung-inerie',
    heightMdpl: 2245,
    region: 'Bali & Nusa Tenggara',
    province: 'Nusa Tenggara Timur',
    island: 'Flores',
    isActiveVolcano: false,
    difficulty: 'Moderate',
    simaksiFee: 30000,
    estimatedDays: '1 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    description: 'Piramida alam raksasa di Pulau Flores. Menjulang di atas perkampungan megalitikum Desa Bena dengan pemandangan Laut Sawu yang mempesona.',
    coordinates: { lat: -8.8756, lng: 120.9525 },
    routes: [
      {
        name: 'Jalur Watumeze',
        basecamp: 'Desa Watumeze, Bajawa, Ngada',
        durationHours: 6,
        description: 'Trek bebatuan kerikil gembur (*scree*) yang menantang namun dapat diselesaikan dalam 1 hari pulang-pergi.',
        waterSources: ['Basecamp Watumeze'],
        difficulty: 'Moderate'
      }
    ],
    bestSeason: 'Juni - Oktober',
    rules: ['Gunakan sepatu trekking dengan grip sol tajam untuk medan batu gembur']
  },

  // =================== SULAWESI & MALUKU ===================
  {
    id: 'bawakaraeng',
    name: 'Gunung Bawakaraeng',
    slug: 'gunung-bawakaraeng',
    heightMdpl: 2830,
    region: 'Sulawesi',
    province: 'Sulawesi Selatan',
    island: 'Sulawesi',
    isActiveVolcano: false,
    difficulty: 'Moderate',
    simaksiFee: 20000,
    estimatedDays: '2 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    description: 'Gunung suci masyarakat Gowa. Terkenal dengan pemandangan Lembah Ramma yang asri dan udara sejuk pegunungan Malino.',
    coordinates: { lat: -5.3167, lng: 119.9500 },
    routes: [
      {
        name: 'Jalur Lembanna',
        basecamp: 'Desa Lembanna, Malino, Gowa',
        durationHours: 7,
        description: 'Rute utama melewati 10 pos pendakian di bawah naungan pohon pinus dan hutan lumut.',
        waterSources: ['Pos 5', 'Pos 8'],
        difficulty: 'Moderate'
      }
    ],
    bestSeason: 'Mei - September',
    rules: ['Waspada perubahan suhu drastis dan badai kabut basah']
  },
  {
    id: 'gamalama',
    name: 'Gunung Gamalama',
    slug: 'gunung-gamalama',
    heightMdpl: 1715,
    region: 'Maluku & Papua',
    province: 'Maluku Utara',
    island: 'Pulau Ternate',
    isActiveVolcano: true,
    difficulty: 'Moderate',
    simaksiFee: 25000,
    estimatedDays: '1 Hari',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1434394354979-a235cd36269d?auto=format&fit=crop&w=1600&q=80',
    description: 'Gunung berapi ikonik yang membentuk seluruh daratan Pulau Ternate. Dihiasi kebun cengkeh tertua di nusantara dan panorama laut biru Kepulauan Halmahera.',
    coordinates: { lat: 0.8000, lng: 127.3333 },
    routes: [
      {
        name: 'Jalur Moya',
        basecamp: 'Desa Moya, Ternate Tengah',
        durationHours: 5,
        description: 'Menyusuri kebun rempah pala dan cengkeh hingga batas vegetasi kawah Puncak Gamalama.',
        waterSources: ['Pos 2'],
        difficulty: 'Moderate'
      }
    ],
    bestSeason: 'Sepanjang Tahun',
    rules: ['Menjaga kebersihan dan tidak berbicara kotor di lereng gunung']
  }
];

export const REGIONS_LIST = [
  'Semua Wilayah',
  'Jawa Barat & Banten',
  'Jawa Tengah & DIY',
  'Jawa Timur',
  'Sumatera',
  'Bali & Nusa Tenggara',
  'Kalimantan',
  'Sulawesi',
  'Maluku & Papua'
];
