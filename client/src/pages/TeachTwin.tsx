/*
 * TeachTwin — "Teach the Twin" Human-in-the-Loop Panel
 * Design: Intelligence Hub — dark navy, frosted glass, violet/teal accents
 *
 * Five sections:
 * 1. Knowledge Core Stats — the brain's vital signs
 * 2. Learning Curve — accuracy improvement over time
 * 3. Knowledge Rules — the encoded expertise (CRUD with clone/edit/delete/select-all)
 * 4. Correction History — every time the human overrode the AI
 * 5. Teach New Rule — the interface for encoding new knowledge
 */
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, TrendingUp, BookOpen, History, Plus, Pencil, Copy, Trash2,
  CheckCircle2, XCircle, Clock, ChevronDown, ChevronUp, Search,
  Filter, Zap, Shield, Eye, AlertTriangle, GraduationCap, Pause,
  Play, SquareCheck, Square, CheckSquare, RotateCcw
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import {
  knowledgeRules, correctionHistory, learningMetrics, knowledgeCoreStats,
  KnowledgeRule, CorrectionEvent
} from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid, Area, AreaChart, ComposedChart
} from 'recharts';

// ─── Category Config ──────────────────────────────
const categoryConfig: Record<string, { label: string; color: string }> = {
  ppc: { label: 'PPC', color: 'oklch(0.55 0.25 290)' },
  inventory: { label: 'Inventory', color: 'oklch(0.75 0.18 80)' },
  listing: { label: 'Listing', color: 'oklch(0.72 0.15 180)' },
  pricing: { label: 'Pricing', color: 'oklch(0.72 0.19 155)' },
  reviews: { label: 'Reviews', color: 'oklch(0.65 0.22 15)' },
  defense: { label: 'Defense', color: 'oklch(0.65 0.22 15)' },
  social: { label: 'Social', color: 'oklch(0.55 0.25 290)' },
};

const sourceConfig: Record<string, { label: string; icon: typeof Brain }> = {
  manual: { label: 'Manual', icon: Brain },
  learned: { label: 'AI Learned', icon: GraduationCap },
  corrected: { label: 'From Correction', icon: RotateCcw },
};

// ─── Rule Editor Modal ──────────────────────────────
interface RuleEditorProps {
  rule?: KnowledgeRule | null;
  isOpen: boolean;
  onClose: () => void;
  mode: 'create' | 'edit' | 'clone';
}

function RuleEditor({ rule, isOpen, onClose, mode }: RuleEditorProps) {
  const [name, setName] = useState(rule ? (mode === 'clone' ? `${rule.name} (Copy)` : rule.name) : '');
  const [category, setCategory] = useState(rule?.category || 'ppc');
  const [condition, setCondition] = useState(rule?.condition || '');
  const [action, setAction] = useState(rule?.action || '');

  if (!isOpen) return null;

  const title = mode === 'create' ? 'Create New Rule' : mode === 'edit' ? 'Edit Rule' : 'Clone Rule';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-card w-full max-w-2xl mx-4 p-6 max-h-[85vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              {mode === 'create' ? <Plus className="w-5 h-5 text-[oklch(0.55_0.25_290)]" /> :
               mode === 'edit' ? <Pencil className="w-5 h-5 text-[oklch(0.72_0.15_180)]" /> :
               <Copy className="w-5 h-5 text-[oklch(0.72_0.19_155)]" />}
              <h2 className="text-lg font-semibold">{title}</h2>
            </div>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
              <XCircle className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-1.5">Rule Name</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-accent/50 border border-border/30 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)] transition-colors"
                placeholder="e.g., Launch Phase PPC Aggression"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-1.5">Category</label>
              <div className="flex flex-wrap gap-2">
                {Object.entries(categoryConfig).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => setCategory(key as KnowledgeRule['category'])}
                    className={cn(
                      "text-[10px] font-mono px-3 py-1.5 rounded-lg transition-all border",
                      category === key
                        ? "border-current"
                        : "border-transparent bg-accent/50 text-muted-foreground hover:text-foreground"
                    )}
                    style={category === key ? { color: cfg.color, backgroundColor: `color-mix(in oklch, ${cfg.color} 12%, transparent)` } : undefined}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-1.5">
                IF (Condition)
              </label>
              <textarea
                value={condition}
                onChange={e => setCondition(e.target.value)}
                rows={3}
                className="w-full bg-accent/50 border border-border/30 rounded-lg px-3 py-2.5 text-sm font-mono leading-relaxed focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)] transition-colors resize-none"
                placeholder="e.g., Product is in launch phase (< 30 days) AND reviews < 15 AND ACOS < 35%"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-1.5">
                THEN (Action)
              </label>
              <textarea
                value={action}
                onChange={e => setAction(e.target.value)}
                rows={3}
                className="w-full bg-accent/50 border border-border/30 rounded-lg px-3 py-2.5 text-sm font-mono leading-relaxed focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)] transition-colors resize-none"
                placeholder="e.g., Double broad match bids, enable auto-campaign with aggressive bid"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  toast.success(mode === 'edit' ? 'Rule updated successfully' : 'Rule created successfully');
                  onClose();
                }}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all text-white"
                style={{ background: 'oklch(0.55 0.25 290)' }}
              >
                {mode === 'edit' ? 'Save Changes' : 'Create Rule'}
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-lg text-sm font-medium bg-accent text-muted-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Rule Card ──────────────────────────────
function RuleCard({ rule, isSelected, onToggleSelect, onEdit, onClone, onDelete }: {
  rule: KnowledgeRule;
  isSelected: boolean;
  onToggleSelect: () => void;
  onEdit: () => void;
  onClone: () => void;
  onDelete: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const cat = categoryConfig[rule.category];
  const src = sourceConfig[rule.source];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "glass-card p-4 transition-all",
        isSelected && "ring-1 ring-[oklch(0.55_0.25_290_/_40%)]"
      )}
    >
      <div className="flex items-start gap-3">
        {/* Select checkbox */}
        <button onClick={onToggleSelect} className="mt-0.5 shrink-0">
          {isSelected
            ? <CheckSquare className="w-4 h-4 text-[oklch(0.55_0.25_290)]" />
            : <Square className="w-4 h-4 text-muted-foreground/40 hover:text-muted-foreground" />}
        </button>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: `color-mix(in oklch, ${cat.color} 12%, transparent)`, color: cat.color }}>
              {cat.label}
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/60 text-muted-foreground flex items-center gap-1">
              <src.icon className="w-2.5 h-2.5" />
              {src.label}
            </span>
            <span className={cn(
              "text-[9px] font-mono px-1.5 py-0.5 rounded",
              rule.status === 'active' ? "bg-[oklch(0.72_0.19_155_/_12%)] text-[oklch(0.72_0.19_155)]" :
              rule.status === 'paused' ? "bg-[oklch(0.75_0.18_80_/_12%)] text-[oklch(0.75_0.18_80)]" :
              "bg-accent text-muted-foreground"
            )}>
              {rule.status === 'active' ? '● ACTIVE' : rule.status === 'paused' ? '❚❚ PAUSED' : '◌ DRAFT'}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground/50 ml-auto">{rule.id}</span>
          </div>

          <h3 className="text-sm font-medium mb-2">{rule.name}</h3>

          {/* Stats Row */}
          <div className="flex items-center gap-4 text-[10px] font-mono text-muted-foreground mb-2">
            <span>Confidence: <span className="text-foreground">{rule.confidence}%</span></span>
            <span>Triggered: <span className="text-foreground">{rule.timesTriggered}x</span></span>
            <span>Win Rate: <span style={{ color: rule.winRate > 80 ? 'oklch(0.72 0.19 155)' : rule.winRate > 60 ? 'oklch(0.75 0.18 80)' : 'oklch(0.60 0.02 260)' }}>{rule.winRate}%</span></span>
          </div>

          {/* Expandable Logic */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-[10px] font-mono text-[oklch(0.55_0.25_290)] hover:text-[oklch(0.65_0.20_290)] transition-colors"
          >
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            {expanded ? 'Hide Logic' : 'Show Logic'}
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-2">
                  <div className="p-3 rounded-lg bg-accent/40 border-l-2" style={{ borderColor: 'oklch(0.75 0.18 80)' }}>
                    <span className="text-[9px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-1">IF</span>
                    <p className="text-xs font-mono leading-relaxed text-foreground/80">{rule.condition}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-accent/40 border-l-2" style={{ borderColor: 'oklch(0.72 0.19 155)' }}>
                    <span className="text-[9px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-1">THEN</span>
                    <p className="text-xs font-mono leading-relaxed text-foreground/80">{rule.action}</p>
                  </div>
                  <div className="flex items-center gap-4 text-[9px] font-mono text-muted-foreground pt-1">
                    <span>Created: {rule.createdAt}</span>
                    <span>Last triggered: {rule.lastTriggered}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 shrink-0">
          <button onClick={onEdit} className="p-1.5 rounded-md hover:bg-accent transition-colors group" title="Edit">
            <Pencil className="w-3.5 h-3.5 text-muted-foreground group-hover:text-[oklch(0.72_0.15_180)]" />
          </button>
          <button onClick={onClone} className="p-1.5 rounded-md hover:bg-accent transition-colors group" title="Clone">
            <Copy className="w-3.5 h-3.5 text-muted-foreground group-hover:text-[oklch(0.72_0.19_155)]" />
          </button>
          <button onClick={onDelete} className="p-1.5 rounded-md hover:bg-accent transition-colors group" title="Delete">
            <Trash2 className="w-3.5 h-3.5 text-muted-foreground group-hover:text-[oklch(0.65_0.22_15)]" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Correction Card ──────────────────────────────
function CorrectionCard({ correction }: { correction: CorrectionEvent }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
      <div className="flex items-start gap-3">
        <div className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
          correction.impact === 'positive' ? "bg-[oklch(0.72_0.19_155_/_12%)]" :
          correction.impact === 'pending' ? "bg-[oklch(0.75_0.18_80_/_12%)]" :
          "bg-accent"
        )}>
          {correction.impact === 'positive' ? <CheckCircle2 className="w-4 h-4 text-[oklch(0.72_0.19_155)]" /> :
           correction.impact === 'pending' ? <Clock className="w-4 h-4 text-[oklch(0.75_0.18_80)]" /> :
           <AlertTriangle className="w-4 h-4 text-muted-foreground" />}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono" style={{ color: 'oklch(0.72 0.15 180)' }}>{correction.brand}</span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded" style={{
              backgroundColor: `color-mix(in oklch, ${categoryConfig[correction.category]?.color || 'oklch(0.60 0.02 260)'} 12%, transparent)`,
              color: categoryConfig[correction.category]?.color || 'oklch(0.60 0.02 260)'
            }}>
              {categoryConfig[correction.category]?.label || correction.category}
            </span>
            <span className="text-[9px] font-mono text-muted-foreground/50 ml-auto">{correction.timestamp}</span>
          </div>

          <div className="space-y-1.5 mb-2">
            <div className="flex items-start gap-2">
              <XCircle className="w-3 h-3 text-[oklch(0.65_0.22_15)] mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground line-through decoration-[oklch(0.65_0.22_15_/_40%)]">{correction.originalDecision}</p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3 h-3 text-[oklch(0.72_0.19_155)] mt-0.5 shrink-0" />
              <p className="text-xs text-foreground/90">{correction.correction}</p>
            </div>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-[10px] font-mono text-[oklch(0.55_0.25_290)] hover:text-[oklch(0.65_0.20_290)] transition-colors"
          >
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            {expanded ? 'Hide reasoning' : 'Show reasoning'}
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-2 p-3 rounded-lg bg-accent/40 border-l-2 border-[oklch(0.55_0.25_290)]">
                  <span className="text-[9px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-1">Reasoning</span>
                  <p className="text-xs leading-relaxed text-foreground/80">{correction.reason}</p>
                </div>
                {correction.ruleCreated && (
                  <div className="mt-2 flex items-center gap-2 text-[10px] font-mono text-[oklch(0.72_0.19_155)]">
                    <GraduationCap className="w-3 h-3" />
                    Rule created: {correction.ruleId}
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

// ─── Main Page ──────────────────────────────
type TabType = 'rules' | 'corrections' | 'learning';
type RuleCategoryFilter = 'all' | KnowledgeRule['category'];

export default function TeachTwin() {
  const [activeTab, setActiveTab] = useState<TabType>('rules');
  const [categoryFilter, setCategoryFilter] = useState<RuleCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRules, setSelectedRules] = useState<Set<string>>(new Set());
  const [editorState, setEditorState] = useState<{ isOpen: boolean; mode: 'create' | 'edit' | 'clone'; rule: KnowledgeRule | null }>({
    isOpen: false, mode: 'create', rule: null
  });

  const filteredRules = useMemo(() => {
    return knowledgeRules.filter(r => {
      if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
      if (searchQuery && !r.name.toLowerCase().includes(searchQuery.toLowerCase()) && !r.condition.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [categoryFilter, searchQuery]);

  const allSelected = filteredRules.length > 0 && filteredRules.every(r => selectedRules.has(r.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedRules(new Set());
    } else {
      setSelectedRules(new Set(filteredRules.map(r => r.id)));
    }
  };

  const stats = knowledgeCoreStats;

  return (
    <DashboardLayout>
      {/* Rule Editor Modal */}
      <RuleEditor
        rule={editorState.rule}
        isOpen={editorState.isOpen}
        onClose={() => setEditorState({ isOpen: false, mode: 'create', rule: null })}
        mode={editorState.mode}
      />

      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <Brain className="w-6 h-6 text-[oklch(0.55_0.25_290)]" />
          <h1 className="text-2xl font-bold tracking-tight">Teach the Twin</h1>
        </div>
        <p className="text-sm text-muted-foreground">Encode your expertise. Correct decisions. Watch the system learn. Every correction makes the Twin permanently smarter.</p>
      </div>

      {/* Knowledge Core Vital Signs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        {[
          { label: 'System Accuracy', value: `${stats.currentAccuracy}%`, delta: `+${stats.accuracyDelta}% since start`, color: 'oklch(0.72 0.19 155)' },
          { label: 'Active Rules', value: stats.activeRules.toString(), delta: `${stats.totalRules} total`, color: 'oklch(0.55 0.25 290)' },
          { label: 'Total Corrections', value: stats.totalCorrections.toString(), delta: `${stats.rulesFromCorrections} became rules`, color: 'oklch(0.72 0.15 180)' },
          { label: 'Decisions Today', value: stats.decisionsToday.toString(), delta: `${stats.autoExecuted} auto-executed`, color: 'oklch(0.75 0.18 80)' },
          { label: 'Avg Confidence', value: `${stats.avgConfidence}%`, delta: `${stats.humanReviewed} need review`, color: 'oklch(0.72 0.15 180)' },
        ].map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="glass-card p-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-2">{m.label}</span>
            <span className="text-2xl font-semibold font-mono block" style={{ color: m.color }}>{m.value}</span>
            <span className="text-[10px] font-mono text-muted-foreground mt-1 block">{m.delta}</span>
          </motion.div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-1 mb-6 border-b border-border/30 pb-px">
        {([
          { key: 'rules', label: 'Knowledge Rules', icon: BookOpen, count: knowledgeRules.length },
          { key: 'corrections', label: 'Correction History', icon: History, count: correctionHistory.length },
          { key: 'learning', label: 'Learning Curve', icon: TrendingUp },
        ] as const).map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px",
              activeTab === tab.key
                ? "text-foreground border-[oklch(0.55_0.25_290)]"
                : "text-muted-foreground hover:text-foreground border-transparent"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
            {'count' in tab && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-accent text-muted-foreground">{tab.count}</span>
            )}
          </button>
        ))}
      </div>

      {/* ─── TAB: Knowledge Rules ─── */}
      {activeTab === 'rules' && (
        <div>
          {/* Toolbar */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-accent/50 border border-border/30 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)] transition-colors"
                placeholder="Search rules..."
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              {[{ key: 'all', label: 'All' }, ...Object.entries(categoryConfig).map(([k, v]) => ({ key: k, label: v.label }))].map(f => (
                <button
                  key={f.key}
                  onClick={() => setCategoryFilter(f.key as RuleCategoryFilter)}
                  className={cn(
                    "text-[10px] font-mono px-2 py-1 rounded-md transition-all",
                    categoryFilter === f.key
                      ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Create Button */}
            <button
              onClick={() => setEditorState({ isOpen: true, mode: 'create', rule: null })}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90"
              style={{ background: 'oklch(0.55 0.25 290)' }}
            >
              <Plus className="w-3.5 h-3.5" />
              New Rule
            </button>
          </div>

          {/* Bulk Actions */}
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={toggleSelectAll}
              className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              {allSelected ? <CheckSquare className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" /> : <Square className="w-3.5 h-3.5" />}
              {allSelected ? 'Deselect All' : 'Select All'}
            </button>

            {selectedRules.size > 0 && (
              <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-muted-foreground">{selectedRules.size} selected</span>
                <button
                  onClick={() => { toast.success(`${selectedRules.size} rules paused`); setSelectedRules(new Set()); }}
                  className="text-[10px] font-mono px-2 py-1 rounded bg-[oklch(0.75_0.18_80_/_12%)] text-[oklch(0.75_0.18_80)] hover:bg-[oklch(0.75_0.18_80_/_20%)] transition-colors"
                >
                  Pause Selected
                </button>
                <button
                  onClick={() => { toast.error(`${selectedRules.size} rules deleted`); setSelectedRules(new Set()); }}
                  className="text-[10px] font-mono px-2 py-1 rounded bg-[oklch(0.65_0.22_15_/_12%)] text-[oklch(0.65_0.22_15)] hover:bg-[oklch(0.65_0.22_15_/_20%)] transition-colors"
                >
                  Delete Selected
                </button>
              </motion.div>
            )}
          </div>

          {/* Rule List */}
          <div className="space-y-2">
            {filteredRules.map((rule, i) => (
              <RuleCard
                key={rule.id}
                rule={rule}
                isSelected={selectedRules.has(rule.id)}
                onToggleSelect={() => {
                  const next = new Set(selectedRules);
                  next.has(rule.id) ? next.delete(rule.id) : next.add(rule.id);
                  setSelectedRules(next);
                }}
                onEdit={() => setEditorState({ isOpen: true, mode: 'edit', rule })}
                onClone={() => setEditorState({ isOpen: true, mode: 'clone', rule })}
                onDelete={() => toast.error(`Rule ${rule.id} deleted`)}
              />
            ))}
          </div>

          {filteredRules.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No rules match your filters</p>
            </div>
          )}
        </div>
      )}

      {/* ─── TAB: Correction History ─── */}
      {activeTab === 'corrections' && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="glass-card px-3 py-2 flex items-center gap-2">
              <RotateCcw className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" />
              <span className="text-[10px] font-mono text-muted-foreground">
                <span className="text-foreground">{correctionHistory.filter(c => c.ruleCreated).length}</span> of {correctionHistory.length} corrections became permanent rules
              </span>
            </div>
            <div className="glass-card px-3 py-2 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)]" />
              <span className="text-[10px] font-mono text-muted-foreground">
                <span className="text-foreground">{correctionHistory.filter(c => c.impact === 'positive').length}</span> positive impact confirmed
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {correctionHistory.map((correction, i) => (
              <CorrectionCard key={correction.id} correction={correction} />
            ))}
          </div>
        </div>
      )}

      {/* ─── TAB: Learning Curve ─── */}
      {activeTab === 'learning' && (
        <div className="space-y-4">
          {/* Accuracy Over Time */}
          <div className="glass-card p-5">
            <h2 className="text-sm font-semibold mb-1">System Accuracy Over Time</h2>
            <p className="text-[10px] font-mono text-muted-foreground mb-4">Every correction makes the Twin permanently smarter. Accuracy compounds.</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={learningMetrics}>
                  <defs>
                    <linearGradient id="accuracyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.72 0.19 155)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.72 0.19 155)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="week" tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[70, 100]} tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                  <Tooltip contentStyle={{ background: 'oklch(0.18 0.03 260)', border: '1px solid oklch(0.25 0.03 260)', borderRadius: '8px', fontSize: '11px' }} />
                  <Area type="monotone" dataKey="autoAccuracy" stroke="oklch(0.72 0.19 155)" fill="url(#accuracyGrad)" strokeWidth={2} name="Accuracy %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Corrections vs Rules Created */}
            <div className="glass-card p-5">
              <h2 className="text-sm font-semibold mb-1">Corrections vs Rules Created</h2>
              <p className="text-[10px] font-mono text-muted-foreground mb-4">Corrections decrease as the system learns. Rules accumulate.</p>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={learningMetrics}>
                    <XAxis dataKey="week" tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: 'oklch(0.60 0.02 260)' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'oklch(0.18 0.03 260)', border: '1px solid oklch(0.25 0.03 260)', borderRadius: '8px', fontSize: '11px' }} />
                    <Bar dataKey="corrections" fill="oklch(0.65 0.22 15)" radius={[4, 4, 0, 0]} name="Corrections" />
                    <Bar dataKey="rulesCreated" fill="oklch(0.72 0.19 155)" radius={[4, 4, 0, 0]} name="Rules Created" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Knowledge Source Breakdown */}
            <div className="glass-card p-5">
              <h2 className="text-sm font-semibold mb-1">Knowledge Source Breakdown</h2>
              <p className="text-[10px] font-mono text-muted-foreground mb-4">Where the Twin's intelligence comes from.</p>
              <div className="space-y-4 mt-6">
                {[
                  { label: 'Manual (Your Expertise)', count: stats.manualRules, total: stats.totalRules, color: 'oklch(0.55 0.25 290)', icon: Brain },
                  { label: 'AI Learned', count: stats.learnedRules, total: stats.totalRules, color: 'oklch(0.72 0.15 180)', icon: GraduationCap },
                  { label: 'From Corrections', count: stats.correctedRules, total: stats.totalRules, color: 'oklch(0.72 0.19 155)', icon: RotateCcw },
                ].map(src => (
                  <div key={src.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <src.icon className="w-3.5 h-3.5" style={{ color: src.color }} />
                        <span className="text-xs">{src.label}</span>
                      </div>
                      <span className="text-sm font-mono font-semibold">{src.count}</span>
                    </div>
                    <div className="w-full h-2.5 bg-accent rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(src.count / src.total) * 100}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: src.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-3 rounded-lg bg-accent/40 border border-border/20">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" />
                  <span className="text-xs font-semibold">The Flywheel</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  You correct → System learns → Accuracy improves → Fewer corrections needed → More auto-execution → You focus on strategy. The Twin gets smarter every day.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
