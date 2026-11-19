import React, { useState } from 'react';
import { 
  Camera, 
  Plus, 
  Mountain, 
  Calendar, 
  MapPin, 
  X,
  Sparkles,
  Heart
} from 'lucide-react';
import { usePlanner } from '../../context/PlannerContext';

interface MomentPhoto {
  id: string;
  title: string;
  mountain: string;
  elevation: number;
  date: string;
  imageUrl: string;
  photographer: string;
}

const DEFAULT_MOMENTS: MomentPhoto[] = [
  {
    id: 'mom-1',
    title: 'Merah Putih Berkibar di Puncak Rinjani',
    mountain: 'Gunung Rinjani',
    elevation: 3726,
    date: '17 Agustus 2026',
    imageUrl: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=80',
    photographer: 'Arya Bramantyo'
  },
  {
    id: 'mom-2',
    title: 'Danau Ranu Kumbolo Berselimut Kabut Pagi',
    mountain: 'Gunung Semeru',
    elevation: 2400,
    date: '10 Juli 2026',
    imageUrl: 'https://images.unsplash.com/photo-1579618218290-24a26f63a708?auto=format&fit=crop&w=1000&q=80',
    photographer: 'Reza Mahameru'
  },
  {
    id: 'mom-3',
    title: 'Golden Sunrise Menghadap Gunung Sindoro',
    mountain: 'Gunung Prau',
    elevation: 2590,
    date: '02 Mei 2026',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    photographer: 'Nadia Puspita'
  },
  {
    id: 'mom-4',
    title: 'Malam Berbintang Milky Way di Alun-Alun Suryakencana',
    mountain: 'Gunung Gede',
    elevation: 2750,
    date: '14 September 2026',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    photographer: 'Dimas Wicaksono'
  },
  {
    id: 'mom-5',
    title: 'Punggung Kawah Berasap Atap Sumatera',
    mountain: 'Gunung Kerinci',
    elevation: 3805,
    date: '05 Oktober 2026',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    photographer: 'Bagus Pratama'
  },
  {
    id: 'mom-6',
    title: 'Tenda Dome di Bawah Savana Merbabu',
    mountain: 'Gunung Merbabu',
    elevation: 3145,
    date: '28 Oktober 2026',
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80',
    photographer: 'Arya Bramantyo'
  }
];

export const SummitMoments: React.FC = () => {
  const [moments, setMoments] = useState<MomentPhoto[]>(() => {
    const saved = localStorage.getItem('summitra_moments');
    return saved ? JSON.parse(saved) : DEFAULT_MOMENTS;
  });

  const [activePhoto, setActivePhoto] = useState<MomentPhoto | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newMountain, setNewMountain] = useState('');
  const [newElevation, setNewElevation] = useState<number>(3000);
  const [newImageUrl, setNewImageUrl] = useState('');

  const handleAddMoment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newImageUrl.trim()) return;

    const newM: MomentPhoto = {
      id: 'mom-' + Date.now(),
      title: newTitle.trim(),
      mountain: newMountain.trim() || 'Gunung Indonesia',
      elevation: newElevation,
      date: 'Baru saja',
      imageUrl: newImageUrl.trim(),
      photographer: 'Arya Bramantyo'
    };

    const updated = [newM, ...moments];
    setMoments(updated);
    localStorage.setItem('summitra_moments', JSON.stringify(updated));

    setNewTitle('');
    setNewImageUrl('');
    setShowAddModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <span className="text-xs font-black tracking-widest text-sage uppercase">
            Galeri Dokumentasi Puncak & Petualangan
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase">
            Summit Moments
          </h1>
          <p className="text-xs text-summitDark/70 dark:text-cream/70 max-w-xl">
            Abadikan momen emas fajar di batas awan, gemerlap galaksi di atas tenda, dan kebersamaan di jalur terjal nusantara.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-3 rounded-2xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md hover:bg-forest-600 transition-colors self-start sm:self-auto"
        >
          <Camera className="w-4 h-4" />
          <span>Upload Foto Momen</span>
        </button>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {moments.map((item) => (
          <div
            key={item.id}
            onClick={() => setActivePhoto(item)}
            className="group cursor-pointer rounded-3xl overflow-hidden relative h-80 bg-slate-900 border border-sage-200/50 dark:border-summitDark-border shadow-soft hover:shadow-xl transition-all duration-300"
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-summitDark via-summitDark/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

            {/* Badges on Top */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-forest/80 backdrop-blur-md text-cream text-[10px] font-bold uppercase">
                {item.mountain}
              </span>
              <span className="text-[10px] font-mono text-sage-200 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded">
                {item.elevation} MDPL
              </span>
            </div>

            {/* Title & Metadata at Bottom */}
            <div className="absolute bottom-4 left-4 right-4 space-y-1">
              <h3 className="font-display text-base font-bold text-white group-hover:text-sage-300 transition-colors line-clamp-1">
                {item.title}
              </h3>
              <p className="text-[11px] text-cream/70 flex items-center justify-between">
                <span>Foto: {item.photographer}</span>
                <span>{item.date}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="relative max-w-4xl w-full bg-summitDark rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[70vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="p-6 bg-summitDark-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-cream">
              <div>
                <h3 className="font-display text-xl font-bold text-white">{activePhoto.title}</h3>
                <p className="text-xs text-sage-300 mt-0.5">
                  {activePhoto.mountain} ({activePhoto.elevation} MDPL) • Diunggah oleh {activePhoto.photographer}
                </p>
              </div>
              <span className="text-xs text-cream/60 font-mono">{activePhoto.date}</span>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white dark:bg-summitDark-card rounded-3xl border border-sage-200 dark:border-summitDark-border p-6 sm:p-8 space-y-5 shadow-2xl">
            <h3 className="font-display text-xl font-black uppercase text-forest dark:text-cream">
              Upload Summit Moment
            </h3>
            <form onSubmit={handleAddMoment} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Judul Foto Momen
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Sunrise Emas Puncak Mahameru"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Nama Gunung
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Gunung Rinjani"
                    value={newMountain}
                    onChange={(e) => setNewMountain(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Ketinggian (MDPL)
                  </label>
                  <input
                    type="number"
                    value={newElevation}
                    onChange={(e) => setNewElevation(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Direct Image URL
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider"
                >
                  Simpan Foto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
