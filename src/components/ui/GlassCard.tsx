import React from 'react';
import { cn } from '@/lib/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  variant?: 'default' | 'light' | 'dark' | 'gradient';
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className, 
  hoverEffect = true, 
  variant = 'default',
  onClick 
}) => {
  const variants = {
    default: "bg-black/20 border-white/10",
    light: "bg-white/5 border-white/20",
    dark: "bg-black/60 border-white/5",
    gradient: "bg-gradient-to-br from-white/10 to-transparent border-white/10"
  };

  return (
    <div 
      onClick={onClick}
      className={cn(
        "rounded-[2rem] border backdrop-blur-xl transition-all duration-500 relative overflow-hidden group",
        variants[variant],
        "shadow-glass",
        hoverEffect && "hover:bg-white/10 hover:border-white/30 hover:shadow-glow-violet hover:-translate-y-1",
        onClick && "cursor-pointer",
        className
      )}
    >
      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none noise-overlay"
      />
      
      {/* Internal highlight for 3D glass effect */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
      
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;
