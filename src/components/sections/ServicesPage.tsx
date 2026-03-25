import React from 'react';
import { Target, Briefcase, Cpu, Rocket, ArrowUpRight, Users, Building, Database, Brain, Layers, Crown } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

const ServicesPage: React.FC = () => {
  const pillars = [
    {
      title: "Strategy",
      desc: "We don't do 100-page decks. We do blueprints that compile.",
      icon: <Target className="w-10 h-10" />,
      color: "bg-gradient-blue-cyan",
      tags: ["Digital Roadmap", "ROI Modeling"],
      details: [
        "Digital Transformation Strategy",
        "Technology Due Diligence",
        "Architecture Assessment",
        "Cloud Migration Planning"
      ]
    },
    {
      title: "Data & AI",
      desc: "Turning data lakes into prediction engines. LLMs that actually work.",
      icon: <Brain className="w-10 h-10" />,
      color: "bg-gradient-violet-fuchsia",
      tags: ["Lakehouse", "GenAI Agents"],
      details: [
        "Data Platform Modernization",
        "GenAI & LLM Implementation",
        "ML Ops & Model Deployment",
        "Analytics & BI Platforms"
      ]
    },
    {
      title: "Engineering",
      desc: "Hardcore platform build. Microservices, cloud-native, high scale.",
      icon: <Cpu className="w-10 h-10" />,
      color: "bg-gradient-indigo-blue",
      tags: ["Cloud Native", "DevSecOps"],
      details: [
        "Platform Engineering",
        "API & Integration Layer",
        "DevSecOps & SRE",
        "Cloud Infrastructure"
      ]
    },
    {
      title: "Growth",
      desc: "White-labeled pods that extend your capability overnight.",
      icon: <Rocket className="w-10 h-10" />,
      color: "bg-gradient-emerald-teal",
      tags: ["Squads", "GCC Build"],
      details: [
        "Engineering Team Augmentation",
        "Global Capability Centers",
        "Managed Services",
        "Technology Partnerships"
      ]
    },
    {
      title: "Product / Platform Squads",
      desc: "Ecosystem partner professional services as a platform. Dedicated squads that operate as your extended product team.",
      icon: <Users className="w-10 h-10" />,
      color: "bg-gradient-to-br from-amber-500 to-orange-500",
      tags: ["Partner Services", "Product Teams"],
      details: [
        "Dedicated Product Squads",
        "Snowflake Professional Services",
        "Databricks Implementation",
        "Google Cloud Partner Delivery"
      ]
    },
    {
      title: "Family Office Transformations",
      desc: "Digital modernization for family offices. From legacy systems to unified wealth platforms.",
      icon: <Crown className="w-10 h-10" />,
      color: "bg-gradient-to-br from-yellow-500 to-amber-600",
      tags: ["Wealth Tech", "Private Banking"],
      details: [
        "Unified Wealth Platforms",
        "Portfolio Management Systems",
        "Family Governance Portals",
        "Multi-entity Consolidation"
      ]
    }
  ];

  return (
    <div className="pt-32 min-h-screen px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading>Capabilities</SectionHeading>
        <p className="text-center text-slate-300 max-w-2xl mx-auto mb-20 text-xl font-light">
          We don't just advise. We architect, build, and run.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <GlassCard key={i} className="p-0 group min-h-[420px] flex flex-col hover:border-white/30 transition-colors">
              <div className="p-8 md:p-10 flex-1 relative z-10 flex flex-col">
                <div className="mb-6 flex justify-between items-start">
                  <div className={`p-4 rounded-2xl ${p.color} shadow-lg shadow-white/5 group-hover:scale-110 transition-transform duration-500`}>
                     <div className="text-foreground">{p.icon}</div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-6 h-6 text-muted-foreground" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-3 font-grotesk">{p.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed mb-6 flex-1 font-light">{p.desc}</p>
                
                {/* Service Details */}
                <ul className="space-y-2 mb-6">
                  {p.details.map((detail, idx) => (
                    <li key={idx} className="text-sm text-slate-400 flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2">
                  {p.tags.map(t => (
                    <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-slate-300 uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Dynamic Gradient Background on Hover */}
              <div className={`absolute inset-0 ${p.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700 rounded-[2rem]`} />
            </GlassCard>
          ))}
        </div>

        {/* Service Process Section */}
        <div className="mt-32 mb-16">
          <h3 className="text-3xl font-bold text-foreground text-center mb-16">How We Deliver</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Discover', desc: 'Deep-dive into your domain, tech stack, and pain points.' },
              { step: '02', title: 'Architect', desc: 'Design systems that scale, not slide decks that gather dust.' },
              { step: '03', title: 'Build', desc: 'Agile squads shipping production code in 2-week sprints.' },
              { step: '04', title: 'Run', desc: 'We own the uptime. 24/7 SRE with outcome-based SLAs.' }
            ].map((phase, i) => (
              <GlassCard key={i} className="p-8 text-center relative overflow-hidden group" variant="light">
                <div className="text-5xl font-black text-white/5 absolute top-4 right-4 group-hover:text-primary/20 transition-colors">{phase.step}</div>
                <div className="relative z-10">
                  <h4 className="text-xl font-bold text-foreground mb-3">{phase.title}</h4>
                  <p className="text-sm text-muted-foreground">{phase.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
