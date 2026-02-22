/*
 * Deployment Engine — Hybrid API + Manual Bulk File System
 * Auto-deploy via API where possible (SP campaigns)
 * Generate bulk files for manual upload (SB, SBV)
 * Dark navy frosted glass, violet/teal accents
 */
import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { brands } from '@/lib/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket, Zap, FileDown, Upload, Check, Clock, AlertTriangle,
  Play, Pause, ChevronDown, ChevronRight, Download, RefreshCw,
  Settings, Filter, Search, X, ArrowRight, Loader2, CheckCircle2,
  XCircle, FileSpreadsheet, Monitor, Hand
} from 'lucide-react';
import { cn } from '@/lib/utils';

type DeployMethod = 'api' | 'manual';
type DeployStatus = 'queued' | 'generating' | 'ready' | 'deploying' | 'deployed' | 'failed';
type CampaignType = 'SP' | 'SB' | 'SBV';
type TabView = 'queue' | 'bulk_files' | 'history' | 'templates';

interface DeploymentJob {
  id: string;
  keyword: string;
  asin: string;
  sku: string;
  brand: string;
  brandId: string;
  campaignType: CampaignType;
  matchType: 'Broad' | 'Phrase' | 'Exact';
  method: DeployMethod;
  status: DeployStatus;
  suggestedBid: number;
  campaignName: string;
  adGroupName: string;
  createdAt: string;
  deployedAt?: string;
  error?: string;
}

interface BulkFile {
  id: string;
  brand: string;
  brandId: string;
  fileName: string;
  campaignType: CampaignType;
  keywords: number;
  campaigns: number;
  status: 'generating' | 'ready' | 'downloaded';
  generatedAt: string;
  size: string;
}

const deploymentJobs: DeploymentJob[] = [
  { id: 'DJ-001', keyword: 'insulated tumbler 40oz', asin: 'B0CV4DFK75', sku: 'FB-TUMBLER-40', brand: 'Frost Buddy', brandId: 'frost-buddy', campaignType: 'SP', matchType: 'Phrase', method: 'api', status: 'deployed', suggestedBid: 0.45, campaignName: 'FB_SP_Phrase_Tumblers', adGroupName: 'AG_insulated_tumbler', createdAt: '2 hrs ago', deployedAt: '1 hr ago' },
  { id: 'DJ-002', keyword: 'insulated tumbler 40oz', asin: 'B0CV4DFK75', sku: 'FB-TUMBLER-40', brand: 'Frost Buddy', brandId: 'frost-buddy', campaignType: 'SB', matchType: 'Exact', method: 'manual', status: 'ready', suggestedBid: 0.62, campaignName: 'FB_SB_Exact_Tumblers', adGroupName: 'AG_insulated_tumbler', createdAt: '2 hrs ago' },
  { id: 'DJ-003', keyword: 'insulated tumbler 40oz', asin: 'B0CV4DFK75', sku: 'FB-TUMBLER-40', brand: 'Frost Buddy', brandId: 'frost-buddy', campaignType: 'SBV', matchType: 'Broad', method: 'manual', status: 'ready', suggestedBid: 0.38, campaignName: 'FB_SBV_Broad_Tumblers', adGroupName: 'AG_insulated_tumbler', createdAt: '2 hrs ago' },
  { id: 'DJ-004', keyword: 'keto protein chips', asin: 'B0CX7K2M1P', sku: 'LF-CHIPS-BBQ', brand: 'Legendary Foods', brandId: 'legendary-foods', campaignType: 'SP', matchType: 'Exact', method: 'api', status: 'deploying', suggestedBid: 0.35, campaignName: 'LF_SP_Exact_Chips', adGroupName: 'AG_keto_chips', createdAt: '30 min ago' },
  { id: 'DJ-005', keyword: 'keto protein chips', asin: 'B0CX7K2M1P', sku: 'LF-CHIPS-BBQ', brand: 'Legendary Foods', brandId: 'legendary-foods', campaignType: 'SB', matchType: 'Phrase', method: 'manual', status: 'generating', suggestedBid: 0.52, campaignName: 'LF_SB_Phrase_Chips', adGroupName: 'AG_keto_chips', createdAt: '30 min ago' },
  { id: 'DJ-006', keyword: 'coffee pouches nicotine free', asin: 'B0D1234ABC', sku: 'GC-POUCH-MINT', brand: 'GRINDS Coffee', brandId: 'grinds-coffee', campaignType: 'SP', matchType: 'Broad', method: 'api', status: 'queued', suggestedBid: 0.42, campaignName: 'GC_SP_Broad_Pouches', adGroupName: 'AG_coffee_pouches', createdAt: '10 min ago' },
  { id: 'DJ-007', keyword: 'coffee pouches nicotine free', asin: 'B0D1234ABC', sku: 'GC-POUCH-MINT', brand: 'GRINDS Coffee', brandId: 'grinds-coffee', campaignType: 'SBV', matchType: 'Exact', method: 'manual', status: 'queued', suggestedBid: 0.55, campaignName: 'GC_SBV_Exact_Pouches', adGroupName: 'AG_coffee_pouches', createdAt: '10 min ago' },
  { id: 'DJ-008', keyword: 'electrolyte powder packets', asin: 'B0D5678DEF', sku: 'HY-ELEC-30PK', brand: 'Hydrofy', brandId: 'hydrofy', campaignType: 'SP', matchType: 'Exact', method: 'api', status: 'failed', suggestedBid: 0.48, campaignName: 'HY_SP_Exact_Electrolytes', adGroupName: 'AG_electrolyte_powder', createdAt: '3 hrs ago', error: 'Campaign name already exists' },
  { id: 'DJ-009', keyword: 'healthy soda no sugar', asin: 'B0D9012GHI', sku: 'PS-COLA-12PK', brand: 'Perfy Soda', brandId: 'perfy-soda', campaignType: 'SP', matchType: 'Phrase', method: 'api', status: 'deployed', suggestedBid: 0.31, campaignName: 'PS_SP_Phrase_Sodas', adGroupName: 'AG_healthy_soda', createdAt: '5 hrs ago', deployedAt: '4 hrs ago' },
  { id: 'DJ-010', keyword: 'healthy soda no sugar', asin: 'B0D9012GHI', sku: 'PS-COLA-12PK', brand: 'Perfy Soda', brandId: 'perfy-soda', campaignType: 'SB', matchType: 'Broad', method: 'manual', status: 'deployed', suggestedBid: 0.44, campaignName: 'PS_SB_Broad_Sodas', adGroupName: 'AG_healthy_soda', createdAt: '5 hrs ago', deployedAt: '3 hrs ago' },
];

const bulkFiles: BulkFile[] = [
  { id: 'BF-001', brand: 'Frost Buddy', brandId: 'frost-buddy', fileName: 'FrostBuddy_SB_Campaigns_Feb22.xlsx', campaignType: 'SB', keywords: 24, campaigns: 4, status: 'ready', generatedAt: '2 hrs ago', size: '48 KB' },
  { id: 'BF-002', brand: 'Frost Buddy', brandId: 'frost-buddy', fileName: 'FrostBuddy_SBV_Campaigns_Feb22.xlsx', campaignType: 'SBV', keywords: 18, campaigns: 3, status: 'ready', generatedAt: '2 hrs ago', size: '36 KB' },
  { id: 'BF-003', brand: 'Legendary Foods', brandId: 'legendary-foods', fileName: 'LegendaryFoods_SB_Campaigns_Feb22.xlsx', campaignType: 'SB', keywords: 31, campaigns: 5, status: 'generating', generatedAt: '30 min ago', size: '—' },
  { id: 'BF-004', brand: 'GRINDS Coffee', brandId: 'grinds-coffee', fileName: 'GRINDSCoffee_SBV_Campaigns_Feb22.xlsx', campaignType: 'SBV', keywords: 12, campaigns: 2, status: 'ready', generatedAt: '1 hr ago', size: '28 KB' },
  { id: 'BF-005', brand: 'Perfy Soda', brandId: 'perfy-soda', fileName: 'PerfySoda_SB_Campaigns_Feb22.xlsx', campaignType: 'SB', keywords: 20, campaigns: 3, status: 'downloaded', generatedAt: '5 hrs ago', size: '42 KB' },
];

const campaignTemplates = [
  { id: 'TPL-001', name: 'Standard SP — Exact Match', type: 'SP' as CampaignType, method: 'api' as DeployMethod, description: 'Single keyword exact match with auto-bid. Default for high-converting keywords.', bidStrategy: 'Dynamic Down', dailyBudget: 50 },
  { id: 'TPL-002', name: 'Standard SP — Broad Discovery', type: 'SP' as CampaignType, method: 'api' as DeployMethod, description: 'Broad match for keyword discovery. Low bid, high budget.', bidStrategy: 'Fixed', dailyBudget: 30 },
  { id: 'TPL-003', name: 'SB — Brand Defense', type: 'SB' as CampaignType, method: 'manual' as DeployMethod, description: 'Headline Search for branded terms. Requires manual upload.', bidStrategy: 'Dynamic Down', dailyBudget: 75 },
  { id: 'TPL-004', name: 'SBV — Top of Funnel', type: 'SBV' as CampaignType, method: 'manual' as DeployMethod, description: 'Video ads for awareness. Requires video asset + manual upload.', bidStrategy: 'Fixed', dailyBudget: 40 },
  { id: 'TPL-005', name: 'SP — Competitor Conquest', type: 'SP' as CampaignType, method: 'api' as DeployMethod, description: 'Exact match on competitor brand terms. Aggressive bid.', bidStrategy: 'Dynamic Up & Down', dailyBudget: 100 },
];

function StatusBadge({ status }: { status: DeployStatus }) {
  const config = {
    queued: { icon: Clock, label: 'Queued', bg: 'bg-slate-500/10', text: 'text-slate-400' },
    generating: { icon: Loader2, label: 'Generating', bg: 'bg-amber-500/10', text: 'text-amber-400' },
    ready: { icon: FileDown, label: 'Ready', bg: 'bg-blue-500/10', text: 'text-blue-400' },
    deploying: { icon: Loader2, label: 'Deploying', bg: 'bg-violet-500/10', text: 'text-violet-400' },
    deployed: { icon: CheckCircle2, label: 'Deployed', bg: 'bg-[oklch(0.72_0.19_155_/_10%)]', text: 'text-[oklch(0.72_0.19_155)]' },
    failed: { icon: XCircle, label: 'Failed', bg: 'bg-red-500/10', text: 'text-red-400' },
  }[status];
  const Icon = config.icon;
  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium", config.bg, config.text)}>
      <Icon className={cn("w-3 h-3", (status === 'generating' || status === 'deploying') && "animate-spin")} />
      {config.label}
    </span>
  );
}

function MethodBadge({ method }: { method: DeployMethod }) {
  return method === 'api' ? (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-[oklch(0.55_0.25_290_/_10%)] text-[oklch(0.65_0.20_290)]">
      <Zap className="w-3 h-3" /> API
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/10 text-amber-400">
      <Hand className="w-3 h-3" /> Manual
    </span>
  );
}

function TypeBadge({ type }: { type: CampaignType }) {
  const config = {
    SP: { bg: 'bg-blue-500/10', text: 'text-blue-400' },
    SB: { bg: 'bg-violet-500/10', text: 'text-violet-400' },
    SBV: { bg: 'bg-amber-500/10', text: 'text-amber-400' },
  }[type];
  return <span className={cn("px-1.5 py-0.5 rounded text-[9px] font-mono font-bold", config.bg, config.text)}>{type}</span>;
}

export default function DeploymentEngine() {
  const { selectedBrandId } = useBrand();
  const [tab, setTab] = useState<TabView>('queue');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<CampaignType | 'all'>('all');
  const [methodFilter, setMethodFilter] = useState<DeployMethod | 'all'>('all');
  const [selectedJobs, setSelectedJobs] = useState<Set<string>>(new Set());

  const filteredJobs = useMemo(() => {
    let data = [...deploymentJobs];
    if (selectedBrandId) data = data.filter(j => j.brandId === selectedBrandId);
    if (search) data = data.filter(j => j.keyword.toLowerCase().includes(search.toLowerCase()) || j.campaignName.toLowerCase().includes(search.toLowerCase()));
    if (typeFilter !== 'all') data = data.filter(j => j.campaignType === typeFilter);
    if (methodFilter !== 'all') data = data.filter(j => j.method === methodFilter);
    return data;
  }, [selectedBrandId, search, typeFilter, methodFilter]);

  const filteredFiles = useMemo(() => {
    let data = [...bulkFiles];
    if (selectedBrandId) data = data.filter(f => f.brandId === selectedBrandId);
    return data;
  }, [selectedBrandId]);

  const stats = useMemo(() => ({
    total: filteredJobs.length,
    apiAuto: filteredJobs.filter(j => j.method === 'api').length,
    manual: filteredJobs.filter(j => j.method === 'manual').length,
    deployed: filteredJobs.filter(j => j.status === 'deployed').length,
    pending: filteredJobs.filter(j => ['queued', 'generating', 'ready', 'deploying'].includes(j.status)).length,
    failed: filteredJobs.filter(j => j.status === 'failed').length,
    filesReady: filteredFiles.filter(f => f.status === 'ready').length,
  }), [filteredJobs, filteredFiles]);

  const toggleJob = (id: string) => {
    setSelectedJobs(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Rocket className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
              Deployment Engine
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Auto-deploy via API <span className="text-[oklch(0.65_0.20_290)]">(SP)</span> or generate bulk files for manual upload <span className="text-amber-400">(SB, SBV)</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            {stats.filesReady > 0 && (
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 text-xs font-medium transition-colors border border-amber-500/20">
                <Download className="w-3.5 h-3.5" /> Download {stats.filesReady} Bulk Files
              </button>
            )}
            {selectedJobs.size > 0 && (
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
                <Zap className="w-3.5 h-3.5" /> Deploy {selectedJobs.size} via API
              </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-6 gap-3">
          {[
            { label: 'Total Jobs', value: stats.total, icon: Rocket, color: 'oklch(0.55_0.25_290)' },
            { label: 'API Auto', value: stats.apiAuto, icon: Zap, color: 'oklch(0.65_0.20_290)' },
            { label: 'Manual Upload', value: stats.manual, icon: Hand, color: 'oklch(0.75_0.18_80)' },
            { label: 'Deployed', value: stats.deployed, icon: CheckCircle2, color: 'oklch(0.72_0.19_155)' },
            { label: 'Pending', value: stats.pending, icon: Clock, color: 'oklch(0.70_0.15_250)' },
            { label: 'Failed', value: stats.failed, icon: XCircle, color: 'oklch(0.65_0.22_15)' },
          ].map(s => (
            <div key={s.label} className="rounded-lg border border-border/30 p-3" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              <div className="flex items-center gap-2 mb-1">
                <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} />
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{s.label}</span>
              </div>
              <div className="text-lg font-bold">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Method Legend */}
        <div className="flex items-center gap-4 px-4 py-2.5 rounded-lg border border-border/20" style={{ background: 'oklch(0.14 0.025 260 / 40%)' }}>
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Deploy Methods:</span>
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-[oklch(0.65_0.20_290)]" />
            <span className="text-xs"><strong className="text-[oklch(0.65_0.20_290)]">API Auto</strong> — SP campaigns deploy directly via Amazon Advertising API</span>
          </div>
          <div className="w-px h-4 bg-border/30" />
          <div className="flex items-center gap-2">
            <Hand className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs"><strong className="text-amber-400">Manual</strong> — SB/SBV bulk files generated for Seller Central upload</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-border/30">
          {([
            { key: 'queue', label: 'Deployment Queue', count: filteredJobs.length },
            { key: 'bulk_files', label: 'Bulk Files', count: filteredFiles.length },
            { key: 'history', label: 'History', count: filteredJobs.filter(j => j.status === 'deployed').length },
            { key: 'templates', label: 'Templates', count: campaignTemplates.length },
          ] as { key: TabView; label: string; count: number }[]).map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={cn("px-4 py-2.5 text-xs font-medium border-b-2 transition-colors",
                tab === t.key ? "border-[oklch(0.55_0.25_290)] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>
              {t.label} <span className="ml-1 text-muted-foreground/60">({t.count})</span>
            </button>
          ))}
        </div>

        {/* Queue Tab */}
        {tab === 'queue' && (
          <div className="space-y-3">
            {/* Filters */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search keywords, campaigns..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
              </div>
              <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
                {(['all', 'SP', 'SB', 'SBV'] as (CampaignType | 'all')[]).map(t => (
                  <button key={t} onClick={() => setTypeFilter(t)}
                    className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors",
                      typeFilter === t ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                    {t === 'all' ? 'All Types' : t}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
                {(['all', 'api', 'manual'] as (DeployMethod | 'all')[]).map(m => (
                  <button key={m} onClick={() => setMethodFilter(m)}
                    className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors capitalize",
                      methodFilter === m ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                    {m === 'all' ? 'All Methods' : m === 'api' ? 'API Auto' : 'Manual'}
                  </button>
                ))}
              </div>
            </div>

            {/* Jobs Table */}
            <div className="rounded-xl border border-border/30 overflow-hidden" style={{ background: 'oklch(0.14 0.025 260 / 60%)' }}>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border/30" style={{ background: 'oklch(0.12 0.025 260)' }}>
                    <th className="p-2.5 w-8">
                      <input type="checkbox" className="rounded border-border/50 accent-[oklch(0.55_0.25_290)]" />
                    </th>
                    <th className="p-2.5 text-left text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Keyword</th>
                    <th className="p-2.5 text-left text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Campaign</th>
                    <th className="p-2.5 text-center text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Type</th>
                    <th className="p-2.5 text-center text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Match</th>
                    <th className="p-2.5 text-center text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Method</th>
                    <th className="p-2.5 text-right text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Bid</th>
                    <th className="p-2.5 text-center text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Status</th>
                    <th className="p-2.5 text-center text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredJobs.map(job => {
                    const brand = brands.find(b => b.id === job.brandId);
                    return (
                      <tr key={job.id} className={cn("border-b border-border/10 hover:bg-accent/10 transition-colors",
                        selectedJobs.has(job.id) && "bg-[oklch(0.55_0.25_290_/_5%)]")}>
                        <td className="p-2.5">
                          <input type="checkbox" checked={selectedJobs.has(job.id)} onChange={() => toggleJob(job.id)}
                            className="rounded border-border/50 accent-[oklch(0.55_0.25_290)]" />
                        </td>
                        <td className="p-2.5">
                          <div className="font-medium">{job.keyword}</div>
                          <div className="flex items-center gap-1 mt-0.5">
                            {brand && <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brand.color }} />}
                            <span className="text-[10px] text-muted-foreground">{job.brand} · {job.sku}</span>
                          </div>
                        </td>
                        <td className="p-2.5">
                          <div className="text-[10px] font-mono text-muted-foreground">{job.campaignName}</div>
                          <div className="text-[9px] text-muted-foreground/50">{job.adGroupName}</div>
                        </td>
                        <td className="p-2.5 text-center"><TypeBadge type={job.campaignType} /></td>
                        <td className="p-2.5 text-center">
                          <span className="text-[10px] font-mono text-muted-foreground">{job.matchType}</span>
                        </td>
                        <td className="p-2.5 text-center"><MethodBadge method={job.method} /></td>
                        <td className="p-2.5 text-right font-mono">${job.suggestedBid.toFixed(2)}</td>
                        <td className="p-2.5 text-center"><StatusBadge status={job.status} /></td>
                        <td className="p-2.5 text-center">
                          {job.status === 'queued' && job.method === 'api' && (
                            <button className="p-1 rounded hover:bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)] transition-colors">
                              <Play className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {job.status === 'ready' && job.method === 'manual' && (
                            <button className="p-1 rounded hover:bg-amber-500/15 text-amber-400 transition-colors">
                              <Download className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {job.status === 'failed' && (
                            <button className="p-1 rounded hover:bg-red-500/15 text-red-400 transition-colors">
                              <RefreshCw className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {job.status === 'deployed' && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)] mx-auto" />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Bulk Files Tab */}
        {tab === 'bulk_files' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Bulk files sorted by brand — one file per campaign type. Ready for single upload to Seller Central.</p>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
                <Download className="w-3.5 h-3.5" /> Download All as ZIP
              </button>
            </div>

            <div className="space-y-2">
              {filteredFiles.map(file => (
                <motion.div key={file.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-4 rounded-xl border border-border/30" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                  <div className="flex items-center gap-4">
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center",
                      file.status === 'generating' ? "bg-amber-500/10" : file.status === 'ready' ? "bg-[oklch(0.55_0.25_290_/_10%)]" : "bg-[oklch(0.72_0.19_155_/_10%)]")}>
                      {file.status === 'generating' ? <Loader2 className="w-5 h-5 text-amber-400 animate-spin" /> :
                        <FileSpreadsheet className={cn("w-5 h-5", file.status === 'ready' ? "text-[oklch(0.65_0.20_290)]" : "text-[oklch(0.72_0.19_155)]")} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{file.fileName}</span>
                        <TypeBadge type={file.campaignType} />
                      </div>
                      <div className="flex items-center gap-3 mt-0.5 text-[10px] text-muted-foreground">
                        <span>{file.brand}</span>
                        <span>{file.keywords} keywords</span>
                        <span>{file.campaigns} campaigns</span>
                        <span>{file.size}</span>
                        <span>{file.generatedAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {file.status === 'ready' && (
                      <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290_/_15%)] hover:bg-[oklch(0.55_0.25_290_/_25%)] text-[oklch(0.65_0.20_290)] text-xs font-medium transition-colors">
                        <Download className="w-3.5 h-3.5" /> Download
                      </button>
                    )}
                    {file.status === 'downloaded' && (
                      <span className="flex items-center gap-1.5 px-3 py-1.5 text-[oklch(0.72_0.19_155)] text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Downloaded
                      </span>
                    )}
                    {file.status === 'generating' && (
                      <span className="text-xs text-amber-400">Generating...</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Import Existing Template */}
            <div className="rounded-xl border border-dashed border-border/40 p-6 text-center" style={{ background: 'oklch(0.14 0.025 260 / 30%)' }}>
              <Upload className="w-6 h-6 mx-auto text-muted-foreground/40 mb-2" />
              <p className="text-xs text-muted-foreground">Import existing bulk template to append new rows only</p>
              <p className="text-[10px] text-muted-foreground/50 mt-1">Upload your current Seller Central bulk file — we'll add only the new campaigns</p>
            </div>
          </div>
        )}

        {/* History Tab */}
        {tab === 'history' && (
          <div className="space-y-2">
            {filteredJobs.filter(j => j.status === 'deployed').map(job => {
              const brand = brands.find(b => b.id === job.brandId);
              return (
                <div key={job.id} className="flex items-center justify-between p-3 rounded-lg border border-border/20" style={{ background: 'oklch(0.16 0.025 260 / 40%)' }}>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[oklch(0.72_0.19_155)]" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium">{job.keyword}</span>
                        <TypeBadge type={job.campaignType} />
                        <MethodBadge method={job.method} />
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        {job.brand} · {job.campaignName} · Deployed {job.deployedAt}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">${job.suggestedBid.toFixed(2)}</span>
                </div>
              );
            })}
            {filteredJobs.filter(j => j.status === 'deployed').length === 0 && (
              <div className="p-12 text-center text-muted-foreground">
                <Rocket className="w-8 h-8 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No deployments yet</p>
              </div>
            )}
          </div>
        )}

        {/* Templates Tab */}
        {tab === 'templates' && (
          <div className="grid grid-cols-2 gap-3">
            {campaignTemplates.map(tpl => (
              <div key={tpl.id} className="rounded-xl border border-border/30 p-4 hover:border-[oklch(0.55_0.25_290_/_30%)] transition-colors cursor-pointer"
                style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <TypeBadge type={tpl.type} />
                    <MethodBadge method={tpl.method} />
                  </div>
                  <Settings className="w-3.5 h-3.5 text-muted-foreground/40" />
                </div>
                <h3 className="text-sm font-semibold mb-1">{tpl.name}</h3>
                <p className="text-[10px] text-muted-foreground leading-relaxed">{tpl.description}</p>
                <div className="flex items-center gap-4 mt-3 pt-2 border-t border-border/20">
                  <span className="text-[10px] text-muted-foreground">Bid: <strong className="text-foreground">{tpl.bidStrategy}</strong></span>
                  <span className="text-[10px] text-muted-foreground">Budget: <strong className="text-foreground">${tpl.dailyBudget}/day</strong></span>
                </div>
              </div>
            ))}
            {/* Add Template */}
            <div className="rounded-xl border border-dashed border-border/30 p-4 flex items-center justify-center cursor-pointer hover:border-[oklch(0.55_0.25_290_/_30%)] transition-colors"
              style={{ background: 'oklch(0.14 0.025 260 / 30%)' }}>
              <div className="text-center">
                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg text-muted-foreground">+</span>
                </div>
                <p className="text-xs text-muted-foreground">Create Template</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
