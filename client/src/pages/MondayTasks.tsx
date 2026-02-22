/*
 * Monday Tasks — Task management with status board
 */
import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { mondayTasks, MondayTask } from '@/lib/gapMockData';
import { brands } from '@/lib/mockData';
import { motion } from 'framer-motion';
import { CheckSquare, Filter, Search, Plus, Clock, AlertCircle, Loader2, CheckCircle2, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

const statusConfig = {
  not_started: { label: 'Not Started', color: 'bg-slate-500', icon: Clock, textColor: 'text-slate-400' },
  working_on_it: { label: 'Working', color: 'bg-[oklch(0.55_0.25_290)]', icon: Loader2, textColor: 'text-[oklch(0.65_0.20_290)]' },
  stuck: { label: 'Stuck', color: 'bg-red-500', icon: AlertCircle, textColor: 'text-red-400' },
  done: { label: 'Done', color: 'bg-[oklch(0.72_0.19_155)]', icon: CheckCircle2, textColor: 'text-[oklch(0.72_0.19_155)]' },
  waiting: { label: 'Waiting', color: 'bg-amber-500', icon: Pause, textColor: 'text-amber-400' },
};

const priorityConfig = {
  critical: { label: 'Critical', bg: 'bg-red-500/10', text: 'text-red-400', dot: 'bg-red-400' },
  high: { label: 'High', bg: 'bg-amber-500/10', text: 'text-amber-400', dot: 'bg-amber-400' },
  medium: { label: 'Medium', bg: 'bg-blue-500/10', text: 'text-blue-400', dot: 'bg-blue-400' },
  low: { label: 'Low', bg: 'bg-slate-500/10', text: 'text-slate-400', dot: 'bg-slate-400' },
};

export default function MondayTasks() {
  const { selectedBrandId } = useBrand();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<MondayTask['status'] | 'all'>('all');
  const [view, setView] = useState<'list' | 'board'>('list');

  const filtered = useMemo(() => {
    let data = [...mondayTasks];
    if (selectedBrandId) data = data.filter(t => t.brandId === selectedBrandId);
    if (search) data = data.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
    if (statusFilter !== 'all') data = data.filter(t => t.status === statusFilter);
    return data;
  }, [selectedBrandId, search, statusFilter]);

  const grouped = useMemo(() => {
    const groups: Record<string, MondayTask[]> = {};
    filtered.forEach(t => {
      if (!groups[t.group]) groups[t.group] = [];
      groups[t.group].push(t);
    });
    return groups;
  }, [filtered]);

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
              Monday Tasks
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">Task management synced with Monday.com</p>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
            <Plus className="w-3.5 h-3.5" /> New Task
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-3">
          {Object.entries(statusConfig).map(([key, cfg]) => {
            const count = filtered.filter(t => t.status === key).length;
            return (
              <div key={key} className="rounded-lg border border-border/30 p-3" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                <div className="flex items-center gap-2 mb-1">
                  <div className={cn("w-2 h-2 rounded-full", cfg.color)} />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{cfg.label}</span>
                </div>
                <div className="text-lg font-bold">{count}</div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
            {(['all', 'not_started', 'working_on_it', 'stuck', 'waiting', 'done'] as (MondayTask['status'] | 'all')[]).map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors",
                  statusFilter === s ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                {s === 'all' ? 'All' : statusConfig[s].label}
              </button>
            ))}
          </div>
        </div>

        {/* Task Groups */}
        <div className="space-y-4">
          {Object.entries(grouped).map(([group, tasks]) => (
            <div key={group} className="rounded-xl border border-border/30 overflow-hidden" style={{ background: 'oklch(0.14 0.025 260 / 60%)' }}>
              <div className="px-4 py-2.5 border-b border-border/20 flex items-center justify-between" style={{ background: 'oklch(0.12 0.025 260)' }}>
                <span className="text-xs font-semibold">{group}</span>
                <span className="text-[10px] text-muted-foreground">{tasks.length} tasks</span>
              </div>
              <div className="divide-y divide-border/10">
                {tasks.map(task => {
                  const brand = brands.find(b => b.id === task.brandId);
                  const status = statusConfig[task.status];
                  const priority = priorityConfig[task.priority];
                  const StatusIcon = status.icon;
                  return (
                    <div key={task.id} className="flex items-center gap-4 px-4 py-3 hover:bg-accent/10 transition-colors">
                      <div className={cn("w-2.5 h-2.5 rounded-full shrink-0", status.color)} />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium truncate">{task.title}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                          {brand && (
                            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brand.color }} />
                              {brand.name}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className={cn("px-2 py-0.5 rounded-full text-[9px] font-medium", priority.bg, priority.text)}>
                        {priority.label}
                      </span>
                      <span className={cn("text-[10px] font-medium flex items-center gap-1", status.textColor)}>
                        <StatusIcon className={cn("w-3 h-3", task.status === 'working_on_it' && "animate-spin")} />
                        {status.label}
                      </span>
                      <span className="text-[10px] text-muted-foreground w-16 text-right">{task.assignee}</span>
                      <span className="text-[10px] text-muted-foreground/60 w-20 text-right">{task.dueDate}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
