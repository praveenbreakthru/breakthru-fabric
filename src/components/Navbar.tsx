import React, { useState } from 'react';
import { ArrowRight, X, Zap } from 'lucide-react';
import { cn } from '@/lib/cn';
import { NAV_LINKS, PARTNERS } from '@/data/constants';

interface NavbarProps {
  activePage: string;
  setPage: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (id: string) => {
    setPage(id);
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 mix-blend-exclusion text-foreground max-w-7xl mx-auto w-full">
        {/* Logo */}
        <div 
          className="text-2xl font-black tracking-tighter cursor-pointer flex items-center gap-2 z-50 group font-grotesk"
          onClick={() => setPage('home')}
        >
          <div className="relative">
            <Zap className="w-8 h-8 fill-white group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 bg-primary blur-lg opacity-0 group-hover:opacity-50 transition-opacity" />
          </div>
          <span>BREAKTHRU.AI</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-8 z-50">
          <button 
            onClick={() => setPage('contact')}
            className="hidden md:flex items-center gap-2 font-bold uppercase text-sm tracking-widest hover:text-primary transition-colors font-mono"
          >
            Connect <ArrowRight className="w-4 h-4" />
          </button>
          
          <button 
            className="p-2 hover:scale-110 transition-transform duration-300"
            onClick={() => setIsOpen(true)}
          >
            <div className="space-y-1.5 group">
              <div className="w-8 h-0.5 bg-foreground group-hover:bg-primary transition-colors" />
              <div className="w-6 h-0.5 bg-foreground ml-auto group-hover:bg-primary transition-colors" />
            </div>
          </button>
        </div>
      </nav>

      {/* Full Screen Menu Drawer */}
      <div className={cn(
        "fixed inset-0 z-[60] transition-transform duration-700 ease-[cubic-bezier(0.87,0,0.13,1)]",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[40px] border-l border-white/10" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 pointer-events-none" />

        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 md:right-12 p-4 text-foreground hover:rotate-90 transition-transform duration-300 z-10"
        >
          <X className="w-8 h-8" />
        </button>

        <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-24 max-w-7xl mx-auto w-full">
          <div className="space-y-6 max-w-4xl">
            {NAV_LINKS.map((link, i) => (
              <div 
                key={link.id}
                onClick={() => handleNav(link.id)}
                className="group cursor-pointer relative"
              >
                <div className="flex items-baseline gap-6 overflow-hidden">
                  <span className="text-sm font-mono text-primary/60 translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-300">0{i+1}</span>
                  <h2 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600 group-hover:from-white group-hover:to-white transition-all duration-300 uppercase tracking-tighter font-grotesk">
                    {link.name}
                  </h2>
                </div>
                {/* Hover Reveal Line */}
                <div className="h-[2px] w-0 bg-gradient-blue-violet mt-2 group-hover:w-full transition-all duration-700 ease-out opacity-0 group-hover:opacity-100" />
                
                {/* Hover Reveal Subtitle */}
                <p className="text-primary/80 text-xl font-light mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-x-10 group-hover:translate-x-14 font-grotesk">
                  {link.subtitle}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 pt-10 border-t border-white/10 flex flex-wrap gap-12">
            {PARTNERS.map((p, i) => (
               <div key={i} className="text-muted-foreground text-sm font-mono uppercase tracking-widest hover:text-foreground transition-colors cursor-default">{p.name}</div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
