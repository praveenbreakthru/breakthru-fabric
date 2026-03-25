import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/BreakthruButton';
import GlassCard from '@/components/ui/GlassCard';

interface HeroSectionProps {
  setPage: (page: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ setPage }) => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 px-6">
      <div className="container mx-auto relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8 max-w-3xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md animate-fade-in shadow-lg shadow-black/20">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
              <span className="text-foreground/90 text-sm font-mono tracking-widest uppercase">System Online v2.1</span>
            </div>
            
            <h1 className="text-6xl md:text-[8rem] font-black leading-[0.85] tracking-tight text-foreground mix-blend-overlay animate-fade-up font-grotesk">
              ARCHITECT.<br />
              BUILD.<br />
              <span className="text-gradient-hero drop-shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                RUN.
              </span>
            </h1>
            
            <div className="glass-card p-6 rounded-2xl max-w-xl animate-fade-up delay-100">
              <p className="text-xl md:text-2xl text-slate-200 leading-relaxed font-light">
                We are the <span className="text-foreground font-semibold glow-text">Digital Fabric</span>. A hybrid of high-end consulting and deep engineering. No slide decks, just shipped code.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-6 pt-4 animate-fade-up delay-200">
              <Button onClick={() => setPage('contact')}>
                Start Transformation <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="secondary" onClick={() => setPage('stories')}>
                Explore Stories <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right Floating Nav (Desktop Only) */}
          <div className="hidden lg:flex flex-col items-end gap-6 h-full justify-center">
             {['Fintech', 'Manufacturing', 'Telecom'].map((item, i) => (
               <GlassCard 
                 key={i} 
                 className="w-80 p-6 border-l-4 border-l-primary/50 hover:border-l-primary hover:scale-105 transition-transform" 
                 onClick={() => setPage('stories')} 
                 variant="gradient"
               >
                 <div className="flex justify-between items-start">
                   <div>
                     <div className="text-xs text-primary mb-2 uppercase tracking-wider font-mono">Story 0{i+1}</div>
                     <div className="text-2xl font-bold text-foreground font-grotesk">{item}</div>
                   </div>
                   <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                     <ArrowRight className="w-4 h-4 text-foreground/70 group-hover:text-foreground" />
                   </div>
                 </div>
               </GlassCard>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
