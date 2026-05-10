import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TOTEMS, Post, User } from '../types';
import { cn } from '../lib/utils';
import { MessageSquare, Heart, Send, Leaf, Search, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function VentWall() {
  const [user] = useLocalStorage<User | null>('nook-user', null);
  const [posts, setPosts] = useLocalStorage<Post[]>('nook-posts', []);
  const [newPostContent, setNewPostContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const handlePost = () => {
    if (!newPostContent.trim() || !user) return;

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userTotem: user.totem,
      content: newPostContent,
      supports: 0,
      timestamp: Date.now(),
      university: user.university
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setIsPosting(false);
  };

  const handleSupport = (postId: string) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, supports: p.supports + 1 } : p));
  };

  return (
    <div className="flex flex-col h-full bg-nook-cream relative overflow-hidden">
      <header className="p-4 pt-8 glass sticky top-0 z-20 flex justify-between items-end border-b-0 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif text-nook-charcoal italic leading-none">Vent Wall</h1>
          <p className="text-[9px] text-nook-charcoal/20 uppercase tracking-widest font-bold mt-1">Unfiltered & Anonymous</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsPosting(true)}
          className="p-3 bg-nook-indigo text-white rounded-xl shadow-lg shadow-nook-indigo/10 transition-transform"
        >
          <Leaf size={20} />
        </motion.button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-32 scroll-smooth">
        {posts.length === 0 ? (
          <div className="h-[60vh] flex flex-col items-center justify-center text-center opacity-30 grayscale">
            <Search size={48} className="mb-4" />
            <p className="font-serif italic text-xl">The wall is quiet...</p>
            <p className="text-sm">Be the first to plant a leaf.</p>
          </div>
        ) : (
          posts.map((post, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, type: 'spring', damping: 20 }}
              key={post.id}
              className="glass p-6 rounded-[1.8rem] space-y-3 shadow-sm hover:shadow-md transition-all duration-500"
            >
              <div className="flex items-center justify-between text-[9px] uppercase tracking-widest font-bold text-nook-charcoal/30">
                <span className="flex items-center gap-1.5">
                  <span className="w-5 h-5 bg-white rounded-lg flex items-center justify-center shadow-sm text-xs">
                    {TOTEMS.find(t => t.name === post.userTotem)?.icon}
                  </span>
                  {post.userTotem.split(' ')[1]} @ {post.university}
                </span>
                <span>{formatDistanceToNow(post.timestamp)} ago</span>
              </div>
              <p className="text-nook-charcoal/80 leading-relaxed text-base italic font-serif">
                "{post.content}"
              </p>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => handleSupport(post.id)}
                  className="flex items-center gap-1.5 transition-all active:scale-90 group"
                >
                  <Heart size={16} className={cn("transition-colors", post.supports > 0 ? "fill-red-400 text-red-400" : "text-nook-charcoal/20 group-hover:text-red-300")} />
                  <span className={cn("text-[10px] font-bold transition-colors", post.supports > 0 ? "text-red-400" : "text-nook-charcoal/30")}>
                    {post.supports > 0 ? post.supports : 'Support'}
                  </span>
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {isPosting && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-nook-charcoal/30 backdrop-blur-md p-4 flex items-center justify-center"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 40 }}
              className="glass w-full max-w-md p-10 rounded-[3rem] shadow-2xl relative"
            >
              <button 
                onClick={() => setIsPosting(false)}
                className="absolute top-6 right-6 text-nook-charcoal/20 hover:text-nook-charcoal/40 transition-colors"
              >
                <X size={24} />
              </button>

              <h2 className="text-3xl font-serif mb-2 italic">What's on your mind?</h2>
              <p className="text-xs text-nook-charcoal/30 uppercase tracking-widest font-bold mb-8">Release it to the wall anonymously</p>
              
              <textarea
                autoFocus
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Exhale your thoughts here..."
                className="w-full h-48 bg-white/30 p-8 rounded-[2rem] resize-none focus:outline-none ring-1 ring-nook-charcoal/5 focus:ring-nook-indigo/20 text-lg italic font-serif"
              />

              <div className="flex gap-4 mt-10">
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePost}
                  disabled={!newPostContent.trim()}
                  className="flex-1 py-5 bg-nook-charcoal text-nook-cream rounded-2xl font-bold text-sm uppercase tracking-widest shadow-xl disabled:opacity-30 transition-all"
                >
                  Plant Leaf
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
