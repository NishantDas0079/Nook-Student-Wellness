import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ChatMessage, User } from '../types';
import { getLumiResponse } from '../services/geminiService';
import { cn } from '../lib/utils';
import { Sparkles, Send, Wind, ArrowLeft, MoreVertical, ShieldAlert } from 'lucide-react';
import { format } from 'date-fns';

export default function AIGuide() {
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>('nook-lumi-chat', [
    {
      id: '1',
      role: 'model',
      text: "Hello. I'm Lumi, your companion in the Nook. How are you breathing today?",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages([...messages, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getLumiResponse(input, messages.map(m => ({ role: m.role, text: m.text })));
      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-nook-cream overflow-hidden">
      <header className="p-4 pt-8 glass flex items-center justify-between sticky top-0 z-20 shadow-sm border-none">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-nook-charcoal text-white rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles size={18} />
          </div>
          <div>
            <h1 className="text-lg font-serif text-nook-charcoal italic leading-none">Lumi's Corner</h1>
            <p className="text-[9px] text-nook-charcoal/30 uppercase tracking-widest font-bold mt-1">Your AI Guide</p>
          </div>
        </div>
        <button className="text-nook-charcoal/40 hover:text-nook-charcoal/60 transition-colors">
          <ShieldAlert size={20} className="text-red-500/50" />
        </button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 pb-24 scroll-smooth">
        {messages.map((m) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            key={m.id}
            className={cn(
              "flex flex-col max-w-[85%] space-y-1.5",
              m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            <div className={cn(
              "px-6 py-4 rounded-[1.8rem] shadow-sm",
              m.role === 'user' 
                ? "bg-nook-indigo text-white rounded-tr-none shadow-nook-indigo/10" 
                : "glass text-nook-charcoal rounded-tl-none italic font-serif leading-relaxed"
            )}>
              {m.text}
            </div>
            <span className="text-[8px] text-nook-charcoal/20 uppercase tracking-widest font-bold px-2">
              {format(m.timestamp, 'h:mm a')}
            </span>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 text-nook-charcoal/40 italic text-sm font-serif p-2"
          >
            <div className="flex gap-1">
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-nook-indigo/40 rounded-full" />
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-nook-indigo/40 rounded-full" />
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-nook-indigo/40 rounded-full" />
            </div>
            Lumi is listening...
          </motion.div>
        )}
      </div>

      <div className="p-3 glass sticky bottom-0 z-20 mx-3 mb-6 rounded-[1.5rem] shadow-xl flex gap-2 items-end ring-1 ring-nook-charcoal/5">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Exhale your thoughts..."
          className="flex-1 bg-transparent p-2 rounded-2xl resize-none focus:outline-none text-sm font-medium leading-relaxed min-h-[40px] max-h-[120px]"
        />
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="p-2.5 bg-nook-charcoal text-white rounded-xl transition-all disabled:opacity-20 shadow-lg"
        >
          <Send size={18} />
        </motion.button>
      </div>
    </div>
  );
}
