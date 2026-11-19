import { GearItem } from '../types';

export const DEFAULT_GEAR_TEMPLATES: GearItem[] = [
  // 1. Clothing
  { id: 'c1', name: 'Jaket Windproof & Waterproof (Gore-Tex)', category: 'Clothing', priority: 'Wajib', weightGrams: 450, isChecked: true },
  { id: 'c2', name: 'Base Layer / Thermal Quick-Dry', category: 'Clothing', priority: 'Wajib', weightGrams: 200, isChecked: true },
  { id: 'c3', name: 'Celana Cargo Trekking Quick-Dry', category: 'Clothing', priority: 'Wajib', weightGrams: 350, isChecked: false },
  { id: 'c4', name: 'Sepatu Trekking Mid/High Ankle (Vibram Sol)', category: 'Clothing', priority: 'Wajib', weightGrams: 900, isChecked: true },
  { id: 'c5', name: 'Kaos Kaki Wol Merino Tebal (2 Pasang)', category: 'Clothing', priority: 'Wajib', weightGrams: 120, isChecked: false },
  { id: 'c6', name: 'Sarung Tangan Polar / Windproof', category: 'Clothing', priority: 'Wajib', weightGrams: 80, isChecked: false },
  { id: 'c7', name: 'Kupluk / Beanie Hangat & Topi Rimba', category: 'Clothing', priority: 'Wajib', weightGrams: 90, isChecked: false },
  { id: 'c8', name: 'Jas Hujan Ponco / Raincoat Ultralight', category: 'Clothing', priority: 'Penting', weightGrams: 250, isChecked: false },

  // 2. Navigation
  { id: 'n1', name: 'Headlamp LED + Baterai Cadangan (Min. 300 Lumens)', category: 'Navigation', priority: 'Wajib', weightGrams: 110, isChecked: true },
  { id: 'n2', name: 'Peta Topografi Fisik & Kompas Bidik Geologi', category: 'Navigation', priority: 'Penting', weightGrams: 85, isChecked: false },
  { id: 'n3', name: 'Smartphone dengan Aplikasi Peta Offline (GPX Trail)', category: 'Navigation', priority: 'Wajib', weightGrams: 200, isChecked: true },
  { id: 'n4', name: 'Peluit Darurat Frekuensi Tinggi (120dB)', category: 'Navigation', priority: 'Wajib', weightGrams: 20, isChecked: true },
  { id: 'n5', name: 'Powerbank Kapasitas 20.000 mAh + Kabel Proteksi Air', category: 'Navigation', priority: 'Wajib', weightGrams: 380, isChecked: false },

  // 3. Camping Equipment
  { id: 'e1', name: 'Tenda Dome Double-Layer (Alloy Frame, Frame Kuat Angin)', category: 'Camping Equipment', priority: 'Wajib', weightGrams: 2200, isChecked: false },
  { id: 'e2', name: 'Sleeping Bag Down / Sintetis (Comfort 5°C s/d 0°C)', category: 'Camping Equipment', priority: 'Wajib', weightGrams: 850, isChecked: false },
  { id: 'e3', name: 'Matras Inflatable / Foil Insulator Aluminium', category: 'Camping Equipment', priority: 'Wajib', weightGrams: 400, isChecked: false },
  { id: 'e4', name: 'Kompor Ultralight Canister & Tabung Gas Portabel', category: 'Camping Equipment', priority: 'Wajib', weightGrams: 350, isChecked: false },
  { id: 'e5', name: 'Cooking Set (Nesting) & Sendok Garpu Lipat', category: 'Camping Equipment', priority: 'Wajib', weightGrams: 280, isChecked: false },
  { id: 'e6', name: 'Trash Bag / Kantong Sampah Tebal (Zero Waste)', category: 'Camping Equipment', priority: 'Wajib', weightGrams: 50, isChecked: true },
  { id: 'e7', name: 'Trekking Pole Aluminium / Karbon (Sepasang)', category: 'Camping Equipment', priority: 'Penting', weightGrams: 420, isChecked: false },

  // 4. Food & Drink
  { id: 'f1', name: 'Water Bladder / Botol Minum Kuat 2 - 3 Liter', category: 'Food & Drink', priority: 'Wajib', weightGrams: 200, isChecked: true },
  { id: 'f2', name: 'Filter Air Portabel (Sawyer / Lifestraw)', category: 'Food & Drink', priority: 'Penting', weightGrams: 75, isChecked: false },
  { id: 'f3', name: 'Logistik Makanan Utama Tinggi Karbohidrat & Protein', category: 'Food & Drink', priority: 'Wajib', weightGrams: 1500, isChecked: false },
  { id: 'f4', name: 'Emergency Energy Bar, Madu Sachet & Cokelat Hitam', category: 'Food & Drink', priority: 'Wajib', weightGrams: 300, isChecked: false },
  { id: 'f5', name: 'Garam Oralit & Minuman Isotonik Bubuk', category: 'Food & Drink', priority: 'Penting', weightGrams: 100, isChecked: false },

  // 5. First Aid
  { id: 'a1', name: 'Emergency Thermal Blanket (Foil Emas/Perak)', category: 'First Aid', priority: 'Wajib', weightGrams: 60, isChecked: true },
  { id: 'a2', name: 'Obat Pribadi, Paracetamol, Antidiare, & Antihistamin', category: 'First Aid', priority: 'Wajib', weightGrams: 150, isChecked: false },
  { id: 'a3', name: 'Perban Elastis, Kasa Steril, & Betadine Antiseptik', category: 'First Aid', priority: 'Wajib', weightGrams: 120, isChecked: false },
  { id: 'a4', name: 'Plester Anti-Lecet Kaki & Salep Otot Hangat', category: 'First Aid', priority: 'Penting', weightGrams: 80, isChecked: false },
  { id: 'a5', name: 'Minyak Kayu Putih / Tolak Angin / Jahe Hangat', category: 'First Aid', priority: 'Penting', weightGrams: 100, isChecked: false },

  // 6. Personal Items
  { id: 'p1', name: 'KTP Asli & Surat Keterangan Sehat Dokter', category: 'Personal Items', priority: 'Wajib', weightGrams: 20, isChecked: true },
  { id: 'p2', name: 'Uang Tunai Secukupnya (Simaksi, Ojek & Warung)', category: 'Personal Items', priority: 'Wajib', weightGrams: 50, isChecked: true },
  { id: 'p3', name: 'Sunscreen SPF 50+ & Lip Balm UV Protection', category: 'Personal Items', priority: 'Penting', weightGrams: 70, isChecked: false },
  { id: 'p4', name: 'Tisu Kering & Tisu Basah Ramah Lingkungan', category: 'Personal Items', priority: 'Penting', weightGrams: 90, isChecked: false },
  { id: 'p5', name: 'Dry Bag Waterproof Pelindung Dokumen & Pakaian', category: 'Personal Items', priority: 'Wajib', weightGrams: 120, isChecked: false },
];
