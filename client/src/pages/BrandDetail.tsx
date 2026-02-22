/*
 * BrandDetail — Deep dive into a single brand
 * Shows PPC, inventory, reviews, competitive intel, and recent tickets
 */
import { useParams, Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, ShoppingCart, DollarSign, BarChart3, Star, Package, Target, Eye } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { brands, tickets } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

function formatCurrency(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}

const fakeDailyData = Array.from({ length: 14 }, (_, i) => ({
  day: `Feb ${i + 8}`,
  revenue: Math.floor(8000 + Math.random() * 6000),
  adSpend: Math.floor(1200 + Math.random() * 1800),
}));

export default function BrandDetail() {
  const params = useParams<{ brandId: string }>();
  const brand = brands.find(b => b.id === params.brandId);

  if (!brand) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Brand not found</p>
        </div>
      </DashboardLayout>
    );
  }

  const brandTickets = tickets.filter(t => t.brand === brand.name).slice(0, 5);
  const m = brand.metrics;

  const pieData = [
    { name: 'Organic', value: 62, color: 'oklch(0.72 0.19 155)' },
    { name: 'PPC', value: 28, color: 'oklch(0.55 0.25 290)' },
    { name: 'External', value: 10, color: 'oklch(0.72 0.15 180)' },
  ];

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link href="/">
          <button className="p-2 rounded-lg hover:bg-accent transition-colors">
            <ArrowLeft className="w-4 h-4 text-muted-foreground" />
          </button>
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-3 h-10 rounded-full" style={{ backgroundColor: brand.color }} />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{brand.name}</h1>
            <p className="text-xs text-muted-foreground font-mono">{brand.category} — {brand.health.toUpperCase()}</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {brand.amazon && <span className="text-[9px] font-mono px-2 py-1 rounded bg-[oklch(0.75_0.18_80_/_15%)] text-[oklch(0.75_0.18_80)]">Amazon</span>}
          {brand.walmart && <span className="text-[9px] font-mono px-2 py-1 rounded bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.55_0.25_290)]">Walmart</span>}
          {brand.tiktok && <span className="text-[9px] font-mono px-2 py-1 rounded bg-[oklch(0.72_0.15_180_/_15%)] text-[oklch(0.72_0.15_180)]">TikTok</span>}
          {brand.target && <span className="text-[9px] font-mono px-2 py-1 rounded bg-[oklch(0.65_0.22_15_/_15%)] text-[oklch(0.65_0.22_15)]">Target+</span>}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-3 mb-6">
        {[
          { label: 'Revenue', value: formatCurrency(m.revenue), delta: m.revenueDelta, icon: DollarSign },
          { label: 'Orders', value: m.orders.toLocaleString(), delta: m.ordersDelta, icon: ShoppingCart },
          { label: 'ACOS', value: `${m.acos}%`, delta: m.acosDelta, icon: Target, invertDelta: true },
          { label: 'Ad Spend', value: formatCurrency(m.adSpend), icon: BarChart3 },
          { label: 'BSR', value: `#${m.bsr.toLocaleString()}`, delta: m.bsrDelta, icon: TrendingUp, invertDelta: true },
          { label: 'Reviews', value: m.reviewCount.toLocaleString(), icon: Star, extra: `${m.avgRating} avg` },
        ].map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass-card p-3.5"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">{metric.label}</span>
              <metric.icon className="w-3.5 h-3.5 text-muted-foreground/40" />
            </div>
            <div className="text-xl font-semibold font-mono tracking-tight">{metric.value}</div>
            {metric.delta !== undefined && (
              <span className={cn(
                "text-[10px] font-mono flex items-center gap-0.5 mt-1",
                (metric.invertDelta ? metric.delta < 0 : metric.delta > 0) ? "text-[oklch(0.72_0.19_155)]" : "text-[oklch(0.65_0.22_15)]"
              )}>
                {(metric.invertDelta ? metric.delta < 0 : metric.delta > 0) ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(metric.delta)}{metric.label === 'BSR' ? '' : '%'}
              </span>
            )}
            {metric.extra && <span className="text-[10px] text-muted-foreground font-mono mt-1 block">{metric.extra}</span>}
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 glass-card p-4">
          <h2 className="text-sm font-semibold mb-3">14-Day Performance</h2>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={fakeDailyData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.72 0.15 180)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.72 0.15 180)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="adGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.55 0.25 290)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.55 0.25 290)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: 'oklch(0.18 0.03 260)', border: '1px solid oklch(0.25 0.03 260)', borderRadius: '8px', fontSize: '11px' }} />
                <Area type="monotone" dataKey="revenue" stroke="oklch(0.72 0.15 180)" fill="url(#revGrad)" strokeWidth={2} name="Revenue" />
                <Area type="monotone" dataKey="adSpend" stroke="oklch(0.55 0.25 290)" fill="url(#adGrad)" strokeWidth={2} name="Ad Spend" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-4">
          <h2 className="text-sm font-semibold mb-3">Traffic Sources</h2>
          <div className="h-40 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value" strokeWidth={0}>
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'oklch(0.18 0.03 260)', border: '1px solid oklch(0.25 0.03 260)', borderRadius: '8px', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {pieData.map(d => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-[10px] font-mono text-muted-foreground">{d.name} {d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Info Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Inventory & Health */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-semibold mb-3">Inventory & Health</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Days of Inventory</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-1.5 bg-accent rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full", m.inventoryDays > 30 ? "bg-[oklch(0.72_0.19_155)]" : m.inventoryDays > 14 ? "bg-[oklch(0.75_0.18_80)]" : "bg-[oklch(0.65_0.22_15)]")}
                    style={{ width: `${Math.min(100, (m.inventoryDays / 60) * 100)}%` }}
                  />
                </div>
                <span className="text-sm font-mono">{m.inventoryDays}d</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Conversion Rate</span>
              <span className="text-sm font-mono">{m.conversionRate}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Sessions (30d)</span>
              <span className="text-sm font-mono">{(m.sessions / 1000).toFixed(0)}K</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Review Velocity (7d)</span>
              <span className="text-sm font-mono">+{Math.floor(m.reviewCount * 0.02)}/day</span>
            </div>
          </div>
        </div>

        {/* Recent Tickets */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-semibold mb-3">Recent Tickets</h2>
          <div className="space-y-2">
            {brandTickets.length === 0 && (
              <p className="text-xs text-muted-foreground py-4 text-center">No recent tickets for this brand</p>
            )}
            {brandTickets.map(ticket => (
              <div key={ticket.id} className="flex items-center gap-3 py-2 border-b border-border/20 last:border-0">
                <span className={cn(
                  "w-1.5 h-1.5 rounded-full shrink-0",
                  ticket.status === 'executed' ? "bg-[oklch(0.72_0.19_155)]" :
                  ticket.status === 'pending' ? "bg-[oklch(0.75_0.18_80)]" :
                  "bg-muted-foreground"
                )} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs truncate">{ticket.title}</p>
                  <span className="text-[9px] font-mono text-muted-foreground">{ticket.createdAt} — {ticket.doer}</span>
                </div>
                <span className={cn(
                  "text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0",
                  ticket.status === 'executed' ? "bg-[oklch(0.72_0.19_155_/_10%)] text-[oklch(0.72_0.19_155)]" :
                  ticket.status === 'pending' ? "bg-[oklch(0.75_0.18_80_/_10%)] text-[oklch(0.75_0.18_80)]" :
                  "bg-accent text-muted-foreground"
                )}>
                  {ticket.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
