import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { UserProfile } from '../types';

interface AuthContextType {
  user: any | null;
  profile: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password?: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password?: string, fullName?: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  updateProfile: (updated: Partial<UserProfile>) => void;
}

const DEFAULT_DEMO_PROFILE: UserProfile = {
  id: 'summitra-explorer-01',
  email: 'explorer@summitra.id',
  fullName: 'Arya Bramantyo',
  username: 'aryamountain',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  bio: 'High altitude mountaineer & wilderness explorer. 4 of 7 Summits Indonesia conquered. RISE ABOVE LIMITS.',
  homeBase: 'Bandung & Malang',
  bloodType: 'O+',
  emergencyContact: {
    name: 'Dimas Wicaksono (SAR Basecamp)',
    phone: '+62 812-9876-5432',
    relation: 'Rekan Ekspedisi / Keluarga'
  },
  stats: {
    totalSummits: 8,
    totalElevationMdpl: 24789,
    totalHikes: 12,
    sevenSummitsCount: 3
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('summitra_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_DEMO_PROFILE;
      }
    }
    return DEFAULT_DEMO_PROFILE;
  });
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (profile) {
      localStorage.setItem('summitra_user_profile', JSON.stringify(profile));
    }
  }, [profile]);

  useEffect(() => {
    if (isSupabaseConfigured()) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        setUser(session?.user ?? null);
        setLoading(false);
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });

      return () => subscription.unsubscribe();
    } else {
      // Offline/Local development demo session
      setUser({
        id: DEFAULT_DEMO_PROFILE.id,
        email: DEFAULT_DEMO_PROFILE.email
      });
      setLoading(false);
    }
  }, []);

  const signIn = async (email: string, password?: string) => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: password || 'summitra123'
      });
      if (error) return { error: error.message };
      return { error: null };
    } else {
      // Local demo sign in
      setUser({ id: 'user_' + Date.now(), email });
      setProfile(prev => ({
        ...(prev || DEFAULT_DEMO_PROFILE),
        email
      }));
      return { error: null };
    }
  };

  const signUp = async (email: string, password?: string, fullName?: string) => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signUp({
        email,
        password: password || 'summitra123',
        options: { data: { full_name: fullName } }
      });
      if (error) return { error: error.message };
      return { error: null };
    } else {
      setUser({ id: 'user_' + Date.now(), email });
      setProfile({
        ...DEFAULT_DEMO_PROFILE,
        email,
        fullName: fullName || 'New Summit Explorer'
      });
      return { error: null };
    }
  };

  const signOut = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    setProfile(prev => {
      if (!prev) return DEFAULT_DEMO_PROFILE;
      const merged = { ...prev, ...updated };
      localStorage.setItem('summitra_user_profile', JSON.stringify(merged));
      return merged;
    });
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signUp, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
