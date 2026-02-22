/*
 * Communications — Email inbox with brand filtering
 * Dark navy frosted glass, violet/teal accents
 */
import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { emailThreads } from '@/lib/gapMockData';
import { motion } from 'framer-motion';
import { Mail, Inbox, Send, Archive, Star, Search, Filter, PenSquare, Paperclip, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Communications() {
  const { selectedBrandId } = useBrand();
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [folder, setFolder] = useState<'inbox' | 'sent' | 'archived'>('inbox');

  const filtered = useMemo(() => {
    let data = [...emailThreads];
    if (selectedBrandId) data = data.filter(e => e.brandId === selectedBrandId);
    if (search) data = data.filter(e => e.subject.toLowerCase().includes(search.toLowerCase()) || e.from.toLowerCase().includes(search.toLowerCase()));
    return data;
  }, [selectedBrandId, search]);

  const selected = filtered.find(t => t.id === selectedThread);

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Mail className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
              Communications
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">Brand email threads and client communications</p>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium transition-colors">
            <PenSquare className="w-3.5 h-3.5" /> Compose
          </button>
        </div>

        <div className="flex gap-4 h-[calc(100vh-200px)]">
          {/* Sidebar */}
          <div className="w-56 shrink-0 space-y-2">
            {[
              { key: 'inbox' as const, label: 'Inbox', icon: Inbox, count: filtered.filter(e => e.unread).length },
              { key: 'sent' as const, label: 'Sent', icon: Send, count: 0 },
              { key: 'archived' as const, label: 'Archived', icon: Archive, count: 0 },
            ].map(f => (
              <button key={f.key} onClick={() => setFolder(f.key)}
                className={cn("w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors",
                  folder === f.key ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:bg-accent/20")}>
                <span className="flex items-center gap-2"><f.icon className="w-3.5 h-3.5" />{f.label}</span>
                {f.count > 0 && <span className="px-1.5 py-0.5 rounded-full bg-[oklch(0.55_0.25_290)] text-white text-[9px]">{f.count}</span>}
              </button>
            ))}
          </div>

          {/* Thread List */}
          <div className="flex-1 flex gap-4">
            <div className="w-96 shrink-0 space-y-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search emails..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
              </div>
              <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-260px)]">
                {filtered.map(thread => (
                  <motion.div key={thread.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    onClick={() => setSelectedThread(thread.id)}
                    className={cn("p-3 rounded-lg cursor-pointer transition-all border",
                      selectedThread === thread.id ? "border-[oklch(0.55_0.25_290_/_30%)] bg-[oklch(0.55_0.25_290_/_8%)]" : "border-transparent hover:bg-accent/15",
                      thread.unread && "border-l-2 border-l-[oklch(0.55_0.25_290)]")}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={cn("text-xs", thread.unread ? "font-bold" : "font-medium")}>{thread.from}</span>
                      <span className="text-[9px] text-muted-foreground">{thread.timestamp}</span>
                    </div>
                    <div className={cn("text-xs mb-1", thread.unread ? "font-semibold" : "text-muted-foreground")}>{thread.subject}</div>
                    <div className="text-[10px] text-muted-foreground/60 line-clamp-1">{thread.preview}</div>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      {thread.labels.map(label => (
                        <span key={label} className="px-1.5 py-0.5 rounded text-[8px] font-medium bg-accent/20 text-muted-foreground">{label}</span>
                      ))}
                      <span className="text-[9px] text-muted-foreground/40 ml-auto">{thread.messages} msgs</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Thread Detail */}
            <div className="flex-1 rounded-xl border border-border/30 overflow-hidden" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              {selected ? (
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/20">
                    <div>
                      <h2 className="text-sm font-semibold">{selected.subject}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{selected.from}</span>
                        <span className="text-[9px] text-muted-foreground/50">·</span>
                        <span className="text-[9px] text-muted-foreground/50">{selected.timestamp}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-accent/20"><Star className="w-3.5 h-3.5 text-muted-foreground" /></button>
                      <button className="p-1.5 rounded hover:bg-accent/20"><Archive className="w-3.5 h-3.5 text-muted-foreground" /></button>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    <p>{selected.preview}</p>
                    <p className="mt-3 text-muted-foreground/40 italic">Full email content would be loaded from Gmail API integration...</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/20">
                    <textarea placeholder="Reply..." rows={3}
                      className="w-full px-3 py-2 rounded-lg bg-accent/10 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)] resize-none" />
                    <div className="flex items-center justify-between mt-2">
                      <button className="p-1.5 rounded hover:bg-accent/20"><Paperclip className="w-3.5 h-3.5 text-muted-foreground" /></button>
                      <button className="px-3 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white text-xs font-medium">Send</button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <div className="text-center">
                    <Mail className="w-8 h-8 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Select a thread to view</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
