import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Heart, 
  MessageSquare, 
  Share2, 
  Plus, 
  Send, 
  Mountain as MountainIcon, 
  Sparkles, 
  Award,
  Image as ImageIcon,
  Star,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Droplets,
  Lightbulb,
  Search,
  Filter,
  X,
  Compass,
  Flame
} from 'lucide-react';
import { usePlanner } from '../../context/PlannerContext';
import { useAuth } from '../../context/AuthContext';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';
import { CommunityPost } from '../../types';

export const Community: React.FC = () => {
  const { profile } = useAuth();
  const { communityPosts, addCommunityPost, likeCommunityPost, addCommentToPost } = usePlanner();

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMountainFilter, setSelectedMountainFilter] = useState<string>('Semua');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<'all' | 'summit' | 'tips'>('all');

  // Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newMountainId, setNewMountainId] = useState(INDONESIA_MOUNTAINS[0].id);
  const [newRouteTaken, setNewRouteTaken] = useState(INDONESIA_MOUNTAINS[0].routes[0]?.name || '');
  const [newHikeDate, setNewHikeDate] = useState('Agustus 2026');
  const [newDuration, setNewDuration] = useState('2 Hari 1 Malam');
  const [newIsSummitSuccess, setNewIsSummitSuccess] = useState(true);
  const [newRating, setNewRating] = useState(5);
  const [newDifficultyFelt, setNewDifficultyFelt] = useState<'Mudah' | 'Sedang' | 'Menantang' | 'Ekstrem'>('Sedang');
  const [newWaterSource, setNewWaterSource] = useState('');
  const [newTips, setNewTips] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  // Comment input state per post
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});

  // When mountain changes in modal, update default route
  const handleMountainChange = (mId: string) => {
    setNewMountainId(mId);
    const found = INDONESIA_MOUNTAINS.find(m => m.id === mId);
    if (found && found.routes.length > 0) {
      setNewRouteTaken(found.routes[0].name);
    } else {
      setNewRouteTaken('');
    }
  };

  const selectedMountainData = useMemo(() => {
    return INDONESIA_MOUNTAINS.find(m => m.id === newMountainId);
  }, [newMountainId]);

  // Handle Form Submit
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const mountainObj = INDONESIA_MOUNTAINS.find(m => m.id === newMountainId);

    addCommunityPost({
      userId: profile?.id || 'user-me',
      userName: profile?.fullName || 'Arya Bramantyo',
      userBadge: profile?.stats?.totalSummits ? `${profile.stats.totalSummits} Puncak Terjamah` : 'Summit Explorer',
      userAvatar: profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      mountainId: newMountainId,
      mountainTagged: mountainObj?.name || 'Gunung Indonesia',
      routeTaken: newRouteTaken.trim() || undefined,
      hikeDate: newHikeDate.trim() || undefined,
      duration: newDuration,
      rating: newRating,
      difficultyFelt: newDifficultyFelt,
      isSummitSuccess: newIsSummitSuccess,
      waterSourceCondition: newWaterSource.trim() || undefined,
      tips: newTips.trim() || undefined,
      title: newTitle.trim(),
      content: newContent.trim(),
      imageUrl: newImageUrl.trim() || undefined
    });

    // Reset Form
    setNewTitle('');
    setNewContent('');
    setNewWaterSource('');
    setNewTips('');
    setNewImageUrl('');
    setShowCreateModal(false);
  };

  const handleSendComment = (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    addCommentToPost(postId, text);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  // Filter Posts
  const filteredPosts = useMemo(() => {
    return communityPosts.filter(post => {
      // Mountain filter
      if (selectedMountainFilter !== 'Semua') {
        const matchesName = post.mountainTagged?.toLowerCase().includes(selectedMountainFilter.toLowerCase());
        const matchesId = post.mountainId === selectedMountainFilter;
        if (!matchesName && !matchesId) return false;
      }

      // Category filter
      if (selectedCategoryFilter === 'summit' && !post.isSummitSuccess) {
        return false;
      }
      if (selectedCategoryFilter === 'tips' && !post.tips) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inTitle = post.title.toLowerCase().includes(q);
        const inContent = post.content.toLowerCase().includes(q);
        const inMountain = post.mountainTagged?.toLowerCase().includes(q) || false;
        const inAuthor = post.userName.toLowerCase().includes(q);
        const inRoute = post.routeTaken?.toLowerCase().includes(q) || false;
        if (!inTitle && !inContent && !inMountain && !inAuthor && !inRoute) {
          return false;
        }
      }

      return true;
    });
  }, [communityPosts, selectedMountainFilter, selectedCategoryFilter, searchQuery]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-forest to-forest-600 dark:from-summitDark dark:to-summitDark-light p-6 sm:p-10 border border-sage/30 shadow-xl text-cream">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/20 border border-sage/40 text-[11px] font-bold text-sage-200 uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-sage" />
            <span>Catatan Lapangan & Ekspedisi</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Cerita & Pengalaman Pendaki
          </h1>
          <p className="text-xs sm:text-sm text-cream/80 leading-relaxed max-w-2xl">
            Ruang berbagi kisah nyata para pendaki se-Indonesia: suka-duka di jalur, perjuangan menembus batas menuju puncak, kondisi mata air terkini, hingga tips keselamatan berharga dari lapangan.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-5 py-3 rounded-2xl bg-cream text-forest font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:bg-white transition-all transform hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4 text-forest" />
              <span>Tulis Cerita Pendakianmu</span>
            </button>
            <div className="text-xs text-cream/70 flex items-center gap-2">
              <span className="font-bold text-white">{communityPosts.length}</span> cerita telah dibagikan
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-sage" />
          <input
            type="text"
            placeholder="Cari cerita, jalur, nama gunung..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-xs text-forest dark:text-cream placeholder-summitDark/40 dark:placeholder-cream/40 focus:outline-none focus:ring-2 focus:ring-sage"
          />
        </div>

        {/* Filters Group */}
        <div className="w-full md:w-auto flex flex-wrap items-center gap-2.5">
          {/* Mountain Select */}
          <div className="flex items-center gap-1.5 text-xs">
            <MountainIcon className="w-4 h-4 text-sage shrink-0" />
            <select
              value={selectedMountainFilter}
              onChange={(e) => setSelectedMountainFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-xs font-bold text-forest dark:text-cream focus:ring-2 focus:ring-sage"
            >
              <option value="Semua">Semua Gunung ({communityPosts.length})</option>
              {INDONESIA_MOUNTAINS.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category Tabs */}
          <div className="inline-flex rounded-xl bg-cream/60 dark:bg-summitDark-light p-1 border border-sage-200 dark:border-summitDark-border text-xs">
            <button
              onClick={() => setSelectedCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                selectedCategoryFilter === 'all'
                  ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
                  : 'text-summitDark/70 dark:text-cream/70 hover:text-forest'
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setSelectedCategoryFilter('summit')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-colors ${
                selectedCategoryFilter === 'summit'
                  ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
                  : 'text-summitDark/70 dark:text-cream/70 hover:text-forest'
              }`}
            >
              <span>🚩</span> Berhasil Summit
            </button>
            <button
              onClick={() => setSelectedCategoryFilter('tips')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-colors ${
                selectedCategoryFilter === 'tips'
                  ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
                  : 'text-summitDark/70 dark:text-cream/70 hover:text-forest'
              }`}
            >
              <span>💡</span> Dengan Tips
            </button>
          </div>
        </div>

      </div>

      {/* Stories Stream */}
      {filteredPosts.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-summitDark-card border border-dashed border-sage-300 dark:border-summitDark-border space-y-4">
          <MountainIcon className="w-12 h-12 text-sage mx-auto opacity-50" />
          <h3 className="font-display font-bold text-lg text-forest dark:text-cream">
            Belum ada cerita yang cocok dengan saringan ini
          </h3>
          <p className="text-xs text-summitDark/60 dark:text-cream/60 max-w-md mx-auto">
            Jadilah orang pertama yang menceritakan pengalaman pendakian di gunung ini atau ubah kata kunci pencarian.
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-5 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase"
          >
            + Tulis Cerita Sekarang
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-5 transition-all hover:border-sage/60"
            >
              {/* Header: Author + Badges */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <img 
                    src={post.userAvatar} 
                    alt={post.userName}
                    className="w-11 h-11 rounded-2xl object-cover border border-sage/40 shadow-sm"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-bold text-sm text-forest dark:text-cream">
                        {post.userName}
                      </h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sage/20 text-forest dark:text-sage-300">
                        {post.userBadge}
                      </span>
                    </div>
                    <p className="text-[11px] text-summitDark/50 dark:text-cream/50 mt-0.5">
                      {post.createdAt}
                    </p>
                  </div>
                </div>

                {/* Summit & Rating Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  {post.isSummitSuccess && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Berhasil Summit</span>
                    </span>
                  )}
                  {post.rating && (
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-[11px] font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{post.rating}.0 / 5.0</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Expedition Info Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                {post.mountainTagged && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-forest/10 dark:bg-forest-600/30 text-forest dark:text-sage-300 font-bold">
                    <MountainIcon className="w-3.5 h-3.5" />
                    <span>{post.mountainTagged}</span>
                  </span>
                )}
                {post.routeTaken && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-cream dark:bg-summitDark-light text-summitDark dark:text-cream border border-sage-200 dark:border-summitDark-border font-medium">
                    <MapPin className="w-3 h-3 text-sage" />
                    <span>{post.routeTaken}</span>
                  </span>
                )}
                {post.hikeDate && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-cream dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 text-[11px]">
                    <Calendar className="w-3 h-3 text-sage" />
                    <span>{post.hikeDate}</span>
                  </span>
                )}
                {post.duration && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-cream dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 text-[11px]">
                    <Clock className="w-3 h-3 text-sage" />
                    <span>{post.duration}</span>
                  </span>
                )}
                {post.difficultyFelt && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-cream dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 text-[11px]">
                    <Flame className="w-3 h-3 text-amber-500" />
                    <span>Medan: {post.difficultyFelt}</span>
                  </span>
                )}
              </div>

              {/* Story Title & Main Content */}
              <div className="space-y-2.5">
                <h2 className="font-display text-lg sm:text-xl font-bold text-forest dark:text-cream">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm text-summitDark/80 dark:text-cream/80 leading-relaxed whitespace-pre-line">
                  {post.content}
                </p>
              </div>

              {/* Callout Boxes: Tips & Water Source */}
              {(post.tips || post.waterSourceCondition) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {post.tips && (
                    <div className="p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-400">
                        <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                        <span>Tips untuk Pendaki Lain:</span>
                      </div>
                      <p className="text-[11px] text-summitDark/80 dark:text-cream/80 leading-relaxed">
                        {post.tips}
                      </p>
                    </div>
                  )}

                  {post.waterSourceCondition && (
                    <div className="p-3.5 rounded-2xl bg-sky-500/10 dark:bg-sky-500/5 border border-sky-500/20 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-sky-700 dark:text-sky-400">
                        <Droplets className="w-3.5 h-3.5 shrink-0" />
                        <span>Kondisi Sumber Air:</span>
                      </div>
                      <p className="text-[11px] text-summitDark/80 dark:text-cream/80 leading-relaxed">
                        {post.waterSourceCondition}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Story Image */}
              {post.imageUrl && (
                <div className="rounded-2xl overflow-hidden max-h-[420px] border border-sage-200 dark:border-summitDark-border shadow-sm">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              {/* Action Buttons: Like, Comment Count */}
              <div className="flex items-center gap-6 pt-3 border-t border-sage-100 dark:border-summitDark-border text-xs">
                <button
                  onClick={() => likeCommunityPost(post.id)}
                  className={`flex items-center gap-1.5 font-bold transition-colors ${
                    post.isLiked ? 'text-rose-600' : 'text-summitDark/60 dark:text-cream/60 hover:text-rose-600'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                  <span>{post.likes} Respek</span>
                </button>

                <div className="flex items-center gap-1.5 text-summitDark/60 dark:text-cream/60 font-medium">
                  <MessageSquare className="w-4 h-4 text-sage" />
                  <span>{post.comments.length} Komentar & Tanya Jawab</span>
                </div>
              </div>

              {/* Comments List */}
              {post.comments.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-sage-100 dark:border-summitDark-border">
                  {post.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="p-3.5 rounded-2xl bg-cream/40 dark:bg-summitDark-light text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-forest dark:text-cream">{comment.userName}</span>
                        <span className="text-[10px] text-summitDark/40 dark:text-cream/40">{comment.createdAt}</span>
                      </div>
                      <p className="text-summitDark/80 dark:text-cream/80 leading-relaxed">
                        {comment.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment Input */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Tulis tanggapan atau tanyakan kondisi jalur kepada pendaki ini..."
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendComment(post.id);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-cream/30 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-xs text-forest dark:text-cream placeholder-summitDark/40 dark:placeholder-cream/40 focus:outline-none focus:ring-1 focus:ring-sage"
                />
                <button
                  onClick={() => handleSendComment(post.id)}
                  className="px-4 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase hover:opacity-90 transition-opacity"
                >
                  Kirim
                </button>
              </div>

            </article>
          ))}
        </div>
      )}

      {/* Modal Tulis Cerita Pendakian */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white dark:bg-summitDark-card rounded-3xl border border-sage-200 dark:border-summitDark-border p-6 sm:p-8 space-y-5 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-sage-200/60 dark:border-summitDark-border">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-forest dark:text-cream">
                  Bagikan Catatan & Cerita Pendakianmu
                </h3>
                <p className="text-xs text-summitDark/60 dark:text-cream/60">
                  Kisah nyata dan tips darimu akan sangat membantu keselamatan serta inspirasi pendaki lainnya.
                </p>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 rounded-xl text-summitDark/60 dark:text-cream/60 hover:bg-cream dark:hover:bg-summitDark-light"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4 text-xs">
              
              {/* Row 1: Gunung & Jalur */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Gunung yang Pernah Didaki <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={newMountainId}
                    onChange={(e) => handleMountainChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                  >
                    {INDONESIA_MOUNTAINS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.heightMdpl} mdpl)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Jalur yang Ditempuh
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Jalur Selo, Jalur Sembalun, dll"
                    value={newRouteTaken}
                    onChange={(e) => setNewRouteTaken(e.target.value)}
                    list="route-suggestions"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                  <datalist id="route-suggestions">
                    {selectedMountainData?.routes.map((r, i) => (
                      <option key={i} value={r.name} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Row 2: Waktu, Durasi, Medan */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Waktu / Bulan Pendakian
                  </label>
                  <input
                    type="text"
                    placeholder="Misal: Agustus 2026"
                    value={newHikeDate}
                    onChange={(e) => setNewHikeDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>

                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Durasi Ekspedisi
                  </label>
                  <select
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                  >
                    <option value="1 Hari (Tektok)">1 Hari (Tektok)</option>
                    <option value="2 Hari 1 Malam">2 Hari 1 Malam</option>
                    <option value="3 Hari 2 Malam">3 Hari 2 Malam</option>
                    <option value="4 Hari 3 Malam">4 Hari 3 Malam</option>
                    <option value="5+ Hari (Ekspedisi Panjang)">5+ Hari (Ekspedisi)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Tingkat Kesulitan Medan
                  </label>
                  <select
                    value={newDifficultyFelt}
                    onChange={(e) => setNewDifficultyFelt(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                  >
                    <option value="Mudah">Mudah (Jalan Landai)</option>
                    <option value="Sedang">Sedang (Tanjakan Berakar)</option>
                    <option value="Menantang">Menantang (Batu & Pasir)</option>
                    <option value="Ekstrem">Ekstrem (Tebing/Tali/Harness)</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Summit Status & Rating */}
              <div className="p-3.5 rounded-2xl bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-forest dark:text-cream">
                  <input
                    type="checkbox"
                    checked={newIsSummitSuccess}
                    onChange={(e) => setNewIsSummitSuccess(e.target.checked)}
                    className="w-4 h-4 text-forest rounded focus:ring-sage"
                  />
                  <span>🚩 Berhasil Sampai Titik Puncak (Summit Success)</span>
                </label>

                <div className="flex items-center gap-2">
                  <span className="font-bold text-summitDark/70 dark:text-cream/70">Rating Pengalaman:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="p-0.5 hover:scale-125 transition-transform"
                      >
                        <Star className={`w-4 h-4 ${star <= newRating ? 'fill-amber-500 text-amber-500' : 'text-summitDark/30'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Judul Cerita */}
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Judul Cerita Pengalaman <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Menembus Badai Menuju Sunrise Puncak Kenteng Songo Merbabu"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                />
              </div>

              {/* Isi Cerita Pengalaman */}
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Cerita Lengkap Pengalaman Pendakian <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ceritakan momen suka-duka, atmosfer malam di camp, rintangan jalur, pemandangan puncak, atau kebersamaan tim ekspedisi..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream leading-relaxed"
                />
              </div>

              {/* Tips & Kondisi Sumber Air */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Tips Penting untuk Pendaki Lain</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Misal: Pos 3 angin sangat kencang, bawa pasak tenda panjang..."
                    value={newTips}
                    onChange={(e) => setNewTips(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>

                <div>
                  <label className="block font-bold text-sky-700 dark:text-sky-400 mb-1 flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>Kondisi Sumber Air Terkini</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Misal: Mata air Pos 2 masih mengalir deras, Pos 4 kering..."
                    value={newWaterSource}
                    onChange={(e) => setNewWaterSource(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>
              </div>

              {/* Foto Dokumentasi */}
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1 flex items-center gap-1">
                  <ImageIcon className="w-3.5 h-3.5 text-sage" />
                  <span>Foto Dokumentasi Pendakian (URL)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... (atau URL foto Anda)"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 flex items-center justify-end gap-3 border-t border-sage-200/60 dark:border-summitDark-border">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider shadow-md hover:bg-forest-600 transition-colors"
                >
                  Publikasikan Cerita
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
