'use client';
import { Home, Compass, Plus, Bell, Trophy, Building2, Medal, PlayCircle, LibraryBig, Search, Settings, HelpCircle, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { OrbitLogo, Tooltip } from '@/components/animations';
import Link from '@/components/Link';

const navLinks = [
  { href: '/', icon: Home,    label: 'Dashboard' },
  { href: '/explore', icon: Compass, label: 'Explore' },
  { href: '/directory', icon: LibraryBig, label: 'Directory' },
  { href: '/achievements', icon: Medal, label: 'Achievements' },
  { href: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { href: '/reels', icon: PlayCircle, label: 'Reels' },
  { href: '/campus-insights', icon: Building2, label: 'Insights' },
  { href: '/notifications', icon: Bell, label: 'Notifications' },
];

export default function ClientLayout({ children, currentPath = '/' }: { children: React.ReactNode, currentPath?: string }) {
  const [pathname, setPathname] = useState(currentPath);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPathname(window.location.pathname);
    }
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex relative">
      
      {/* ──────────────────── SIDEBAR (Desktop) ──────────────────── */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 z-50 hidden lg:flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <OrbitLogo size={32} />
          <span className="font-display text-xl font-bold tracking-tight text-slate-800">
            Science Orbit
          </span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          <div className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 px-3 mb-4">Navigation</div>
          {navLinks.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-primary/5 text-primary'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                <Icon size={18} className={active ? 'text-primary' : 'text-slate-400'} />
                {label}
              </Link>
            );
          })}
          
          <div className="pt-6 mt-6 border-t border-slate-100">
             <div className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 px-3 mb-4">Core Actions</div>
             <Link
                href="/create"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              >
                <Plus size={18} className="text-slate-400" />
                Publish Discovery
              </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <Link href="/profile" className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-primary font-bold">
              JD
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-slate-800 truncate">John Doe</p>
              <p className="text-[10px] font-medium text-slate-400 truncate">Senior Researcher</p>
            </div>
            <Settings size={16} className="text-slate-400" />
          </Link>
        </div>
      </aside>

      {/* ──────────────────── MAIN CONTENT AREA ──────────────────── */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        
        {/* ─── Top Bar ─── */}
        <header className="h-[72px] bg-white border-b border-slate-200 sticky top-0 z-40 px-6 flex items-center justify-between">
          <div className="flex items-center flex-1 max-w-xl">
             <div className="relative w-full">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search global research database..." 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                />
             </div>
          </div>

          <div className="flex items-center gap-4 ml-6">
            <button className="w-10 h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center text-slate-500 transition-colors">
               <HelpCircle size={20} />
            </button>
            <button className="w-10 h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center text-slate-500 transition-colors">
               <LogOut size={20} />
            </button>
            <div className="w-px h-6 bg-slate-200 mx-1 hidden md:block" />
            <Link href="/profile" className="hidden md:flex btn-primary px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-black">
              User Portal
            </Link>
          </div>
        </header>

        {/* ─── Content ─── */}
        <main className="p-6 md:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* ──────────────────── MOBILE NAV ──────────────────── */}
      <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-sm bg-white/90 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-[2rem] px-4 py-2.5 flex items-center justify-between z-50">
           {navLinks.slice(0, 4).map(({ href, icon: Icon, label }) => {
             const active = pathname === href;
             return (
               <Link key={href} href={href} className={`p-3 rounded-2xl transition-colors ${active ? 'bg-primary/10 text-primary' : 'text-slate-400'}`}>
                 <Icon size={22} />
               </Link>
             );
           })}
           <Link href="/create" className="bg-primary text-white p-4 rounded-full shadow-lg shadow-primary/25">
             <Plus size={24} />
           </Link>
      </nav>
    </div>
  );
}
