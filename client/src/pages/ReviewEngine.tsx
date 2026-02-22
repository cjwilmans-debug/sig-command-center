/*
 * ReviewEngine — Perpetual Review Engine dashboard
 * Shows review acquisition metrics, solicitation pipeline, and sentiment analysis
 */
import { motion } from 'framer-motion';
import { Star, MessageSquare, Send, TrendingUp, Users, Zap, BarChart3 } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { brands } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const reviewPipeline = [
  { stage: 'Orders Eligible', count: 847, color: 'oklch(0.55 0.25 290)' },
  { stage: 'Solicitations Sent', count: 623, color: 'oklch(0.72 0.15 180)' },
  { stage: 'Reviews Received', count: 89, color: 'oklch(0.72 0.19 155)' },
  { stage: 'Positive (4-5★)', count: 74, color: 'oklch(0.75 0.18 80)' },
];

const weeklyReviews = [
  { week: 'W1', reviews: 42, solicitations: 312 },
  { week: 'W2', reviews: 56, solicitations: 348 },
  { week: 'W3', reviews: 48, solicitations: 290 },
  { week: 'W4', reviews: 71, solicitations: 410 },
  { week: 'W5', reviews: 63, solicitations: 380 },
  { week: 'W6', reviews: 89, solicitations: 423 },
];

const sentimentBreakdown = [
  { label: '5 Star', pct: 48, color: 'oklch(0.72 0.19 155)' },
  { label: '4 Star', pct: 28, color: 'oklch(0.72 0.15 180)' },
  { label: '3 Star', pct: 12, color: 'oklch(0.75 0.18 80)' },
  { label: '2 Star', pct: 7, color: 'oklch(0.75 0.18 80)' },
  { label: '1 Star', pct: 5, color: 'oklch(0.65 0.22 15)' },
];

const vineEnrollments = [
  { brand: 'Hydrofy', asin: 'B0CX7K2M1P', status: 'active', reviewsReceived: 12, target: 30 },
  { brand: 'Cognitea', asin: 'B0DY8L3N2Q', status: 'active', reviewsReceived: 8, target: 30 },
  { brand: 'Forward Farms', asin: 'B0EZ9M4O3R', status: 'pending', reviewsReceived: 0, target: 30 },
];

export default function ReviewEngine() {
  const totalReviews = brands.reduce((sum, b) => sum + b.metrics.reviewCount, 0);
  const avgRating = (brands.reduce((sum, b) => sum + b.metrics.avgRating, 0) / brands.length).toFixed(2);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight mb-1">Perpetual Review Engine</h1>
        <p className="text-sm text-muted-foreground">Automated review acquisition across all brands — SP-API, Vine, Brand Tailored Promotions</p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Reviews', value: totalReviews.toLocaleString(), icon: Star, accent: 'oklch(0.75 0.18 80)' },
          { label: 'Avg Rating', value: avgRating, icon: TrendingUp, accent: 'oklch(0.72 0.19 155)' },
          { label: 'Solicitations Today', value: '423', icon: Send, accent: 'oklch(0.72 0.15 180)' },
          { label: 'Conversion Rate', value: '14.3%', icon: MessageSquare, accent: 'oklch(0.55 0.25 290)' },
        ].map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">{m.label}</span>
              <m.icon className="w-4 h-4" style={{ color: m.accent }} />
            </div>
            <span className="text-2xl font-semibold font-mono">{m.value}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Review Acquisition Funnel */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-semibold mb-4">Acquisition Funnel (Today)</h2>
          <div className="space-y-3">
            {reviewPipeline.map((stage, i) => (
              <div key={stage.stage}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted-foreground">{stage.stage}</span>
                  <span className="text-sm font-mono font-semibold">{stage.count}</span>
                </div>
                <div className="w-full h-2 bg-accent rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(stage.count / reviewPipeline[0].count) * 100}%` }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: stage.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Trend */}
        <div className="lg:col-span-2 glass-card p-4">
          <h2 className="text-sm font-semibold mb-3">Weekly Review Acquisition</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyReviews}>
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: 'oklch(0.18 0.03 260)', border: '1px solid oklch(0.25 0.03 260)', borderRadius: '8px', fontSize: '11px' }} />
                <Bar dataKey="reviews" fill="oklch(0.72 0.19 155)" radius={[4, 4, 0, 0]} name="Reviews" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Sentiment Breakdown */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-semibold mb-4">Portfolio Sentiment (30d)</h2>
          <div className="space-y-2.5">
            {sentimentBreakdown.map(s => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="text-xs font-mono w-12 shrink-0">{s.label}</span>
                <div className="flex-1 h-3 bg-accent rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
                </div>
                <span className="text-xs font-mono text-muted-foreground w-8 text-right">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vine Enrollments */}
        <div className="glass-card p-4">
          <h2 className="text-sm font-semibold mb-4">Vine Enrollments</h2>
          <div className="space-y-3">
            {vineEnrollments.map(v => (
              <div key={v.asin} className="flex items-center gap-3 p-2.5 rounded-lg bg-accent/30">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">{v.brand}</span>
                    <span className={cn(
                      "text-[9px] font-mono px-1.5 py-0.5 rounded",
                      v.status === 'active' ? "bg-[oklch(0.72_0.19_155_/_15%)] text-[oklch(0.72_0.19_155)]" : "bg-[oklch(0.75_0.18_80_/_15%)] text-[oklch(0.75_0.18_80)]"
                    )}>
                      {v.status}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground">{v.asin}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono">{v.reviewsReceived}/{v.target}</div>
                  <div className="w-16 h-1.5 bg-accent rounded-full overflow-hidden mt-1">
                    <div className="h-full bg-[oklch(0.55_0.25_290)] rounded-full" style={{ width: `${(v.reviewsReceived / v.target) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
