import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { PassportStamp, HikingPlan, CommunityPost, GearItem, UserProfile } from '../types';

/**
 * Service Layer untuk Integrasi Nyata Supabase Database & Auth
 */

export const supabaseService = {
  // 1. PASSPORT STAMPS
  async getPassportStamps(userId: string): Promise<PassportStamp[]> {
    if (!isSupabaseConfigured()) {
      const local = localStorage.getItem('summitra_passport');
      return local ? JSON.parse(local) : [];
    }

    const { data, error } = await supabase
      .from('passport_stamps')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch error, fallback to local cache:', error.message);
      const local = localStorage.getItem('summitra_passport');
      return local ? JSON.parse(local) : [];
    }

    return data.map((d: any) => ({
      id: d.id,
      mountainId: d.mountain_id,
      mountainName: d.mountain_name,
      heightMdpl: d.height_mdpl,
      hikeDate: d.hike_date,
      routeTaken: d.route_taken,
      summitTime: d.summit_time,
      photoUrl: d.photo_url,
      notes: d.notes,
      rating: d.rating,
      status: d.status,
      createdAt: d.created_at
    }));
  },

  async insertPassportStamp(userId: string, stamp: Omit<PassportStamp, 'id' | 'createdAt'>): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured()) {
      return { error: null }; // handled by local React state
    }

    const { error } = await supabase.from('passport_stamps').insert({
      user_id: userId,
      mountain_id: stamp.mountainId,
      mountain_name: stamp.mountainName,
      height_mdpl: stamp.heightMdpl,
      hike_date: stamp.hikeDate,
      route_taken: stamp.routeTaken,
      summit_time: stamp.summitTime,
      photo_url: stamp.photoUrl,
      notes: stamp.notes,
      rating: stamp.rating,
      status: stamp.status
    });

    return { error: error ? error.message : null };
  },

  // 2. COMMUNITY POSTS
  async getCommunityPosts(): Promise<CommunityPost[]> {
    if (!isSupabaseConfigured()) {
      const local = localStorage.getItem('summitra_posts');
      return local ? JSON.parse(local) : [];
    }

    const { data, error } = await supabase
      .from('community_posts')
      .select('*, community_comments(*)')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase posts fetch error:', error.message);
      const local = localStorage.getItem('summitra_posts');
      return local ? JSON.parse(local) : [];
    }

    return data.map((d: any) => ({
      id: d.id,
      userId: d.user_id,
      userName: d.user_name,
      userBadge: d.user_badge,
      userAvatar: d.user_avatar,
      mountainTagged: d.mountain_tagged,
      title: d.title,
      content: d.content,
      imageUrl: d.image_url,
      likes: d.likes,
      comments: (d.community_comments || []).map((c: any) => ({
        id: c.id,
        userId: c.user_id,
        userName: c.author_name,
        userAvatar: c.author_avatar,
        content: c.content,
        createdAt: c.created_at
      })),
      createdAt: d.created_at
    }));
  },

  async insertCommunityPost(userId: string, post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'createdAt'>): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured()) {
      return { error: null };
    }

    const { error } = await supabase.from('community_posts').insert({
      user_id: userId,
      user_name: post.userName,
      user_badge: post.userBadge,
      user_avatar: post.userAvatar,
      mountain_tagged: post.mountainTagged,
      title: post.title,
      content: post.content,
      image_url: post.imageUrl
    });

    return { error: error ? error.message : null };
  },

  // 3. USER PROFILE SYNC
  async syncUserProfile(profile: UserProfile): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured()) {
      localStorage.setItem('summitra_user_profile', JSON.stringify(profile));
      return { error: null };
    }

    const { error } = await supabase.from('profiles').upsert({
      id: profile.id,
      full_name: profile.fullName,
      username: profile.username,
      avatar_url: profile.avatarUrl,
      bio: profile.bio,
      home_base: profile.homeBase,
      blood_type: profile.bloodType,
      emergency_contact: profile.emergencyContact
    });

    return { error: error ? error.message : null };
  }
};
