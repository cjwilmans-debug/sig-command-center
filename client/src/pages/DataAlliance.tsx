/*
 * DataAlliance — The Data Alliance Dashboard (Enhanced)
 * Design: Intelligence Hub — dark navy, frosted glass, violet/teal accents
 *
 * Tabs:
 * 1. Network Growth — the flywheel visualization
 * 2. Category Benchmarks — anonymized competitive intelligence
 * 3. Keyword Arbitrage — cross-brand keyword opportunities
 * 4. Competitor Intel — alliance-wide threat monitoring
 * 5. Cross-Brand Insights — actionable intelligence
 * 6. Live Feed — real-time data contribution stream
 * 7. Alliance ROI — the dollar impact calculator
 * 8. Alliance Members — the network
 */
import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Network, TrendingUp, BarChart3, Users, Shield, Zap, Eye,
  ChevronDown, ChevronUp, ArrowUpRight, ArrowDownRight,
  Globe, UserPlus, CheckCircle2, Clock, Mail, AlertTriangle,
  Lightbulb, Target, Search as SearchIcon, Crosshair, Activity,
  DollarSign, ArrowRight, Swords, Radio, Database, Calculator,
  Play, Pause, Filter, Download
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import {
  allianceMembers, categoryBenchmarks, crossBrandInsights, networkGrowthData,
  allianceStats, AllianceMember, CrossBrandInsight,
  keywordArbitrageData, competitorIntelData, dataContributions, allianceROIData,
  contributionTypeLabels, KeywordArbitrage, CompetitorIntel, DataContribution
} from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid, ComposedChart, Line, Cell, RadarChart,
  Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';

// ─── Config ──────────────────────────────
const insightTypeConfig: Record<string, { label: string; color: string; icon: typeof Zap }> = {
  opportunity: { label: 'Opportunity', color: 'oklch(0.72 0.19 155)', icon: Lightbulb },
  threat: { label: 'Threat', color: 'oklch(0.65 0.22 15)', icon: AlertTriangle },
  trend: { label: 'Trend', color: 'oklch(0.55 0.25 290)', icon: TrendingUp },
  anomaly: { label: 'Anomaly', color: 'oklch(0.75 0.18 80)', icon: Eye },
};

const categoryColors: Record<string, string> = {
  'Food & Beverage': 'oklch(0.72 0.19 155)',
  'Health & Wellness': 'oklch(0.55 0.25 290)',
  'Outdoor & Sports': 'oklch(0.72 0.15 180)',
  'Beauty & Personal Care': 'oklch(0.70 0.18 340)',
  'Pet Supplies': 'oklch(0.75 0.18 80)',
  'Home & Garden': 'oklch(0.68 0.15 140)',
  'Electronics': 'oklch(0.60 0.20 250)',
};

const threatColors: Record<string, string> = {
  critical: 'oklch(0.65 0.22 15)',
  high: 'oklch(0.75 0.18 80)',
  medium: 'oklch(0.55 0.25 290)',
  low: 'oklch(0.60 0.02 260)',
};

const statusColors: Record<string, { bg: string; text: string }> = {
  untested: { bg: 'bg-accent', text: 'text-muted-foreground' },
  testing: { bg: 'bg-[oklch(0.75_0.18_80_/_12%)]', text: 'text-[oklch(0.75_0.18_80)]' },
  validated: { bg: 'bg-[oklch(0.55_0.25_290_/_12%)]', text: 'text-[oklch(0.55_0.25_290)]' },
  deployed: { bg: 'bg-[oklch(0.72_0.19_155_/_12%)]', text: 'text-[oklch(0.72_0.19_155)]' },
};

function formatNumber(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

function formatCurrency(n: number): string {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

// ─── Benchmark Bar ──────────────────────────────
function BenchmarkComparison({ label, allianceAvg, yours, unit, inverse }: {
  label: string; allianceAvg: number; yours: number; unit: string; inverse?: boolean;
}) {
  const isWinning = inverse ? yours < allianceAvg : yours > allianceAvg;
  const diff = inverse
    ? ((allianceAvg - yours) / allianceAvg * 100).toFixed(1)
    : ((yours - allianceAvg) / allianceAvg * 100).toFixed(1);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">{label}</span>
        <div className="flex items-center gap-1">
          {isWinning ? (
            <ArrowUpRight className="w-3 h-3 text-[oklch(0.72_0.19_155)]" />
          ) : (
            <ArrowDownRight className="w-3 h-3 text-[oklch(0.65_0.22_15)]" />
          )}
          <span className={cn("text-[10px] font-mono", isWinning ? "text-[oklch(0.72_0.19_155)]" : "text-[oklch(0.65_0.22_15)]")}>
            {isWinning ? '+' : ''}{diff}%
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] font-mono text-muted-foreground/60">Alliance Avg</span>
            <span className="text-xs font-mono text-muted-foreground">{allianceAvg}{unit}</span>
          </div>
          <div className="w-full h-2 bg-accent rounded-full overflow-hidden">
            <div className="h-full rounded-full bg-muted-foreground/30" style={{ width: `${Math.min((allianceAvg / Math.max(allianceAvg, yours) * 100), 100)}%` }} />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] font-mono text-muted-foreground/60">Your Brands</span>
            <span className="text-xs font-mono font-semibold" style={{ color: isWinning ? 'oklch(0.72 0.19 155)' : 'oklch(0.65 0.22 15)' }}>{yours}{unit}</span>
          </div>
          <div className="w-full h-2 bg-accent rounded-full overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${Math.min((yours / Math.max(allianceAvg, yours) * 100), 100)}%`, backgroundColor: isWinning ? 'oklch(0.72 0.19 155)' : 'oklch(0.65 0.22 15)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Insight Card ──────────────────────────────
function InsightCard({ insight }: { insight: CrossBrandInsight }) {
  const [expanded, setExpanded] = useState(false);
  const config = insightTypeConfig[insight.type];

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
          style={{ backgroundColor: `color-mix(in oklch, ${config.color} 12%, transparent)` }}>
          <config.icon className="w-4 h-4" style={{ color: config.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded"
              style={{ backgroundColor: `color-mix(in oklch, ${config.color} 12%, transparent)`, color: config.color }}>
              {config.label}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground">Confidence: {insight.confidence}%</span>
            {insight.actionTaken && (
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[oklch(0.72_0.19_155_/_12%)] text-[oklch(0.72_0.19_155)] flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5" /> Action Taken
              </span>
            )}
            <span className="text-[9px] font-mono text-muted-foreground/50 ml-auto">{insight.timestamp}</span>
          </div>
          <h3 className="text-sm font-medium mb-1.5">{insight.title}</h3>
          <div className="flex items-center gap-1.5 mb-2 flex-wrap">
            {insight.affectedBrands.map(brand => (
              <span key={brand} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/60 text-muted-foreground">{brand}</span>
            ))}
          </div>
          <button onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-[10px] font-mono text-[oklch(0.55_0.25_290)] hover:text-[oklch(0.65_0.20_290)] transition-colors">
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            {expanded ? 'Hide details' : 'Show details'}
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-2 p-3 rounded-lg bg-accent/40 border-l-2" style={{ borderColor: config.color }}>
                  <p className="text-xs leading-relaxed text-foreground/80">{insight.description}</p>
                </div>
                {!insight.actionTaken && (
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => toast.success('Action queued for execution')}
                      className="text-[10px] font-mono px-3 py-1.5 rounded-lg text-white transition-all hover:opacity-90" style={{ background: config.color }}>
                      Take Action
                    </button>
                    <button onClick={() => toast.info('Insight dismissed')}
                      className="text-[10px] font-mono px-3 py-1.5 rounded-lg bg-accent text-muted-foreground hover:text-foreground transition-colors">
                      Dismiss
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Member Row ──────────────────────────────
function MemberRow({ member, index }: { member: AllianceMember; index: number }) {
  const catColor = categoryColors[member.category] || 'oklch(0.60 0.02 260)';
  return (
    <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.02 }}
      className={cn("flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-accent/30", member.isOwned ? "bg-accent/10" : "bg-transparent")}>
      <div className={cn("w-2 h-2 rounded-full shrink-0",
        member.status === 'active' ? "bg-[oklch(0.72_0.19_155)]" : member.status === 'pending' ? "bg-[oklch(0.75_0.18_80)]" : "bg-muted-foreground/30")} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium truncate">{member.name}</span>
          {member.isOwned ? (
            <span className="text-[8px] font-mono px-1 py-0.5 rounded bg-[oklch(0.55_0.25_290_/_12%)] text-[oklch(0.55_0.25_290)]">SIG</span>
          ) : (
            <span className="text-[8px] font-mono px-1 py-0.5 rounded bg-accent text-muted-foreground">PARTNER</span>
          )}
        </div>
        <span className="text-[10px] font-mono" style={{ color: catColor }}>{member.category}</span>
      </div>
      <div className="hidden md:block text-right w-20">
        <span className="text-[10px] font-mono text-muted-foreground">{member.joinedDate}</span>
      </div>
      <div className="text-right w-16">
        <span className="text-xs font-mono font-medium">{member.dataPoints > 0 ? formatNumber(member.dataPoints) : '—'}</span>
      </div>
      <div className="w-20 hidden lg:block">
        {member.contributionScore > 0 ? (
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-accent rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{
                width: `${member.contributionScore}%`,
                backgroundColor: member.contributionScore > 85 ? 'oklch(0.72 0.19 155)' : member.contributionScore > 70 ? 'oklch(0.75 0.18 80)' : 'oklch(0.60 0.02 260)'
              }} />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground w-7">{member.contributionScore}</span>
          </div>
        ) : (
          <span className="text-[10px] font-mono text-muted-foreground/40">—</span>
        )}
      </div>
      <div className="w-16 text-right">
        <span className={cn("text-[9px] font-mono px-1.5 py-0.5 rounded",
          member.status === 'active' ? "bg-[oklch(0.72_0.19_155_/_12%)] text-[oklch(0.72_0.19_155)]" :
          member.status === 'pending' ? "bg-[oklch(0.75_0.18_80_/_12%)] text-[oklch(0.75_0.18_80)]" : "bg-accent text-muted-foreground")}>
          {member.status === 'active' ? 'Active' : member.status === 'pending' ? 'Pending' : 'Invited'}
        </span>
      </div>
    </motion.div>
  );
}

// ─── Main Page ──────────────────────────────
type TabType = 'overview' | 'benchmarks' | 'arbitrage' | 'competitors' | 'insights' | 'feed' | 'roi' | 'members';

export default function DataAlliance() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [insightFilter, setInsightFilter] = useState<string>('all');
  const [arbFilter, setArbFilter] = useState<string>('all');
  const [feedPaused, setFeedPaused] = useState(false);

  const stats = allianceStats;

  const filteredInsights = useMemo(() => {
    if (insightFilter === 'all') return crossBrandInsights;
    return crossBrandInsights.filter(i => i.type === insightFilter);
  }, [insightFilter]);

  const filteredBenchmarks = useMemo(() => {
    if (selectedCategory === 'all') return categoryBenchmarks;
    return categoryBenchmarks.filter(b => b.category === selectedCategory);
  }, [selectedCategory]);

  const filteredArbitrage = useMemo(() => {
    if (arbFilter === 'all') return keywordArbitrageData;
    return keywordArbitrageData.filter(k => k.status === arbFilter);
  }, [arbFilter]);

  const totalArbRevenue = keywordArbitrageData.reduce((sum, k) => sum + k.estimatedRevenue, 0);
  const totalROIDollarImpact = allianceROIData.reduce((sum, r) => sum + r.dollarImpact, 0);

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <Network className="w-6 h-6 text-[oklch(0.55_0.25_290)]" />
          <h1 className="text-2xl font-bold tracking-tight">Data Alliance</h1>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[oklch(0.55_0.25_290_/_12%)] text-[oklch(0.55_0.25_290)]">
            INVITATION ONLY
          </span>
        </div>
        <p className="text-sm text-muted-foreground">Cross-brand intelligence network. Every brand that joins makes the intelligence better for everyone. This is the moat.</p>
      </div>

      {/* Alliance Vital Signs */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 mb-6">
        {[
          { label: 'Alliance Brands', value: stats.totalBrands.toString(), sub: `${stats.ownedBrands} owned · ${stats.externalPartners} partners`, color: 'oklch(0.55 0.25 290)' },
          { label: 'Total Data Points', value: formatNumber(stats.totalDataPoints), sub: 'Anonymized & aggregated', color: 'oklch(0.72 0.15 180)' },
          { label: 'Insights This Month', value: stats.insightsThisMonth.toString(), sub: `+${stats.insightsDelta}% vs last month`, color: 'oklch(0.72 0.19 155)' },
          { label: 'Accuracy Boost', value: `+${stats.avgAccuracyBoost}%`, sub: 'vs single-brand baseline', color: 'oklch(0.75 0.18 80)' },
          { label: 'Arbitrage Pipeline', value: formatCurrency(totalArbRevenue), sub: `${keywordArbitrageData.length} opportunities`, color: 'oklch(0.72 0.15 180)' },
          { label: 'Alliance ROI Impact', value: formatCurrency(totalROIDollarImpact), sub: 'Annualized savings', color: 'oklch(0.55 0.25 290)' },
        ].map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="glass-card p-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-2">{m.label}</span>
            <span className="text-2xl font-semibold font-mono block" style={{ color: m.color }}>{m.value}</span>
            <span className="text-[10px] font-mono text-muted-foreground mt-1 block">{m.sub}</span>
          </motion.div>
        ))}
      </div>

      {/* Tab Navigation — scrollable */}
      <div className="flex items-center gap-1 mb-6 border-b border-border/30 pb-px overflow-x-auto scrollbar-hide">
        {([
          { key: 'overview', label: 'Network Growth', icon: TrendingUp },
          { key: 'benchmarks', label: 'Benchmarks', icon: BarChart3 },
          { key: 'arbitrage', label: 'Keyword Arbitrage', icon: Crosshair },
          { key: 'competitors', label: 'Competitor Intel', icon: Swords },
          { key: 'insights', label: 'Insights', icon: Lightbulb },
          { key: 'feed', label: 'Live Feed', icon: Radio },
          { key: 'roi', label: 'Alliance ROI', icon: Calculator },
          { key: 'members', label: 'Members', icon: Users },
        ] as const).map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-all border-b-2 -mb-px whitespace-nowrap",
              activeTab === tab.key ? "text-foreground border-[oklch(0.55_0.25_290)]" : "text-muted-foreground hover:text-foreground border-transparent"
            )}>
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* ─── TAB: Network Growth ─── */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-sm font-semibold">The Network Effect Flywheel</h2>
              <span className="text-[10px] font-mono text-muted-foreground">Sep 2025 — Feb 2026</span>
            </div>
            <p className="text-[10px] font-mono text-muted-foreground mb-4">More brands → More data → Better insights → Higher accuracy → More brands want in.</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={networkGrowthData}>
                  <defs>
                    <linearGradient id="brandsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.55 0.25 290)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.55 0.25 290)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="insightsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.72 0.19 155)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.72 0.19 155)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.03 260)" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'oklch(0.18 0.03 260)', border: '1px solid oklch(0.25 0.03 260)', borderRadius: '8px', fontSize: '11px' }} />
                  <Area yAxisId="left" type="monotone" dataKey="brands" stroke="oklch(0.55 0.25 290)" fill="url(#brandsGrad)" strokeWidth={2} name="Alliance Brands" />
                  <Area yAxisId="right" type="monotone" dataKey="insightsGenerated" stroke="oklch(0.72 0.19 155)" fill="url(#insightsGrad)" strokeWidth={2} name="Insights Generated" />
                  <Line yAxisId="right" type="monotone" dataKey="accuracyBoost" stroke="oklch(0.75 0.18 80)" strokeWidth={2} dot={{ r: 3 }} name="Accuracy Boost %" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h2 className="text-sm font-semibold mb-1">Data Volume Growth</h2>
              <p className="text-[10px] font-mono text-muted-foreground mb-4">Millions of anonymized data points fueling the intelligence engine.</p>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={networkGrowthData}>
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}M`} />
                    <Tooltip contentStyle={{ background: 'oklch(0.18 0.03 260)', border: '1px solid oklch(0.25 0.03 260)', borderRadius: '8px', fontSize: '11px' }} formatter={(v: number) => [`${v}M`, 'Data Points']} />
                    <Bar dataKey="dataPoints" fill="oklch(0.55 0.25 290)" radius={[4, 4, 0, 0]} name="Data Points (M)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="glass-card p-5">
              <h2 className="text-sm font-semibold mb-1">Why the Alliance Is the Moat</h2>
              <p className="text-[10px] font-mono text-muted-foreground mb-4">Intelligence that no single brand can access alone.</p>
              <div className="space-y-3 mt-2">
                {[
                  { icon: Globe, label: 'Category-wide CPC trends', desc: 'See price inflation before it hits your campaigns', color: 'oklch(0.55 0.25 290)' },
                  { icon: Target, label: 'Cross-brand keyword arbitrage', desc: 'Keywords that work for Brand A, untested by Brand B', color: 'oklch(0.72 0.19 155)' },
                  { icon: Shield, label: 'Competitor manipulation detection', desc: 'Spot fake review spikes across the entire network', color: 'oklch(0.65 0.22 15)' },
                  { icon: TrendingUp, label: 'Seasonal demand signals', desc: 'Aggregate search data predicts trends 2-4 weeks early', color: 'oklch(0.75 0.18 80)' },
                  { icon: Zap, label: 'Pricing tolerance intelligence', desc: 'Know exactly how much you can raise prices by category', color: 'oklch(0.72 0.15 180)' },
                ].map((item, i) => (
                  <motion.div key={item.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-accent/30 hover:bg-accent/50 transition-colors">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `color-mix(in oklch, ${item.color} 12%, transparent)` }}>
                      <item.icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                    </div>
                    <div>
                      <span className="text-xs font-medium block">{item.label}</span>
                      <span className="text-[10px] text-muted-foreground">{item.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB: Category Benchmarks ─── */}
      {activeTab === 'benchmarks' && (
        <div>
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="text-[10px] font-mono text-muted-foreground">Category:</span>
            {['all', ...Object.keys(categoryColors).filter(c => categoryBenchmarks.some(b => b.category === c))].map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)}
                className={cn("text-[10px] font-mono px-2.5 py-1 rounded-md transition-all",
                  selectedCategory === cat ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
                {cat === 'all' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredBenchmarks.map((bench, i) => (
              <motion.div key={bench.category} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="glass-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryColors[bench.category] }} />
                  <h3 className="text-sm font-semibold">{bench.category}</h3>
                  <span className="text-[9px] font-mono text-muted-foreground ml-auto">{bench.brandCount} brands in pool</span>
                </div>
                <div className="space-y-4">
                  <BenchmarkComparison label="ACOS" allianceAvg={bench.avgAcos} yours={bench.yourAcos} unit="%" inverse />
                  <BenchmarkComparison label="Conversion Rate" allianceAvg={bench.avgConversion} yours={bench.yourConversion} unit="%" />
                  <BenchmarkComparison label="CPC" allianceAvg={bench.avgCpc} yours={bench.yourCpc} unit="$" inverse />
                  <BenchmarkComparison label="Avg Rating" allianceAvg={bench.avgRating} yours={bench.yourRating} unit="" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ─── TAB: Keyword Arbitrage ─── */}
      {activeTab === 'arbitrage' && (
        <div>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono text-muted-foreground">Status:</span>
              {['all', 'untested', 'testing', 'validated', 'deployed'].map(s => (
                <button key={s} onClick={() => setArbFilter(s)}
                  className={cn("text-[10px] font-mono px-2.5 py-1 rounded-md transition-all",
                    arbFilter === s ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
                  {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
            <div className="glass-card px-3 py-1.5 flex items-center gap-2">
              <DollarSign className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)]" />
              <span className="text-[10px] font-mono text-muted-foreground">Pipeline value: <span className="text-foreground font-semibold">{formatCurrency(totalArbRevenue)}</span></span>
            </div>
          </div>

          <div className="space-y-2">
            {filteredArbitrage.map((arb, i) => (
              <motion.div key={arb.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="glass-card p-4">
                <div className="flex items-start gap-4">
                  {/* Keyword */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-sm font-semibold font-mono">"{arb.keyword}"</span>
                      <span className={cn("text-[9px] font-mono px-1.5 py-0.5 rounded", statusColors[arb.status].bg, statusColors[arb.status].text)}>
                        {arb.status.toUpperCase()}
                      </span>
                      <span className={cn("text-[9px] font-mono px-1.5 py-0.5 rounded",
                        arb.opportunity === 'high' ? "bg-[oklch(0.72_0.19_155_/_12%)] text-[oklch(0.72_0.19_155)]" : "bg-accent text-muted-foreground")}>
                        {arb.opportunity.toUpperCase()} OPP
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground/80">{arb.sourceBrand}</span>
                      <ArrowRight className="w-3 h-3 text-[oklch(0.55_0.25_290)]" />
                      <span className="font-medium text-foreground/80">{arb.targetBrand}</span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex items-center gap-4 text-right shrink-0">
                    <div>
                      <span className="text-[9px] font-mono text-muted-foreground block">CVR</span>
                      <span className="text-sm font-mono font-semibold text-[oklch(0.72_0.19_155)]">{arb.sourceConversion}%</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-muted-foreground block">CPC</span>
                      <span className="text-sm font-mono font-semibold">${arb.sourceCpc}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-muted-foreground block">Volume</span>
                      <span className="text-sm font-mono font-semibold">{formatNumber(arb.estimatedVolume)}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-muted-foreground block">Est. Rev</span>
                      <span className="text-sm font-mono font-semibold text-[oklch(0.72_0.19_155)]">{formatCurrency(arb.estimatedRevenue)}</span>
                    </div>
                    {arb.status === 'untested' && (
                      <button onClick={() => toast.success(`Testing "${arb.keyword}" for ${arb.targetBrand}`)}
                        className="text-[10px] font-mono px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] text-white hover:opacity-90 transition-all">
                        Test
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="glass-card p-4 mt-4 border-l-2 border-[oklch(0.72_0.19_155)]">
            <div className="flex items-center gap-2 mb-1">
              <Crosshair className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)]" />
              <span className="text-xs font-semibold">How Keyword Arbitrage Works</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              The alliance identifies keywords that convert well for one brand but are completely untested by another brand in a different (non-competing) category. Because these keywords are proven converters with known CPCs, the risk of testing them is near zero. This is intelligence that <span className="text-foreground font-medium">no single brand could ever discover alone</span>.
            </p>
          </motion.div>
        </div>
      )}

      {/* ─── TAB: Competitor Intel ─── */}
      {activeTab === 'competitors' && (
        <div>
          <p className="text-[10px] font-mono text-muted-foreground mb-4">Alliance-wide competitor monitoring. Threats detected across the entire network are correlated and escalated.</p>
          <div className="space-y-3">
            {competitorIntelData.map((comp, i) => (
              <motion.div key={comp.competitor} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="glass-card p-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `color-mix(in oklch, ${threatColors[comp.threatLevel]} 12%, transparent)` }}>
                    <Swords className="w-5 h-5" style={{ color: threatColors[comp.threatLevel] }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-semibold">{comp.competitor}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded"
                        style={{ backgroundColor: `color-mix(in oklch, ${threatColors[comp.threatLevel]} 12%, transparent)`, color: threatColors[comp.threatLevel] }}>
                        {comp.threatLevel.toUpperCase()} THREAT
                      </span>
                      <span className="text-[10px] font-mono" style={{ color: categoryColors[comp.category] }}>{comp.category}</span>
                      <span className="text-[9px] font-mono text-muted-foreground/50 ml-auto">{comp.lastActivity}</span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-3">
                      <div>
                        <span className="text-[9px] font-mono text-muted-foreground block">Review Velocity</span>
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-mono font-semibold">{comp.reviewVelocity}/day</span>
                          <span className={cn("text-[9px] font-mono", comp.reviewVelocityDelta > 100 ? "text-[oklch(0.65_0.22_15)]" : "text-muted-foreground")}>
                            +{comp.reviewVelocityDelta}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-muted-foreground block">Est. Ad Spend</span>
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-mono font-semibold">{formatCurrency(comp.estimatedAdSpend)}</span>
                          <span className={cn("text-[9px] font-mono", comp.adSpendDelta > 0 ? "text-[oklch(0.75_0.18_80)]" : "text-[oklch(0.72_0.19_155)]")}>
                            {comp.adSpendDelta > 0 ? '+' : ''}{comp.adSpendDelta}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-muted-foreground block">Listing Changes</span>
                        <span className="text-sm font-mono font-semibold">{comp.listingChanges}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-muted-foreground block">Price Changes</span>
                        <span className="text-sm font-mono font-semibold">{comp.priceChanges}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-muted-foreground block">BSR Trend</span>
                        <span className={cn("text-sm font-mono font-semibold",
                          comp.bsrTrend === 'rising' ? "text-[oklch(0.65_0.22_15)]" :
                          comp.bsrTrend === 'falling' ? "text-[oklch(0.72_0.19_155)]" : "text-muted-foreground")}>
                          {comp.bsrTrend === 'rising' ? '↑ Rising' : comp.bsrTrend === 'falling' ? '↓ Falling' : '— Stable'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="text-[9px] font-mono text-muted-foreground">Affects:</span>
                      {comp.affectedBrands.map(brand => (
                        <span key={brand} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/60 text-muted-foreground">{brand}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ─── TAB: Cross-Brand Insights ─── */}
      {activeTab === 'insights' && (
        <div>
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="text-[10px] font-mono text-muted-foreground">Type:</span>
            {['all', ...Object.keys(insightTypeConfig)].map(type => (
              <button key={type} onClick={() => setInsightFilter(type)}
                className={cn("text-[10px] font-mono px-2.5 py-1 rounded-md transition-all",
                  insightFilter === type ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
                {type === 'all' ? 'All' : insightTypeConfig[type].label}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {filteredInsights.map(insight => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </div>
      )}

      {/* ─── TAB: Live Feed ─── */}
      {activeTab === 'feed' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className={cn("w-2 h-2 rounded-full", feedPaused ? "bg-[oklch(0.75_0.18_80)]" : "bg-[oklch(0.72_0.19_155)] animate-pulse")} />
              <span className="text-[10px] font-mono text-muted-foreground">{feedPaused ? 'Feed paused' : 'Live — receiving data contributions'}</span>
            </div>
            <button onClick={() => { setFeedPaused(!feedPaused); toast.info(feedPaused ? 'Feed resumed' : 'Feed paused'); }}
              className="flex items-center gap-1.5 text-[10px] font-mono px-3 py-1.5 rounded-lg bg-accent text-muted-foreground hover:text-foreground transition-colors">
              {feedPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              {feedPaused ? 'Resume' : 'Pause'}
            </button>
          </div>

          <div className="space-y-1.5">
            {dataContributions.map((dc, i) => {
              const typeConfig = contributionTypeLabels[dc.type];
              return (
                <motion.div key={dc.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: typeConfig.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{dc.brand}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded" style={{
                        backgroundColor: `color-mix(in oklch, ${typeConfig.color} 12%, transparent)`, color: typeConfig.color
                      }}>{typeConfig.label}</span>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <div>
                      <span className="text-[9px] font-mono text-muted-foreground block">Data Points</span>
                      <span className="text-xs font-mono font-semibold">{formatNumber(dc.dataPoints)}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-muted-foreground block">Quality</span>
                      <span className={cn("text-xs font-mono font-semibold",
                        dc.quality >= 95 ? "text-[oklch(0.72_0.19_155)]" : dc.quality >= 90 ? "text-[oklch(0.75_0.18_80)]" : "text-muted-foreground"
                      )}>{dc.quality}%</span>
                    </div>
                    <span className="text-[9px] font-mono text-muted-foreground/50 w-16 text-right">{dc.timestamp}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="glass-card p-4 mt-4">
            <h3 className="text-xs font-semibold mb-3">Contribution Breakdown (Last 24h)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(contributionTypeLabels).map(([key, config]) => {
                const count = dataContributions.filter(d => d.type === key).length;
                const totalPts = dataContributions.filter(d => d.type === key).reduce((s, d) => s + d.dataPoints, 0);
                return (
                  <div key={key} className="flex items-center gap-2 p-2 rounded-lg bg-accent/20">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: config.color }} />
                    <div>
                      <span className="text-[10px] font-mono font-medium block">{config.label}</span>
                      <span className="text-[9px] font-mono text-muted-foreground">{count} streams · {formatNumber(totalPts)} pts</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB: Alliance ROI ─── */}
      {activeTab === 'roi' && (
        <div>
          <div className="glass-card p-5 mb-4">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-sm font-semibold">Alliance ROI Calculator</h2>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-muted-foreground">Total annualized impact:</span>
                <span className="text-lg font-mono font-bold text-[oklch(0.72_0.19_155)]">{formatCurrency(totalROIDollarImpact)}</span>
              </div>
            </div>
            <p className="text-[10px] font-mono text-muted-foreground mb-6">Measured improvement across all managed brands since joining the Data Alliance.</p>

            <div className="space-y-4">
              {allianceROIData.map((roi, i) => (
                <motion.div key={roi.metric} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                  className="p-4 rounded-lg bg-accent/20">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium">{roi.metric}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[oklch(0.72_0.19_155_/_12%)] text-[oklch(0.72_0.19_155)]">
                        +{roi.improvement.toFixed(1)}% improvement
                      </span>
                      <span className="text-sm font-mono font-bold text-[oklch(0.72_0.19_155)]">{formatCurrency(roi.dollarImpact)}/yr</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] font-mono text-muted-foreground/60">Before Alliance</span>
                        <span className="text-xs font-mono text-muted-foreground">{roi.beforeAlliance}{roi.unit}</span>
                      </div>
                      <div className="w-full h-3 bg-accent rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-muted-foreground/20"
                          style={{ width: `${(roi.beforeAlliance / Math.max(roi.beforeAlliance, roi.afterAlliance)) * 100}%` }} />
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[oklch(0.55_0.25_290)] shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] font-mono text-muted-foreground/60">After Alliance</span>
                        <span className="text-xs font-mono font-semibold text-[oklch(0.72_0.19_155)]">{roi.afterAlliance}{roi.unit}</span>
                      </div>
                      <div className="w-full h-3 bg-accent rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-[oklch(0.72_0.19_155)]"
                          style={{ width: `${(roi.afterAlliance / Math.max(roi.beforeAlliance, roi.afterAlliance)) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="glass-card p-4 border-l-2 border-[oklch(0.55_0.25_290)]">
            <div className="flex items-center gap-2 mb-1">
              <Calculator className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" />
              <span className="text-xs font-semibold">The Math</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              The alliance costs nothing to operate — data sharing is automated and anonymized. The <span className="text-foreground font-medium">{formatCurrency(totalROIDollarImpact)}/year</span> in measurable improvements represents infinite ROI. Every new brand that joins increases the intelligence pool, which increases the accuracy, which increases the dollar impact. This is the flywheel in dollar terms.
            </p>
          </motion.div>
        </div>
      )}

      {/* ─── TAB: Alliance Members ─── */}
      {activeTab === 'members' && (
        <div>
          <div className="flex items-center gap-4 mb-4 flex-wrap">
            <div className="glass-card px-3 py-2 flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" />
              <span className="text-[10px] font-mono text-muted-foreground"><span className="text-foreground">{allianceStats.ownedBrands}</span> SIG-managed</span>
            </div>
            <div className="glass-card px-3 py-2 flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-[oklch(0.72_0.15_180)]" />
              <span className="text-[10px] font-mono text-muted-foreground"><span className="text-foreground">{allianceStats.externalPartners}</span> external partners</span>
            </div>
            <div className="glass-card px-3 py-2 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[oklch(0.75_0.18_80)]" />
              <span className="text-[10px] font-mono text-muted-foreground"><span className="text-foreground">{allianceStats.pendingBrands}</span> pending</span>
            </div>
            <div className="glass-card px-3 py-2 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-[10px] font-mono text-muted-foreground"><span className="text-foreground">{allianceStats.invitedBrands}</span> invited</span>
            </div>
            <button onClick={() => toast.success('Invitation sent')}
              className="ml-auto flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90"
              style={{ background: 'oklch(0.55 0.25 290)' }}>
              <UserPlus className="w-3.5 h-3.5" /> Invite Brand
            </button>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 text-[9px] font-mono uppercase tracking-[0.1em] text-muted-foreground/60 border-b border-border/20">
            <div className="w-2" /><div className="flex-1">Brand</div>
            <div className="hidden md:block text-right w-20">Joined</div>
            <div className="text-right w-16">Data Pts</div>
            <div className="w-20 hidden lg:block">Score</div>
            <div className="w-16 text-right">Status</div>
          </div>
          <div className="space-y-0.5 mt-1">
            {allianceMembers.map((member, i) => (
              <MemberRow key={member.id} member={member} index={i} />
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="glass-card p-4 mt-4 border-l-2 border-[oklch(0.72_0.19_155)]">
            <div className="flex items-center gap-2 mb-1">
              <Network className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)]" />
              <span className="text-xs font-semibold">Metcalfe's Law in Action</span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              The value of the network grows proportional to the square of its members. At 17 brands, the network has <span className="text-foreground font-medium">289 possible intelligence connections</span>. At 50 brands, that becomes 2,500. At 100, it's 10,000. This is why the alliance is the moat no competitor can replicate.
            </p>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
}
