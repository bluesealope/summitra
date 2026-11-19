import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  PassportStamp, 
  GearItem, 
  HikingBudget, 
  HikingPlan, 
  Achievement, 
  CommunityPost 
} from '../types';
import { DEFAULT_GEAR_TEMPLATES } from '../data/gearTemplates';
import { INITIAL_ACHIEVEMENTS } from '../data/achievements';

interface PlannerContextType {
  passportStamps: PassportStamp[];
  addPassportStamp: (stamp: Omit<PassportStamp, 'id' | 'createdAt'>) => void;
  deletePassportStamp: (id: string) => void;
  gearList: GearItem[];
  toggleGearItem: (id: string) => void;
  addGearItem: (item: Omit<GearItem, 'id'>) => void;
  deleteGearItem: (id: string) => void;
  resetGearToDefault: () => void;
  budget: HikingBudget;
  updateBudget: (key: keyof HikingBudget, value: number) => void;
  totalBudget: number;
  hikingPlans: HikingPlan[];
  addHikingPlan: (plan: Omit<HikingPlan, 'id' | 'createdAt'>) => void;
  achievements: Achievement[];
  unlockAchievement: (id: string) => void;
  communityPosts: CommunityPost[];
  addCommunityPost: (post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'createdAt'>) => void;
  likeCommunityPost: (id: string) => void;
  addCommentToPost: (postId: string, comment: string) => void;
}

const INITIAL_PASSPORT_STAMPS: PassportStamp[] = [
  {
    id: 'stamp-1',
    mountainId: 'rinjani',
    mountainName: 'Gunung Rinjani (3.726 MDPL)',
    heightMdpl: 3726,
    hikeDate: '2026-08-17',
    routeTaken: 'Jalur Sembalun - Danau Segara Anak - Torean',
    summitTime: '05:45 WITA',
    photoUrl: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=800&q=80',
    notes: 'Kibaran merah putih di Puncak Dewi Anjani saat HUT RI ke-81. Sunrise spektakuler dengan siluet Gunung Agung Bali di kejauhan.',
    rating: 5,
    status: 'Verified',
    createdAt: '2026-08-18'
  },
  {
    id: 'stamp-2',
    mountainId: 'merbabu',
    mountainName: 'Gunung Merbabu (3.145 MDPL)',
    heightMdpl: 3145,
    hikeDate: '2026-10-24',
    routeTaken: 'Jalur Selo - Savana 2 - Puncak Kenteng Songo',
    summitTime: '06:10 WIB',
    photoUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    notes: 'Laut awan savana terindah dengan latar belakang Gunung Merapi yang mengepul anggun.',
    rating: 5,
    status: 'Verified',
    createdAt: '2026-10-25'
  },
  {
    id: 'stamp-3',
    mountainId: 'prau',
    mountainName: 'Gunung Prau (2.590 MDPL)',
    heightMdpl: 2590,
    hikeDate: '2026-11-10',
    routeTaken: 'Jalur Patakbanteng - Sunrise Camp',
    summitTime: '05:15 WIB',
    photoUrl: 'https://images.unsplash.com/photo-1579618218290-24a26f63a708?auto=format&fit=crop&w=800&q=80',
    notes: 'Golden sunrise legendaris berhadapan langsung dengan siluet megah Sindoro dan Sumbing.',
    rating: 5,
    status: 'Verified',
    createdAt: '2026-11-11'
  }
];

const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    userId: 'user-01',
    userName: 'Reza Mahameru',
    userBadge: 'Seven Summits Veteran',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    mountainId: 'kerinci',
    mountainTagged: 'Gunung Kerinci',
    routeTaken: 'Jalur Kersik Tuo',
    hikeDate: 'Agustus 2026',
    duration: '2 Hari 1 Malam',
    rating: 5,
    difficultyFelt: 'Menantang',
    isSummitSuccess: true,
    waterSourceCondition: 'Mata air Shelter 3 kering, wajib angkut dari Shelter 1',
    tips: 'Angin kencang mulai jam 02.00 pagi. Pakai windproof tebal dan turun dari puncak sebelum jam 09.00 karena asap belerang mulai naik.',
    title: 'Catatan Summit Attack Kerinci via Kersik Tuo (3.805 MDPL)',
    content: 'Angin di Shelter 3 sempat mencapai 35 knot semalam, tapi summit attack jam 04.00 pagi terbayar lunas dengan kawah bergolak dan sunrise emas di atap Sumatera! Momen terbaik adalah saat bayangan segitiga raksasa Kerinci terpantul ke lautan awan di bawah.',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    likes: 48,
    isLiked: false,
    createdAt: 'Kemarin, 14:20',
    comments: [
      {
        id: 'c-1',
        userId: 'u-2',
        userName: 'Nadia Puspita',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
        content: 'Mantap bang! Logistik air di Shelter 3 aman atau wajib angkut dari Shelter 1?',
        createdAt: 'Kemarin, 15:05'
      },
      {
        id: 'c-2',
        userId: 'user-01',
        userName: 'Reza Mahameru',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        content: 'Wajib angkut dari Shelter 1 ya Nadia, mata air Shelter 3 lagi kering karena musim panas.',
        createdAt: 'Kemarin, 15:20'
      }
    ]
  },
  {
    id: 'post-2',
    userId: 'user-02',
    userName: 'Bagus Pratama',
    userBadge: 'Trail Master',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    mountainId: 'raung',
    mountainTagged: 'Gunung Raung',
    routeTaken: 'Jalur Kalibaru',
    hikeDate: 'Juli 2026',
    duration: '3 Hari 2 Malam',
    rating: 5,
    difficultyFelt: 'Ekstrem',
    isSummitSuccess: true,
    waterSourceCondition: 'Hanya ada air di Pos 7 (sedikit), wajib bawa minimal 7 liter per orang dari basecamp',
    tips: 'Wajib pakai pemandu lokal berlisensi dan perlengkapan harness + carabiner lengkap saat melintasi Jembatan Shiratal Mustaqim.',
    title: 'Adrenalin Melintasi Jembatan Shiratal Mustaqim Gunung Raung',
    content: 'Jantung berdegup kencang saat carabiner dikaitkan ke webbing line di punggungan pisau Gunung Raung. Jurang 1.000 meter di kanan dan kiri, angin mendesis kencang. Pengalaman teknis paling mendebarkan seumur hidup, tapi pemandangan kaldera raksasa Raung benar-benar magis!',
    imageUrl: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=1200&q=80',
    likes: 72,
    isLiked: true,
    createdAt: '3 hari yang lalu',
    comments: [
      {
        id: 'c-3',
        userId: 'u-3',
        userName: 'Fajar Hidayat',
        userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        content: 'Ngeri-ngeri sedap bang jalurnya! Porter di Kalibaru per hari berapaan sekarang?',
        createdAt: '2 hari yang lalu'
      }
    ]
  },
  {
    id: 'post-3',
    userId: 'user-03',
    userName: 'Citra Kirana',
    userBadge: 'Alpine Nomad',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    mountainId: 'rinjani',
    mountainTagged: 'Gunung Rinjani',
    routeTaken: 'Jalur Sembalun - Torean',
    hikeDate: 'Oktober 2026',
    duration: '4 Hari 3 Malam',
    rating: 5,
    difficultyFelt: 'Menantang',
    isSummitSuccess: true,
    waterSourceCondition: 'Sangat melimpah di Danau Segara Anak dan sepanjang jalur lembah Torean (air terjun)',
    tips: 'Untuk pemula yang mau ke Puncak Anjani, istirahat cukup di Plawangan Sembalun. Jalur Torean jalurnya indah luar biasa seperti Jurassic Park!',
    title: 'Surga Segara Anak & Pesona Lembah Hijau Torean Rinjani',
    content: 'Bagi saya, mendaki Rinjani bukan cuma soal menggapai 3.726 MDPL, tapi juga berendam air panas alami di Aik Kalak Segara Anak setelah lelah menaklukkan Bukit Penyesalan. Jalur turun via Torean benar-benar menyajikan pemandangan tebing dan air terjun spektakuler.',
    imageUrl: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80',
    likes: 95,
    isLiked: false,
    createdAt: '5 hari yang lalu',
    comments: []
  }
];

const DEFAULT_BUDGET: HikingBudget = {
  transportation: 450000,
  simaksiTicket: 50000,
  logistics: 280000,
  gearRental: 150000,
  lodging: 120000,
  guideOrPorter: 350000,
  emergencyFund: 200000,
  notes: 'Estimasi pendakian tim 3 orang ke Gunung Rinjani'
};

const PlannerContext = createContext<PlannerContextType | undefined>(undefined);

export const PlannerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [passportStamps, setPassportStamps] = useState<PassportStamp[]>(() => {
    const saved = localStorage.getItem('summitra_passport');
    return saved ? JSON.parse(saved) : INITIAL_PASSPORT_STAMPS;
  });

  const [gearList, setGearList] = useState<GearItem[]>(() => {
    const saved = localStorage.getItem('summitra_gear');
    return saved ? JSON.parse(saved) : DEFAULT_GEAR_TEMPLATES;
  });

  const [budget, setBudget] = useState<HikingBudget>(() => {
    const saved = localStorage.getItem('summitra_budget');
    return saved ? JSON.parse(saved) : DEFAULT_BUDGET;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem('summitra_achievements');
    return saved ? JSON.parse(saved) : INITIAL_ACHIEVEMENTS;
  });

  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(() => {
    const saved = localStorage.getItem('summitra_posts');
    return saved ? JSON.parse(saved) : INITIAL_COMMUNITY_POSTS;
  });

  const [hikingPlans, setHikingPlans] = useState<HikingPlan[]>(() => {
    const saved = localStorage.getItem('summitra_plans');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('summitra_passport', JSON.stringify(passportStamps));
  }, [passportStamps]);

  useEffect(() => {
    localStorage.setItem('summitra_gear', JSON.stringify(gearList));
  }, [gearList]);

  useEffect(() => {
    localStorage.setItem('summitra_budget', JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    localStorage.setItem('summitra_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('summitra_posts', JSON.stringify(communityPosts));
  }, [communityPosts]);

  useEffect(() => {
    localStorage.setItem('summitra_plans', JSON.stringify(hikingPlans));
  }, [hikingPlans]);

  // Actions
  const addPassportStamp = (stamp: Omit<PassportStamp, 'id' | 'createdAt'>) => {
    const newStamp: PassportStamp = {
      ...stamp,
      id: 'stamp-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setPassportStamps(prev => [newStamp, ...prev]);

    // Celebrate with confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#183D32', '#82977B', '#F4F1E8', '#E11D48']
    });
  };

  const deletePassportStamp = (id: string) => {
    setPassportStamps(prev => prev.filter(s => s.id !== id));
  };

  const toggleGearItem = (id: string) => {
    setGearList(prev => prev.map(item => item.id === id ? { ...item, isChecked: !item.isChecked } : item));
  };

  const addGearItem = (item: Omit<GearItem, 'id'>) => {
    const newItem: GearItem = {
      ...item,
      id: 'gear-' + Date.now()
    };
    setGearList(prev => [...prev, newItem]);
  };

  const deleteGearItem = (id: string) => {
    setGearList(prev => prev.filter(item => item.id !== id));
  };

  const resetGearToDefault = () => {
    setGearList(DEFAULT_GEAR_TEMPLATES);
  };

  const updateBudget = (key: keyof HikingBudget, value: number) => {
    setBudget(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const totalBudget = 
    budget.transportation + 
    budget.simaksiTicket + 
    budget.logistics + 
    budget.gearRental + 
    budget.lodging + 
    budget.guideOrPorter + 
    budget.emergencyFund;

  const addHikingPlan = (plan: Omit<HikingPlan, 'id' | 'createdAt'>) => {
    const newPlan: HikingPlan = {
      ...plan,
      id: 'plan-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setHikingPlans(prev => [newPlan, ...prev]);
  };

  const unlockAchievement = (id: string) => {
    setAchievements(prev => prev.map(a => {
      if (a.id === id && !a.isUnlocked) {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#FFD700', '#183D32', '#82977B']
        });
        return { ...a, isUnlocked: true, unlockedAt: new Date().toISOString().split('T')[0] };
      }
      return a;
    }));
  };

  const addCommunityPost = (post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'createdAt'>) => {
    const newPost: CommunityPost = {
      ...post,
      id: 'post-' + Date.now(),
      likes: 1,
      isLiked: true,
      comments: [],
      createdAt: 'Baru saja'
    };
    setCommunityPosts(prev => [newPost, ...prev]);
  };

  const likeCommunityPost = (id: string) => {
    setCommunityPosts(prev => prev.map(p => {
      if (p.id === id) {
        const isLiked = !p.isLiked;
        return {
          ...p,
          isLiked,
          likes: isLiked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    }));
  };

  const addCommentToPost = (postId: string, commentText: string) => {
    if (!commentText.trim()) return;
    setCommunityPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const newComment = {
          id: 'c-' + Date.now(),
          userId: 'me',
          userName: 'Arya Bramantyo',
          userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
          content: commentText.trim(),
          createdAt: 'Baru saja'
        };
        return {
          ...p,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    }));
  };

  return (
    <PlannerContext.Provider
      value={{
        passportStamps,
        addPassportStamp,
        deletePassportStamp,
        gearList,
        toggleGearItem,
        addGearItem,
        deleteGearItem,
        resetGearToDefault,
        budget,
        updateBudget,
        totalBudget,
        hikingPlans,
        addHikingPlan,
        achievements,
        unlockAchievement,
        communityPosts,
        addCommunityPost,
        likeCommunityPost,
        addCommentToPost
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
};

export const usePlanner = () => {
  const context = useContext(PlannerContext);
  if (!context) throw new Error('usePlanner must be used within a PlannerProvider');
  return context;
};
