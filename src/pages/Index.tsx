import React, { useState, useEffect } from 'react';
import LiquidBackground from '@/components/LiquidBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import StoriesPage from '@/components/sections/StoriesPage';
import ServicesPage from '@/components/sections/ServicesPage';
import IndustriesPage from '@/components/sections/IndustriesPage';
import EcosystemPage from '@/components/sections/EcosystemPage';
import AboutPage from '@/components/sections/AboutPage';
import CareersPage from '@/components/sections/CareersPage';
import ContactPage from '@/components/sections/ContactPage';

const Index: React.FC = () => {
  const [activePage, setActivePage] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  return (
    <div className="dark relative overflow-x-hidden text-foreground selection:bg-primary selection:text-primary-foreground font-grotesk">
      {/* Persistent Liquid Background */}
      <LiquidBackground />
      
      <Navbar activePage={activePage} setPage={setActivePage} />

      <main className="relative z-10">
        {activePage === 'home' && <HeroSection setPage={setActivePage} />}
        {activePage === 'stories' && <StoriesPage />}
        {activePage === 'services' && <ServicesPage />}
        {activePage === 'industries' && <IndustriesPage />}
        {activePage === 'ecosystem' && <EcosystemPage />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'careers' && <CareersPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>
    </div>
  );
};

export default Index;
