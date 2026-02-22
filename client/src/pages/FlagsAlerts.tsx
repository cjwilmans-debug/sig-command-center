/*
 * Flags & Alerts — Real-time monitoring alerts from all watchers
 */
import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { flags } from '@/lib/gapMockData';
import { brands } from '@/lib/mockData';
import { motion } from 'framer-motion';
import { AlertTriangle, Search, Bell, BellOff, CheckCircle2, Clock, Loader2, AlertCircle, Shield, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const severityConfig = {
  critical: { label: 'Critical', bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', dot: 'bg-red-500', pulse: true },
  high: { label: 'High', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30', dot: 'bg-amber-500', pulse: false },
  medium: { label: 'Medium', bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', dot: 'bg-blue-500', pulse: false },
  low: { label: 'Low', bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/30', dot: 'bg-slate-500', pulse: false },
};

const statusConfig = {
  new: { label: 'New', icon: Bell, color: 'text-red-400' },
  acknowledged: { label: 'Acknowledged', icon: Clock, color: 'text-amber-400' },
  in_progress: { label: 'In Progress', icon: Loader2, color: 'text-[oklch(0.55_0.25_290)]' },
  resolved: { label: 'Resolved', icon: CheckCircle2, color: 'text-[oklch(0.72_0.19_155)]' },
};

export default function FlagsAlerts() {
  const { selectedBrandId } = useBrand();
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let data = [...flags];
    if (selectedBrandId) data = data.filter(f => f.brandId === selectedBrandId);
    if (search) data = data.filter(f => f.title.toLowerCase().includes(search.toLowerCase()) || f.description.toLowerCase().includes(search.toLowerCase()));
    if (severityFilter !== 'all') data = data.filter(f => f.severity === severityFilter);
    if (statusFilter !== 'all') data = data.filter(f => f.status === statusFilter);
    return data;
  }, [selectedBrandId, search, severityFilter, statusFilter]);

  const stats = useMemo(() => ({
    critical: flags.filter(f => f.severity === 'critical' && f.status !== 'resolved').length,
    high: flags.filter(f => f.severity === 'high' && f.status !== 'resolved').length,
    medium: flags.filter(f => f.severity === 'medium' && f.status !== 'resolved').length,
    unresolved: flags.filter(f => f.status !== 'resolved').length,
  }), []);

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[oklch(0.65_0.22_15)]" />
              Flags & Alerts
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">Real-time alerts from all watchers across the portfolio</p>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/30 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
            <BellOff className="w-3.5 h-3.5" /> Mute All
          </button>
        </div>

        {/* Severity Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Critical', value: stats.critical, color: 'bg-red-500', textColor: 'text-red-400' },
            { label: 'High', value: stats.high, color: 'bg-amber-500', textColor: 'text-amber-400' },
            { label: 'Medium', value: stats.medium, color: 'bg-blue-500', textColor: 'text-blue-400' },
            { label: 'Unresolved', value: stats.unresolved, color: 'bg-[oklch(0.55_0.25_290)]', textColor: 'text-[oklch(0.65_0.20_290)]' },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              <div className="flex items-center gap-2 mb-2">
                <div className={cn("w-2.5 h-2.5 rounded-full", stat.color)} />
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{stat.label}</span>
              </div>
              <div className={cn("text-2xl font-bold", stat.textColor)}>{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search alerts..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
            {['all', 'critical', 'high', 'medium', 'low'].map(s => (
              <button key={s} onClick={() => setSeverityFilter(s)}
                className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors capitalize",
                  severityFilter === s ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
            {['all', 'new', 'acknowledged', 'in_progress', 'resolved'].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors capitalize",
                  statusFilter === s ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                {s === 'all' ? 'All' : s.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Alert List */}
        <div className="space-y-2">
          {filtered.map((flag, i) => {
            const sev = severityConfig[flag.severity];
            const stat = statusConfig[flag.status];
            const StatusIcon = stat.icon;
            const brand = brands.find(b => b.id === flag.brandId);
            const isExpanded = expandedId === flag.id;

            return (
              <motion.div key={flag.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className={cn("rounded-xl border p-4 transition-all cursor-pointer", sev.border, isExpanded ? "bg-[oklch(0.16_0.025_260_/_80%)]" : "hover:bg-[oklch(0.16_0.025_260_/_40%)]")}
                style={{ background: isExpanded ? undefined : 'oklch(0.14 0.025 260 / 60%)' }}
                onClick={() => setExpandedId(isExpanded ? null : flag.id)}>
                <div className="flex items-start gap-3">
                  <div className="relative mt-0.5">
                    <div className={cn("w-3 h-3 rounded-full", sev.dot)} />
                    {sev.pulse && <div className={cn("absolute inset-0 w-3 h-3 rounded-full animate-ping", sev.dot, "opacity-50")} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("px-1.5 py-0.5 rounded text-[9px] font-bold uppercase", sev.bg, sev.text)}>{flag.severity}</span>
                      <span className="text-[10px] text-muted-foreground">{flag.category}</span>
                      <span className="text-[9px] text-muted-foreground/40">·</span>
                      <span className="text-[9px] text-muted-foreground/40">{flag.source}</span>
                    </div>
                    <div className="text-xs font-semibold">{flag.title}</div>
                    {brand && (
                      <div className="flex items-center gap-1 mt-1">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brand.color }} />
                        <span className="text-[10px] text-muted-foreground">{brand.name}</span>
                      </div>
                    )}
                    {isExpanded && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3 pt-3 border-t border-border/20">
                        <p className="text-xs text-muted-foreground leading-relaxed">{flag.description}</p>
                        <div className="flex items-center gap-3 mt-3">
                          <button className="px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
                            Acknowledge
                          </button>
                          <button className="px-3 py-1.5 rounded-lg border border-border/30 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
                            Assign
                          </button>
                          <button className="px-3 py-1.5 rounded-lg border border-[oklch(0.72_0.19_155_/_30%)] text-xs font-medium text-[oklch(0.72_0.19_155)] hover:bg-[oklch(0.72_0.19_155_/_10%)] transition-colors">
                            Resolve
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={cn("flex items-center gap-1 text-[10px] font-medium", stat.color)}>
                      <StatusIcon className={cn("w-3 h-3", flag.status === 'in_progress' && "animate-spin")} />
                      {stat.label}
                    </span>
                    <span className="text-[10px] text-muted-foreground/50">{flag.createdAt}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
