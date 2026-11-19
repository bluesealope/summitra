import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Mountain, 
  Calendar, 
  MapPin, 
  Award, 
  Trash2, 
  CheckCircle2, 
  Sparkles, 
  Camera, 
  ShieldCheck,
  Share2
} from 'lucide-react';
import { usePlanner } from '../../context/PlannerContext';
import { useAuth } from '../../context/AuthContext';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';

export const MountainPassport: React.FC = () => {
  const { profile } = useAuth();
  const { passportStamps, addPassportStamp, deletePassportStamp } = usePlanner();

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMountainId, setSelectedMountainId] = useState(INDONESIA_MOUNTAINS[0].id);
  const [hikeDate, setHikeDate] = useState(new Date().toISOString().split('T')[0]);
  const [routeTaken, setRouteTaken] = useState('');
  const [summitTime, setSummitTime] = useState('05:30 WIB');
  const [photoUrl, setPhotoUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [rating, setRating] = useState(5);

  const totalElevation = passportStamps.reduce((acc, s) => acc + s.heightMdpl, 0);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mountain = INDONESIA_MOUNTAINS.find(m => m.id === selectedMountainId);
    if (!mountain) return;

    addPassportStamp({
      mountainId: mountain.id,
      mountainName: mountain.name,
      heightMdpl: mountain.heightMdpl,
      hikeDate,
      routeTaken: routeTaken || mountain.routes[0]?.name || 'Jalur Utama',
      summitTime,
      photoUrl: photoUrl || mountain.thumbnail,
      notes: notes || `Mencapai puncak ${mountain.name} dengan sukses. RISE ABOVE LIMITS.`,
      rating,
      status: 'Verified'
    });

    setShowAddModal(false);
    // Reset form
    setNotes('');
    setPhotoUrl('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Passport Book Header */}
      <div className="rounded-3xl bg-forest-900 dark:bg-summitDark-card border-2 border-sage-500/30 p-8 sm:p-12 text-cream shadow-2xl relative overflow-hidden">
        {/* Subtle Passport Emboss Texture Background */}
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-10">
          <BookOpen className="w-96 h-96 text-sage" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sage/20 border border-sage/40 text-sage-300 text-xs font-bold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Official Digital Mountaineer Passport</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Mountain Passport
            </h1>
            <p className="text-xs sm:text-sm text-cream/80 max-w-xl leading-relaxed">
              Dokumen paspor digital resmi pendaki untuk merekam stempel setiap puncak gunung nusantara yang telah berhasil Anda daki.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-sage-300">
              <span>PASSPORT NO: <strong className="text-white">SMTR-2026-ID</strong></span>
              <span>•</span>
              <span>PEMEGANG: <strong className="text-white">{profile?.fullName}</strong></span>
              <span>•</span>
              <span>KEWARGANEGARAAN: <strong className="text-white">INDONESIA</strong></span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-sage-500 hover:bg-sage-400 text-summitDark font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Stempel Baru</span>
            </button>
          </div>
        </div>

        {/* Passport Stats Bar */}
        <div className="mt-10 pt-6 border-t border-sage/20 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <span className="text-[10px] text-sage-300 uppercase tracking-wider block">Total Stempel</span>
            <span className="font-display text-2xl font-black text-white">{passportStamps.length} Puncak</span>
          </div>
          <div>
            <span className="text-[10px] text-sage-300 uppercase tracking-wider block">Total Ketinggian</span>
            <span className="font-display text-2xl font-black text-white">{totalElevation.toLocaleString('id-ID')} MDPL</span>
          </div>
          <div>
            <span className="text-[10px] text-sage-300 uppercase tracking-wider block">Status Paspor</span>
            <span className="font-display text-2xl font-black text-emerald-400">Aktif & Sah</span>
          </div>
          <div>
            <span className="text-[10px] text-sage-300 uppercase tracking-wider block">Peringkat Pendaki</span>
            <span className="font-display text-2xl font-black text-amber-300">Expedition Pro</span>
          </div>
        </div>
      </div>

      {/* Passport Stamps Grid (Digital Stamps & Seals) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream">
            Koleksi Stempel Puncak ({passportStamps.length})
          </h2>
          <span className="text-xs text-sage font-mono">Tersimpan di Cloud & Local Cache</span>
        </div>

        {passportStamps.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200 dark:border-summitDark-border space-y-4">
            <Mountain className="w-16 h-16 text-sage mx-auto opacity-50" />
            <h3 className="font-display text-lg font-bold text-forest dark:text-cream">
              Belum Ada Stempel Paspor
            </h3>
            <p className="text-xs text-summitDark/70 dark:text-cream/70 max-w-md mx-auto">
              Mulai catat gunung pertama yang pernah Anda daki dan kumpulkan stempel verifikasi digital.
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-5 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase"
            >
              Tambah Stempel Sekarang
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {passportStamps.map((stamp) => (
              <div
                key={stamp.id}
                className="relative rounded-3xl overflow-hidden bg-cream-50 dark:bg-summitDark-card border-2 border-sage-300 dark:border-summitDark-border p-6 shadow-soft flex flex-col justify-between group"
              >
                {/* Official Stamp Ink Ring (SVG Seal in Background Corner) */}
                <div className="absolute -right-4 -bottom-4 w-32 h-32 rounded-full border-4 border-dashed border-forest/15 dark:border-sage/15 flex items-center justify-center pointer-events-none rotate-12">
                  <span className="text-[9px] font-black uppercase text-forest/20 dark:text-sage/20 tracking-widest text-center">
                    VERIFIED<br />SUMMITRA
                  </span>
                </div>

                <div className="space-y-4 relative z-10">
                  {/* Top Row: Mountain Name + Delete Option */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-forest dark:bg-forest-700 text-cream flex items-center justify-center shadow-md">
                        <Mountain className="w-6 h-6 text-sage-300" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-black text-forest dark:text-cream">
                          {stamp.mountainName}
                        </h3>
                        <p className="text-xs font-bold text-sage-600 dark:text-sage-400">
                          {stamp.heightMdpl.toLocaleString('id-ID')} MDPL
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => deletePassportStamp(stamp.id)}
                      title="Hapus Stempel"
                      className="p-1.5 rounded-lg text-summitDark/30 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Stamp Photo Preview */}
                  {stamp.photoUrl && (
                    <div className="relative h-48 rounded-2xl overflow-hidden border border-sage-200 dark:border-summitDark-border">
                      <img 
                        src={stamp.photoUrl} 
                        alt={stamp.mountainName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-2 left-2 bg-summitDark/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] text-cream font-mono">
                        {stamp.hikeDate} • {stamp.summitTime || 'Pagi'}
                      </div>
                    </div>
                  )}

                  {/* Hike Details */}
                  <div className="space-y-1.5 text-xs text-summitDark/80 dark:text-cream/80">
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-sage" />
                      <span className="font-medium">Jalur: {stamp.routeTaken}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-sage" />
                      <span className="font-medium">Tanggal Pendakian: {stamp.hikeDate}</span>
                    </p>
                    {stamp.notes && (
                      <p className="italic text-summitDark/70 dark:text-cream/70 pt-2 border-t border-sage-200/50 dark:border-summitDark-border">
                        "{stamp.notes}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Bottom Verification Footer */}
                <div className="mt-5 pt-3 border-t border-sage-200/60 dark:border-summitDark-border flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verified Stamp</span>
                  </div>
                  <div className="text-amber-500 font-bold tracking-widest text-xs">
                    {'★'.repeat(stamp.rating)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Tambah Stempel */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-white dark:bg-summitDark-card rounded-3xl border border-sage-200 dark:border-summitDark-border p-6 sm:p-8 space-y-5 shadow-2xl my-8">
            <div className="space-y-1">
              <span className="text-xs font-bold text-sage uppercase tracking-wider">Buku Paspor Pendaki</span>
              <h3 className="font-display text-2xl font-black uppercase text-forest dark:text-cream">
                Tambah Catatan Puncak
              </h3>
              <p className="text-xs text-summitDark/70 dark:text-cream/70">
                Masukkan detail ekspedisi yang telah Anda selesaikan.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Pilih Gunung
                </label>
                <select
                  value={selectedMountainId}
                  onChange={(e) => setSelectedMountainId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                >
                  {INDONESIA_MOUNTAINS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.heightMdpl} MDPL - {m.province})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Tanggal Summit
                  </label>
                  <input
                    type="date"
                    required
                    value={hikeDate}
                    onChange={(e) => setHikeDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Jam Tiba Puncak
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 05:45 WIB"
                    value={summitTime}
                    onChange={(e) => setSummitTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Jalur / Basecamp yang Dilalui
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Jalur Selo / Jalur Bambangan"
                  value={routeTaken}
                  onChange={(e) => setRouteTaken(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Foto Dokumentasi Puncak (URL)
                </label>
                <input
                  type="url"
                  placeholder="https://... (opsional, jika kosong menggunakan foto gunung)"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Catatan Pengalaman / Kisah Pendakian
                </label>
                <textarea
                  rows={3}
                  placeholder="Ceritakan cuaca, momen berkesan, atau pemandangan di puncak..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Rating Pengalaman: {rating} / 5 Bintang
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full accent-forest dark:accent-sage cursor-pointer"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-sage-100 dark:border-summitDark-border">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider shadow-md"
                >
                  Cap Stempel Paspor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
