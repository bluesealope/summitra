export type Region = 
  | 'Jawa Barat & Banten'
  | 'Jawa Tengah & DIY'
  | 'Jawa Timur'
  | 'Sumatera'
  | 'Bali & Nusa Tenggara'
  | 'Kalimantan'
  | 'Sulawesi'
  | 'Maluku & Papua';

export type DifficultyLevel = 'Beginner' | 'Moderate' | 'Challenging' | 'Expert' | 'Extreme';

export type TrailStatus = 'Open' | 'Closed' | 'Warning';

export interface PosCheckpoint {
  name: string;
  elevation: number;
  distanceKm: number;
  terrain: string;
  durationMin: number;
}

export interface RouteDetail {
  name: string;
  basecamp: string;
  durationHours: number;
  description: string;
  waterSources: string[];
  difficulty: DifficultyLevel;
  distanceKm?: number;
  checkpoints?: PosCheckpoint[];
}

export interface Mountain {
  id: string;
  name: string;
  slug: string;
  heightMdpl: number;
  region: Region;
  province: string;
  island: string;
  isSevenSummits?: boolean;
  isActiveVolcano?: boolean;
  trailStatus: TrailStatus;
  statusReason?: string;
  difficulty: DifficultyLevel;
  simaksiFee: number;
  simaksiBookingUrl?: string;
  basecampPhone?: string;
  basecampFacilities?: string[];
  estimatedDays: string;
  thumbnail: string;
  coverImage: string;
  description: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  routes: RouteDetail[];
  bestSeason: string;
  rules: string[];
}

export interface PassportStamp {
  id: string;
  mountainId: string;
  mountainName: string;
  heightMdpl: number;
  hikeDate: string;
  routeTaken: string;
  summitTime?: string;
  photoUrl?: string;
  notes?: string;
  rating: number; // 1-5
  status: 'Verified' | 'Pending' | 'Personal';
  createdAt: string;
}

export interface Achievement {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  badgeColor: string;
  unlockedAt?: string;
  isUnlocked: boolean;
  criteria: string;
  points: number;
}

export interface GearItem {
  id: string;
  name: string;
  category: 'Clothing' | 'Navigation' | 'Food & Drink' | 'First Aid' | 'Camping Equipment' | 'Personal Items';
  priority: 'Wajib' | 'Penting' | 'Opsional';
  weightGrams?: number;
  isChecked: boolean;
  notes?: string;
}

export interface HikingBudget {
  transportation: number;
  simaksiTicket: number;
  logistics: number;
  gearRental: number;
  lodging: number;
  guideOrPorter: number;
  emergencyFund: number;
  notes?: string;
}

export interface HikingPlan {
  id: string;
  title: string;
  mountainId: string;
  mountainName: string;
  targetDate: string;
  durationDays: number;
  teamSize: number;
  budget: HikingBudget;
  checklist: GearItem[];
  status: 'Planning' | 'Ready' | 'Completed';
  createdAt: string;
}

export interface EmergencyContact {
  name: string;
  category: 'SAR' | 'Basecamp' | 'Rumah Sakit' | 'Kepolisian';
  phone: string;
  location: string;
}

export interface EmergencyGuide {
  id: string;
  title: string;
  category: 'Hypothermia' | 'Lost Trail' | 'Extreme Weather' | 'First Aid' | 'SOS Signals';
  summary: string;
  steps: string[];
  warningNote?: string;
}

export interface CommunityComment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  userBadge: string;
  userAvatar: string;
  mountainId?: string;
  mountainTagged?: string;
  routeTaken?: string;
  hikeDate?: string;
  duration?: string;
  rating?: number;
  difficultyFelt?: 'Mudah' | 'Sedang' | 'Menantang' | 'Ekstrem';
  isSummitSuccess?: boolean;
  waterSourceCondition?: string;
  tips?: string;
  title: string;
  content: string;
  imageUrl?: string;
  likes: number;
  isLiked?: boolean;
  comments: CommunityComment[];
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  username: string;
  avatarUrl: string;
  bio: string;
  homeBase: string;
  bloodType: string;
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  stats: {
    totalSummits: number;
    totalElevationMdpl: number;
    totalHikes: number;
    sevenSummitsCount: number;
  };
}
