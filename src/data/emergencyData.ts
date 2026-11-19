import { EmergencyContact, EmergencyGuide } from '../types';

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  { name: 'BASARNAS (Badan Nasional Pencarian & Pertolongan)', category: 'SAR', phone: '115', location: 'Seluruh Indonesia (Bebas Pulsa)' },
  { name: 'Polisi Indonesia (Call Center Darurat)', category: 'Kepolisian', phone: '110', location: 'Seluruh Indonesia' },
  { name: 'Ambulans / Layanan Darurat Medis', category: 'Rumah Sakit', phone: '118', location: 'Nasional' },
  { name: 'SAR TN Gunung Semeru (Ranupani)', category: 'Basecamp', phone: '0812-3238-1212', location: 'Lumajang, Jawa Timur' },
  { name: 'SAR TN Gunung Rinjani (Sembalun & Senaru)', category: 'Basecamp', phone: '0811-2826-666', location: 'Lombok, NTB' },
  { name: 'SAR TN Gunung Gede Pangrango (Cibodas)', category: 'Basecamp', phone: '0263-512776', location: 'Cianjur, Jawa Barat' },
  { name: 'SAR TN Kerinci Seblat (Kersik Tuo)', category: 'Basecamp', phone: '0748-22240', location: 'Kerinci, Jambi' },
  { name: 'SAR Gunung Merbabu (Basecamp Selo)', category: 'Basecamp', phone: '0858-6933-2111', location: 'Boyolali, Jawa Tengah' },
  { name: 'SAR Gunung Slamet (Bambangan)', category: 'Basecamp', phone: '0857-4780-9990', location: 'Purbalingga, Jawa Tengah' }
];

export const EMERGENCY_GUIDES: EmergencyGuide[] = [
  {
    id: 'hypo',
    title: 'Protokol Penanganan Hipotermia Darurat',
    category: 'Hypothermia',
    summary: 'Hipotermia adalah kondisi penurunan suhu inti tubuh di bawah 35°C yang dapat berakibat fatal jika tidak ditangani segera.',
    steps: [
      'Pindahkan korban segera ke tempat terlindung dari angin dan hujan (segera dirikan tenda).',
      'Lepas semua pakaian yang basah dan gantikan dengan pakaian thermal kering serta jaket insulasi tebal.',
      'Bungkus tubuh korban dengan Emergency Thermal Blanket (foil perak menghadap ke dalam tubuh).',
      'Berikan minuman manis hangat (teh manis hangat/madu) HANYA jika korban dalam kondisi sadar penuh. DILARANG memberikan alkohol atau kafein pekat.',
      'Gunakan metode Skin-to-Skin contact di dalam satu kantong tidur (sleeping bag) jika kondisi darurat delirium atau menggigil ekstrem.',
      'Jangan biarkan korban tertidur pulas tanpa pengawasan detak nadi dan napas.'
    ],
    warningNote: 'Dilarang menggosok tangan atau kaki korban dengan keras karena dapat menyebabkan aritmia jantung mendadak.'
  },
  {
    id: 'lost',
    title: 'Protokol S.T.O.P Saat Tersesat di Hutan',
    category: 'Lost Trail',
    summary: 'Jika Anda menyadari tidak lagi menemukan penanda jalur (ribbon/patok) atau jalur terasa asing, ikuti panduan internasional S.T.O.P.',
    steps: [
      'S — STOP (Berhenti): Jangan panik dan jangan terus berjalan membabi buta. Mengambil langkah acak memperluas radius pencarian tim SAR.',
      'T — THINK (Berpikir): Kapan terakhir kali Anda melihat tanda jalur resmi atau aliran air? Apakah Anda punya peta offline?',
      'O — OBSERVE (Observasi): Amati arah matahari, arah angin, punggungan bukit, dan suara (suara motor basecamp atau pendaki lain).',
      'P — PLAN (Rencanakan): Putuskan untuk diam di tempat terbuka yang aman dan terlihat dari udara. Buat tanda visual mencolok (kain warna cerah).',
      'Tiup peluit darurat dengan kode SOS internasional (3 tiupan pendek, jeda 1 menit, ulangi).'
    ],
    warningNote: 'Jangan pernah menuruni jurang atau lembah terjal hanya untuk mencari air jika Anda tidak tahu ujung jalurnya; sebagian besar kasus tersesat fatal terjadi di ceruk tebing curam.'
  },
  {
    id: 'weather',
    title: 'Menghadapi Cuaca Ekstrem & Sambaran Petir',
    category: 'Extreme Weather',
    summary: 'Badai angin gunung dan petir di puncak terbuka adalah ancaman mematikan di musim pancaroba.',
    steps: [
      'Jika berada di puncak terbuka atau punggungan bukit sempit (*ridge*), segera turun ke elevasi yang lebih rendah dan terlindung pepohonan.',
      'Jauhi pohon tunggal yang paling tinggi di area terbuka.',
      'Lepaskan benda logam panjang dari punggung (misalnya trekking pole logam, frame ransel luar) dan letakkan setidaknya 15 meter dari posisi Anda duduk.',
      'Ambil posisi Lightning Crouch: jongkok merapat dengan tumit saling bersentuhan, kepala menunduk di antara lutut, dan duduk di atas matras isolator (alas kering non-konduktif).',
      'Kencangkan pasak tenda dan pasang tali storm-guyline ganda menghadapi angin kencang.'
    ],
    warningNote: 'Jangan pernah berbaring rata di atas tanah saat ada petir, karena arus tanah (*ground current*) dapat merambat ke seluruh tubuh.'
  },
  {
    id: 'signals',
    title: 'Kode & Sinyal Darurat Internasional Gunung',
    category: 'SOS Signals',
    summary: 'Komunikasi tanda bahaya menggunakan peluit, cermin, dan senter.',
    steps: [
      'Sinyal Peluit Darurat: Tiup peluit 6 KALI dalam SATU MENIT, lalu diam hening selama 1 menit penuh untuk mendengarkan balasan. Balasan dari tim penyelamat adalah 3 tiupan per menit.',
      'Sinyal Cahaya / Senter di Malam Hari: Nyalakan kilatan cahaya 6 kali dalam 1 menit, berhenti 1 menit, lalu ulangi.',
      'Sinyal Asap di Siang Hari: Tiga kepulan asap berjarak teratur adalah kode universal bahaya pertolongan.',
      'Tanda Visual Udara (Helikopter SAR): Berdiri tegak dengan kedua lengan direntangkan lurus ke atas membentuk huruf "Y" (Yes, Need Help). Jika tidak butuh bantuan, satu tangan lurus ke bawah, satu ke atas membentuk huruf "N".'
    ]
  }
];
