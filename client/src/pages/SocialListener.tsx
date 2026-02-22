/*
 * Social Listener — Social media monitoring and sentiment tracking
 */
import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useBrand } from '@/contexts/BrandContext';
import { socialMentions } from '@/lib/gapMockData';
import { motion } from 'framer-motion';
import { Radio, TrendingUp, TrendingDown, MessageCircle, Heart, Share2, Eye, Search, Filter, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const sentimentColors = {
  positive: 'oklch(0.72 0.19 155)',
  neutral: 'oklch(0.55 0.016 286)',
  negative: 'oklch(0.65 0.22 15)',
};

const platformIcons: Record<string, string> = {
  tiktok: '🎵',
  instagram: '📸',
  twitter: '🐦',
  reddit: '💬',
  youtube: '📺',
  facebook: '👤',
};

export default function SocialListener() {
  const { selectedBrandId } = useBrand();
  const [search, setSearch] = useState('');
  const [sentimentFilter, setSentimentFilter] = useState<'all' | 'positive' | 'neutral' | 'negative'>('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    let data = [...socialMentions];
    if (selectedBrandId) data = data.filter(m => m.brandId === selectedBrandId);
    if (search) data = data.filter(m => m.content.toLowerCase().includes(search.toLowerCase()));
    if (sentimentFilter !== 'all') data = data.filter(m => m.sentiment === sentimentFilter);
    if (platformFilter !== 'all') data = data.filter(m => m.platform === platformFilter);
    return data;
  }, [selectedBrandId, search, sentimentFilter, platformFilter]);

  const sentimentBreakdown = useMemo(() => {
    const pos = filtered.filter(m => m.sentiment === 'positive').length;
    const neu = filtered.filter(m => m.sentiment === 'neutral').length;
    const neg = filtered.filter(m => m.sentiment === 'negative').length;
    return [
      { name: 'Positive', value: pos, color: sentimentColors.positive },
      { name: 'Neutral', value: neu, color: sentimentColors.neutral },
      { name: 'Negative', value: neg, color: sentimentColors.negative },
    ];
  }, [filtered]);

  const platformBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    filtered.forEach(m => { counts[m.platform] = (counts[m.platform] || 0) + 1; });
    return Object.entries(counts).map(([platform, count]) => ({ platform, count })).sort((a, b) => b.count - a.count);
  }, [filtered]);

  const totalReach = filtered.reduce((acc, m) => acc + m.followers, 0);
  const totalEngagement = filtered.reduce((acc, m) => acc + m.engagement, 0);

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Radio className="w-5 h-5 text-[oklch(0.55_0.25_290)]" />
            Social Listener
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">Real-time social media monitoring and sentiment analysis</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Total Mentions', value: filtered.length, icon: MessageCircle, color: 'oklch(0.55_0.25_290)' },
            { label: 'Total Reach', value: `${(totalReach / 1000).toFixed(0)}K`, icon: Eye, color: 'oklch(0.72_0.19_155)' },
            { label: 'Engagement', value: `${(totalEngagement / 1000).toFixed(1)}K`, icon: Heart, color: 'oklch(0.65_0.22_15)' },
            { label: 'Sentiment Score', value: `${Math.round((sentimentBreakdown[0].value / Math.max(filtered.length, 1)) * 100)}%`, icon: TrendingUp, color: 'oklch(0.75_0.18_80)' },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              <stat.icon className="w-4 h-4 mb-2" style={{ color: stat.color }} />
              <div className="text-xl font-bold">{stat.value}</div>
              <div className="text-[10px] text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
            <h3 className="text-sm font-semibold mb-3">Sentiment Breakdown</h3>
            <div className="h-40 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={sentimentBreakdown} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={3} dataKey="value">
                    {sentimentBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'oklch(0.18 0.025 260)', border: '1px solid oklch(0.3 0.02 260)', borderRadius: 8, fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-4 mt-2">
              {sentimentBreakdown.map(s => (
                <div key={s.name} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-[10px] text-muted-foreground">{s.name}: {s.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border/30 p-4" style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
            <h3 className="text-sm font-semibold mb-3">By Platform</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformBreakdown} layout="vertical">
                  <XAxis type="number" tick={{ fontSize: 9, fill: 'oklch(0.55 0.016 286)' }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="platform" tick={{ fontSize: 9, fill: 'oklch(0.55 0.016 286)' }} axisLine={false} tickLine={false} width={60} />
                  <Tooltip contentStyle={{ background: 'oklch(0.18 0.025 260)', border: '1px solid oklch(0.3 0.02 260)', borderRadius: 8, fontSize: 11 }} />
                  <Bar dataKey="count" fill="oklch(0.55 0.25 290)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search mentions..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-accent/20 border border-border/30 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_50%)]" />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/30 p-0.5">
            {(['all', 'positive', 'neutral', 'negative'] as const).map(s => (
              <button key={s} onClick={() => setSentimentFilter(s)}
                className={cn("px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors capitalize",
                  sentimentFilter === s ? "bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.65_0.20_290)]" : "text-muted-foreground hover:text-foreground")}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Mention Feed */}
        <div className="space-y-2">
          {filtered.map((mention, i) => (
            <motion.div key={mention.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
              className="rounded-xl border border-border/30 p-4 hover:border-[oklch(0.55_0.25_290_/_20%)] transition-all"
              style={{ background: 'oklch(0.16 0.025 260 / 60%)' }}>
              <div className="flex items-start gap-3">
                <span className="text-lg">{platformIcons[mention.platform] || '🌐'}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold">{mention.author}</span>
                    <span className="text-[9px] text-muted-foreground capitalize">{mention.platform}</span>
                    <span className="text-[9px] text-muted-foreground">{mention.timestamp}</span>
                    <span className={cn("px-1.5 py-0.5 rounded text-[8px] font-medium capitalize",
                      mention.sentiment === 'positive' ? "bg-[oklch(0.72_0.19_155_/_15%)] text-[oklch(0.72_0.19_155)]" :
                      mention.sentiment === 'negative' ? "bg-[oklch(0.65_0.22_15_/_15%)] text-[oklch(0.65_0.22_15)]" :
                      "bg-accent/20 text-muted-foreground")}>{mention.sentiment}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{mention.content}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground/60"><Heart className="w-3 h-3" />{mention.engagement}</span>
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground/60"><Eye className="w-3 h-3" />{(mention.followers / 1000).toFixed(1)}K</span>
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground/60"><Share2 className="w-3 h-3" />{Math.floor(mention.engagement * 0.3)}</span>
                    {mention.content && <a href="#" className="flex items-center gap-1 text-[10px] text-[oklch(0.65_0.20_290)] hover:underline"><ExternalLink className="w-3 h-3" />View</a>}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
