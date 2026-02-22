/*
 * Gap Analyzer — 9-Combination Gap Matrix
 * Dark navy frosted glass, violet/teal accents
 * Client-side CSV parsing, filterable table, bulk selection
 */
import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { gapKeywords, GapKeyword } from '@/lib/gapMockData';
import { brands } from '@/lib/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crosshair, Upload, Filter, Download, ChevronDown, ChevronUp,
  Check, X, Search, ArrowUpDown, FileUp, AlertTriangle, Zap, BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';

type SortField = 'sales' | 'orders' | 'acos' | 'impressions' | 'keyword';
type SortDir = 'asc' | 'desc';
type ViewMode = 'all' | 'gaps_only' | 'deployed';
type CategoryFilter = 'all' | 'longtail' | 'shorttail' | 'branded' | 'competitor';

function GapBadge({ has }: { has: boolean }) {
  return has ? (
    <div className="w-5 h-5 rounded flex items-center justify-center bg-[oklch(0.72_0.19_155_/_15%)]">
      <Check className="w-3 h-3 text-[oklch(0.72_0.19_155)]" />
    </div>
  ) : (
    <div className="w-5 h-5 rounded flex items-center justify-center bg-[oklch(0.65_0.22_15_/_15%)]">
      <X className="w-3 h-3 text-[oklch(0.65_0.22_15)]" />
    </div>
  );
}

function UploadModal({ onClose }: { onClose: () => void }) {
  const [files, setFiles] = useState<{ sp?: File; hsa?: File; sbv?: File }>({});
  const [asinGroup, setAsinGroup] = useState('');
  const [nickname, setNickname] = useState('');
  const [minOrders, setMinOrders] = useState(5);
  const [processing, setProcessing] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    droppedFiles.forEach(f => {
      const name = f.name.toLowerCase();
      if (name.includes('adgroupsearchterm') || name.includes('sponsored-products')) {
        setFiles(prev => ({ ...prev, sp: f }));
      } else if (name.includes('hsa') || name.includes('headline')) {
        setFiles(prev => ({ ...prev, hsa: f }));
      } else if (name.includes('video')) {
        setFiles(prev => ({ ...prev, sbv: f }));
      } else {
        setFiles(prev => ({ ...prev, sp: f }));
      }
    });
  };

  const handleProcess = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onClose();
    }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-2xl rounded-xl border border-border/50 p-6 space-y-5"
        style={{ background: 'oklch(0.16 0.025 260)' }} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <FileUp className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
            Upload ScaleInsights Exports
          </h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-accent/50"><X className="w-4 h-4" /></button>
        </div>

        {/* Drop Zone */}
        <div onDrop={handleDrop} onDragOver={e => e.preventDefault()}
          className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-[oklch(0.55_0.25_290_/_40%)] transition-colors">
          <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-3" />
          <p className="text-sm text-muted-foreground">Drag & drop CSV files here</p>
          <p className="text-xs text-muted-foreground/60 mt-1">SP Search Terms, HSA Search Terms, Video Ads</p>
        </div>

        {/* File Status */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { key: 'sp', label: 'SP Search Terms', file: files.sp, required: true },
            { key: 'hsa', label: 'HSA Search Terms', file: files.hsa, required: false },
            { key: 'sbv', label: 'Video Ads', file: files.sbv, required: false },
          ].map(item => (
            <div key={item.key} className={cn("rounded-lg p-3 border", item.file ? "border-[oklch(0.72_0.19_155_/_30%)] bg-[oklch(0.72_0.19_155_/_5%)]" : "border-border/30 bg-accent/10")}>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                {item.label} {item.required && <span className="text-[oklch(0.65_0.22_15)]">*</span>}
              </div>
              {item.file ? (
                <div className="text-xs text-[oklch(0.72_0.19_155)]">{item.file.name}</div>
              ) : (
                <div className="text-xs text-muted-foreground/50">Not uploaded</div>
              )}
            </div>
          ))}
        </div>

        {/* Config */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1">ASIN Group</label>
            <input value={asinGroup} onChange={e => setAsinGroup(e.target.value)} placeholder="e.g. Protein Chips"
              className="w-full px-3 py-1.5 rounded-md bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
          <div>
            <label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1">Nickname</label>
            <input value={nickname} onChange={e => setNickname(e.target.value)} placeholder="e.g. BBQ Chips"
              className="w-full px-3 py-1.5 rounded-md bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
          <div>
            <label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1">Min Orders</label>
            <input type="number" value={minOrders} onChange={e => setMinOrders(Number(e.target.value))}
              className="w-full px-3 py-1.5 rounded-md bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
        </div>

        <button onClick={handleProcess} disabled={!files.sp || processing}
          className={cn("w-full py-2.5 rounded-lg text-sm font-medium transition-all",
            files.sp ? "bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white" : "bg-accent/20 text-muted-foreground cursor-not-allowed")}>
          {processing ? 'Processing...' : 'Run Gap Analysis'}
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function GapAnalyzer() {
  const { selectedBrandId } = useBrand();
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<SortField>('sales');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [showUpload, setShowUpload] = useState(false);

  const filtered = useMemo(() => {
    let data = [...gapKeywords];
    if (selectedBrandId) data = data.filter(k => k.brandId === selectedBrandId);
    if (search) data = data.filter(k => k.keyword.toLowerCase().includes(search.toLowerCase()) || k.asin.includes(search) || k.sku.toLowerCase().includes(search.toLowerCase()));
    if (categoryFilter !== 'all') data = data.filter(k => k.category === categoryFilter);
    if (viewMode === 'gaps_only') data = data.filter(k => !k.hasHsaBroad || !k.hasHsaPhrase || !k.hasHsaExact || !k.hasSbvBroad || !k.hasSbvPhrase || !k.hasSbvExact);
    if (viewMode === 'deployed') data = data.filter(k => k.hasSpBroad && k.hasSpPhrase && k.hasSpExact && k.hasHsaBroad && k.hasHsaPhrase && k.hasHsaExact && k.hasSbvBroad && k.hasSbvPhrase && k.hasSbvExact);
    data.sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1;
      if (sortField === 'keyword') return mul * a.keyword.localeCompare(b.keyword);
      return mul * ((a[sortField] as number) - (b[sortField] as number));
    });
    return data;
  }, [selectedBrandId, search, sortField, sortDir, viewMode, categoryFilter]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const toggleRow = (id: string) => {
    setSelectedRows(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === filtered.length) setSelectedRows(new Set());
    else setSelectedRows(new Set(filtered.map(k => k.id)));
  };

  const totalGaps = filtered.reduce((sum, k) => {
    let gaps = 0;
    if (!k.hasHsaBroad) gaps++; if (!k.hasHsaPhrase) gaps++; if (!k.hasHsaExact) gaps++;
    if (!k.hasSbvBroad) gaps++; if (!k.hasSbvPhrase) gaps++; if (!k.hasSbvExact) gaps++;
    return sum + gaps;
  }, 0);

  const totalRevenue = filtered.reduce((s, k) => s + k.sales, 0);

  const SortHeader = ({ field, label, className }: { field: SortField; label: string; className?: string }) => (
    <button onClick={() => toggleSort(field)} className={cn("flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors", className)}>
      {label}
      {sortField === field && (sortDir === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
    </button>
  );

  return (
    <DashboardLayout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Crosshair className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
              Gap Analyzer
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">9-combination gap matrix across SP / SB / SBV campaigns</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowUpload(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
              <Upload className="w-3.5 h-3.5" /> Upload CSVs
            </button>
            {selectedRows.size > 0 && (
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.72_0.19_155)] hover:bg-[oklch(0.67_0.19_155)] text-white text-xs font-medium transition-colors">
                <Zap className="w-3.5 h-3.5" /> Deploy {selectedRows.size} Keywords
              </button>
            )}
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Keywords', value: filtered.length.toLocaleString(), icon: BarChart3, color: 'oklch(0.55_0.25_290)' },
            { label: 'Open Gaps', value: totalGaps.toLocaleString(), icon: AlertTriangle, color: 'oklch(0.65_0.22_15)' },
            { label: 'Total Revenue', value: `$${(totalRevenue / 1000).toFixed(1)}K`, icon: Zap, color: 'oklch(0.72_0.19_155)' },
            { label: 'Selected', value: selectedRows.size.toString(), icon: Check, color: 'oklch(0.75_0.18_80)' },
          ].map(stat => (
            <div key={stat.label} className="rounded-lg border border-border/30 p-3" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              <div className="flex items-center gap-2 mb-1">
                <stat.icon className="w-3.5 h-3.5" style={{ color: stat.color }} />
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{stat.label}</span>
              </div>
              <div className="text-lg font-bold">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search keywords, ASINs, SKUs..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
            {(['all', 'gaps_only', 'deployed'] as ViewMode[]).map(mode => (
              <button key={mode} onClick={() => setViewMode(mode)}
                className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors",
                  viewMode === mode ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                {mode === 'all' ? 'All' : mode === 'gaps_only' ? 'Gaps Only' : 'Fully Deployed'}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
            {(['all', 'longtail', 'shorttail', 'branded', 'competitor'] as CategoryFilter[]).map(cat => (
              <button key={cat} onClick={() => setCategoryFilter(cat)}
                className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium capitalize transition-colors",
                  categoryFilter === cat ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border/30 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-border/30 overflow-hidden" style={{ background: 'oklch(0.14 0.025 260 / 60%)' }}>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border/30" style={{ background: 'oklch(0.12 0.025 260)' }}>
                  <th className="p-2.5 w-8">
                    <input type="checkbox" checked={selectedRows.size === filtered.length && filtered.length > 0}
                      onChange={toggleAll} className="rounded border-border/50 accent-[oklch(0.55_0.25_290)]" />
                  </th>
                  <th className="p-2.5 text-left"><SortHeader field="keyword" label="Keyword" /></th>
                  <th className="p-2.5 text-left"><span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">SKU</span></th>
                  <th className="p-2.5 text-left"><span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">ASIN</span></th>
                  <th className="p-2.5 text-left"><span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Cat</span></th>
                  <th className="p-2.5 text-right"><SortHeader field="sales" label="Sales" className="justify-end" /></th>
                  <th className="p-2.5 text-right"><SortHeader field="orders" label="Orders" className="justify-end" /></th>
                  <th className="p-2.5 text-right"><SortHeader field="acos" label="ACOS" className="justify-end" /></th>
                  <th className="p-2.5 text-center" colSpan={3}><span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">SP</span></th>
                  <th className="p-2.5 text-center" colSpan={3}><span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">SB</span></th>
                  <th className="p-2.5 text-center" colSpan={3}><span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">SBV</span></th>
                </tr>
                <tr className="border-b border-border/20" style={{ background: 'oklch(0.12 0.025 260)' }}>
                  <th colSpan={8}></th>
                  {['B', 'P', 'E', 'B', 'P', 'E', 'B', 'P', 'E'].map((label, i) => (
                    <th key={i} className="p-1 text-center">
                      <span className="text-[8px] font-mono text-muted-foreground/60">{label}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((kw, i) => {
                  const gapCount = [kw.hasHsaBroad, kw.hasHsaPhrase, kw.hasHsaExact, kw.hasSbvBroad, kw.hasSbvPhrase, kw.hasSbvExact].filter(v => !v).length;
                  const brand = brands.find(b => b.id === kw.brandId);
                  return (
                    <tr key={kw.id} className={cn("border-b border-border/10 hover:bg-accent/10 transition-colors",
                      selectedRows.has(kw.id) && "bg-[oklch(0.55_0.25_290_/_5%)]")}>
                      <td className="p-2.5">
                        <input type="checkbox" checked={selectedRows.has(kw.id)} onChange={() => toggleRow(kw.id)}
                          className="rounded border-border/50 accent-[oklch(0.55_0.25_290)]" />
                      </td>
                      <td className="p-2.5">
                        <div className="font-medium text-foreground">{kw.keyword}</div>
                        {!selectedBrandId && brand && (
                          <div className="flex items-center gap-1 mt-0.5">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brand.color }} />
                            <span className="text-[10px] text-muted-foreground">{brand.name}</span>
                          </div>
                        )}
                      </td>
                      <td className="p-2.5 text-muted-foreground font-mono text-[10px]">{kw.sku}</td>
                      <td className="p-2.5 text-muted-foreground font-mono text-[10px]">{kw.asin}</td>
                      <td className="p-2.5">
                        <span className={cn("px-1.5 py-0.5 rounded text-[9px] font-medium capitalize",
                          kw.category === 'longtail' ? "bg-blue-500/10 text-blue-400" :
                          kw.category === 'shorttail' ? "bg-violet-500/10 text-violet-400" :
                          kw.category === 'branded' ? "bg-amber-500/10 text-amber-400" :
                          "bg-red-500/10 text-red-400"
                        )}>{kw.category}</span>
                      </td>
                      <td className="p-2.5 text-right font-mono">${kw.sales.toLocaleString()}</td>
                      <td className="p-2.5 text-right font-mono">{kw.orders}</td>
                      <td className="p-2.5 text-right font-mono">
                        <span className={cn(kw.acos <= 20 ? "text-[oklch(0.72_0.19_155)]" : kw.acos <= 25 ? "text-[oklch(0.75_0.18_80)]" : "text-[oklch(0.65_0.22_15)]")}>
                          {kw.acos}%
                        </span>
                      </td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasSpBroad} /></td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasSpPhrase} /></td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasSpExact} /></td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasHsaBroad} /></td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasHsaPhrase} /></td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasHsaExact} /></td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasSbvBroad} /></td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasSbvPhrase} /></td>
                      <td className="p-1 text-center"><GapBadge has={kw.hasSbvExact} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="p-12 text-center text-muted-foreground">
              <Crosshair className="w-8 h-8 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No keywords found</p>
              <p className="text-xs mt-1">Upload ScaleInsights CSVs to start gap analysis</p>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>{showUpload && <UploadModal onClose={() => setShowUpload(false)} />}</AnimatePresence>
    </DashboardLayout>
  );
}
