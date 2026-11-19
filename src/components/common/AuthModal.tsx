import React, { useState } from 'react';
import { 
  X, 
  LogIn, 
  UserPlus, 
  ShieldCheck, 
  Mail, 
  Lock, 
  User, 
  AlertCircle, 
  CheckCircle2,
  Database,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { isSupabaseConfigured } from '../../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { user, profile, signIn, signUp, signOut } = useAuth();
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const isConfigured = isSupabaseConfigured();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const res = await signIn(email, password);
    setLoading(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else {
      setSuccessMsg('Login berhasil! Selamat datang kembali di SUMMITRA.');
      setTimeout(() => {
        onClose();
      }, 1200);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const res = await signUp(email, password, fullName);
    setLoading(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else {
      setSuccessMsg('Pendaftaran berhasil! Akun pendaki Anda telah aktif.');
      setTimeout(() => {
        onClose();
      }, 1200);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white dark:bg-summitDark-card border border-sage-200 dark:border-summitDark-border rounded-3xl p-6 sm:p-8 shadow-2xl z-10 animate-scaleUp">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-summitDark/40 dark:text-cream/40 hover:text-summitDark dark:hover:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Database Status Indicator */}
        <div className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold bg-cream dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream">
          <Database className="w-3 h-3 text-emerald-500" />
          <span>
            {isConfigured ? 'Supabase Cloud Connected' : 'Supabase Auth Ready (Offline Session)'}
          </span>
        </div>

        {user ? (
          /* User Already Logged In View */
          <div className="text-center space-y-4 py-4">
            <img
              src={profile?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
              alt="Avatar"
              className="w-20 h-20 rounded-2xl mx-auto object-cover border-2 border-sage"
            />
            <div>
              <h3 className="font-display text-xl font-black text-forest dark:text-cream">
                {profile?.fullName}
              </h3>
              <p className="text-xs text-sage font-mono">{user.email || profile?.email}</p>
            </div>
            <p className="text-xs text-summitDark/70 dark:text-cream/70">
              Anda sedang aktif masuk sebagai pendaki terverifikasi SUMMITRA.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-xs font-bold text-summitDark dark:text-cream"
              >
                Tutup
              </button>
              <button
                onClick={handleSignOut}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-sm"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar (Sign Out)</span>
              </button>
            </div>
          </div>
        ) : (
          /* Sign In & Sign Up Tabs */
          <div className="space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-sage uppercase tracking-widest block">
                SUMMITRA AUTHENTICATION
              </span>
              <h3 className="font-display text-2xl font-black uppercase text-forest dark:text-cream">
                {tab === 'signin' ? 'Masuk ke Akun' : 'Daftar Pendaki Baru'}
              </h3>
            </div>

            {/* Tab Switcher */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-cream/60 dark:bg-summitDark-light text-xs font-bold">
              <button
                type="button"
                onClick={() => { setTab('signin'); setErrorMsg(null); setSuccessMsg(null); }}
                className={`py-2 rounded-lg transition-all ${
                  tab === 'signin' 
                    ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm' 
                    : 'text-summitDark/60 dark:text-cream/60'
                }`}
              >
                Masuk (Sign In)
              </button>
              <button
                type="button"
                onClick={() => { setTab('signup'); setErrorMsg(null); setSuccessMsg(null); }}
                className={`py-2 rounded-lg transition-all ${
                  tab === 'signup' 
                    ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm' 
                    : 'text-summitDark/60 dark:text-cream/60'
                }`}
              >
                Daftar Akun Baru
              </button>
            </div>

            {/* Alerts */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={tab === 'signin' ? handleSignIn : handleSignUp} className="space-y-4 text-xs">
              {tab === 'signup' && (
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Nama Lengkap
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Arya Bramantyo"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Alamat Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="pendaki@summitra.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Kata Sandi (Password)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="Minimal 6 karakter"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-forest-600 transition-colors shadow-md disabled:opacity-50"
              >
                {tab === 'signin' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>{loading ? 'Memproses...' : tab === 'signin' ? 'Masuk Sekarang' : 'Daftar Akun'}</span>
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
