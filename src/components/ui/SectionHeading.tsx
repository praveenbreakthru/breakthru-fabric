import React from 'react';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  children: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  children, 
  align = 'center', 
  className 
}) => (
  <h2 className={cn(
    "text-4xl md:text-7xl font-black mb-12 tracking-tight uppercase relative z-10 font-grotesk",
    "text-gradient-heading",
    align === 'center' ? 'text-center' : 'text-left',
    className
  )}>
    {children}
  </h2>
);

export default SectionHeading;
