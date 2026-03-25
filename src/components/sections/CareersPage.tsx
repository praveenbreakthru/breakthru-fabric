import React from 'react';
import { Users, Rocket, Code2, Brain, Globe, ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/BreakthruButton';

const OPEN_ROLES = [
  {
    title: 'Senior Data Engineer',
    team: 'Data & AI',
    location: 'Bengaluru / Remote',
    type: 'Full-time',
    tags: ['Snowflake', 'Databricks', 'Python']
  },
  {
    title: 'Platform Engineer',
    team: 'Engineering',
    location: 'Bengaluru',
    type: 'Full-time',
    tags: ['Kubernetes', 'Terraform', 'Go']
  },
  {
    title: 'GenAI Solutions Architect',
    team: 'Data & AI',
    location: 'Remote',
    type: 'Full-time',
    tags: ['LLMs', 'RAG', 'LangChain']
  },
  {
    title: 'Full Stack Developer',
    team: 'Product Squads',
    location: 'Bengaluru / Hyderabad',
    type: 'Full-time',
    tags: ['React', 'Node.js', 'TypeScript']
  },
  {
    title: 'DevOps Engineer',
    team: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    tags: ['AWS', 'CI/CD', 'Docker']
  },
  {
    title: 'Technical Consultant',
    team: 'Strategy',
    location: 'Dubai / Riyadh',
    type: 'Full-time',
    tags: ['Digital Transformation', 'BFSI']
  }
];

const CareersPage: React.FC = () => {
  return (
    <div className="pt-32 min-h-screen px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-foreground/80 uppercase tracking-widest">We're Hiring</span>
          </div>
          <SectionHeading>Join The Fabric</SectionHeading>
          <p className="text-xl md:text-2xl text-muted-foreground font-light">
            Build the future of enterprise technology. No corporate BS. Just impactful work with brilliant people.
          </p>
        </div>

        {/* Why Join Us */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: <Code2 className="w-8 h-8" />, title: 'Real Engineering', desc: 'Production code, not PowerPoints' },
            { icon: <Brain className="w-8 h-8" />, title: 'AI-Native', desc: 'Work with cutting-edge AI/ML' },
            { icon: <Globe className="w-8 h-8" />, title: 'Global Exposure', desc: 'Work with Fortune 500 clients' },
            { icon: <Rocket className="w-8 h-8" />, title: 'Fast Growth', desc: 'Ownership from day one' }
          ].map((perk, i) => (
            <GlassCard key={i} className="p-8 text-center group hover:-translate-y-2 transition-transform" variant="light">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/20 text-primary mb-6 group-hover:scale-110 transition-transform">
                {perk.icon}
              </div>
              <h4 className="text-xl font-bold text-foreground mb-2">{perk.title}</h4>
              <p className="text-muted-foreground text-sm">{perk.desc}</p>
            </GlassCard>
          ))}
        </div>

        {/* Culture Values */}
        <GlassCard className="p-10 md:p-16 mb-20" variant="dark">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">Our Culture</h3>
              <p className="text-lg text-muted-foreground mb-8">
                We're a collective of engineers, architects, and problem-solvers who believe that the best consulting happens in the terminal, not the boardroom.
              </p>
              <ul className="space-y-4">
                {[
                  'Pods & Squads: Small, autonomous teams',
                  'No hierarchy: Ideas win, not titles',
                  'Remote-first: Work from anywhere',
                  'Continuous learning: Upskill constantly'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '200+', label: 'Engineers' },
                { value: '3', label: 'Global Hubs' },
                { value: '50+', label: 'Enterprise Clients' },
                { value: '4.8★', label: 'Glassdoor Rating' }
              ].map((stat, i) => (
                <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Open Roles */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-6">
            <h3 className="text-3xl font-bold text-foreground">Open Positions</h3>
            <span className="text-muted-foreground font-mono">{OPEN_ROLES.length} roles</span>
          </div>
          
          <div className="space-y-4">
            {OPEN_ROLES.map((role, i) => (
              <GlassCard key={i} className="p-6 group hover:border-primary/30 transition-colors cursor-pointer" variant="default">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{role.title}</h4>
                      <span className="text-xs font-mono px-2 py-1 rounded-full bg-primary/20 text-primary uppercase">{role.type}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" /> {role.team}
                      </span>
                      <span className="flex items-center gap-1">
                        <Globe className="w-4 h-4" /> {role.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-wrap gap-2">
                      {role.tags.map((tag, idx) => (
                        <span key={idx} className="text-xs font-mono px-3 py-1 rounded-lg border border-white/10 bg-white/5 text-slate-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-16 border-t border-white/10">
          <h3 className="text-3xl font-bold text-foreground mb-4">Don't See Your Role?</h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            We're always looking for exceptional talent. Send us your profile and let's talk.
          </p>
          <Button>
            Submit Your Profile <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

      </div>
    </div>
  );
};

export default CareersPage;
