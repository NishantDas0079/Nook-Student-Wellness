import React from 'react';
import { motion } from 'motion/react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MoodLog } from '../types';
import { BarChart2, Calendar, TrendingUp } from 'lucide-react';
import { format, subDays, isSameDay } from 'date-fns';
import { cn } from '../lib/utils';

export default function Reflection() {
  const [moodLogs, setMoodLogs] = useLocalStorage<MoodLog[]>('nook-moods', []);
  const [, setUser] = useLocalStorage<any>('nook-user', null);
  const [, setPosts] = useLocalStorage<any>('nook-posts', []);
  const [, setChat] = useLocalStorage<any>('nook-lumi-chat', []);
  
  const [showResetConfirm, setShowResetConfirm] = React.useState(false);
  const [showRestartConfirm, setShowRestartConfirm] = React.useState(false);

  const resetProgress = () => {
    setMoodLogs([]);
    setShowResetConfirm(false);
  };

  const restartIdentity = () => {
    window.localStorage.clear();
    // This will trigger the User presence check in App.tsx on refresh or state change
    setUser(null);
    setMoodLogs([]);
    setPosts([]);
    setChat([]);
    window.location.reload(); // Hard refresh to clear everything and go back to onboarding
  };

  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), 6 - i));
  
  const moodData = last7Days.map(day => {
    const logsOnDay = moodLogs.filter(log => isSameDay(new Date(log.timestamp), day));
    if (logsOnDay.length === 0) return 0;
    const avg = logsOnDay.reduce((acc, curr) => acc + curr.score, 0) / logsOnDay.length;
    return avg;
  });

  const stressors = moodLogs.reduce((acc: Record<string, number>, log) => {
    log.tags.forEach(tag => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {});

  const topStressors = Object.entries(stressors)
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 3);

  return (
    <div className="p-4 sm:p-6 pt-8 h-full flex flex-col bg-nook-cream overflow-y-auto scroll-smooth">
      <header className="mb-6">
        <h1 className="text-2xl font-serif italic mb-1 leading-none">Growth Journey</h1>
        <p className="text-[10px] text-nook-charcoal/30 uppercase tracking-widest font-bold">Your Emotional Patterns</p>
      </header>

      <div className="space-y-8 flex-1">
        {/* Weekly Chart */}
        <section className="glass p-6 rounded-[1.8rem] shadow-sm border-none">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif italic text-base">Weekly Vibes</h3>
            <Calendar size={14} className="text-nook-charcoal/20" />
          </div>
          <div className="flex items-end justify-between h-32 gap-2">
            {moodData.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                <div className="flex-1 w-full flex items-end justify-center">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${val * 20}%` }}
                    className={cn(
                      "w-4 rounded-full transition-all duration-500",
                      val === 0 ? "bg-nook-charcoal/5 h-[4px]!" : "bg-nook-indigo/30 group-hover:bg-nook-indigo shadow-sm"
                    )}
                  />
                </div>
                <span className="text-[10px] uppercase font-bold text-nook-charcoal/30 group-hover:text-nook-charcoal/60 transition-colors">
                  {format(last7Days[i], 'eee')}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Insights */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div whileHover={{ y: -2 }} className="glass p-4 rounded-[1.5rem] flex flex-col justify-between shadow-sm border-none">
            <TrendingUp size={16} className="text-nook-sage mb-1" />
            <div>
              <p className="text-[9px] uppercase font-bold text-nook-charcoal/30 mb-0.5">Checks</p>
              <p className="text-xl font-serif leading-none">{moodLogs.length}</p>
            </div>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} className="glass p-4 rounded-[1.5rem] flex flex-col justify-between shadow-sm border-none">
            <BarChart2 size={16} className="text-nook-indigo mb-1" />
            <div>
              <p className="text-[9px] uppercase font-bold text-nook-charcoal/30 mb-0.5">Top Stress</p>
              <p className="text-sm font-serif italic leading-tight">
                {topStressors[0] ? topStressors[0][0] : 'Scanning...'}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Trends */}
        <section className="bg-nook-charcoal p-8 rounded-[2.5rem] text-nook-cream shadow-xl relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-xl font-serif italic mb-4">Lumi's Insight</h3>
            {moodLogs.length < 3 ? (
              <p className="text-sm text-nook-cream/60 leading-relaxed italic">
                "Every entry is a star in your journey. Keep logging to help me find the constellations of your well-being."
              </p>
            ) : (
              <p className="text-sm text-nook-cream/60 leading-relaxed italic">
                "I've noticed your light shines brighter mid-week. Perhaps those social connections are fueling your energy?"
              </p>
            )}
          </div>
          <div className="absolute top-[-50%] right-[-20%] w-[200px] h-[200px] bg-nook-sage rounded-full blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity" />
        </section>
      </div>

      <footer className="mt-8 pb-12 flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          {!showResetConfirm ? (
            <button 
              onClick={() => setShowResetConfirm(true)}
              className="text-[10px] text-nook-charcoal/30 font-bold uppercase tracking-widest underline underline-offset-4 hover:text-red-500/50 transition-colors"
            >
              Reset Progress (Clear Logs)
            </button>
          ) : (
            <div className="flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2">
              <span className="text-[10px] text-red-500 font-bold uppercase">Are you sure?</span>
              <button onClick={resetProgress} className="text-[10px] bg-red-500 text-white px-3 py-1 rounded-full font-bold uppercase tracking-tighter">Yes, Clear</button>
              <button onClick={() => setShowResetConfirm(false)} className="text-[10px] text-nook-charcoal/40 font-bold uppercase underline">No</button>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center gap-2 pt-4 border-t border-nook-charcoal/5 w-full">
          {!showRestartConfirm ? (
            <button 
              onClick={() => setShowRestartConfirm(true)}
              className="text-[10px] text-nook-charcoal/30 font-bold uppercase tracking-widest hover:text-nook-indigo transition-colors"
            >
              Restart Identity (Logout)
            </button>
          ) : (
            <div className="flex flex-col items-center gap-3 animate-in fade-in zoom-in-95 bg-white/50 p-4 rounded-2xl border border-nook-charcoal/5">
              <span className="text-[10px] text-nook-charcoal/60 font-bold uppercase text-center leading-tight">
                This will delete your Totem <br /> and all related memories.
              </span>
              <div className="flex gap-4">
                <button onClick={restartIdentity} className="text-[10px] bg-nook-charcoal text-white px-4 py-2 rounded-xl font-bold uppercase tracking-widest">Start New Journey</button>
                <button onClick={() => setShowRestartConfirm(false)} className="text-[10px] text-nook-charcoal/40 font-bold uppercase underline">Cancel</button>
              </div>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
