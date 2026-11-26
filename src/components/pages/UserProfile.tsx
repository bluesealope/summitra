import React, { useState, useRef, useEffect } from 'react';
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
  Award,
  Upload,
  Video,
  X,
  Sparkles,
  RefreshCw,
  Image as ImageIcon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePlanner } from '../../context/PlannerContext';

const PRESET_AVATARS = [
  { name: 'Mountaineer Male', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
  { name: 'Alpine Explorer', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
  { name: 'Mountain Climber Female', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' },
  { name: 'Wilderness Hiker', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80' },
  { name: 'Peak Conqueror', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80' }
];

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
  const [statusMessage, setStatusMessage] = useState('Profil pendaki Anda berhasil diperbarui dan tersimpan!');

  // Camera & File Upload states
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);

  const totalElevation = passportStamps.reduce((acc, s) => acc + s.heightMdpl, 0);

  // Crop & optimize image using Canvas to 400x400 square JPEG
  const processAndSetAvatar = (rawImageSrc: string, message: string = 'Foto wajah Anda berhasil diperbarui!') => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const size = 400;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Center crop square
        const minSide = Math.min(img.width, img.height);
        const startX = (img.width - minSide) / 2;
        const startY = (img.height - minSide) / 2;
        ctx.drawImage(img, startX, startY, minSide, minSide, 0, 0, size, size);
        const optimizedDataUrl = canvas.toDataURL('image/jpeg', 0.88);
        setAvatarUrl(optimizedDataUrl);
        updateProfile({ avatarUrl: optimizedDataUrl });
        setStatusMessage(message);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3500);
      }
    };
    img.src = rawImageSrc;
  };

  // Handle local device image upload (phone gallery or PC file)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Mohon pilih file gambar yang valid (JPG, PNG, atau WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        processAndSetAvatar(result, 'Foto wajah berhasil diunggah dari perangkat Anda!');
      }
    };
    reader.readAsDataURL(file);
    // Reset file input so same file can be re-selected if desired
    e.target.value = '';
  };

  // Start live webcam / selfie camera
  const startCamera = async () => {
    setCameraError(null);
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } }
      });
      setMediaStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraError('Tidak dapat mengakses kamera. Pastikan izin kamera aktif pada browser Anda.');
    }
  };

  // Stop live camera stream
  const stopCamera = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop());
      setMediaStream(null);
    }
    setIsCameraOpen(false);
    setCameraError(null);
  };

  // Capture frame from webcam
  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 640;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      stopCamera();
      processAndSetAvatar(dataUrl, 'Foto selfie wajah Anda berhasil dijepret & dipasang!');
    }
  };

  // Clean up camera on unmount
  useEffect(() => {
    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [mediaStream]);

  // Form submit handler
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

    setStatusMessage('Profil pendaki Anda berhasil diperbarui dan tersimpan!');
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Hidden File Input for Device Image Selection */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Header */}
      <div className="space-y-2">
        <span className="text-xs font-black tracking-widest text-sage uppercase">
          Identitas & Informasi Medis Pendaki
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase tracking-tight">
          Profil Pendaki SUMMITRA
        </h1>
        <p className="text-xs sm:text-sm text-summitDark/70 dark:text-cream/70 max-w-2xl">
          Ganti foto profil dengan wajah Anda sendiri, atur identitas pendaki, dan isi kontak darurat untuk verifikasi Simaksi dan keselamatan ekspedisi.
        </p>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-700 dark:text-emerald-400 text-xs font-bold shadow-sm animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Main Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (1 Col): Avatar Card & Quick Photo Actions */}
        <div className="space-y-6">
          
          {/* Avatar Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft text-center space-y-5">
            
            {/* Avatar Preview with Camera Hover Badge */}
            <div className="relative w-32 h-32 mx-auto group">
              <img
                src={avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"}
                alt="Avatar"
                className="w-full h-full rounded-3xl object-cover border-4 border-sage shadow-md transition-transform group-hover:scale-[1.02]"
              />
              
              {/* Clickable Overlay to Change Photo */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Klik untuk memilih foto wajah dari perangkat"
                className="absolute inset-0 bg-black/50 rounded-3xl opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity gap-1 cursor-pointer"
              >
                <Camera className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Ubah Foto</span>
              </button>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-forest dark:text-cream">
                {fullName || 'Explorer'}
              </h2>
              <p className="text-xs text-sage font-mono">@{username || 'summitra'}</p>
            </div>

            {/* Photo Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-sage-100 dark:border-summitDark-border">
              <span className="text-[10px] font-bold text-summitDark/50 dark:text-cream/50 uppercase tracking-wider block">
                Ganti dengan Wajah Sendiri:
              </span>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark hover:bg-forest-800 dark:hover:bg-sage-400 font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-sm"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Pilih Foto</span>
                </button>

                <button
                  type="button"
                  onClick={startCamera}
                  className="px-3 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border hover:bg-forest/5 dark:hover:bg-summitDark-light text-forest dark:text-cream font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                >
                  <Video className="w-3.5 h-3.5 text-amber-500" />
                  <span>Ambil Selfie</span>
                </button>
              </div>
              
              <p className="text-[10px] text-summitDark/50 dark:text-cream/50 leading-relaxed">
                Mendukung galeri HP, kamera laptop, dan file JPG/PNG/WebP.
              </p>
            </div>

            <p className="text-xs text-summitDark/70 dark:text-cream/70 leading-relaxed italic pt-2">
              "{bio || 'RISE ABOVE LIMITS.'}"
            </p>

            {/* Preset Avatars Carousel/Selector */}
            <div className="pt-3 border-t border-sage-100 dark:border-summitDark-border text-left">
              <span className="text-[10px] font-bold text-summitDark/50 dark:text-cream/50 uppercase tracking-wider block mb-2">
                Atau Pilih Avatar Pendaki:
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {PRESET_AVATARS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setAvatarUrl(preset.url);
                      updateProfile({ avatarUrl: preset.url });
                      setStatusMessage(`Avatar ${preset.name} dipilih!`);
                      setSaveSuccess(true);
                      setTimeout(() => setSaveSuccess(false), 2000);
                    }}
                    className={`relative w-10 h-10 rounded-xl overflow-hidden shrink-0 border-2 transition-transform hover:scale-105 ${
                      avatarUrl === preset.url ? 'border-forest dark:border-sage shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                    title={preset.name}
                  >
                    <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Field Stats Card */}
          <div className="p-6 rounded-3xl bg-forest dark:bg-summitDark-card border border-forest-600 dark:border-summitDark-border text-cream space-y-4 shadow-xl">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-sage-300">
              Statistik Lapangan
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b border-forest-700/60 pb-2">
                <span className="text-cream/70">Puncak Ditaklukkan</span>
                <span className="font-bold text-white">{passportStamps.length} Gunung</span>
              </div>
              <div className="flex justify-between border-b border-forest-700/60 pb-2">
                <span className="text-cream/70">Total Elevasi</span>
                <span className="font-bold text-white">{totalElevation.toLocaleString('id-ID')} MDPL</span>
              </div>
              <div className="flex justify-between border-b border-forest-700/60 pb-2">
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
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream">
              Edit Data Profil & Kontak Darurat
            </h2>
            <span className="text-[10px] font-bold text-sage uppercase tracking-wider">
              Tersimpan di Perangkat
            </span>
          </div>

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

            {/* Direct Avatar Image URL (Optional) */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block font-bold text-summitDark dark:text-cream">
                  Foto Profil URL (Opsional / Manual)
                </label>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sage text-[11px] font-bold hover:underline flex items-center gap-1"
                >
                  <Upload className="w-3 h-3" />
                  <span>Unggah File dari Komputer/HP</span>
                </button>
              </div>
              <input
                type="text"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://... atau gunakan tombol 'Pilih Foto' di sebelah kiri"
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
                className="px-6 py-3 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider flex items-center gap-2 shadow-md hover:bg-forest-800 dark:hover:bg-sage-400 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Perubahan Profil</span>
              </button>
            </div>
          </form>
        </div>

      </div>

      {/* Live Camera Modal (Selfie Mode) */}
      {isCameraOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-amber-500" />
                <h3 className="font-display font-bold text-base uppercase text-forest dark:text-cream">
                  Ambil Foto Wajah (Selfie)
                </h3>
              </div>
              <button
                type="button"
                onClick={stopCamera}
                className="p-1.5 rounded-xl hover:bg-forest/10 dark:hover:bg-summitDark-light text-summitDark/70 dark:text-cream/70"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cameraError ? (
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs">
                {cameraError}
              </div>
            ) : (
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-black border-2 border-sage">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover -scale-x-100"
                />
                {/* Guide Oval Face Overlay */}
                <div className="absolute inset-0 border-4 border-dashed border-white/40 rounded-full m-8 pointer-events-none" />
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={stopCamera}
                className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs uppercase"
              >
                Batal
              </button>

              {!cameraError && (
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase flex items-center justify-center gap-2 shadow-md hover:bg-forest-800 dark:hover:bg-sage-400"
                >
                  <Camera className="w-4 h-4" />
                  <span>Jepret Foto Wajah</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
