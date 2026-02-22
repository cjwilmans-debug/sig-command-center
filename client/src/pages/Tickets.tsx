/*
 * Tickets — Ticket management and approval workflow
 * Three-tier guardrail system: auto_execute | review_required | human_only
 * Enhanced with expandable detail view, brand filtering, search
 */
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, XCircle, Shield, Zap, Eye, Filter, Search, ChevronDown, ChevronUp, ArrowRight, MessageSquare } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { tickets, brands } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type FilterType = 'all' | 'pending' | 'executed' | 'review_required' | 'human_only';

export default function Tickets() {
  const { selectedBrandId } = useBrand();
  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let data = [...tickets];
    if (selectedBrandId) {
      const brand = brands.find(b => b.id === selectedBrandId);
      if (brand) data = data.filter(t => t.brand === brand.name);
    }
    if (search) data = data.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase()));
    if (filter === 'pending') data = data.filter(t => t.status === 'pending');
    else if (filter === 'executed') data = data.filter(t => t.status === 'executed');
    else if (filter !== 'all') data = data.filter(t => t.type === filter);
    return data;
  }, [selectedBrandId, search, filter]);

  const counts = useMemo(() => ({
    all: filtered.length,
    pending: filtered.filter(t => t.status === 'pending').length,
    executed: filtered.filter(t => t.status === 'executed').length,
    review_required: filtered.filter(t => t.type === 'review_required').length,
    human_only: filtered.filter(t => t.type === 'human_only').length,
  }), [filtered]);

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <Zap className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
            Ticket Queue
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">Manage actions across all brands — approve, reject, or review AI-generated tickets</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-3">
          {[
            { label: 'Total', value: counts.all, color: 'oklch(0.55_0.25_290)' },
            { label: 'Pending', value: counts.pending, color: 'oklch(0.75_0.18_80)' },
            { label: 'Executed', value: counts.executed, color: 'oklch(0.72_0.19_155)' },
            { label: 'Review Required', value: counts.review_required, color: 'oklch(0.75_0.18_80)' },
            { label: 'Human Only', value: counts.human_only, color: 'oklch(0.65_0.22_15)' },
          ].map((stat, i) => (
            <div key={stat.label} className="rounded-lg border border-border/30 p-3" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              <div className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-[10px] text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tickets..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
            {([
              { key: 'all' as const, label: 'All', icon: Filter },
              { key: 'pending' as const, label: 'Pending', icon: Clock },
              { key: 'executed' as const, label: 'Executed', icon: CheckCircle2 },
              { key: 'review_required' as const, label: 'Review', icon: Eye },
              { key: 'human_only' as const, label: 'Human', icon: Shield },
            ]).map(tab => (
              <button key={tab.key} onClick={() => setFilter(tab.key)}
                className={cn("flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors",
                  filter === tab.key ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                <tab.icon className="w-3 h-3" />{tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Ticket List */}
        <div className="space-y-2">
          {filtered.map((ticket, i) => {
            const isExpanded = expandedId === ticket.id;
            return (
              <motion.div key={ticket.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className={cn("rounded-xl border p-4 transition-all cursor-pointer",
                  isExpanded ? "border-[oklch(0.55_0.25_290_/_30%)]" : "border-border/30 hover:border-border/50")}
                style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}
                onClick={() => setExpandedId(isExpanded ? null : ticket.id)}>
                <div className="flex items-start gap-4">
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
                    ticket.type === 'auto_execute' ? "bg-[oklch(0.72_0.19_155_/_10%)]" :
                    ticket.type === 'review_required' ? "bg-[oklch(0.75_0.18_80_/_10%)]" :
                    "bg-[oklch(0.65_0.22_15_/_10%)]")}>
                    {ticket.type === 'auto_execute' ? <Zap className="w-4 h-4 text-[oklch(0.72_0.19_155)]" /> :
                     ticket.type === 'review_required' ? <Eye className="w-4 h-4 text-[oklch(0.75_0.18_80)]" /> :
                     <Shield className="w-4 h-4 text-[oklch(0.65_0.22_15)]" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("text-[9px] font-mono px-1.5 py-0.5 rounded",
                        ticket.priority === 'critical' ? "bg-[oklch(0.65_0.22_15_/_15%)] text-[oklch(0.65_0.22_15)]" :
                        ticket.priority === 'high' ? "bg-[oklch(0.75_0.18_80_/_15%)] text-[oklch(0.75_0.18_80)]" :
                        ticket.priority === 'medium' ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.55_0.25_290)]" :
                        "bg-accent text-muted-foreground")}>{ticket.priority.toUpperCase()}</span>
                      <span className="text-[10px] font-mono text-muted-foreground">{ticket.id}</span>
                      <span className="text-[10px] font-mono" style={{ color: 'oklch(0.72 0.15 180)' }}>{ticket.brand}</span>
                      <span className="text-[10px] font-mono text-muted-foreground/50">{ticket.category}</span>
                    </div>
                    <h3 className="text-sm font-medium mb-1">{ticket.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-1">{ticket.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[10px] font-mono text-muted-foreground">{ticket.doer}</span>
                      <span className="text-[10px] font-mono text-muted-foreground/50">{ticket.createdAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {ticket.status === 'pending' ? (
                      <>
                        <button onClick={(e) => { e.stopPropagation(); toast.success(`Ticket ${ticket.id} approved`); }}
                          className="text-[10px] font-mono px-3 py-1.5 rounded-md bg-[oklch(0.72_0.19_155_/_15%)] text-[oklch(0.72_0.19_155)] hover:bg-[oklch(0.72_0.19_155_/_25%)] transition-colors">
                          Approve
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); toast.error(`Ticket ${ticket.id} rejected`); }}
                          className="text-[10px] font-mono px-3 py-1.5 rounded-md bg-accent text-muted-foreground hover:bg-accent/80 transition-colors">
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className={cn("text-[10px] font-mono px-2 py-1 rounded",
                        ticket.status === 'executed' ? "bg-[oklch(0.72_0.19_155_/_10%)] text-[oklch(0.72_0.19_155)]" : "bg-accent text-muted-foreground")}>
                        {ticket.status === 'executed' ? 'Auto-Executed' : ticket.status}
                      </span>
                    )}
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
                  </div>
                </div>

                {/* Expanded Detail */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-border/20">
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="rounded-lg p-3 bg-accent/10">
                          <div className="text-[10px] font-mono text-muted-foreground mb-1">CONTEXT</div>
                          <p className="text-xs leading-relaxed">{ticket.description}</p>
                        </div>
                        <div className="rounded-lg p-3 bg-accent/10">
                          <div className="text-[10px] font-mono text-muted-foreground mb-1">PROPOSED ACTION</div>
                          <p className="text-xs leading-relaxed">{ticket.title}</p>
                          <div className="flex items-center gap-1 mt-2 text-[10px] text-[oklch(0.65_0.20_290)]">
                            <ArrowRight className="w-3 h-3" /> Doer: {ticket.doer}
                          </div>
                        </div>
                        <div className="rounded-lg p-3 bg-accent/10">
                          <div className="text-[10px] font-mono text-muted-foreground mb-1">EXPECTED IMPACT</div>
                          <p className="text-xs leading-relaxed">Estimated improvement based on historical data from similar actions across the portfolio.</p>
                          <div className="flex items-center gap-1 mt-2 text-[10px] text-[oklch(0.72_0.19_155)]">
                            Confidence: 87%
                          </div>
                        </div>
                      </div>
                      {ticket.status === 'pending' && (
                        <div className="flex items-center gap-3">
                          <button onClick={(e) => { e.stopPropagation(); toast.success(`Ticket ${ticket.id} approved and executing`); }}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approve & Execute
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); toast.info('Opening modification panel...'); }}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border/30 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
                            <MessageSquare className="w-3.5 h-3.5" /> Modify & Approve
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); toast.error(`Ticket ${ticket.id} rejected`); }}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[oklch(0.65_0.22_15_/_30%)] text-xs font-medium text-[oklch(0.65_0.22_15)] hover:bg-[oklch(0.65_0.22_15_/_10%)] transition-colors">
                            <XCircle className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
