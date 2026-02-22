/*
 * Dashboard — Intelligence Hub Command Center
 * Asymmetric layout: hero metrics + brand grid + live activity
 * Dark navy, frosted glass, violet/teal accents
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package,
  Star, Zap, ArrowUpRight, ArrowDownRight, Clock, CheckCircle2,
  AlertTriangle, XCircle, ChevronRight, Activity, Brain, Eye
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { brands, tickets, signals, portfolioMetrics, playbooks, revenueHistory } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const HERO_BG = 'https://private-us-east-1.manuscdn.com/sessionFile/wkAPEHYNobXba6xvRlcjwL/sandbox/PgcZzQjVc1jD8RCvbSfR7X-img-1_1771797137000_na1fn_c2lnLWhlcm8tYmc.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvd2tBUEVIWU5vYlhiYTZ4dlJsY2p3TC9zYW5kYm94L1BnY1p6UWpWYzFqRDhSQ3ZiU2ZSN1gtaW1nLTFfMTc3MTc5NzEzNzAwMF9uYTFmbl9jMmxuTFdobGNtOHRZbWMucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=B5wq-0DeMIj5hs0nPSyafSEVtqp6NeiCtNUpkyqrWIqlh9MziZ~2Rv136XhAhNLHRbV14jKCEeFC8P0DCNUfmFI-rlM98dGWfd93pTrVPhvYV~KMrXx8McpGu2K1l19hZ4W5PEfbbWppCdY-6z6Oz2v-psT5X9KTVbEILFwRkfTOAK7DN6GQaz6XWxaeaWeGAlhjZUMHQiAr5S1cDFoeSJ1N3SDd32o-vljnJFasdNhNn4UD3fPM7KYKZz-uJdzEqGt2rw2jpGjTHfW7YWg6efkMogMTpRjpK44mgPsAnuBerAonFatNTyXiQJqFsw7CqzPQ-iiWu1IOTFCwhVRTSA__';

const CORTEX_IMG = 'https://private-us-east-1.manuscdn.com/sessionFile/wkAPEHYNobXba6xvRlcjwL/sandbox/PgcZzQjVc1jD8RCvbSfR7X-img-2_1771797122000_na1fn_c2lnLWNvcnRleC1tYXA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvd2tBUEVIWU5vYlhiYTZ4dlJsY2p3TC9zYW5kYm94L1BnY1p6UWpWYzFqRDhSQ3ZiU2ZSN1gtaW1nLTJfMTc3MTc5NzEyMjAwMF9uYTFmbl9jMmxuTFdOdmNuUmxlQzF0WVhBLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=C7lFcguC1V5C26bzkCHlAAAlVRDZ475r5yfFycMgk5MSwp3fQd7Kx2~GlGp7I2NgVnER7NqNBoXs-Er6mpfzFvu-fKtUXbN3c7jOudjNJ0G02ZvLPGoys-ZHzD8GKZtnSwmS1HSq5spEHtUpnaAoPqCO39owsJwMsQWTlhr80GtfWm~zWBQi2eXka0vuKFrARwo4aGbhqHvn1imtXzV0cnNA~utRZcWnKHDme58UW~R3aRtJTylEdQH764pj078UMnU1BNVqMVjgcyr5k~uzcR5YrWfnZqrA~0hCLJUaPok11hcxoylBKoL88M~9xL-I4vmvvijG8dDotJxFXkMndQ__';

function formatCurrency(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}

function formatNumber(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
}

function MetricCard({ label, value, delta, icon: Icon, format = 'currency' }: {
  label: string; value: number; delta?: number; icon: any; format?: 'currency' | 'number' | 'percent';
}) {
  const formatted = format === 'currency' ? formatCurrency(value) : format === 'percent' ? `${value}%` : formatNumber(value);
  const isPositive = delta && delta > 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-4 space-y-2"
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-muted-foreground">{label}</span>
        <Icon className="w-4 h-4 text-muted-foreground/50" />
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-semibold tracking-tight font-mono">{formatted}</span>
        {delta !== undefined && (
          <span className={cn(
            "text-xs font-mono flex items-center gap-0.5 pb-0.5",
            isPositive ? "text-[oklch(0.72_0.19_155)]" : "text-[oklch(0.65_0.22_15)]"
          )}>
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
    </motion.div>
  );
}

function BrandRow({ brand, index }: { brand: typeof brands[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03 }}
    >
      <Link href={`/brand/${brand.id}`}>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/40 transition-all duration-150 group cursor-pointer">
          <div className="w-1 h-8 rounded-full" style={{ backgroundColor: brand.color }} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium truncate">{brand.name}</span>
              <span className={cn(
                "w-1.5 h-1.5 rounded-full shrink-0",
                brand.health === 'healthy' ? "bg-[oklch(0.72_0.19_155)]" :
                brand.health === 'warning' ? "bg-[oklch(0.75_0.18_80)]" :
                "bg-[oklch(0.65_0.22_15)] pulse-live"
              )} />
            </div>
            <span className="text-[10px] text-muted-foreground font-mono">{brand.category}</span>
          </div>
          <div className="text-right shrink-0">
            <div className="text-sm font-mono">{formatCurrency(brand.metrics.revenue)}</div>
            <div className={cn(
              "text-[10px] font-mono",
              brand.metrics.revenueDelta > 0 ? "text-[oklch(0.72_0.19_155)]" : "text-[oklch(0.65_0.22_15)]"
            )}>
              {brand.metrics.revenueDelta > 0 ? '+' : ''}{brand.metrics.revenueDelta}%
            </div>
          </div>
          <div className="text-right shrink-0 w-16">
            <div className="text-sm font-mono">{brand.metrics.acos}%</div>
            <div className="text-[10px] text-muted-foreground font-mono">ACOS</div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-muted-foreground transition-colors" />
        </div>
      </Link>
    </motion.div>
  );
}

function IntelligenceFeed() {
  const pendingTickets = tickets.filter(t => t.status === 'pending');
  const recentSignals = signals.slice(0, 6);

  return (
    <div className="p-4 space-y-6">
      <div>
        <h3 className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground mb-3 flex items-center gap-2">
          <AlertTriangle className="w-3 h-3" />
          Pending Approval ({pendingTickets.length})
        </h3>
        <div className="space-y-2">
          {pendingTickets.slice(0, 5).map((ticket, i) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-3 space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span className={cn(
                  "text-[9px] font-mono px-1.5 py-0.5 rounded",
                  ticket.priority === 'critical' ? "bg-[oklch(0.65_0.22_15_/_15%)] text-[oklch(0.65_0.22_15)]" :
                  ticket.priority === 'high' ? "bg-[oklch(0.75_0.18_80_/_15%)] text-[oklch(0.75_0.18_80)]" :
                  "bg-accent text-muted-foreground"
                )}>
                  {ticket.priority.toUpperCase()}
                </span>
                <span className="text-[10px] text-muted-foreground font-mono">{ticket.brand}</span>
              </div>
              <p className="text-xs leading-relaxed">{ticket.title}</p>
              <div className="flex items-center gap-2 pt-1">
                <button className="text-[10px] font-mono px-2 py-1 rounded bg-[oklch(0.72_0.19_155_/_15%)] text-[oklch(0.72_0.19_155)] hover:bg-[oklch(0.72_0.19_155_/_25%)] transition-colors">
                  Approve
                </button>
                <button className="text-[10px] font-mono px-2 py-1 rounded bg-accent text-muted-foreground hover:bg-accent/80 transition-colors">
                  Review
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground mb-3 flex items-center gap-2">
          <Zap className="w-3 h-3" />
          Recent Signals
        </h3>
        <div className="space-y-1.5">
          {recentSignals.map((signal, i) => (
            <motion.div
              key={signal.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="flex gap-2.5 px-2 py-2 rounded-lg hover:bg-accent/30 transition-colors"
            >
              <div className={cn(
                "w-1 shrink-0 rounded-full mt-1",
                signal.severity === 'critical' ? "bg-[oklch(0.65_0.22_15)]" :
                signal.severity === 'warning' ? "bg-[oklch(0.75_0.18_80)]" :
                "bg-[oklch(0.55_0.25_290_/_50%)]"
              )} style={{ minHeight: '100%' }} />
              <div className="min-w-0">
                <p className="text-[11px] leading-relaxed text-foreground/80">{signal.message}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-mono text-muted-foreground">{signal.timestamp}</span>
                  <span className="text-[9px] font-mono text-[oklch(0.55_0.25_290_/_60%)]">{signal.source}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const healthyCount = brands.filter(b => b.health === 'healthy').length;
  const warningCount = brands.filter(b => b.health === 'warning').length;
  const criticalCount = brands.filter(b => b.health === 'critical').length;

  return (
    <DashboardLayout rightPanel={<IntelligenceFeed />}>
      {/* Hero Section with Cortex Visualization */}
      <div className="relative rounded-xl overflow-hidden mb-6" style={{ minHeight: '200px' }}>
        <div className="absolute inset-0">
          <img src={HERO_BG} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, oklch(0.12 0.025 260 / 90%) 0%, oklch(0.12 0.025 260 / 60%) 100%)' }} />
        </div>
        <div className="relative z-10 p-6 flex items-center gap-8">
          <div className="flex-1">
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl font-bold tracking-tight mb-1">
                Savage Intelligence Group
              </h1>
              <p className="text-sm text-muted-foreground mb-4">
                Autonomous Commerce Intelligence — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[oklch(0.72_0.19_155)] pulse-live" />
                  <span className="text-xs font-mono text-[oklch(0.72_0.19_155)]">{healthyCount} Healthy</span>
                </div>
                {warningCount > 0 && (
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-[oklch(0.75_0.18_80)]" />
                    <span className="text-xs font-mono text-[oklch(0.75_0.18_80)]">{warningCount} Warning</span>
                  </div>
                )}
                {criticalCount > 0 && (
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-[oklch(0.65_0.22_15)] pulse-live" />
                    <span className="text-xs font-mono text-[oklch(0.65_0.22_15)]">{criticalCount} Critical</span>
                  </div>
                )}
                <span className="text-[10px] font-mono text-muted-foreground ml-2">
                  <Brain className="w-3 h-3 inline mr-1" />
                  Cortex: 3 active workflows
                </span>
              </div>
            </motion.div>
          </div>
          <div className="hidden lg:block w-48 h-32 rounded-lg overflow-hidden opacity-60">
            <img src={CORTEX_IMG} alt="Cortex" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Portfolio Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <MetricCard label="Portfolio Revenue" value={portfolioMetrics.totalRevenue} delta={portfolioMetrics.totalRevenueDelta} icon={DollarSign} />
        <MetricCard label="Total Orders" value={portfolioMetrics.totalOrders} delta={12.4} icon={ShoppingCart} format="number" />
        <MetricCard label="Portfolio ACOS" value={portfolioMetrics.portfolioACOS} delta={-2.3} icon={TrendingDown} format="percent" />
        <MetricCard label="Ad Spend" value={portfolioMetrics.totalAdSpend} icon={Zap} />
      </div>

      {/* Revenue Chart + System Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 glass-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold">Portfolio Revenue Trend</h2>
            <span className="text-[10px] font-mono text-muted-foreground">Last 6 months</span>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueHistory}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.55 0.25 290)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.55 0.25 290)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
                <Tooltip
                  contentStyle={{ background: 'oklch(0.18 0.03 260)', border: '1px solid oklch(0.25 0.03 260)', borderRadius: '8px', fontSize: '12px' }}
                  labelStyle={{ color: 'oklch(0.60 0.02 260)' }}
                  formatter={(value: number) => [`$${(value / 1000000).toFixed(2)}M`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="oklch(0.55 0.25 290)" fill="url(#revenueGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Activity */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-semibold mb-4">System Activity</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-3.5 h-3.5 text-[oklch(0.72_0.15_180)]" />
                <span className="text-xs">Signals Processed</span>
              </div>
              <span className="text-sm font-mono font-semibold">{formatNumber(portfolioMetrics.signalsToday)}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)]" />
                <span className="text-xs">Auto-Executed</span>
              </div>
              <span className="text-sm font-mono font-semibold">312</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[oklch(0.75_0.18_80)]" />
                <span className="text-xs">Pending Review</span>
              </div>
              <span className="text-sm font-mono font-semibold">{tickets.filter(t => t.status === 'pending').length}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" />
                <span className="text-xs">Active Playbooks</span>
              </div>
              <span className="text-sm font-mono font-semibold">{playbooks.filter(p => p.status === 'graduated').length}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-[oklch(0.75_0.18_80)]" />
                <span className="text-xs">Avg Rating</span>
              </div>
              <span className="text-sm font-mono font-semibold">{portfolioMetrics.avgRating}</span>
            </div>
          </div>

          {/* Graduated Playbooks */}
          <div className="mt-5 pt-4 border-t border-border/30">
            <h3 className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground mb-2">Top Playbooks</h3>
            {playbooks.filter(p => p.status === 'graduated').slice(0, 3).map(pb => (
              <div key={pb.id} className="flex items-center justify-between py-1.5">
                <span className="text-[11px] truncate mr-2">{pb.name}</span>
                <span className="text-[10px] font-mono text-[oklch(0.72_0.19_155)]">{pb.winRate}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brand Portfolio Grid */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold">Brand Portfolio</h2>
          <span className="text-[10px] font-mono text-muted-foreground">{brands.length} brands managed</span>
        </div>
        <div className="divide-y divide-border/20">
          {brands.map((brand, i) => (
            <BrandRow key={brand.id} brand={brand} index={i} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
