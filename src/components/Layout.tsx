import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, MessageSquare, Sparkles, Users, Activity, Shield } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Layout() {
  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-nook-cream relative overflow-hidden shadow-2xl">
      {/* Background Atmosphere */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[40%] bg-nook-sage/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[30%] bg-nook-indigo/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Main Content */}
      <main className="flex-1 relative z-10 animate-in fade-in duration-700 overflow-hidden">
        <Outlet />
      </main>

      {/* Navigation */}
      <nav className="glass py-2 px-6 pb-6 flex items-center justify-between relative z-20 border-t border-nook-charcoal/5 shadow-lg">
        <NavItem to="/" icon={<Home size={20} />} label="Home" />
        <NavItem to="/feed" icon={<MessageSquare size={20} />} label="Vent" />
        <NavItem to="/ai" icon={<Sparkles size={20} />} label="Lumi" />
        {/* <NavItem to="/circles" icon={<Users size={22} />} label="Circles" /> */}
        <NavItem to="/reflection" icon={<Activity size={20} />} label="Growth" />
        <NavItem to="/beacon" icon={<Shield size={20} className="text-red-500/80" />} label="Beacon" />
      </nav>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center gap-1 transition-all duration-300",
          isActive ? "text-nook-indigo scale-110" : "text-nook-charcoal/40 hover:text-nook-charcoal/60"
        )
      }
    >
      {icon}
      <span className="text-[10px] font-medium tracking-wide uppercase">{label}</span>
    </NavLink>
  );
}
