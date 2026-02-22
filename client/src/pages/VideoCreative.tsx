/*
 * VideoCreative — AI Video Creative Studio
 * Shows video generation queue, templates, and performance metrics
 */
import { motion } from 'framer-motion';
import { Video, Play, Clock, CheckCircle2, TrendingUp, Eye, Zap, Film } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const videoQueue = [
  { id: 'VID-001', brand: 'Frost Buddy', type: 'UGC-Style Review', status: 'completed', platform: 'TikTok', duration: '15s', views: '12.4K', ctr: '3.2%' },
  { id: 'VID-002', brand: 'Legendary Foods', type: 'Product Showcase', status: 'completed', platform: 'Instagram', duration: '30s', views: '8.7K', ctr: '2.8%' },
  { id: 'VID-003', brand: 'Cognitea', type: 'Lifestyle Montage', status: 'rendering', platform: 'TikTok', duration: '15s', views: '—', ctr: '—' },
  { id: 'VID-004', brand: 'Perfy Soda', type: 'Comparison Ad', status: 'queued', platform: 'YouTube', duration: '30s', views: '—', ctr: '—' },
  { id: 'VID-005', brand: 'W for Her', type: 'Testimonial Compilation', status: 'queued', platform: 'Instagram', duration: '60s', views: '—', ctr: '—' },
];

const templates = [
  { name: 'UGC-Style Review', description: 'Authentic unboxing and first-impression format', uses: 47, avgCTR: '3.1%', platforms: ['TikTok', 'Instagram'] },
  { name: 'Product Showcase', description: 'Clean product shots with benefit callouts', uses: 34, avgCTR: '2.6%', platforms: ['Instagram', 'YouTube'] },
  { name: 'Lifestyle Montage', description: 'Product in real-life scenarios with music', uses: 28, avgCTR: '2.9%', platforms: ['TikTok'] },
  { name: 'Comparison Ad', description: 'Side-by-side with competitor (no naming)', uses: 15, avgCTR: '3.4%', platforms: ['YouTube', 'TikTok'] },
  { name: 'Testimonial Compilation', description: 'Best review quotes with product visuals', uses: 22, avgCTR: '2.4%', platforms: ['Instagram'] },
  { name: 'Problem-Solution', description: 'Pain point → product solution narrative', uses: 19, avgCTR: '3.7%', platforms: ['TikTok', 'YouTube'] },
];

const performanceStats = [
  { label: 'Videos Generated', value: '284', delta: '+23 this week' },
  { label: 'Total Views', value: '1.2M', delta: '+180K this week' },
  { label: 'Avg CTR', value: '2.9%', delta: '+0.3% vs last month' },
  { label: 'Attributed Revenue', value: '$42.8K', delta: '+$8.2K this week' },
];

export default function VideoCreative() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight mb-1">Video Creative Studio</h1>
        <p className="text-sm text-muted-foreground">AI-powered video generation for social commerce — automated creation, testing, and optimization</p>
      </div>

      {/* Performance Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {performanceStats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground block mb-2">{stat.label}</span>
            <span className="text-2xl font-semibold font-mono block">{stat.value}</span>
            <span className="text-[10px] font-mono text-[oklch(0.72_0.19_155)] mt-1 block">{stat.delta}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Video Queue */}
        <div className="lg:col-span-2 glass-card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Film className="w-4 h-4 text-[oklch(0.55_0.25_290)]" />
            <h2 className="text-sm font-semibold">Generation Queue</h2>
          </div>
          <div className="space-y-2">
            {videoQueue.map((video, i) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-accent/30 border border-border/20"
              >
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                  video.status === 'completed' ? "bg-[oklch(0.72_0.19_155_/_10%)]" :
                  video.status === 'rendering' ? "bg-[oklch(0.75_0.18_80_/_10%)]" :
                  "bg-accent"
                )}>
                  {video.status === 'completed' ? <Play className="w-4 h-4 text-[oklch(0.72_0.19_155)]" /> :
                   video.status === 'rendering' ? <Clock className="w-4 h-4 text-[oklch(0.75_0.18_80)] animate-pulse" /> :
                   <Clock className="w-4 h-4 text-muted-foreground" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium">{video.brand}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent text-muted-foreground">{video.platform}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground">{video.type}</span>
                    <span className="text-[10px] font-mono text-muted-foreground/50">{video.duration}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  {video.status === 'completed' ? (
                    <>
                      <div className="text-xs font-mono flex items-center gap-1 justify-end"><Eye className="w-3 h-3 text-muted-foreground" />{video.views}</div>
                      <div className="text-[10px] font-mono text-[oklch(0.72_0.19_155)]">{video.ctr} CTR</div>
                    </>
                  ) : (
                    <span className={cn(
                      "text-[9px] font-mono px-2 py-1 rounded",
                      video.status === 'rendering' ? "bg-[oklch(0.75_0.18_80_/_15%)] text-[oklch(0.75_0.18_80)]" : "bg-accent text-muted-foreground"
                    )}>
                      {video.status}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Generate */}
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-[oklch(0.72_0.15_180)]" />
            <h2 className="text-sm font-semibold">Quick Generate</h2>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-[10px] font-mono text-muted-foreground block mb-1">Brand</label>
              <select className="w-full bg-accent border border-border/30 rounded-lg px-3 py-2 text-xs">
                <option>Select brand...</option>
                <option>Frost Buddy</option>
                <option>Legendary Foods</option>
                <option>Cognitea</option>
                <option>Perfy Soda</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono text-muted-foreground block mb-1">Template</label>
              <select className="w-full bg-accent border border-border/30 rounded-lg px-3 py-2 text-xs">
                <option>Select template...</option>
                {templates.map(t => <option key={t.name}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono text-muted-foreground block mb-1">Platform</label>
              <select className="w-full bg-accent border border-border/30 rounded-lg px-3 py-2 text-xs">
                <option>TikTok</option>
                <option>Instagram</option>
                <option>YouTube</option>
              </select>
            </div>
            <button
              onClick={() => toast.success('Video generation queued')}
              className="w-full py-2.5 rounded-lg text-xs font-semibold transition-all"
              style={{ background: 'oklch(0.55 0.25 290)', color: 'white' }}
            >
              Generate Video
            </button>
          </div>
        </div>
      </div>

      {/* Templates Library */}
      <div className="glass-card p-4">
        <h2 className="text-sm font-semibold mb-4">Template Library</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {templates.map((template, i) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="p-3 rounded-lg bg-accent/30 border border-border/20 hover:border-[oklch(0.55_0.25_290_/_30%)] transition-colors cursor-pointer"
            >
              <h3 className="text-sm font-medium mb-1">{template.name}</h3>
              <p className="text-[10px] text-muted-foreground mb-2">{template.description}</p>
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-mono text-muted-foreground">{template.uses} uses</span>
                <span className="text-[9px] font-mono text-[oklch(0.72_0.19_155)]">{template.avgCTR} avg CTR</span>
              </div>
              <div className="flex gap-1 mt-2">
                {template.platforms.map(p => (
                  <span key={p} className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-accent text-muted-foreground">{p}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
