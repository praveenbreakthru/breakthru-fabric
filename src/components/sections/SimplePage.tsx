import React from 'react';
import { LucideIcon } from 'lucide-react';
import Button from '@/components/ui/BreakthruButton';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

interface SimplePageProps {
  title: string;
  subtitle: string;
  icon?: LucideIcon;
}

const SimplePage: React.FC<SimplePageProps> = ({ title, subtitle, icon: Icon }) => (
  <div className="pt-32 min-h-screen flex flex-col items-center justify-center text-center px-6 relative z-10">
    <div className="container max-w-5xl">
      <GlassCard className="p-12 md:p-24 flex flex-col items-center" variant="gradient">
        {Icon && (
          <div className="mb-10 p-8 rounded-full bg-white/5 border border-white/10 shadow-glow">
            <Icon className="w-16 h-16 text-primary" />
          </div>
        )}
        <SectionHeading>{title}</SectionHeading>
        <p className="text-2xl md:text-3xl text-slate-300 font-light max-w-3xl leading-relaxed mb-12">{subtitle}</p>
        <div className="flex flex-wrap justify-center gap-6">
          <Button variant="secondary">Learn More</Button>
          <Button>Contact Us</Button>
        </div>
      </GlassCard>
    </div>
  </div>
);

export default SimplePage;
