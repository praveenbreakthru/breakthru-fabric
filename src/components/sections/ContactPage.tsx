import React from 'react';
import Button from '@/components/ui/BreakthruButton';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

const ContactPage: React.FC = () => (
  <div className="pt-32 min-h-screen flex items-center justify-center px-6 relative z-10">
    <div className="w-full max-w-4xl">
      <SectionHeading>Let's Build</SectionHeading>
      <GlassCard className="p-10 md:p-16 space-y-10" variant="dark">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-sm font-mono text-primary uppercase tracking-widest pl-1">Identity</label>
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-foreground placeholder:text-foreground/20 focus:border-primary focus:bg-white/10 outline-none text-xl transition-all font-grotesk" 
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-mono text-primary uppercase tracking-widest pl-1">Coordinates</label>
            <input 
              type="email" 
              placeholder="email@company.com" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-foreground placeholder:text-foreground/20 focus:border-primary focus:bg-white/10 outline-none text-xl transition-all font-grotesk" 
            />
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-sm font-mono text-primary uppercase tracking-widest pl-1">The Mission</label>
          <textarea 
            rows={4} 
            placeholder="Tell us what we are building..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-foreground placeholder:text-foreground/20 focus:border-primary focus:bg-white/10 outline-none text-xl transition-all font-grotesk resize-none"
          />
        </div>
        <Button className="w-full justify-center py-6 text-xl">Initialize Sequence</Button>
      </GlassCard>
    </div>
  </div>
);

export default ContactPage;
