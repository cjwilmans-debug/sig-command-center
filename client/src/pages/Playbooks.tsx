/*
 * Playbooks — Playbook Engine dashboard
 * Shows plays at each maturity stage: observation → testing → graduated → archived
 */
import { motion } from 'framer-motion';
import { BookOpen, Eye, FlaskConical, GraduationCap, Archive, TrendingUp, Zap, BarChart3, Clock, CheckCircle2 } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { playbooks } from '@/lib/mockData';
import { cn } from '@/lib/utils';

const statusConfig = {
  observation: { label: 'Observation', icon: Eye, color: 'oklch(0.55 0.25 290)', bg: 'oklch(0.55 0.25 290 / 12%)' },
  testing: { label: 'Testing', icon: FlaskConical, color: 'oklch(0.75 0.18 80)', bg: 'oklch(0.75 0.18 80 / 12%)' },
  graduated: { label: 'Graduated', icon: GraduationCap, color: 'oklch(0.72 0.19 155)', bg: 'oklch(0.72 0.19 155 / 12%)' },
  archived: { label: 'Archived', icon: Archive, color: 'oklch(0.60 0.02 260)', bg: 'oklch(0.60 0.02 260 / 12%)' },
};

export default function Playbooks() {
  const graduated = playbooks.filter(p => p.status === 'graduated');
  const testing = playbooks.filter(p => p.status === 'testing');
  const observation = playbooks.filter(p => p.status === 'observation');

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight mb-1">Playbook Engine</h1>
        <p className="text-sm text-muted-foreground">Autonomous strategy plays — observe, test, graduate, execute</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Graduated', value: graduated.length, icon: GraduationCap, color: 'oklch(0.72 0.19 155)' },
          { label: 'Testing', value: testing.length, icon: FlaskConical, color: 'oklch(0.75 0.18 80)' },
          { label: 'Observing', value: observation.length, icon: Eye, color: 'oklch(0.55 0.25 290)' },
          { label: 'Avg Win Rate', value: `${Math.round(graduated.reduce((s, p) => s + p.winRate, 0) / graduated.length)}%`, icon: TrendingUp, color: 'oklch(0.72 0.15 180)' },
        ].map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">{m.label}</span>
              <m.icon className="w-4 h-4" style={{ color: m.color }} />
            </div>
            <span className="text-2xl font-semibold font-mono">{m.value}</span>
          </motion.div>
        ))}
      </div>

      {/* Playbook Cards by Stage */}
      {(['graduated', 'testing', 'observation'] as const).map(stage => {
        const plays = playbooks.filter(p => p.status === stage);
        const config = statusConfig[stage];
        if (plays.length === 0) return null;

        return (
          <div key={stage} className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <config.icon className="w-4 h-4" style={{ color: config.color }} />
              <h2 className="text-sm font-semibold">{config.label}</h2>
              <span className="text-[10px] font-mono text-muted-foreground">({plays.length} plays)</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {plays.map((play, i) => (
                <motion.div
                  key={play.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-sm font-medium mb-1">{play.name}</h3>
                      <span className="text-[10px] font-mono text-muted-foreground">{play.id}</span>
                    </div>
                    <span className="text-[9px] font-mono px-2 py-1 rounded" style={{ backgroundColor: config.bg, color: config.color }}>
                      {config.label.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] text-muted-foreground block mb-0.5">Confidence</span>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-accent rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${play.confidence}%`, backgroundColor: config.color }} />
                        </div>
                        <span className="text-xs font-mono">{play.confidence}%</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block mb-0.5">Win Rate</span>
                      <span className="text-sm font-mono font-semibold" style={{ color: play.winRate > 80 ? 'oklch(0.72 0.19 155)' : play.winRate > 60 ? 'oklch(0.75 0.18 80)' : 'oklch(0.60 0.02 260)' }}>
                        {play.winRate > 0 ? `${play.winRate}%` : '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block mb-0.5">Avg ROI</span>
                      <span className="text-sm font-mono font-semibold">
                        {play.avgROI > 0 ? `${play.avgROI}x` : '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block mb-0.5">Signals</span>
                      <span className="text-sm font-mono">{play.signalCount}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-border/20 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Last: {play.lastTriggered}
                    </span>
                    {stage === 'graduated' && (
                      <span className="text-[10px] font-mono text-[oklch(0.72_0.19_155)] flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Auto-executing
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
      })}
    </DashboardLayout>
  );
}
