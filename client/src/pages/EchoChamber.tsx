/*
 * EchoChamber — Social Media Amplification Engine
 * Trend creation, halo detection, influencer army, content atomization
 */
import { motion } from 'framer-motion';
import { Radio, TrendingUp, Users, Zap, Eye, Share2, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { cn } from '@/lib/utils';

const haloEvents = [
  { brand: 'Cognitea', platform: 'TikTok', content: 'Viral review by @healthnut_maya — "best focus tea I\'ve ever tried"', views: '240K', engagement: '8.2%', status: 'active', action: 'PPC budget +40%, branded search bid doubled', timestamp: '3 min ago' },
  { brand: 'Perfy Soda', platform: 'Instagram', content: 'Reel by @drinkdifferent — unboxing + taste test', views: '89K', engagement: '5.7%', status: 'monitoring', action: 'Listing language updated to match viral hooks', timestamp: '2 hrs ago' },
  { brand: 'W for Her', platform: 'Instagram', content: '@wellnesswithsara posted unboxing — 12K likes', views: '45K', engagement: '6.1%', status: 'captured', action: 'Creator Connections invite sent', timestamp: '4 hrs ago' },
];

const influencerArmy = [
  { name: '@healthnut_maya', platform: 'TikTok', followers: '342K', brand: 'Cognitea', status: 'active', contentPieces: 8, avgViews: '120K', roi: 4.2 },
  { name: '@drinkdifferent', platform: 'Instagram', followers: '189K', brand: 'Perfy Soda', status: 'active', contentPieces: 12, avgViews: '67K', roi: 3.8 },
  { name: '@wellnesswithsara', platform: 'Instagram', followers: '95K', brand: 'W for Her', status: 'active', contentPieces: 5, avgViews: '28K', roi: 2.9 },
  { name: '@fitfoodie_tom', platform: 'TikTok', followers: '567K', brand: 'Legendary Foods', status: 'pending', contentPieces: 0, avgViews: '—', roi: 0 },
  { name: '@petparent_life', platform: 'TikTok', followers: '124K', brand: 'Visionary Pets', status: 'outreach', contentPieces: 0, avgViews: '—', roi: 0 },
];

const contentAtoms = [
  { type: 'Hook', content: '"I replaced my morning coffee with THIS"', source: 'TikTok viral', performance: 'A+', uses: 12 },
  { type: 'CTA', content: '"Link in bio — trust me, you need this"', source: 'Instagram top performer', performance: 'A', uses: 8 },
  { type: 'Visual', content: 'Product pour shot with steam/mist', source: 'Cross-brand analysis', performance: 'A+', uses: 15 },
  { type: 'Hook', content: '"POV: you finally found a healthy soda"', source: 'Reddit sentiment mining', performance: 'B+', uses: 4 },
  { type: 'Social Proof', content: '"4,000+ 5-star reviews can\'t be wrong"', source: 'Review-to-content engine', performance: 'A', uses: 9 },
];

const platformMetrics = [
  { platform: 'TikTok', impressions: '2.4M', clicks: '34K', attributedSales: '$18.2K', ctr: '1.4%', color: 'oklch(0.72 0.15 180)' },
  { platform: 'Instagram', impressions: '1.1M', clicks: '18K', attributedSales: '$12.4K', ctr: '1.6%', color: 'oklch(0.55 0.25 290)' },
  { platform: 'Reddit', impressions: '420K', clicks: '8.2K', attributedSales: '$4.8K', ctr: '2.0%', color: 'oklch(0.75 0.18 80)' },
  { platform: 'YouTube', impressions: '680K', clicks: '12K', attributedSales: '$8.1K', ctr: '1.8%', color: 'oklch(0.65 0.22 15)' },
];

export default function EchoChamber() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight mb-1">The Echo Chamber</h1>
        <p className="text-sm text-muted-foreground">Social media amplification engine — trend creation, halo detection, influencer orchestration</p>
      </div>

      {/* Platform Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {platformMetrics.map((p, i) => (
          <motion.div key={p.platform} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">{p.platform}</span>
            </div>
            <div className="text-xl font-semibold font-mono">{p.attributedSales}</div>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-[10px] font-mono text-muted-foreground">{p.impressions} imp</span>
              <span className="text-[10px] font-mono" style={{ color: p.color }}>{p.ctr} CTR</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Halo Events */}
      <div className="glass-card p-4 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-[oklch(0.75_0.18_80)]" />
          <h2 className="text-sm font-semibold">Active Halo Events</h2>
        </div>
        <div className="space-y-3">
          {haloEvents.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-4 p-3 rounded-lg bg-accent/30 border border-border/20"
            >
              <div className={cn(
                "w-2 h-full rounded-full shrink-0 self-stretch",
                event.status === 'active' ? "bg-[oklch(0.65_0.22_15)]" :
                event.status === 'monitoring' ? "bg-[oklch(0.75_0.18_80)]" :
                "bg-[oklch(0.72_0.19_155)]"
              )} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium">{event.brand}</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent text-muted-foreground">{event.platform}</span>
                  <span className={cn(
                    "text-[9px] font-mono px-1.5 py-0.5 rounded",
                    event.status === 'active' ? "bg-[oklch(0.65_0.22_15_/_15%)] text-[oklch(0.65_0.22_15)]" :
                    event.status === 'monitoring' ? "bg-[oklch(0.75_0.18_80_/_15%)] text-[oklch(0.75_0.18_80)]" :
                    "bg-[oklch(0.72_0.19_155_/_15%)] text-[oklch(0.72_0.19_155)]"
                  )}>
                    {event.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-foreground/80 mb-1">{event.content}</p>
                <div className="flex items-center gap-4 text-[10px] font-mono text-muted-foreground">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{event.views}</span>
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{event.engagement}</span>
                  <span>{event.timestamp}</span>
                </div>
                <div className="mt-2 text-[10px] font-mono px-2 py-1 rounded bg-[oklch(0.55_0.25_290_/_8%)] text-[oklch(0.65_0.20_290)] inline-block">
                  Auto-Response: {event.action}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Influencer Army */}
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-[oklch(0.55_0.25_290)]" />
            <h2 className="text-sm font-semibold">Influencer Army</h2>
            <span className="text-[10px] font-mono text-muted-foreground ml-auto">{influencerArmy.length} creators</span>
          </div>
          <div className="space-y-2">
            {influencerArmy.map((inf, i) => (
              <div key={inf.name} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-accent/30 transition-colors">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-[10px] font-mono text-muted-foreground shrink-0">
                  {inf.name.slice(1, 3).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">{inf.name}</span>
                    <span className={cn(
                      "text-[8px] font-mono px-1 py-0.5 rounded",
                      inf.status === 'active' ? "bg-[oklch(0.72_0.19_155_/_15%)] text-[oklch(0.72_0.19_155)]" :
                      inf.status === 'pending' ? "bg-[oklch(0.75_0.18_80_/_15%)] text-[oklch(0.75_0.18_80)]" :
                      "bg-accent text-muted-foreground"
                    )}>
                      {inf.status}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground">{inf.followers} — {inf.brand}</span>
                </div>
                {inf.roi > 0 && (
                  <span className="text-xs font-mono text-[oklch(0.72_0.19_155)]">{inf.roi}x ROI</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content Atoms */}
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Share2 className="w-4 h-4 text-[oklch(0.72_0.15_180)]" />
            <h2 className="text-sm font-semibold">Content Atom Library</h2>
          </div>
          <div className="space-y-2">
            {contentAtoms.map((atom, i) => (
              <div key={i} className="p-2.5 rounded-lg bg-accent/30 border border-border/20">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.55_0.25_290)]">{atom.type}</span>
                  <span className={cn(
                    "text-[9px] font-mono px-1.5 py-0.5 rounded",
                    atom.performance.startsWith('A') ? "bg-[oklch(0.72_0.19_155_/_15%)] text-[oklch(0.72_0.19_155)]" : "bg-accent text-muted-foreground"
                  )}>
                    {atom.performance}
                  </span>
                  <span className="text-[9px] font-mono text-muted-foreground ml-auto">Used {atom.uses}x</span>
                </div>
                <p className="text-xs text-foreground/80 italic">"{atom.content}"</p>
                <span className="text-[9px] font-mono text-muted-foreground mt-1 block">Source: {atom.source}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
