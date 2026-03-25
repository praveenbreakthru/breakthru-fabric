import React from 'react';
import { Network, Handshake, ExternalLink, CheckCircle2 } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';

const ECOSYSTEM_PARTNERS = [
  {
    name: 'Databricks',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Databricks_Logo.png',
    tag: 'Data & AI Platform',
    color: '#FF3621',
    description: 'Unified analytics platform for data engineering, data science, and machine learning.',
    capabilities: ['Lakehouse Architecture', 'Delta Lake Implementation', 'MLflow & ML Ops', 'Spark Optimization']
  },
  {
    name: 'Snowflake',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Snowflake_Logo.svg/2560px-Snowflake_Logo.svg.png',
    tag: 'Data Cloud',
    color: '#29B5E8',
    description: 'Cloud-native data warehouse with near-infinite scalability and data sharing.',
    capabilities: ['Data Warehouse Modernization', 'Data Mesh Implementation', 'Snowpark Development', 'Data Sharing & Marketplace']
  },
  {
    name: 'Google Cloud',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg',
    tag: 'AI Infrastructure',
    color: '#4285F4',
    description: 'Enterprise cloud platform with leading AI/ML capabilities and global infrastructure.',
    capabilities: ['Vertex AI & GenAI', 'BigQuery Analytics', 'Cloud Infrastructure', 'Anthos Multi-cloud']
  },
  {
    name: 'Intellect Design',
    logo: 'https://www.intellectdesign.com/themes/developer_developer/images/logo.svg',
    tag: 'Digital Banking',
    color: '#E31837',
    description: 'Global leader in financial technology for banking, insurance, and capital markets.',
    capabilities: ['Core Banking Implementation', 'Digital Lending Platforms', 'Wealth Management', 'Payment Solutions']
  }
];

const EcosystemPage: React.FC = () => {
  return (
    <div className="pt-32 min-h-screen px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <SectionHeading>The Constellation</SectionHeading>
          <p className="text-2xl text-slate-300 font-light">
            We don't go alone. We integrate with the giants to deliver the holistic "Digital Fabric".
          </p>
        </div>

        {/* Strategic Alliances Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <Network className="w-8 h-8 text-primary" />
            <h3 className="text-3xl font-bold text-foreground">Strategic Alliances</h3>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Deep engineering partnerships where we don't just implement tools, we build on top of them.
          </p>
        </div>

        {/* Partner Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {ECOSYSTEM_PARTNERS.map((partner, i) => (
            <GlassCard key={i} className="p-8 relative overflow-hidden group" variant="dark">
              {/* Background Glow */}
              <div 
                className="absolute top-0 right-0 w-64 h-64 opacity-10 blur-3xl rounded-full transition-opacity group-hover:opacity-20"
                style={{ backgroundColor: partner.color }}
              />
              
              <div className="relative z-10">
                {/* Logo & Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center p-3 overflow-hidden">
                      <img 
                        src={partner.logo} 
                        alt={partner.name}
                        className="w-full h-full object-contain filter brightness-0 invert"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-foreground">{partner.name}</h4>
                      <div 
                        className="text-xs font-mono uppercase tracking-widest px-2 py-1 rounded-full inline-block mt-1"
                        style={{ backgroundColor: `${partner.color}20`, color: partner.color }}
                      >
                        {partner.tag}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6">{partner.description}</p>

                {/* Capabilities */}
                <div className="space-y-2">
                  {partner.capabilities.map((cap, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      {cap}
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* How We Partner Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          <GlassCard className="md:col-span-1 p-10 flex flex-col justify-center" variant="gradient">
            <Handshake className="w-12 h-12 text-primary mb-6" />
            <h3 className="text-2xl font-bold text-foreground mb-4">How We Partner</h3>
            <ul className="space-y-6">
              {[
                { title: "Co-Engineering", desc: "Joint IP development on partner platforms" },
                { title: "Implementation", desc: "Certified last-mile delivery specialists" },
                { title: "White-Label", desc: "Extended specialist pods for partner customers" }
              ].map((item, i) => (
                <li key={i} className="group">
                  <div className="font-bold text-foreground group-hover:text-primary transition-colors">{item.title}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="md:col-span-2 p-10" variant="dark">
            <h3 className="text-2xl font-bold text-foreground mb-6">Partner Value Proposition</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: 'Certified Engineers', value: '200+', desc: 'Across all partner platforms' },
                { title: 'Joint Customers', value: '50+', desc: 'Enterprise implementations' },
                { title: 'Avg. Implementation', value: '12 weeks', desc: 'Time to production' },
                { title: 'Customer Satisfaction', value: '4.9/5', desc: 'Partner CSAT score' }
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-primary">{stat.title}</div>
                  <div className="text-xs text-muted-foreground">{stat.desc}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Partner Categories */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Technology Categories</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: 'Cloud Infrastructure', partners: ['Google Cloud', 'AWS', 'Azure'] },
              { name: 'Data Platforms', partners: ['Snowflake', 'Databricks', 'Confluent'] },
              { name: 'AI/ML Platforms', partners: ['NVIDIA', 'OpenAI', 'Anthropic'] },
              { name: 'Industry Solutions', partners: ['Intellect Design', 'Mahat.ai', 'Temenos'] }
            ].map((cat, i) => (
              <GlassCard key={i} className="p-6 hover:border-primary/50 transition-colors">
                <div className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-3">Category 0{i+1}</div>
                <div className="font-bold text-lg text-foreground mb-4">{cat.name}</div>
                <div className="space-y-2">
                  {cat.partners.map((p, idx) => (
                    <div key={idx} className="text-sm text-slate-400 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {p}
                    </div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EcosystemPage;
