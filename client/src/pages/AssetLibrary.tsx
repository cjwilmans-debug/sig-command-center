/*
 * Asset Library — Media asset management for all brands
 */
import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { assets } from '@/lib/gapMockData';
import { brands } from '@/lib/mockData';
import { motion } from 'framer-motion';
import { FolderOpen, Search, Upload, Grid, List, Image, Video, FileText, Download, Trash2, Copy, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

const typeIcons: Record<string, typeof Image> = { image: Image, video: Video, document: FileText };
const typeColors: Record<string, string> = { image: 'oklch(0.55_0.25_290)', video: 'oklch(0.72_0.19_155)', document: 'oklch(0.75_0.18_80)' };

export default function AssetLibrary() {
  const { selectedBrandId } = useBrand();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    let data = [...assets];
    if (selectedBrandId) data = data.filter(a => a.brandId === selectedBrandId);
    if (search) data = data.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.brand.toLowerCase().includes(search.toLowerCase()));
    if (typeFilter !== 'all') data = data.filter(a => a.type === typeFilter);
    return data;
  }, [selectedBrandId, search, typeFilter]);

  const stats = useMemo(() => ({
    total: filtered.length,
    images: filtered.filter(a => a.type === 'image').length,
    videos: filtered.filter(a => a.type === 'video').length,
    documents: filtered.filter(a => a.type === 'document').length,
  }), [filtered]);

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
              Asset Library
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">Manage images, videos, and documents across all brands</p>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
            <Upload className="w-3.5 h-3.5" /> Upload
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Total Assets', value: stats.total, icon: FolderOpen },
            { label: 'Images', value: stats.images, icon: Image },
            { label: 'Videos', value: stats.videos, icon: Video },
            { label: 'Documents', value: stats.documents, icon: FileText },
          ].map((stat, i) => (
            <div key={stat.label} className="rounded-lg border border-border/30 p-3" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              <stat.icon className="w-4 h-4 text-muted-foreground mb-1" />
              <div className="text-lg font-bold">{stat.value}</div>
              <div className="text-[10px] text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assets or tags..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
            {['all', 'image', 'video', 'document'].map(t => (
              <button key={t} onClick={() => setTypeFilter(t)}
                className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors capitalize",
                  typeFilter === t ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                {t === 'all' ? 'All' : `${t}s`}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-0.5 rounded-lg border border-border/30 p-0.5 ml-auto">
            <button onClick={() => setView('grid')} className={cn("p-1.5 rounded-md transition-colors", view === 'grid' ? "bg-accent/20" : "")}>
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setView('list')} className={cn("p-1.5 rounded-md transition-colors", view === 'list' ? "bg-accent/20" : "")}>
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Grid View */}
        {view === 'grid' && (
          <div className="grid grid-cols-4 gap-3">
            {filtered.map((asset, i) => {
              const brand = brands.find(b => b.id === asset.brandId);
              const TypeIcon = typeIcons[asset.type] || FileText;
              return (
                <motion.div key={asset.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.02 }}
                  className="rounded-xl border border-border/30 overflow-hidden hover:border-[oklch(0.55_0.25_290_/_30%)] transition-all group"
                  style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
                  <div className="aspect-video flex items-center justify-center relative" style={{ background: 'oklch(0.12 0.02 260)' }}>
                    <TypeIcon className="w-8 h-8 opacity-20" style={{ color: typeColors[asset.type] }} />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"><Eye className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"><Download className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"><Copy className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-medium truncate">{asset.name}</div>
                    <div className="flex items-center gap-2 mt-1">
                      {brand && (
                        <span className="flex items-center gap-1 text-[9px] text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brand.color }} />
                          {brand.name}
                        </span>
                      )}
                      <span className="text-[9px] text-muted-foreground">{asset.size}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1.5">
                      <span className="px-1.5 py-0.5 rounded text-[8px] bg-accent/20 text-muted-foreground capitalize">{asset.type}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* List View */}
        {view === 'list' && (
          <div className="rounded-xl border border-border/30 overflow-hidden" style={{ background: 'oklch(0.14 0.025 260 / 60%)' }}>
            <div className="grid grid-cols-[1fr_100px_100px_120px_80px] gap-4 px-4 py-2 border-b border-border/20 text-[10px] font-mono uppercase tracking-wider text-muted-foreground"
              style={{ background: 'oklch(0.12 0.025 260)' }}>
              <span>Name</span><span>Type</span><span>Brand</span><span>Date</span><span>Size</span>
            </div>
            {filtered.map(asset => {
              const brand = brands.find(b => b.id === asset.brandId);
              const TypeIcon = typeIcons[asset.type] || FileText;
              return (
                <div key={asset.id} className="grid grid-cols-[1fr_100px_100px_120px_80px] gap-4 px-4 py-2.5 border-b border-border/10 hover:bg-accent/10 transition-colors items-center">
                  <div className="flex items-center gap-2">
                    <TypeIcon className="w-4 h-4 shrink-0" style={{ color: typeColors[asset.type] }} />
                    <span className="text-xs font-medium truncate">{asset.name}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground capitalize">{asset.type}</span>
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    {brand && <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brand.color }} />}
                    {brand?.name || '—'}
                  </span>
                  <span className="text-[10px] text-muted-foreground">{asset.uploadedAt}</span>
                  <span className="text-[10px] text-muted-foreground">{asset.size}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
