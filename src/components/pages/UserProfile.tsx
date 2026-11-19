import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Heart, 
  PhoneCall, 
  Mountain, 
  Save, 
  CheckCircle2, 
  Camera, 
  ShieldCheck,
  Award
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePlanner } from '../../context/PlannerContext';

export const UserProfile: React.FC = () => {
  const { profile, updateProfile } = useAuth();
  const { passportStamps } = usePlanner();

  const [fullName, setFullName] = useState(profile?.fullName || '');
  const [username, setUsername] = useState(profile?.username || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [homeBase, setHomeBase] = useState(profile?.homeBase || '');
  const [bloodType, setBloodType] = useState(profile?.bloodType || 'O+');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarUrl || '');
  const [emergencyName, setEmergencyName] = useState(profile?.emergencyContact.name || '');
  const [emergencyPhone, setEmergencyPhone] = useState(profile?.emergencyContact.phone || '');
  const [emergencyRelation, setEmergencyRelation] = useState(profile?.emergencyContact.relation || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const totalElevation = passportStamps.reduce((acc, s) => acc + s.heightMdpl, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName,
      username,
      bio,
      homeBase,
      bloodType,
      avatarUrl,
      emergencyContact: {
        name: emergencyName,
        phone: emergencyPhone,
        relation: emergencyRelation
      }
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="space-y-2">
        <span className="text-xs font-black tracking-widest text-sage uppercase">
          Identitas & Informasi Medis Pendaki
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase">
          Profil Pendaki SUMMITRA
        </h1>
        <p className="text-xs text-summitDark/70 dark:text-cream/70">
          Data profil dan kontak darurat krusial untuk manifest pendaftaran Simaksi dan identifikasi medis lapangan.
        </p>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-700 dark:text-emerald-400 text-xs font-bold animate-fadeIn">
          <CheckCircle2 className="w-5 h-5" />
          <span>Profil pendaki Anda berhasil diperbarui dan tersimpan!</span>
        </div>
      )}

      {/* Main Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (1 Col): Avatar & Stats Card */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft text-center space-y-4">
            <div className="relative w-28 h-28 mx-auto">
              <img
                src={avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"}
                alt="Avatar"
                className="w-full h-full rounded-3xl object-cover border-4 border-sage shadow-md"
              />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-forest dark:text-cream">{fullName || 'Explorer'}</h2>
              <p className="text-xs text-sage font-mono">@{username || 'summitra'}</p>
            </div>
            <p className="text-xs text-summitDark/70 dark:text-cream/70 leading-relaxed italic">
              "{bio}"
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-forest dark:bg-summitDark-card border border-forest-600 dark:border-summitDark-border text-cream space-y-4 shadow-xl">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-sage-300">
              Statistik Lapangan
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b border-forest-700 pb-2">
                <span className="text-cream/70">Puncak Ditaklukkan</span>
                <span className="font-bold text-white">{passportStamps.length} Gunung</span>
              </div>
              <div className="flex justify-between border-b border-forest-700 pb-2">
                <span className="text-cream/70">Total Elevasi</span>
                <span className="font-bold text-white">{totalElevation.toLocaleString('id-ID')} MDPL</span>
              </div>
              <div className="flex justify-between border-b border-forest-700 pb-2">
                <span className="text-cream/70">Golongan Darah</span>
                <span className="font-bold text-rose-300 font-mono">{bloodType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cream/70">Home Base</span>
                <span className="font-bold text-white">{homeBase || 'Indonesia'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (2 Cols): Edit Form */}
        <div className="lg:col-span-2 p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-6">
          <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream">
            Edit Data Profil & Kontak Darurat
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Nama Lengkap (Sesuai KTP / Paspor)
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
                />
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-summitDark dark:text-cream mb-1">
                Bio / Semboyan Pendakian
              </label>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Kota Domisili (Home Base)
                </label>
                <input
                  type="text"
                  value={homeBase}
                  onChange={(e) => setHomeBase(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
                />
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Golongan Darah (Penting untuk Medis)
                </label>
                <select
                  value={bloodType}
                  onChange={(e) => setBloodType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                >
                  <option value="O+">O+ (Positif)</option>
                  <option value="O-">O- (Negatif)</option>
                  <option value="A+">A+ (Positif)</option>
                  <option value="A-">A- (Negatif)</option>
                  <option value="B+">B+ (Positif)</option>
                  <option value="B-">B- (Negatif)</option>
                  <option value="AB+">AB+ (Positif)</option>
                  <option value="AB-">AB- (Negatif)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-summitDark dark:text-cream mb-1">
                Foto Avatar URL
              </label>
              <input
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
              />
            </div>

            {/* Emergency Contact Sub-section */}
            <div className="pt-4 border-t border-sage-100 dark:border-summitDark-border space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Kontak Darurat Keluarga / Tim (Emergency ICE Contact)</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Nama Kontak
                  </label>
                  <input
                    type="text"
                    required
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Nomor Telepon Darurat
                  </label>
                  <input
                    type="tel"
                    required
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Hubungan
                  </label>
                  <input
                    type="text"
                    value={emergencyRelation}
                    onChange={(e) => setEmergencyRelation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider flex items-center gap-2 shadow-md hover:bg-forest-600 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Perubahan Profil</span>
              </button>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
};
