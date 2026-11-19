import { Achievement } from '../types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-summit',
    code: 'FIRST_SUMMIT',
    title: 'First Summit',
    tagline: 'Langkah Pertama Sang Penjelajah',
    description: 'Berhasil mencapai puncak pertama Anda dan memverifikasi stempel di Mountain Passport.',
    icon: 'Mountain',
    badgeColor: 'from-amber-700 to-yellow-600',
    isUnlocked: true,
    unlockedAt: '2026-08-17',
    criteria: '1 Puncak Terdaftar',
    points: 100
  },
  {
    id: 'mountain-explorer',
    code: 'MOUNTAIN_EXPLORER',
    title: 'Mountain Explorer',
    tagline: 'Penjelajah Rimba Nusantara',
    description: 'Menaklukkan setidaknya 3 gunung berbeda di berbagai wilayah Indonesia.',
    icon: 'Compass',
    badgeColor: 'from-emerald-700 to-teal-600',
    isUnlocked: true,
    unlockedAt: '2026-10-28',
    criteria: '3 Puncak Berbeda',
    points: 300
  },
  {
    id: 'seven-summits-initiate',
    code: 'SEVEN_SUMMITS',
    title: 'Seven Summits Challenger',
    tagline: 'Menatap Tujuh Mahkota Nusantara',
    description: 'Mencapai salah satu dari 7 puncak tertinggi kepulauan Indonesia (The Seven Summits of Indonesia).',
    icon: 'Crown',
    badgeColor: 'from-purple-800 to-indigo-600',
    isUnlocked: true,
    unlockedAt: '2026-11-10',
    criteria: 'Minimal 1 Seven Summits',
    points: 500
  },
  {
    id: 'trail-master',
    code: 'TRAIL_MASTER',
    title: 'Trail Master',
    tagline: 'Sang Penguasa Jalur Terjal',
    description: 'Menyelesaikan jalur pendakian kategori Expert atau Extreme dengan navigasi mandiri.',
    icon: 'Flame',
    badgeColor: 'from-orange-700 to-red-600',
    isUnlocked: false,
    criteria: 'Trek Kategori Expert/Extreme',
    points: 750
  },
  {
    id: 'altitude-legend',
    code: 'ADVENTURE_LEGEND',
    title: 'Adventure Legend',
    tagline: 'Legenda Penjelajah Tanpa Batas',
    description: 'Mengumpulkan total elevasi pendakian kumulatif melebihi 10.000 meter di atas permukaan laut.',
    icon: 'Award',
    badgeColor: 'from-amber-500 via-yellow-400 to-amber-600',
    isUnlocked: false,
    criteria: 'Total Elevasi > 10.000 MDPL',
    points: 1000
  },
  {
    id: 'night-navigator',
    code: 'NIGHT_NAVIGATOR',
    title: 'Summit Attack Stargazer',
    tagline: 'Menembus Dinginnya Malam',
    description: 'Melakukan summit attack malam hari di bawah taburan galaksi bima sakti (Milky Way).',
    icon: 'Moon',
    badgeColor: 'from-slate-800 to-cyan-900',
    isUnlocked: true,
    unlockedAt: '2026-11-12',
    criteria: 'Summit Attack Dini Hari',
    points: 250
  }
];
