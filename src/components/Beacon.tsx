import React from 'react';
import { motion } from 'motion/react';
import { Shield, Phone, ExternalLink, MessageCircle, MapPin, AlertCircle } from 'lucide-react';

export default function Beacon() {
  const RESOURCES = [
    { title: 'National Suicide Prevention', phone: '988', description: 'Available 24/7 in English and Spanish.', icon: <Phone /> },
    { title: 'Crisis Text Line', phone: 'Text HOME to 741741', description: 'Connect with a volunteer crisis counselor.', icon: <MessageCircle /> },
    { title: 'The Trevor Project', phone: '1-866-488-7386', description: 'Crisis support for LGBTQ youth.', icon: <Heart /> },
    { title: 'Campus Safety', phone: 'Check Campus Portal', description: 'Immediate local physical safety.', icon: <MapPin /> },
  ];

  return (
    <div className="p-4 sm:p-6 pt-8 min-h-full flex flex-col bg-nook-cream overflow-y-auto scroll-smooth">
      <header className="mb-6 text-center">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-red-500/20">
          <Shield className="text-red-500" size={28} />
        </div>
        <h1 className="text-2xl font-serif italic mb-1 leading-none">The Beacon</h1>
        <p className="text-[10px] text-nook-charcoal/30 uppercase tracking-widest font-bold">You're not alone in a crisis</p>
      </header>

      <div className="space-y-4 flex-1">
        <div className="bg-red-500 text-white p-5 rounded-[1.5rem] shadow-xl flex items-start gap-3 mb-6">
          <AlertCircle size={20} className="shrink-0 animate-bounce" />
          <div>
            <h3 className="font-bold text-sm mb-0.5">Immediate Danger?</h3>
            <p className="text-xs opacity-90 leading-relaxed mb-3">If you or someone else is in immediate danger, please call local emergency services (e.g., 911) right away.</p>
            <button className="bg-white text-red-500 px-5 py-1.5 rounded-full font-bold text-[11px] uppercase tracking-wider">Call 911</button>
          </div>
        </div>

        <h2 className="font-serif text-xl px-2 mb-4">Support Resources</h2>
        <div className="grid grid-cols-1 gap-4">
          {RESOURCES.map((res, i) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={res.title}
              className="glass p-6 rounded-[2rem] flex items-center gap-6"
            >
              <div className="p-4 bg-nook-charcoal/5 rounded-2xl text-nook-charcoal/60">
                {res.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm mb-0.5">{res.title}</h4>
                <p className="text-[10px] uppercase tracking-widest text-nook-charcoal/40 mb-2">{res.phone}</p>
                <p className="text-xs text-nook-charcoal/60 leading-tight">{res.description}</p>
              </div>
              <button className="text-nook-indigo">
                <ExternalLink size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      
      <footer className="mt-auto py-8 text-center text-[10px] text-nook-charcoal/30 uppercase tracking-[0.2em]">
        Nook Privacy First Safety Protocol
      </footer>
    </div>
  );
}

function Heart() { return <AlertCircle size={20} />; }
