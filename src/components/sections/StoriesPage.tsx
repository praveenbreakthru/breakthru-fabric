import React, { useState } from 'react';
import { Zap, Code2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import GlassCard from '@/components/ui/GlassCard';
import { STORIES_DATA } from '@/data/constants';

const StoriesPage: React.FC = () => {
  const [activeStory, setActiveStory] = useState<keyof typeof STORIES_DATA>('finance');
  const story = STORIES_DATA[activeStory];

  return (
    <div className="pt-32 min-h-screen relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Story Selector */}
        <div className="flex gap-4 overflow-x-auto pb-8 mb-16 scrollbar-hide snap-x">
          {Object.entries(STORIES_DATA).map(([key, data]) => (
            <button
              key={key}
              onClick={() => setActiveStory(key as keyof typeof STORIES_DATA)}
              className={cn(
                "flex-shrink-0 snap-start px-8 py-6 rounded-3xl border transition-all duration-500 min-w-[280px] text-left relative overflow-hidden group backdrop-blur-xl",
                activeStory === key 
                  ? "bg-white/10 border-white/40 shadow-glow" 
                  : "bg-black/20 border-white/5 text-muted-foreground hover:bg-white/5 hover:border-white/20"
              )}
            >
              <div className="text-xs font-mono uppercase mb-3 opacity-60 flex items-center gap-2">
                <span className={cn("w-2 h-2 rounded-full", activeStory === key ? "bg-primary shadow-glow-blue" : "bg-muted-foreground")} />
                Episode: {key}
              </div>
              <div className="text-xl font-bold leading-tight mb-2 font-grotesk">{data.title}</div>
              {activeStory === key && (
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-blue-violet animate-loading-bar" style={{ width: '100%' }} />
              )}
            </button>
          ))}
        </div>

        {/* Main Narrative Area */}
        <div className="animate-fade-in" key={activeStory}>
          {/* Header Image */}
          <div className="relative h-[65vh] rounded-[3rem] overflow-hidden mb-20 group border border-white/10 shadow-2xl">
            <img 
              src={story.image} 
              alt={story.title}
              className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent flex items-end p-8 md:p-16">
              <div className="max-w-5xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/50 backdrop-blur-md text-primary font-mono text-xs rounded-full mb-8">
                  <Zap className="w-3 h-3" /> CASE STUDY 2024
                </div>
                <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight mb-4 leading-[0.9] text-foreground drop-shadow-2xl font-grotesk">
                  {story.tagline}
                </h1>
              </div>
            </div>
          </div>

          {/* Narrative Sections Grid */}
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start mb-32">
            
            {/* Left Sticky Nav */}
            <div className="lg:col-span-3 sticky top-32 hidden lg:flex flex-col gap-4">
              {['The Context', 'The Tech', 'The Grind', 'The Breakthru'].map((item, i) => (
                <div key={i} className="group flex items-center gap-4 py-2 cursor-default">
                   <div className="w-12 h-[1px] bg-white/20 group-hover:bg-primary group-hover:w-16 transition-all duration-300" />
                   <span className="text-sm font-mono text-muted-foreground group-hover:text-primary uppercase tracking-widest transition-colors">{item}</span>
                </div>
              ))}
            </div>

            {/* Right Content */}
            <div className="lg:col-span-9 space-y-20">
              
              {/* Domain Depth */}
              <GlassCard className="p-10 md:p-16" variant="dark">
                <div className="flex items-center gap-6 mb-8 border-b border-white/10 pb-8">
                   <div className="text-5xl font-black text-white/5 font-grotesk">01</div>
                   <h3 className="text-4xl font-bold text-primary font-grotesk">The Context</h3>
                </div>
                <p className="text-xl md:text-2xl leading-relaxed text-slate-200 font-light font-grotesk">
                  {story.sections.depth.text}
                </p>
              </GlassCard>

              {/* Tech Expertise */}
              <GlassCard className="p-10 md:p-16" variant="dark">
                 <div className="flex items-center gap-6 mb-8 border-b border-white/10 pb-8">
                   <div className="text-5xl font-black text-white/5 font-grotesk">02</div>
                   <h3 className="text-4xl font-bold text-accent font-grotesk">The Tech Stack</h3>
                 </div>
                 <p className="text-lg text-slate-300 leading-relaxed mb-10 font-grotesk text-xl">{story.sections.tech.text}</p>
                 <div className="flex flex-wrap gap-3">
                   {story.sections.tech.tags.map(tag => (
                     <div key={tag} className="group relative px-6 py-3 rounded-xl bg-white/5 border border-white/10 overflow-hidden cursor-default transition-all hover:bg-white/10">
                       <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                       <span className="relative z-10 text-sm font-mono text-primary flex items-center gap-2 uppercase tracking-wide">
                         <Code2 className="w-4 h-4" /> {tag}
                       </span>
                     </div>
                   ))}
                 </div>
              </GlassCard>

              {/* Ownership */}
              <GlassCard className="p-0 overflow-hidden" variant="default">
                <div className="grid md:grid-cols-2">
                  <div className="p-10 md:p-16 bg-gradient-to-br from-primary/20 to-accent/20 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
                    <div className="text-5xl font-black text-white/10 mb-4 font-grotesk">03</div>
                    <h3 className="text-4xl font-bold text-foreground mb-6 font-grotesk">The Grind</h3>
                    <div className="w-20 h-2 bg-gradient-blue-violet rounded-full" />
                  </div>
                  <div className="p-10 md:p-16 flex items-center bg-black/40">
                    <p className="text-xl text-slate-300 leading-relaxed font-grotesk">
                      {story.sections.ownership.text}
                    </p>
                  </div>
                </div>
              </GlassCard>

              {/* Outcomes */}
              <section>
                <div className="flex items-center gap-6 mb-10">
                   <div className="text-5xl font-black text-white/10 font-grotesk">04</div>
                   <h3 className="text-4xl font-bold text-green-300 font-grotesk">The Breakthru</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {story.sections.outcomes.stats.map((stat, i) => (
                    <GlassCard key={i} className="p-10 flex flex-col items-center justify-center text-center group" variant="light">
                      <div className="text-5xl md:text-6xl font-black text-foreground mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg font-grotesk">{stat.val}</div>
                      <div className="text-xs font-mono text-primary uppercase tracking-widest bg-primary/10 px-4 py-2 rounded-full border border-primary/30">{stat.label}</div>
                    </GlassCard>
                  ))}
                </div>
              </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoriesPage;
