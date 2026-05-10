import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useNavigate } from 'react-router-dom';
import { TOTEMS, User, MoodLog, MoodScore } from '../types';
import { cn } from '../lib/utils';
import { Heart, Wind, Star, Sun, Cloud, ArrowRight, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

export default function HomeDashboard() {
  const navigate = useNavigate();
  const [user] = useLocalStorage<User | null>('nook-user', null);
  const [moodLogs, setMoodLogs] = useLocalStorage<MoodLog[]>('nook-moods', []);
  const [showCheckIn, setShowCheckIn] = useState(false);

  const lastLog = moodLogs[moodLogs.length - 1];
  const hasCheckedInToday = lastLog && format(lastLog.timestamp, 'yyyy-MM-dd') === format(Date.now(), 'yyyy-MM-dd');

  if (!user) return null;

  return (
    <div className="p-4 sm:p-6 h-full flex flex-col pt-8 overflow-y-auto scroll-smooth">
      <header className="mb-6">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-0.5">
              <button 
                onClick={() => navigate('/reflection')}
                className="w-7 h-7 rounded-lg glass flex items-center justify-center text-nook-charcoal/20 hover:text-nook-indigo transition-colors"
              >
                <Sparkles size={14} />
              </button>
              <p className="text-[10px] text-nook-charcoal/40 font-medium uppercase tracking-widest italic">
                {format(Date.now(), 'EEEE, MMM do')}
              </p>
            </div>
            <h1 className="text-2xl font-serif text-nook-charcoal">
              Hello, <span className="text-nook-indigo italic">{user.totem.split(' ')[1]}</span>
            </h1>
          </div>
          <motion.div 
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="text-3xl filter drop-shadow-md cursor-help"
          >
            {TOTEMS.find(t => t.name === user.totem)?.icon}
          </motion.div>
        </motion.div>
      </header>

      <div className="space-y-6 flex-1">
        {/* Mood Section */}
        <section>
          {!hasCheckedInToday ? (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setShowCheckIn(true)}
              className="w-full glass p-6 rounded-[1.5rem] flex flex-col items-center gap-3 text-center group border-none shadow-sm"
            >
              <div className="p-3 bg-nook-indigo/10 rounded-full group-hover:bg-nook-indigo/20 transition-colors">
                <Wind className="text-nook-indigo animate-pulse" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-0.5 leading-tight">Time for a Vibe Check?</h3>
                <p className="text-xs text-nook-charcoal/50">Pause and reflect for a moment.</p>
              </div>
              <div className="flex items-center gap-2 text-nook-indigo font-bold text-[10px] uppercase tracking-widest mt-1">
                Start Check-in <ArrowRight size={14} />
              </div>
            </motion.button>
          ) : (
            <div className="glass p-5 rounded-[1.5rem] border-none shadow-sm">
              <div className="flex items-center justify-between mb-3 text-[10px] uppercase tracking-widest font-bold">
                <h3 className="text-nook-charcoal/40">Today's Reflection</h3>
                <div className="px-2 py-0.5 bg-nook-sage/10 text-nook-sage rounded-full">Logged</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-3xl">{getMoodIcon(lastLog.score)}</div>
                <div>
                  <p className="font-medium text-base capitalize">{getMoodText(lastLog.score)}</p>
                  <p className="text-xs text-nook-charcoal/40 italic">
                    Focused on: {lastLog.tags.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Quick Vents */}
        <section className="space-y-4">
          <h3 className="font-serif text-xl px-2">Echoes from your Quad</h3>
          <div className="grid grid-cols-1 gap-4">
            <div className="glass p-5 rounded-3xl opacity-60 italic text-sm">
              "First midterm week is hitting hard... but coffee helps."
            </div>
            <div className="glass p-5 rounded-3xl opacity-60 italic text-sm">
              "Finally found a quiet spot in the library. Peace found."
            </div>
          </div>
        </section>

        {/* Daily Insight Card */}
        <section className="bg-nook-charcoal p-6 rounded-[1.8rem] text-nook-cream relative overflow-hidden group shadow-lg">
          <div className="relative z-10">
            <Sparkles className="text-nook-sage mb-3" size={20} />
            <h3 className="text-xl font-serif mb-2 italic">Lumi's Thought</h3>
            <p className="text-nook-cream/70 text-xs leading-relaxed mb-4">
              "Remember that productivity does not define your worth. Even the trees rest in winter to prepare for spring."
            </p>
            <button 
              onClick={() => navigate('/ai')}
              className="text-[10px] uppercase tracking-widest font-bold text-nook-sage hover:text-white transition-colors flex items-center gap-2"
            >
              Talk to Lumi <ArrowRight size={12} />
            </button>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-[100px] h-[100px] bg-nook-indigo rounded-full blur-[60px] opacity-20 group-hover:opacity-30 transition-opacity" />
        </section>
      </div>

      <AnimatePresence>
        {showCheckIn && (
          <MoodCheckInModal 
            onClose={() => setShowCheckIn(false)} 
            onSave={(log) => setMoodLogs([...moodLogs, log])} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function MoodCheckInModal({ onClose, onSave }: { onClose: () => void, onSave: (log: MoodLog) => void }) {
  const [score, setScore] = useState<MoodScore>(3);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const STRESSORS = ['Academic', 'Social', 'Health', 'Sleep', 'Homesick', 'Money'];

  const handleSave = () => {
    onSave({
      id: Math.random().toString(36).substr(2, 9),
      userId: 'current-user',
      score,
      tags: selectedTags,
      timestamp: Date.now()
    });
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-nook-charcoal/20 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
    >
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="glass w-full max-w-md p-8 rounded-[2.5rem] shadow-2xl"
      >
        <h2 className="text-2xl font-serif mb-6 text-center italic">How are you breathing today?</h2>
        
        <div className="flex justify-center gap-4 mb-8">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              onClick={() => setScore(s as MoodScore)}
              className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300",
                score === s ? "bg-nook-indigo text-white scale-110 shadow-lg" : "bg-white/50 grayscale hover:grayscale-0 hover:bg-white"
              )}
            >
              {getMoodIcon(s as MoodScore)}
            </button>
          ))}
        </div>

        <p className="text-center text-sm font-medium text-nook-charcoal/60 mb-6 uppercase tracking-widest">What's on your mind?</p>
        
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {STRESSORS.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                selectedTags.includes(tag) 
                  ? "bg-nook-sage text-white shadow-md" 
                  : "bg-white/50 text-nook-charcoal/60 hover:bg-white"
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="flex gap-4">
          <button onClick={onClose} className="flex-1 py-4 font-medium text-nook-charcoal/40 hover:text-nook-charcoal/60 underline underline-offset-4">Cancel</button>
          <button 
            onClick={handleSave}
            className="flex-1 py-4 bg-nook-charcoal text-nook-cream rounded-2xl font-medium hover:bg-nook-charcoal/90 transition-colors shadow-lg"
          >
            Release
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function getMoodIcon(score: MoodScore) {
  switch (score) {
    case 1: return '🌧️';
    case 2: return '☁️';
    case 3: return '⛅';
    case 4: return '☀️';
    case 5: return '✨';
  }
}

function getMoodText(score: MoodScore) {
  switch (score) {
    case 1: return 'heavy';
    case 2: return 'dusty';
    case 3: return 'neutral';
    case 4: return 'bright';
    case 5: return 'radiant';
  }
}
