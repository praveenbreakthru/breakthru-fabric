import React from 'react';
import { cn } from '@/lib/cn';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className, 
  onClick 
}) => {
  const baseStyle = "px-8 py-4 rounded-full font-bold tracking-wide transition-all duration-300 flex items-center gap-3 relative overflow-hidden group uppercase text-sm backdrop-blur-sm";
  
  const variants = {
    primary: "bg-white/90 text-background hover:bg-white hover:scale-105 shadow-glow-white hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]",
    secondary: "bg-white/10 border border-white/20 text-foreground hover:bg-white/20 hover:border-white/40",
    outline: "border border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
  };

  return (
    <button 
      onClick={onClick} 
      className={cn(baseStyle, variants[variant], className)}
    >
      <span className="relative z-10 flex items-center gap-2 font-grotesk">{children}</span>
      {/* Liquid sheen effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
    </button>
  );
};

export default Button;
