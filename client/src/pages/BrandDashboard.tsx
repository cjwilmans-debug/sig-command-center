/*
 * Brand Dashboard — Individual brand overview
 * Shows KPIs, revenue chart, top ASINs, active campaigns, recent activity
 */
import { useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { brands } from '@/lib/mockData';

const revenueData = Array.from({ length: 30 }, (_, i) => ({
  date: `Feb ${i + 1}`,
  revenue: Math.floor(Math.random() * 8000 + 12000),
}));
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import {
  Building2, TrendingUp, TrendingDown, DollarSign, ShoppingCart,
  Star, Eye, BarChart3, ArrowRight, Package, Target, Zap
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

export default function BrandDashboard() {
  const { selectedBrandId } = useBrand();

  const selectedBrand = useMemo(() => {
    if (selectedBrandId) return brands.find(b => b.id === selectedBrandId);
    return null;
  }, [selectedBrandId]);

  const displayBrands = selectedBrand ? [selectedBrand] : brands;

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
            {selectedBrand ? selectedBrand.name : 'All Brands'}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {selectedBrand ? `Brand performance overview for ${selectedBrand.name}` : 'Select a brand from the top bar or browse all brands below'}
          </p>
        </div>

        {/* Single Brand View */}
        {selectedBrand && (
          <div className="space-y-5">
            {/* KPI Row */}
            <div className="grid grid-cols-5 gap-3">
              {[
                { label: 'Monthly Revenue', value: `$${(selectedBrand.metrics.revenue / 1000).toFixed(0)}K`, change: `${selectedBrand.metrics.revenueDelta > 0 ? '+' : ''}${selectedBrand.metrics.revenueDelta}%`, up: selectedBrand.metrics.revenueDelta > 0, icon: DollarSign },
                { label: 'Orders', value: selectedBrand.metrics.orders.toLocaleString(), change: `${selectedBrand.metrics.ordersDelta > 0 ? '+' : ''}${selectedBrand.metrics.ordersDelta}%`, up: selectedBrand.metrics.ordersDelta > 0, icon: ShoppingCart },
                { label: 'ACOS', value: `${selectedBrand.metrics.acos}%`, change: `${selectedBrand.metrics.acosDelta}%`, up: selectedBrand.metrics.acosDelta < 0, icon: Target },
                { label: 'Conv Rate', value: `${selectedBrand.metrics.conversionRate}%`, change: '+0.3%', up: true, icon: Star },
                { label: 'Reviews', value: selectedBrand.metrics.reviewCount.toLocaleString(), change: '+47', up: true, icon: Eye },
              ].map((kpi, i) => (
                <motion.div key={kpi.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                  <div className="flex items-center justify-between mb-2">
                    <kpi.icon className="w-4 h-4 text-muted-foreground" />
                    <span className={cn("text-[10px] font-medium flex items-center gap-0.5",
                      kpi.up ? "text-[oklch(0.72_0.19_155)]" : "text-[oklch(0.65_0.22_15)]")}>
                      {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {kpi.change}
                    </span>
                  </div>
                  <div className="text-xl font-bold">{kpi.value}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{kpi.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Revenue Chart */}
            <div className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              <h3 className="text-sm font-semibold mb-3">Revenue Trend (30 Days)</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="brandRevGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={selectedBrand.color} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={selectedBrand.color} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" tick={{ fontSize: 9, fill: 'oklch(0.55 0.016 286)' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: 'oklch(0.55 0.016 286)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}K`} />
                    <Tooltip contentStyle={{ background: 'oklch(0.18 0.025 260)', border: '1px solid oklch(0.3 0.02 260)', borderRadius: 8, fontSize: 11 }} />
                    <Area type="monotone" dataKey="revenue" stroke={selectedBrand.color} fill="url(#brandRevGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'Run Gap Analysis', icon: BarChart3, path: '/gaps', color: 'oklch(0.55_0.25_290)' },
                { label: 'View Tickets', icon: Zap, path: '/tickets', color: 'oklch(0.72_0.19_155)' },
                { label: 'Review Engine', icon: Star, path: '/reviews', color: 'oklch(0.75_0.18_80)' },
                { label: 'Deploy Campaigns', icon: Target, path: '/deploy', color: 'oklch(0.65_0.20_290)' },
              ].map(action => (
                <Link key={action.label} href={action.path}>
                  <div className="rounded-xl border border-border/30 p-4 hover:border-[oklch(0.55_0.25_290_/_30%)] transition-all cursor-pointer group"
                    style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                    <action.icon className="w-5 h-5 mb-2" style={{ color: action.color }} />
                    <div className="text-xs font-medium flex items-center gap-1">
                      {action.label}
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* All Brands Grid */}
        {!selectedBrand && (
          <div className="grid grid-cols-3 gap-3">
            {displayBrands.map((brand, i) => (
              <motion.div key={brand.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                <Link href={`/brand/${brand.id}`}>
                  <div className="rounded-xl border border-border/30 p-4 hover:border-[oklch(0.55_0.25_290_/_30%)] transition-all cursor-pointer group"
                    style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                        style={{ backgroundColor: brand.color }}>{brand.name.charAt(0)}</div>
                      <div>
                        <div className="text-sm font-semibold group-hover:text-[oklch(0.65_0.20_290)] transition-colors">{brand.name}</div>
                        <div className="text-[10px] text-muted-foreground">{brand.category}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <div className="text-[10px] text-muted-foreground">Revenue</div>
                        <div className="text-xs font-semibold">${(brand.metrics.revenue / 1000).toFixed(0)}K</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-muted-foreground">ACOS</div>
                        <div className={cn("text-xs font-semibold", brand.metrics.acos <= 20 ? "text-[oklch(0.72_0.19_155)]" : brand.metrics.acos <= 25 ? "text-[oklch(0.75_0.18_80)]" : "text-[oklch(0.65_0.22_15)]")}>
                          {brand.metrics.acos}%
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-muted-foreground">Rating</div>
                        <div className="text-xs font-semibold flex items-center gap-0.5">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />{brand.metrics.reviewCount > 500 ? '4.5' : '4.3'}
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-border/20">
                      <div className="flex items-center gap-1">
                        <div className={cn("w-1.5 h-1.5 rounded-full", brand.health === 'healthy' ? "bg-[oklch(0.72_0.19_155)]" : brand.health === 'warning' ? "bg-amber-400" : "bg-red-400")} />
                        <span className="text-[10px] text-muted-foreground capitalize">{brand.health}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
