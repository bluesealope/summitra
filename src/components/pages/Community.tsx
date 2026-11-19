import React, { useState } from 'react';
import { 
  Users, 
  Heart, 
  MessageSquare, 
  Share2, 
  Plus, 
  Send, 
  Mountain, 
  Sparkles, 
  Award,
  Image as ImageIcon
} from 'lucide-react';
import { usePlanner } from '../../context/PlannerContext';
import { useAuth } from '../../context/AuthContext';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';

export const Community: React.FC = () => {
  const { profile } = useAuth();
  const { communityPosts, addCommunityPost, likeCommunityPost, addCommentToPost } = usePlanner();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newMountainTag, setNewMountainTag] = useState(INDONESIA_MOUNTAINS[0].name);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    addCommunityPost({
      userId: profile?.id || 'user-me',
      userName: profile?.fullName || 'Arya Bramantyo',
      userBadge: 'Summit Explorer',
      userAvatar: profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      mountainTagged: newMountainTag,
      title: newTitle.trim(),
      content: newContent.trim(),
      imageUrl: newImageUrl || undefined
    });

    setNewTitle('');
    setNewContent('');
    setNewImageUrl('');
    setShowCreateModal(false);
  };

  const handleSendComment = (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    addCommentToPost(postId, text);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <span className="text-xs font-black tracking-widest text-sage uppercase">
            Ruang Diskusi & Berbagi Cerita
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase">
            Komunitas Pendaki SUMMITRA
          </h1>
          <p className="text-xs text-summitDark/70 dark:text-cream/70">
            Terhubung dengan ribuan pendaki se-nusantara, bagikan pengalaman, dan tanyakan kondisi jalur terkini.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-3 rounded-2xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:bg-forest-600 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Postingan Baru</span>
        </button>
      </div>

      {/* Posts Stream */}
      <div className="space-y-6">
        {communityPosts.map((post) => (
          <article
            key={post.id}
            className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-5"
          >
            {/* Author Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <img 
                  src={post.userAvatar} 
                  alt={post.userName}
                  className="w-11 h-11 rounded-2xl object-cover border border-sage/40"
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
                    {post.createdAt} {post.mountainTagged && `• Di ${post.mountainTagged}`}
                  </p>
                </div>
              </div>
            </div>

            {/* Post Title & Text */}
            <div className="space-y-2">
              <h2 className="font-display text-lg sm:text-xl font-bold text-forest dark:text-cream">
                {post.title}
              </h2>
              <p className="text-xs sm:text-sm text-summitDark/80 dark:text-cream/80 leading-relaxed whitespace-pre-line">
                {post.content}
              </p>
            </div>

            {/* Post Image */}
            {post.imageUrl && (
              <div className="rounded-2xl overflow-hidden max-h-96 border border-sage-200 dark:border-summitDark-border">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover"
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
                <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-600' : ''}`} />
                <span>{post.likes} Suka</span>
              </button>

              <div className="flex items-center gap-1.5 text-summitDark/60 dark:text-cream/60 font-medium">
                <MessageSquare className="w-4 h-4 text-sage" />
                <span>{post.comments.length} Komentar</span>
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
                placeholder="Tulis balasan atau tips untuk pendaki ini..."
                value={commentInputs[post.id] || ''}
                onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendComment(post.id);
                }}
                className="flex-1 px-3.5 py-2 rounded-xl bg-cream/30 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-xs text-forest dark:text-cream focus:outline-none focus:ring-1 focus:ring-sage"
              />
              <button
                onClick={() => handleSendComment(post.id)}
                className="px-3.5 py-2 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase"
              >
                Kirim
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Buat Postingan Baru */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-white dark:bg-summitDark-card rounded-3xl border border-sage-200 dark:border-summitDark-border p-6 sm:p-8 space-y-5 shadow-2xl my-8">
            <h3 className="font-display text-2xl font-black uppercase text-forest dark:text-cream">
              Bagikan Catatan Perjalanan
            </h3>
            <form onSubmit={handleCreatePost} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Judul Postingan
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Info Sumber Air Jalur Selo Merbabu Terkini"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Tag Gunung Terkait
                </label>
                <select
                  value={newMountainTag}
                  onChange={(e) => setNewMountainTag(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                >
                  {INDONESIA_MOUNTAINS.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Cerita / Catatan Pengalaman
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ceritakan detail kondisi trek, cuaca, waktu summit, atau pesan untuk pendaki lain..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Foto Dokumentasi (URL)
                </label>
                <input
                  type="url"
                  placeholder="https://... (opsional)"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider"
                >
                  Publikasikan Postingan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
