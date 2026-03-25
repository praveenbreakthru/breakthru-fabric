import React, { useState } from 'react';
import { 
  Building2, 
  Factory, 
  Radio, 
  Stethoscope, 
  ShoppingCart, 
  Plane,
  Landmark,
  Zap,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/BreakthruButton';

const INDUSTRIES = [
  {
    id: 'bfsi',
    name: 'Banking & Financial Services',
    shortName: 'BFSI',
    icon: <Landmark className="w-8 h-8" />,
    color: 'from-blue-500 to-cyan-500',
    tagline: 'Rewiring the Vault',
    description: 'From neo-banking cores to real-time fraud detection. We build the infrastructure that moves money at the speed of thought.',
    capabilities: [
      'Core Banking Modernization',
      'Payment Rails & Gateways',
      'Fraud Detection & AML',
      'Wealth Management Platforms',
      'Regulatory Compliance Automation'
    ],
    stats: [
      { value: '40ms', label: 'Transaction Latency' },
      { value: '$2B+', label: 'Payments Processed' },
      { value: '99.99%', label: 'Uptime Achieved' }
    ],
    useCases: [
      'Digital-first neo-bank launch',
      'Legacy core migration to cloud',
      'AI-powered credit decisioning',
      'Open banking API ecosystems'
    ]
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industry 4.0',
    shortName: 'Manufacturing',
    icon: <Factory className="w-8 h-8" />,
    color: 'from-orange-500 to-amber-500',
    tagline: 'Ghost in the Machine',
    description: 'Smart factories that think. Predictive maintenance that sees the future. Supply chains that self-optimize.',
    capabilities: [
      'Digital Twin Implementation',
      'Predictive Maintenance AI',
      'Smart Factory Automation',
      'Supply Chain Optimization',
      'Quality Control Vision Systems'
    ],
    stats: [
      { value: '40%', label: 'Efficiency Gain' },
      { value: 'Zero', label: 'Unplanned Downtime' },
      { value: '100%', label: 'Traceability' }
    ],
    useCases: [
      'End-to-end MES implementation',
      'IoT sensor network deployment',
      'Computer vision quality inspection',
      'Real-time OEE dashboards'
    ]
  },
  {
    id: 'telecom',
    name: 'Telecommunications',
    shortName: 'Telecom',
    icon: <Radio className="w-8 h-8" />,
    color: 'from-violet-500 to-purple-500',
    tagline: 'Signal vs. Noise',
    description: 'Networks that heal themselves. Assets managed from the cloud. Customer experiences that just work.',
    capabilities: [
      'Network Operations Center (NOC)',
      'Remote Asset Management',
      'Customer Experience Platforms',
      '5G Infrastructure Enablement',
      'Predictive Network Analytics'
    ],
    stats: [
      { value: '99.99%', label: 'Network Uptime' },
      { value: '-30%', label: 'Truck Rolls' },
      { value: '40K+', label: 'Assets Managed' }
    ],
    useCases: [
      'TRAMS platform deployment',
      'AI-driven network optimization',
      'Self-service customer portals',
      'Drone-based asset inspection'
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    shortName: 'Healthcare',
    icon: <Stethoscope className="w-8 h-8" />,
    color: 'from-emerald-500 to-teal-500',
    tagline: 'Code Saves Lives',
    description: 'Interoperability that connects care. Analytics that predict outcomes. Platforms that scale patient access.',
    capabilities: [
      'EHR Integration & Interoperability',
      'Clinical Decision Support',
      'Telemedicine Platforms',
      'Medical Device Integration',
      'Regulatory Compliance (HIPAA/GDPR)'
    ],
    stats: [
      { value: '3x', label: 'Patient Throughput' },
      { value: '50%', label: 'Reduced Wait Times' },
      { value: '100%', label: 'HIPAA Compliant' }
    ],
    useCases: [
      'Unified patient data platform',
      'AI diagnostic assistants',
      'Remote patient monitoring',
      'Clinical trial management systems'
    ]
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    shortName: 'Retail',
    icon: <ShoppingCart className="w-8 h-8" />,
    color: 'from-pink-500 to-rose-500',
    tagline: 'Commerce, Reimagined',
    description: 'Unified commerce that spans channels. Personalization engines that convert. Logistics that deliver on promises.',
    capabilities: [
      'Unified Commerce Platforms',
      'Personalization & Recommendation AI',
      'Inventory & Fulfillment Optimization',
      'Customer Data Platforms (CDP)',
      'POS Modernization'
    ],
    stats: [
      { value: '2.5x', label: 'Conversion Rate' },
      { value: '45%', label: 'Cart Abandonment ↓' },
      { value: 'Real-time', label: 'Inventory Sync' }
    ],
    useCases: [
      'Headless commerce implementation',
      'AI-powered product recommendations',
      'Omnichannel order management',
      'Real-time pricing optimization'
    ]
  },
  {
    id: 'travel',
    name: 'Travel & Hospitality',
    shortName: 'Travel',
    icon: <Plane className="w-8 h-8" />,
    color: 'from-sky-500 to-blue-500',
    tagline: 'Experience Engineering',
    description: 'Booking engines that scale. Loyalty systems that engage. Operations that anticipate.',
    capabilities: [
      'Booking & Reservation Systems',
      'Revenue Management Platforms',
      'Loyalty & Rewards Programs',
      'Guest Experience Platforms',
      'Operational Intelligence'
    ],
    stats: [
      { value: '25%', label: 'Revenue Uplift' },
      { value: '4.8★', label: 'Guest Satisfaction' },
      { value: 'Millions', label: 'Bookings/Day' }
    ],
    useCases: [
      'Cloud-native booking platform',
      'Dynamic pricing engines',
      'Unified guest profiles',
      'Mobile-first concierge apps'
    ]
  }
];

const IndustriesPage: React.FC = () => {
  const [activeIndustry, setActiveIndustry] = useState(INDUSTRIES[0]);

  return (
    <div className="pt-32 min-h-screen px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <SectionHeading>Industries We Transform</SectionHeading>
          <p className="text-xl md:text-2xl text-muted-foreground font-light">
            Vertical expertise. Horizontal impact. We speak your domain language and write the code that moves it forward.
          </p>
        </div>

        {/* Industry Selector */}
        <div className="flex gap-3 overflow-x-auto pb-6 mb-12 scrollbar-hide snap-x">
          {INDUSTRIES.map((industry) => (
            <button
              key={industry.id}
              onClick={() => setActiveIndustry(industry)}
              className={`flex-shrink-0 snap-start px-6 py-4 rounded-2xl border transition-all duration-300 flex items-center gap-3 ${
                activeIndustry.id === industry.id
                  ? 'bg-white/10 border-white/30 text-foreground'
                  : 'bg-black/20 border-white/5 text-muted-foreground hover:bg-white/5 hover:border-white/10'
              }`}
            >
              <div className={`p-2 rounded-lg bg-gradient-to-br ${industry.color}`}>
                {React.cloneElement(industry.icon, { className: 'w-5 h-5 text-white' })}
              </div>
              <span className="font-medium whitespace-nowrap">{industry.shortName}</span>
            </button>
          ))}
        </div>

        {/* Active Industry Detail */}
        <div key={activeIndustry.id} className="animate-fade-in">
          
          {/* Hero Banner */}
          <GlassCard className="p-10 md:p-16 mb-8 relative overflow-hidden" variant="dark">
            <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
              <div className={`w-full h-full bg-gradient-to-br ${activeIndustry.color} rounded-full blur-3xl`} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${activeIndustry.color}`}>
                  {React.cloneElement(activeIndustry.icon, { className: 'w-8 h-8 text-white' })}
                </div>
                <div>
                  <div className="text-sm font-mono text-primary uppercase tracking-widest mb-1">Industry Focus</div>
                  <h2 className="text-3xl md:text-5xl font-bold text-foreground">{activeIndustry.name}</h2>
                </div>
              </div>
              <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mb-8">
                {activeIndustry.description}
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-mono text-foreground/80">{activeIndustry.tagline}</span>
              </div>
            </div>
          </GlassCard>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {activeIndustry.stats.map((stat, i) => (
              <GlassCard key={i} className="p-6 md:p-8 text-center" variant="light">
                <div className="text-3xl md:text-4xl font-black text-foreground mb-2">{stat.value}</div>
                <div className="text-xs font-mono text-primary uppercase tracking-widest">{stat.label}</div>
              </GlassCard>
            ))}
          </div>

          {/* Capabilities & Use Cases Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            
            {/* Capabilities */}
            <GlassCard className="p-8 md:p-10" variant="default">
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Building2 className="w-6 h-6 text-primary" />
                Core Capabilities
              </h3>
              <ul className="space-y-4">
                {activeIndustry.capabilities.map((cap, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            {/* Use Cases */}
            <GlassCard className="p-8 md:p-10" variant="gradient">
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6 text-primary" />
                Use Cases
              </h3>
              <ul className="space-y-4">
                {activeIndustry.useCases.map((uc, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground group cursor-default">
                    <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                    <span className="group-hover:text-foreground transition-colors">{uc}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

        </div>

        {/* CTA Section */}
        <div className="text-center py-16 border-t border-white/10">
          <h3 className="text-3xl font-bold text-foreground mb-4">Ready to Transform Your Industry?</h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Let's discuss how we can bring our vertical expertise to your specific challenges.
          </p>
          <Button>
            Start a Conversation <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

      </div>
    </div>
  );
};

export default IndustriesPage;
