import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TOTEMS, User } from '../types';
import { cn } from '../lib/utils';
import { Sparkles, Shield, ArrowRight, Ghost } from 'lucide-react';

export default function Onboarding({ onComplete }: { onComplete: (user: User) => void }) {
  const [step, setStep] = useState(1);
  const [totem, setTotem] = useState(TOTEMS[0]);
  const [university, setUniversity] = useState('');

  const nextStep = () => setStep(step + 1);

  const handleFinish = () => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      totem: totem.name,
      avatar: totem.icon,
      university: university || 'State University',
      createdAt: Date.now(),
    };
    onComplete(newUser);
  };

  return (
    <div className="flex flex-col min-h-screen bg-nook-cream p-6 sm:p-8 max-w-lg mx-auto overflow-y-auto overflow-x-hidden justify-center relative">
      {/* Decorative Ornaments */}
      <div className="fixed inset-4 pointer-events-none border border-nook-charcoal/5 rounded-[2.5rem] hidden sm:block" />
      <div className="fixed top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-nook-indigo/10 rounded-tl-3xl pointer-events-none" />
      <div className="fixed bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-nook-indigo/10 rounded-br-3xl pointer-events-none" />

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="space-y-8 text-center py-12"
          >
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="w-20 h-20 bg-nook-indigo/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-sm border border-nook-indigo/5"
            >
              <Ghost className="text-nook-indigo" size={36} />
            </motion.div>
            <div className="space-y-4">
              <h1 className="text-3xl font-serif text-nook-charcoal italic leading-tight">Welcome to the Nook</h1>
              <div className="w-12 h-0.5 bg-nook-indigo/20 mx-auto rounded-full" />
              <p className="text-sm text-nook-charcoal/60 leading-relaxed max-w-[280px] mx-auto">
                A sanctuary where your identity stays yours. Fully anonymous, always supportive.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={nextStep}
              className="w-full py-4 bg-nook-charcoal text-nook-cream rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-nook-charcoal/90 transition-all shadow-xl flex items-center justify-center gap-3 mt-12"
            >
              Enter Stealth Mode <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="space-y-6 py-8"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-serif mb-1 italic text-nook-charcoal leading-tight">Choose your Totem</h2>
              <p className="text-[10px] text-nook-charcoal/30 uppercase tracking-widest font-bold">Your anonymous companion</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto px-1">
              {TOTEMS.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setTotem(t)}
                  className={cn(
                    "p-4 rounded-[1.8rem] border-2 transition-all duration-300 text-center relative overflow-hidden active:scale-95",
                    totem.name === t.name 
                      ? "border-nook-indigo bg-white shadow-md" 
                      : "border-transparent bg-white/40 grayscale hover:grayscale-0 hover:bg-white"
                  )}
                >
                  <div className="text-2xl mb-1">{t.icon}</div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-nook-charcoal/60 leading-tight">{t.name.split(' ')[1]}</div>
                  {totem.name === t.name && (
                    <motion.div layoutId="highlight" className="absolute inset-0 bg-nook-indigo/5 pointer-events-none" />
                  )}
                </button>
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={nextStep}
              className="w-full py-4 bg-nook-indigo text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-nook-indigo/90 transition-all shadow-xl shadow-nook-indigo/10 mt-6"
            >
              This is me
            </motion.button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8 py-8"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-nook-sage/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-nook-sage" size={32} />
              </div>
              <h2 className="text-2xl font-serif mb-2 italic text-nook-charcoal leading-tight">The Nook Pledge</h2>
              <p className="text-[10px] text-nook-charcoal/30 uppercase tracking-widest font-bold mb-8">Our core values</p>
              
              <div className="space-y-4 text-left glass p-6 rounded-[2rem] text-[12px] text-nook-charcoal/70 leading-relaxed max-h-[35vh] overflow-y-auto border-none shadow-sm">
                <div className="flex gap-3">
                  <span className="text-nook-sage font-bold">•</span>
                  <p>I will be kind and empathetic to peers.</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-nook-sage font-bold">•</span>
                  <p>I will not share PII (Personally Identifiable Information).</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-nook-sage font-bold">•</span>
                  <p>I understand Nook is for support, not diagnosis.</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-nook-sage font-bold">•</span>
                  <p>I know I can always reach the Beacon in a crisis.</p>
                </div>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleFinish}
              className="w-full py-4 bg-nook-charcoal text-nook-cream rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-nook-charcoal/90 transition-all shadow-xl mt-8"
            >
              I Promise
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
