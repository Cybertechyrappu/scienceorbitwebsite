'use client';
import { Rocket, Zap, Search, MessageSquare, ThumbsUp, Bookmark, Star, ChevronRight, Globe, Microscope, Atom, BrainCircuit } from "lucide-react";
import { PageTransition, ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations';
import Link from '@/components/Link';

export default function HomePage() {
  const latestIntelligence = [
    {
      id: 1,
      title: "Mapping the Untraceable: Neutrino Oscillations in the Core.",
      category: "Astrophysics",
      date: "Oct 07, 2024",
      readTime: "8 Min Read",
      excerpt: "Recent observations from the Deep Space Array suggest neutrino mass hierarchies may influence local gravity pockets...",
      image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=800",
      likes: "1.2k",
      comments: "84"
    },
    {
      id: 2,
      title: "Synthetic Biology: Adapting Tissue for Orbital Life.",
      category: "Bio-Engineering",
      date: "Oct 05, 2024",
      readTime: "12 Min Read",
      excerpt: "Investigating how engineered cellular matrices behave when subjected to chronic low-Earth orbit radiation.",
      image: "https://images.unsplash.com/photo-1532187875605-1ef6c016b1ef?auto=format&fit=crop&q=80&w=800",
      likes: "940",
      comments: "32"
    }
  ];

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto flex flex-col gap-20">
        
        {/* ─── Standard Hero ─── */}
        <section className="pt-8 pb-16 text-center space-y-8 max-w-4xl mx-auto">
           <div className="space-y-4">
              <ScrollReveal>
                <div className="flex items-center justify-center gap-3 mb-4">
                   <div className="h-px w-6 bg-slate-200" />
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em]">
                      Scientific Resource Portal
                   </span>
                   <div className="h-px w-6 bg-slate-200" />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                 <h1 className="text-5xl md:text-7xl font-headline font-bold text-slate-900 tracking-tight">
                   The Orbit of <span className="text-primary">Innovation</span>
                 </h1>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                 <p className="text-slate-500 text-lg md:text-xl font-body max-w-2xl mx-auto leading-relaxed">
                   A professional platform for breakthrough research, orbital engineering, and global scientific collaboration.
                 </p>
              </ScrollReveal>
           </div>

           <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap items-center justify-center gap-4">
                 <Link href="/explore" className="btn-primary px-8 py-4 text-xs font-bold tracking-widest shadow-lg shadow-primary/10">
                    EXPLORE DATA
                 </Link>
                 <Link href="/create" className="px-8 py-4 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold tracking-widest hover:bg-slate-50 transition-all bg-white">
                    SUBMIT RESEARCH
                 </Link>
              </div>
           </ScrollReveal>

           <ScrollReveal delay={0.4} className="pt-8 flex justify-center gap-12">
              {[
                { label: "Active Nodes", val: "1.2k+", icon: Globe },
                { label: "Research Entries", val: "48.5k", icon: Microscope },
                { label: "Verified Data", val: "100%", icon: Zap }
              ].map(st => (
                <div key={st.label} className="flex flex-col items-center gap-1">
                   <p className="text-xl font-bold text-slate-900">{st.val}</p>
                   <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{st.label}</p>
                </div>
              ))}
           </ScrollReveal>
        </section>

        {/* ─── Information Banner ─── */}
        <ScrollReveal>
           <div className="bg-slate-900 rounded-3xl p-10 md:p-14 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                 <div className="space-y-6">
                    <div className="flex items-center gap-2">
                       <span className="w-2 h-2 bg-primary rounded-full" />
                       <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Announcements</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold leading-tight">
                       Annual Propulsion Symposium: Call for Papers 2024
                    </h2>
                    <p className="text-slate-400 text-base leading-relaxed max-w-lg">
                       Submit your breakthrough research on non-Newtonian propulsion systems by October 15th for the upcoming review cycle.
                    </p>
                    <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold text-[10px] tracking-widest hover:bg-slate-100 transition-all">
                       ACCESS SUBMISSION PORTAL
                    </button>
                 </div>
                 
                 <div className="hidden lg:flex justify-end pr-8">
                    <div className="w-64 h-64 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center gap-4">
                       <Atom size={48} className="text-primary" />
                       <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Deadline Status</p>
                          <p className="text-4xl font-bold text-white">08 : 24</p>
                          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mt-1">DAYS REMAINING</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </ScrollReveal>

        {/* ─── Intel Feed ─── */}
        <section className="space-y-12">
           <ScrollReveal>
              <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                 <div className="space-y-1">
                    <div className="flex items-center gap-2">
                       <BrainCircuit size={16} className="text-primary" />
                       <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Research Intelligence</h2>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">Latest Publications</h3>
                 </div>
                 <button className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2 group">
                    VIEW ALL SOURCES 
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
           </ScrollReveal>

           <StaggerContainer className="flex flex-col gap-8">
              {latestIntelligence.map((intel) => (
                <StaggerItem key={intel.id}>
                   <article className="bg-white rounded-3xl grid lg:grid-cols-12 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group overflow-hidden">
                      <div className="lg:col-span-4 h-64 lg:h-auto overflow-hidden">
                         <img src={intel.image} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                      
                      <div className="lg:col-span-8 p-8 md:p-10 flex flex-col">
                         <div className="flex items-center gap-3 text-slate-400 mb-6">
                            <span className="text-[10px] font-bold uppercase tracking-widest">{intel.date}</span>
                            <span className="w-1 h-1 bg-slate-200 rounded-full" />
                            <span className="text-[10px] font-bold uppercase tracking-widest border border-slate-100 px-2 py-0.5 rounded-md">{intel.readTime}</span>
                         </div>
                         
                         <h4 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors mb-4">
                            {intel.title}
                         </h4>
                         
                         <p className="text-slate-500 text-base font-body leading-relaxed mb-8 line-clamp-2">
                            {intel.excerpt}
                         </p>
                         
                         <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50">
                            <div className="flex items-center gap-4">
                               <button className="flex items-center gap-1.5 text-slate-400 hover:text-primary transition-all">
                                  <ThumbsUp size={16} />
                                  <span className="text-[10px] font-bold">{intel.likes}</span>
                               </button>
                               <button className="flex items-center gap-1.5 text-slate-400 hover:text-primary transition-all">
                                  <MessageSquare size={16} />
                                  <span className="text-[10px] font-bold">{intel.comments}</span>
                               </button>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <button className="p-2.5 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-xl transition-all">
                                   <Bookmark size={18} />
                                 </button>
                                 <button className="bg-primary/5 text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-xl text-[10px] font-bold tracking-widest transition-all">
                                    DETAILS
                                 </button>
                            </div>
                         </div>
                      </div>
                   </article>
                </StaggerItem>
              ))}
              
              <StaggerItem>
                 <div className="bg-slate-50 border border-slate-100 p-10 md:p-14 rounded-3xl relative overflow-hidden group">
                    <div className="flex flex-col md:flex-row gap-10 items-center relative z-10">
                       <div className="w-20 h-20 rounded-full bg-white shadow-md p-0.5 overflow-hidden">
                          <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" className="w-full h-full object-cover rounded-full" alt="Principal" />
                       </div>
                       
                       <div className="space-y-4 flex-1 text-center md:text-left">
                          <blockquote className="text-xl md:text-2xl font-bold text-slate-800 leading-snug">
                             "The preliminary data on cold fusion in the micro-gravity chamber just hit the dashboard. We're seeing a significant increase in containment stability."
                          </blockquote>
                          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
                             <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">Dr. Elena Rossi</span>
                             <span className="hidden md:block w-1 h-1 bg-slate-300 rounded-full" />
                             <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Quantum Lab Node 07</span>
                          </div>
                       </div>
                    </div>
                 </div>
              </StaggerItem>
           </StaggerContainer>
        </section>

      </div>
    </PageTransition>
  );
}
