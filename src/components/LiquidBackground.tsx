import React from 'react';

const LiquidBackground: React.FC = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-background">
    {/* Global Noise */}
    <div className="absolute inset-0 opacity-[0.04] noise-overlay" />
    
    {/* Animated Blobs */}
    <div className="absolute top-[-10%] right-[-5%] w-[60vw] h-[60vw] bg-primary/20 rounded-full blur-[120px] animate-mesh-float mix-blend-screen opacity-60" />
    <div className="absolute bottom-[-10%] left-[-10%] w-[70vw] h-[70vw] bg-accent/15 rounded-full blur-[140px] animate-mesh-float animation-delay-2000 mix-blend-screen opacity-60" />
    <div className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse-slow mix-blend-screen opacity-40" />
  </div>
);

export default LiquidBackground;
