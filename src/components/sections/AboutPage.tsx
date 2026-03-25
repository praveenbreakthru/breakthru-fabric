import React from 'react';
import { Sparkles, CheckCircle2, Cpu, Briefcase, Globe, MapPin, Mail, Phone, Linkedin, Twitter } from 'lucide-react';
import Button from '@/components/ui/BreakthruButton';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 min-h-screen px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
               <Sparkles className="w-4 h-4 text-yellow-400" />
               <span className="text-sm font-mono text-foreground/80 uppercase tracking-widest">Since 2023</span>
            </div>
            <SectionHeading align="left">The Digital Fabric</SectionHeading>
            <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed mb-8">
              We exist in the gap between the slide-deck consultants and the body-shop system integrators. <br/><br/>
              <span className="text-foreground font-bold">We architect. We build. We run.</span>
            </p>
            <Button>Join The Fabric</Button>
          </div>
          <div className="relative">
             <GlassCard className="p-10 md:p-14 relative z-10" variant="dark">
                <h3 className="text-3xl font-bold text-foreground mb-8">Our Manifesto</h3>
                <ul className="space-y-6">
                  {[
                    "No slides without code.",
                    "Outcome over output.",
                    "We own the crash.",
                    "AI-Native from Day 0."
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-lg text-slate-200">
                       <CheckCircle2 className="w-6 h-6 text-primary" />
                       {item}
                    </li>
                  ))}
                </ul>
             </GlassCard>
             {/* Decorative Elements behind */}
             <div className="absolute top-[-20px] right-[-20px] w-full h-full border border-white/10 rounded-[2rem] -z-10" />
          </div>
        </div>

        {/* Leadership & Vision */}
        <div className="mb-24">
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard className="p-10" variant="gradient">
              <h3 className="text-2xl font-bold text-foreground mb-6">Our Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To become the definitive Digital Fabric for enterprises seeking transformation—not through PowerPoint, but through production-grade engineering that ships.
              </p>
            </GlassCard>
            <GlassCard className="p-10" variant="gradient">
              <h3 className="text-2xl font-bold text-foreground mb-6">Our Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Bridge the gap between strategy and execution. Combine consulting-grade domain expertise with engineering-grade delivery. Own outcomes, not just outputs.
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Global Footprint - Bento Grid */}
        <div className="mb-24">
           <div className="flex items-end justify-between mb-10 border-b border-white/10 pb-6">
              <h3 className="text-3xl font-bold text-foreground">Global Footprint</h3>
              <div className="text-muted-foreground font-mono">3 Hubs • 200+ Engineers</div>
           </div>
           
           <div className="grid md:grid-cols-3 gap-6">
              {[
                { 
                  region: "India", 
                  role: "Engineering HQ", 
                  cities: ["Bengaluru", "Mumbai", "Hyderabad"],
                  icon: <Cpu className="w-8 h-8 text-orange-400" /> 
                },
                { 
                  region: "GCC", 
                  role: "Client Engagement", 
                  cities: ["Dubai", "Riyadh"],
                  icon: <Briefcase className="w-8 h-8 text-green-400" /> 
                },
                { 
                  region: "Southeast Asia", 
                  role: "Regional Ops", 
                  cities: ["Kuala Lumpur", "Manila"],
                  icon: <Globe className="w-8 h-8 text-blue-400" /> 
                }
              ].map((loc, i) => (
                <GlassCard key={i} className="p-8 hover:-translate-y-2 transition-transform">
                   <div className="flex justify-between items-start mb-6">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">{loc.icon}</div>
                      <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">{loc.role}</div>
                   </div>
                   <h4 className="text-2xl font-bold text-foreground mb-4">{loc.region}</h4>
                   <div className="flex flex-wrap gap-2">
                      {loc.cities.map(city => (
                        <span key={city} className="text-sm text-muted-foreground px-3 py-1 border border-white/10 rounded-lg">{city}</span>
                      ))}
                   </div>
                </GlassCard>
              ))}
           </div>
        </div>

        {/* Culture Section */}
        <div className="text-center max-w-4xl mx-auto mb-24">
           <h3 className="text-3xl font-bold text-foreground mb-6">Built by Engineers, For Engineers</h3>
           <p className="text-xl text-muted-foreground mb-10">
             We operate in Pods & Squads. Small, autonomous teams with full ownership of the P&L and the API.
           </p>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Autonomy', 'Mastery', 'Purpose', 'Speed'].map((val, i) => (
                 <div key={i} className="p-4 border border-white/10 rounded-xl text-slate-300 font-mono text-sm uppercase tracking-widest hover:bg-white/5 hover:text-foreground transition-colors cursor-default">
                    {val}
                 </div>
              ))}
           </div>
        </div>

        {/* Company Address Section */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <MapPin className="w-8 h-8 text-primary" />
            <h3 className="text-3xl font-bold text-foreground">Corporate Office</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard className="p-10" variant="dark">
              <h4 className="text-xl font-bold text-foreground mb-6">Breakthru Enterprise Solutions Private Limited</h4>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-muted-foreground">
                      <p>WeWork Embassy TechVillage</p>
                      <p>Block L, Outer Ring Road</p>
                      <p>Devarabisanahalli, Bengaluru</p>
                      <p>Karnataka 560103, India</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                  <a href="mailto:hello@breakthru.ai" className="text-muted-foreground hover:text-primary transition-colors">
                    hello@breakthru.ai
                  </a>
                </div>
                
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">+91 80 4567 8900</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-10" variant="gradient">
              <h4 className="text-xl font-bold text-foreground mb-6">Connect With Us</h4>
              
              <div className="space-y-4 mb-8">
                <p className="text-muted-foreground">
                  Follow our journey and stay updated with the latest from Breakthru.
                </p>
              </div>
              
              <div className="flex gap-4">
                <a href="#" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                  <Linkedin className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
                <a href="#" className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                  <Twitter className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-sm text-muted-foreground">
                  <span className="font-mono">CIN:</span> U72900KA2023PTC123456
                </p>
              </div>
            </GlassCard>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
