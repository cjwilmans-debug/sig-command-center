// SIG Command Center — Mock Data
// Realistic data for 12 managed brands

export interface Brand {
  id: string;
  name: string;
  category: string;
  color: string;
  amazon: boolean;
  walmart: boolean;
  tiktok: boolean;
  target: boolean;
  metrics: BrandMetrics;
  health: 'healthy' | 'warning' | 'critical';
}

export interface BrandMetrics {
  revenue: number;
  revenueDelta: number;
  adSpend: number;
  acos: number;
  acosDelta: number;
  orders: number;
  ordersDelta: number;
  sessions: number;
  conversionRate: number;
  reviewCount: number;
  avgRating: number;
  inventoryDays: number;
  bsr: number;
  bsrDelta: number;
}

export interface Ticket {
  id: string;
  brand: string;
  type: 'auto_execute' | 'review_required' | 'human_only';
  category: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'approved' | 'rejected' | 'executed';
  createdAt: string;
  doer: string;
}

export interface Signal {
  id: string;
  type: 'social' | 'competitor' | 'review' | 'inventory' | 'ppc' | 'listing' | 'halo';
  brand: string;
  message: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
  source: string;
}

export interface PlaybookPlay {
  id: string;
  name: string;
  status: 'observation' | 'testing' | 'graduated' | 'archived';
  confidence: number;
  signalCount: number;
  winRate: number;
  avgROI: number;
  lastTriggered: string;
}

export const brands: Brand[] = [
  {
    id: 'frost-buddy', name: 'Frost Buddy', category: 'Drinkware', color: '#3B82F6',
    amazon: true, walmart: true, tiktok: true, target: true,
    health: 'healthy',
    metrics: { revenue: 287400, revenueDelta: 12.3, adSpend: 34200, acos: 18.4, acosDelta: -2.1, orders: 4820, ordersDelta: 8.7, sessions: 142000, conversionRate: 3.4, reviewCount: 2847, avgRating: 4.6, inventoryDays: 42, bsr: 1247, bsrDelta: -180 }
  },
  {
    id: 'legendary-foods', name: 'Legendary Foods', category: 'Grocery/Snacks', color: '#F59E0B',
    amazon: true, walmart: true, tiktok: true, target: false,
    health: 'healthy',
    metrics: { revenue: 412800, revenueDelta: 18.6, adSpend: 52100, acos: 15.2, acosDelta: -3.4, orders: 8940, ordersDelta: 14.2, sessions: 198000, conversionRate: 4.5, reviewCount: 5621, avgRating: 4.4, inventoryDays: 28, bsr: 342, bsrDelta: -89 }
  },
  {
    id: 'grinds-coffee', name: 'GRINDS Coffee', category: 'Grocery/Coffee', color: '#8B5CF6',
    amazon: true, walmart: true, tiktok: false, target: false,
    health: 'warning',
    metrics: { revenue: 156200, revenueDelta: -3.2, adSpend: 22800, acos: 22.1, acosDelta: 4.3, orders: 3210, ordersDelta: -5.1, sessions: 87000, conversionRate: 3.7, reviewCount: 1893, avgRating: 4.3, inventoryDays: 18, bsr: 2890, bsrDelta: 340 }
  },
  {
    id: 'hydrofy', name: 'Hydrofy', category: 'Health/Hydration', color: '#06B6D4',
    amazon: true, walmart: false, tiktok: true, target: false,
    health: 'healthy',
    metrics: { revenue: 98400, revenueDelta: 24.8, adSpend: 14200, acos: 19.8, acosDelta: -1.2, orders: 2140, ordersDelta: 22.1, sessions: 56000, conversionRate: 3.8, reviewCount: 847, avgRating: 4.7, inventoryDays: 35, bsr: 4521, bsrDelta: -890 }
  },
  {
    id: 'inerth-naturals', name: 'Inerth Naturals', category: 'Natural Products', color: '#10B981',
    amazon: true, walmart: false, tiktok: false, target: false,
    health: 'healthy',
    metrics: { revenue: 67300, revenueDelta: 8.4, adSpend: 9800, acos: 20.3, acosDelta: -0.8, orders: 1420, ordersDelta: 6.3, sessions: 38000, conversionRate: 3.7, reviewCount: 623, avgRating: 4.5, inventoryDays: 52, bsr: 7890, bsrDelta: -420 }
  },
  {
    id: 'w-for-her', name: 'W for Her', category: "Women's Wellness", color: '#EC4899',
    amazon: true, walmart: false, tiktok: true, target: false,
    health: 'healthy',
    metrics: { revenue: 124600, revenueDelta: 15.7, adSpend: 18400, acos: 17.6, acosDelta: -2.8, orders: 2680, ordersDelta: 12.4, sessions: 72000, conversionRate: 3.7, reviewCount: 1247, avgRating: 4.6, inventoryDays: 38, bsr: 3420, bsrDelta: -560 }
  },
  {
    id: 'spice-drops', name: 'Spice Drops', category: 'Spices/Seasonings', color: '#EF4444',
    amazon: true, walmart: false, tiktok: false, target: false,
    health: 'critical',
    metrics: { revenue: 42100, revenueDelta: -8.7, adSpend: 8900, acos: 28.4, acosDelta: 6.2, orders: 890, ordersDelta: -12.3, sessions: 24000, conversionRate: 3.7, reviewCount: 342, avgRating: 4.1, inventoryDays: 8, bsr: 12400, bsrDelta: 2100 }
  },
  {
    id: 'visionary-pets', name: 'Visionary Pets', category: 'Pet Products', color: '#F97316',
    amazon: true, walmart: false, tiktok: false, target: false,
    health: 'healthy',
    metrics: { revenue: 89200, revenueDelta: 6.2, adSpend: 12400, acos: 19.2, acosDelta: -1.4, orders: 1840, ordersDelta: 4.8, sessions: 48000, conversionRate: 3.8, reviewCount: 921, avgRating: 4.4, inventoryDays: 44, bsr: 5670, bsrDelta: -310 }
  },
  {
    id: 'cognitea', name: 'Cognitea', category: 'Functional Beverages', color: '#14B8A6',
    amazon: true, walmart: false, tiktok: true, target: false,
    health: 'healthy',
    metrics: { revenue: 73800, revenueDelta: 31.2, adSpend: 11200, acos: 16.8, acosDelta: -4.1, orders: 1620, ordersDelta: 28.4, sessions: 42000, conversionRate: 3.9, reviewCount: 567, avgRating: 4.7, inventoryDays: 22, bsr: 6780, bsrDelta: -1240 }
  },
  {
    id: 'forward-farms', name: 'Forward Farms', category: 'Sustainable Foods', color: '#84CC16',
    amazon: true, walmart: false, tiktok: false, target: false,
    health: 'warning',
    metrics: { revenue: 54200, revenueDelta: 2.1, adSpend: 8200, acos: 23.4, acosDelta: 1.8, orders: 1120, ordersDelta: -0.4, sessions: 31000, conversionRate: 3.6, reviewCount: 412, avgRating: 4.3, inventoryDays: 14, bsr: 9870, bsrDelta: 560 }
  },
  {
    id: 'perfy-soda', name: 'Perfy Soda', category: 'Beverages', color: '#A855F7',
    amazon: true, walmart: false, tiktok: true, target: false,
    health: 'healthy',
    metrics: { revenue: 168400, revenueDelta: 22.4, adSpend: 24600, acos: 17.1, acosDelta: -3.2, orders: 3640, ordersDelta: 19.8, sessions: 94000, conversionRate: 3.9, reviewCount: 1842, avgRating: 4.5, inventoryDays: 31, bsr: 1890, bsrDelta: -670 }
  },
  {
    id: 'hume-supernatural', name: 'Hume Supernatural', category: 'Natural Seasonings', color: '#D946EF',
    amazon: true, walmart: false, tiktok: false, target: false,
    health: 'healthy',
    metrics: { revenue: 81200, revenueDelta: 11.3, adSpend: 11800, acos: 18.9, acosDelta: -1.6, orders: 1720, ordersDelta: 9.2, sessions: 45000, conversionRate: 3.8, reviewCount: 734, avgRating: 4.5, inventoryDays: 40, bsr: 5240, bsrDelta: -380 }
  }
];

export const tickets: Ticket[] = [
  { id: 'TK-001', brand: 'Frost Buddy', type: 'auto_execute', category: 'PPC', title: 'Bid adjustment: "insulated tumbler" +12%', description: 'Keyword performing above target ACOS. Increasing bid to capture more volume.', priority: 'low', status: 'executed', createdAt: '2 min ago', doer: 'PPC Doer' },
  { id: 'TK-002', brand: 'Spice Drops', type: 'human_only', category: 'Inventory', title: 'CRITICAL: 8 days inventory remaining', description: 'Current sell-through rate will exhaust stock in 8 days. Recommend emergency restock order of 5,000 units.', priority: 'critical', status: 'pending', createdAt: '15 min ago', doer: 'Inventory Watcher' },
  { id: 'TK-003', brand: 'Legendary Foods', type: 'review_required', category: 'PPC', title: 'Budget increase: Sponsored Brands +$200/day', description: 'Campaign ROAS at 4.2x over 14 days. Recommending budget increase to capture additional market share.', priority: 'medium', status: 'pending', createdAt: '28 min ago', doer: 'PPC Doer' },
  { id: 'TK-004', brand: 'GRINDS Coffee', type: 'review_required', category: 'Listing', title: 'Title optimization: Main keyword repositioned', description: 'Organic rank for "coffee pouches" dropped from #4 to #11. Proposing title restructure to front-load primary keyword.', priority: 'high', status: 'pending', createdAt: '45 min ago', doer: 'Listing Doer' },
  { id: 'TK-005', brand: 'Cognitea', type: 'auto_execute', category: 'PPC', title: 'Negative keyword added: "caffeine free tea"', description: 'Search term generating clicks with 0 conversions over 14 days. Added as negative exact match.', priority: 'low', status: 'executed', createdAt: '1 hr ago', doer: 'PPC Doer' },
  { id: 'TK-006', brand: 'Perfy Soda', type: 'auto_execute', category: 'Reviews', title: 'Review solicitation sent: 47 eligible orders', description: 'SP-API Request a Review triggered for all eligible orders from 5-30 days ago.', priority: 'low', status: 'executed', createdAt: '1.5 hrs ago', doer: 'Review Engine' },
  { id: 'TK-007', brand: 'Hydrofy', type: 'review_required', category: 'Creative', title: 'New A+ Content layout generated', description: 'AI-generated A+ content module featuring customer testimonials and comparison chart. Ready for review.', priority: 'medium', status: 'pending', createdAt: '2 hrs ago', doer: 'Creative Doer' },
  { id: 'TK-008', brand: 'W for Her', type: 'human_only', category: 'Account Health', title: 'Policy violation: Image compliance issue', description: 'Amazon flagged main image for lifestyle content in primary slot. Requires immediate image swap.', priority: 'high', status: 'pending', createdAt: '3 hrs ago', doer: 'Account Health Doer' },
  { id: 'TK-009', brand: 'Frost Buddy', type: 'auto_execute', category: 'PPC', title: 'Campaign budget redistributed', description: 'Shifted $150/day from underperforming Sponsored Display to high-ROAS Sponsored Products campaigns.', priority: 'low', status: 'executed', createdAt: '3.5 hrs ago', doer: 'PPC Doer' },
  { id: 'TK-010', brand: 'Forward Farms', type: 'review_required', category: 'Inventory', title: 'Restock recommendation: 3,000 units', description: 'Current velocity suggests stockout in 14 days. Lead time is 21 days. Recommend immediate PO.', priority: 'high', status: 'pending', createdAt: '4 hrs ago', doer: 'Inventory Watcher' },
];

export const signals: Signal[] = [
  { id: 'SIG-001', type: 'halo', brand: 'Cognitea', message: 'TikTok video mentioning Cognitea trending — 240K views in 6 hours. Halo Event detected.', timestamp: '3 min ago', severity: 'critical', source: 'Social Trend Watcher' },
  { id: 'SIG-002', type: 'competitor', brand: 'Frost Buddy', message: 'Competitor "Arctic Chill" out of stock on top ASIN. Buy box opportunity.', timestamp: '12 min ago', severity: 'warning', source: 'Competitive Watcher' },
  { id: 'SIG-003', type: 'review', brand: 'Spice Drops', message: '1-star review flagged: customer reports packaging damage. 3rd this week.', timestamp: '18 min ago', severity: 'warning', source: 'Review Watcher' },
  { id: 'SIG-004', type: 'ppc', brand: 'Legendary Foods', message: 'ACOS dropped below 15% target — campaign "Protein Snacks Broad" at 12.8%.', timestamp: '25 min ago', severity: 'info', source: 'PPC Watcher' },
  { id: 'SIG-005', type: 'social', brand: 'Perfy Soda', message: 'Reddit thread in r/healthydrinks mentions Perfy positively — 847 upvotes.', timestamp: '32 min ago', severity: 'info', source: 'Social Trend Watcher' },
  { id: 'SIG-006', type: 'inventory', brand: 'Spice Drops', message: 'FBA receiving delayed — shipment stuck at "Checked In" for 72 hours.', timestamp: '45 min ago', severity: 'critical', source: 'Inventory Watcher' },
  { id: 'SIG-007', type: 'listing', brand: 'Hydrofy', message: 'Listing hijack attempt detected — unauthorized seller on ASIN B0CX7K2M1P.', timestamp: '1 hr ago', severity: 'critical', source: 'Listing Watcher' },
  { id: 'SIG-008', type: 'ppc', brand: 'GRINDS Coffee', message: 'Daily ad spend approaching budget cap — 87% consumed by 2pm.', timestamp: '1.5 hrs ago', severity: 'warning', source: 'PPC Watcher' },
  { id: 'SIG-009', type: 'social', brand: 'W for Her', message: 'Instagram influencer @wellnesswithsara posted unboxing — 12K likes.', timestamp: '2 hrs ago', severity: 'info', source: 'Social Trend Watcher' },
  { id: 'SIG-010', type: 'competitor', brand: 'Visionary Pets', message: 'Competitor launched new product in "dog supplements" — monitoring BSR impact.', timestamp: '3 hrs ago', severity: 'info', source: 'Competitive Watcher' },
];

export const playbooks: PlaybookPlay[] = [
  { id: 'PB-001', name: 'Halo Response Protocol', status: 'graduated', confidence: 94, signalCount: 47, winRate: 87, avgROI: 3.2, lastTriggered: '3 min ago' },
  { id: 'PB-002', name: 'Competitor Stockout Blitz', status: 'graduated', confidence: 89, signalCount: 23, winRate: 82, avgROI: 2.8, lastTriggered: '12 min ago' },
  { id: 'PB-003', name: 'Review Velocity Accelerator', status: 'testing', confidence: 72, signalCount: 156, winRate: 68, avgROI: 1.9, lastTriggered: '1.5 hrs ago' },
  { id: 'PB-004', name: 'Seasonal Demand Pre-Position', status: 'observation', confidence: 61, signalCount: 8, winRate: 0, avgROI: 0, lastTriggered: 'Never' },
  { id: 'PB-005', name: 'Cross-Brand Demand Cascade', status: 'testing', confidence: 78, signalCount: 34, winRate: 74, avgROI: 2.1, lastTriggered: '6 hrs ago' },
  { id: 'PB-006', name: 'Negative Review Counter-Strike', status: 'graduated', confidence: 91, signalCount: 89, winRate: 85, avgROI: 4.1, lastTriggered: '45 min ago' },
  { id: 'PB-007', name: 'Budget Reallocation Optimizer', status: 'graduated', confidence: 96, signalCount: 312, winRate: 91, avgROI: 1.6, lastTriggered: '28 min ago' },
  { id: 'PB-008', name: 'Listing Hijack Defense', status: 'graduated', confidence: 98, signalCount: 12, winRate: 100, avgROI: 0, lastTriggered: '1 hr ago' },
];

export const systemHealth = {
  watchers: { active: 10, total: 10, lastCheck: '30 sec ago' },
  brain: { status: 'operational' as const, decisionsToday: 847, avgLatency: '1.2s' },
  doers: { active: 84, total: 84, executionsToday: 312 },
  cortex: { status: 'coordinating' as const, activeWorkflows: 3, signalsProcessed: 2847 },
  uptime: '99.97%',
  apiConnections: { connected: 8, total: 12 },
};

export const portfolioMetrics = {
  totalRevenue: 1655600,
  totalRevenueDelta: 12.8,
  totalAdSpend: 228600,
  portfolioACOS: 18.2,
  totalOrders: 34040,
  totalReviews: 17896,
  avgRating: 4.47,
  activeBrands: 12,
  agentsRunning: 84,
  ticketsToday: 47,
  signalsToday: 2847,
};

export const revenueHistory = [
  { month: 'Sep', revenue: 1120000 },
  { month: 'Oct', revenue: 1280000 },
  { month: 'Nov', revenue: 1420000 },
  { month: 'Dec', revenue: 1580000 },
  { month: 'Jan', revenue: 1510000 },
  { month: 'Feb', revenue: 1655600 },
];

// ============================================
// TEACH THE TWIN — Knowledge Core Data
// ============================================

export interface KnowledgeRule {
  id: string;
  name: string;
  category: 'ppc' | 'inventory' | 'listing' | 'pricing' | 'reviews' | 'defense' | 'social';
  condition: string;
  action: string;
  confidence: number;
  timesTriggered: number;
  winRate: number;
  source: 'manual' | 'learned' | 'corrected';
  createdAt: string;
  lastTriggered: string;
  status: 'active' | 'paused' | 'draft';
}

export interface CorrectionEvent {
  id: string;
  timestamp: string;
  originalDecision: string;
  correction: string;
  reason: string;
  brand: string;
  category: string;
  ruleCreated: boolean;
  ruleId?: string;
  impact: 'positive' | 'neutral' | 'pending';
}

export interface LearningMetric {
  week: string;
  corrections: number;
  rulesCreated: number;
  autoAccuracy: number;
}

export const knowledgeRules: KnowledgeRule[] = [
  {
    id: 'KR-001', name: 'Launch Phase PPC Aggression', category: 'ppc',
    condition: 'Product is in launch phase (< 30 days) AND reviews < 15 AND ACOS < 35%',
    action: 'Double broad match bids, enable auto-campaign with aggressive bid, set daily budget to 2x steady-state',
    confidence: 94, timesTriggered: 47, winRate: 87, source: 'manual',
    createdAt: 'Jan 12, 2026', lastTriggered: '2 hrs ago', status: 'active'
  },
  {
    id: 'KR-002', name: 'Competitor Stockout Capture', category: 'ppc',
    condition: 'Competitor top ASIN out of stock AND our product in same subcategory AND inventory > 21 days',
    action: 'Increase Sponsored Products bid by 40% on competitor ASIN targeting, launch Sponsored Display retargeting on competitor audience',
    confidence: 89, timesTriggered: 23, winRate: 82, source: 'manual',
    createdAt: 'Dec 8, 2025', lastTriggered: '12 min ago', status: 'active'
  },
  {
    id: 'KR-003', name: 'Negative Review Rapid Response', category: 'reviews',
    condition: '1-star or 2-star review posted AND mentions specific product defect AND review has > 5 helpful votes within 24hrs',
    action: 'Alert account manager immediately, draft seller response, check if issue affects other units, flag for QC review',
    confidence: 91, timesTriggered: 89, winRate: 85, source: 'manual',
    createdAt: 'Nov 15, 2025', lastTriggered: '45 min ago', status: 'active'
  },
  {
    id: 'KR-004', name: 'Inventory Velocity Brake', category: 'inventory',
    condition: 'Inventory days < 14 AND no inbound shipment in receiving AND lead time > 14 days',
    action: 'Reduce PPC spend by 30%, pause all Sponsored Display, increase price by 8% to slow velocity, send emergency restock alert',
    confidence: 96, timesTriggered: 34, winRate: 94, source: 'corrected',
    createdAt: 'Oct 22, 2025', lastTriggered: '3 hrs ago', status: 'active'
  },
  {
    id: 'KR-005', name: 'Halo Effect Amplification', category: 'social',
    condition: 'Social media mention detected with > 50K views AND positive sentiment AND product in stock',
    action: 'Increase branded search PPC by 50%, update listing bullets to match viral language, trigger Creator Connections outreach to content creator',
    confidence: 78, timesTriggered: 12, winRate: 72, source: 'learned',
    createdAt: 'Jan 28, 2026', lastTriggered: '3 min ago', status: 'active'
  },
  {
    id: 'KR-006', name: 'Listing Hijack Lockdown', category: 'defense',
    condition: 'Unauthorized seller detected on ASIN AND seller not in approved list',
    action: 'File IP complaint via Brand Registry, send cease-and-desist template, monitor buy box share every 15 min, alert account manager',
    confidence: 98, timesTriggered: 8, winRate: 100, source: 'manual',
    createdAt: 'Sep 5, 2025', lastTriggered: '1 hr ago', status: 'active'
  },
  {
    id: 'KR-007', name: 'Seasonal Pre-Position', category: 'inventory',
    condition: 'Calendar within 45 days of known seasonal peak AND product has seasonal demand pattern AND current inventory < 60 days',
    action: 'Trigger restock order for 90-day supply, pre-schedule PPC budget increase for peak, prepare seasonal listing copy',
    confidence: 61, timesTriggered: 3, winRate: 67, source: 'learned',
    createdAt: 'Feb 10, 2026', lastTriggered: 'Never', status: 'draft'
  },
  {
    id: 'KR-008', name: 'Cross-Brand Keyword Arbitrage', category: 'ppc',
    condition: 'Keyword performing at ACOS < 12% on Brand A AND Brand B is in same category AND Brand B not bidding on keyword',
    action: 'Create campaign for Brand B targeting same keyword at 80% of Brand A bid, monitor for 7 days before graduating',
    confidence: 74, timesTriggered: 18, winRate: 68, source: 'learned',
    createdAt: 'Feb 1, 2026', lastTriggered: '6 hrs ago', status: 'active'
  },
  {
    id: 'KR-009', name: 'Price Elasticity Guard', category: 'pricing',
    condition: 'Price increase > 5% AND conversion rate drops > 15% within 48 hours',
    action: 'Revert price to previous level, flag product for price sensitivity analysis, test 2% increments instead',
    confidence: 88, timesTriggered: 11, winRate: 91, source: 'corrected',
    createdAt: 'Dec 20, 2025', lastTriggered: '2 days ago', status: 'active'
  },
  {
    id: 'KR-010', name: 'BSR Freefall Emergency', category: 'listing',
    condition: 'BSR increases > 40% in 7 days AND no stockout AND no price change AND no listing suppression',
    action: 'Run full listing diagnostic, check for search suppression, audit main image, compare to competitor changes, escalate to human review',
    confidence: 82, timesTriggered: 6, winRate: 83, source: 'manual',
    createdAt: 'Jan 5, 2026', lastTriggered: '4 days ago', status: 'active'
  },
];

export const correctionHistory: CorrectionEvent[] = [
  {
    id: 'COR-001', timestamp: '2 hrs ago',
    originalDecision: 'System recommended increasing PPC budget by $500/day for Spice Drops',
    correction: 'Rejected — inventory too low to support increased velocity',
    reason: 'With only 8 days inventory, driving more sales would accelerate stockout. Should reduce spend instead.',
    brand: 'Spice Drops', category: 'ppc',
    ruleCreated: true, ruleId: 'KR-004',
    impact: 'positive'
  },
  {
    id: 'COR-002', timestamp: '6 hrs ago',
    originalDecision: 'Auto-executed price increase of 12% on Cognitea based on demand spike',
    correction: 'Reverted — price increase too aggressive during brand-building phase',
    reason: 'Cognitea is still building market share. A 12% increase would kill momentum. Max 3% during growth phase.',
    brand: 'Cognitea', category: 'pricing',
    ruleCreated: true, ruleId: 'KR-009',
    impact: 'positive'
  },
  {
    id: 'COR-003', timestamp: '1 day ago',
    originalDecision: 'System paused Sponsored Brands campaign for Legendary Foods due to ACOS spike',
    correction: 'Resumed — ACOS spike was from a single high-CPC click, not a trend',
    reason: 'One click at $14.20 CPC skewed the daily ACOS. 7-day ACOS is still at 14.8%. System should use rolling averages.',
    brand: 'Legendary Foods', category: 'ppc',
    ruleCreated: false,
    impact: 'positive'
  },
  {
    id: 'COR-004', timestamp: '2 days ago',
    originalDecision: 'Recommended launching Sponsored Display on Frost Buddy new ASIN',
    correction: 'Approved but modified — start with $50/day cap instead of recommended $200/day',
    reason: 'New ASIN needs data before scaling. Start conservative, scale based on 14-day performance.',
    brand: 'Frost Buddy', category: 'ppc',
    ruleCreated: false,
    impact: 'pending'
  },
  {
    id: 'COR-005', timestamp: '3 days ago',
    originalDecision: 'System did not flag competitor price drop of 18% on W for Her category',
    correction: 'Added monitoring — system should alert when any top-10 competitor drops price > 10%',
    reason: 'Missed competitive signal. Need proactive price monitoring, not just reactive.',
    brand: 'W for Her', category: 'pricing',
    ruleCreated: true, ruleId: 'KR-NEW',
    impact: 'pending'
  },
];

export const learningMetrics: LearningMetric[] = [
  { week: 'W1', corrections: 14, rulesCreated: 3, autoAccuracy: 78 },
  { week: 'W2', corrections: 11, rulesCreated: 2, autoAccuracy: 81 },
  { week: 'W3', corrections: 9, rulesCreated: 2, autoAccuracy: 84 },
  { week: 'W4', corrections: 7, rulesCreated: 1, autoAccuracy: 87 },
  { week: 'W5', corrections: 5, rulesCreated: 1, autoAccuracy: 89 },
  { week: 'W6', corrections: 4, rulesCreated: 1, autoAccuracy: 91 },
  { week: 'W7', corrections: 3, rulesCreated: 0, autoAccuracy: 92 },
  { week: 'W8', corrections: 2, rulesCreated: 1, autoAccuracy: 93 },
];

export const knowledgeCoreStats = {
  totalRules: 47,
  activeRules: 38,
  manualRules: 22,
  learnedRules: 15,
  correctedRules: 10,
  totalCorrections: 156,
  rulesFromCorrections: 34,
  currentAccuracy: 93.2,
  accuracyDelta: 15.2,
  avgConfidence: 84.7,
  decisionsToday: 847,
  autoExecuted: 312,
  humanReviewed: 6,
};

// ============================================
// DATA ALLIANCE — Cross-Brand Intelligence
// ============================================

export interface AllianceMember {
  id: string;
  name: string;
  category: string;
  joinedDate: string;
  dataPoints: number;
  contributionScore: number;
  status: 'active' | 'pending' | 'invited';
  isOwned: boolean;
}

export interface CategoryBenchmark {
  category: string;
  avgAcos: number;
  yourAcos: number;
  avgConversion: number;
  yourConversion: number;
  avgCpc: number;
  yourCpc: number;
  avgRating: number;
  yourRating: number;
  brandCount: number;
}

export interface CrossBrandInsight {
  id: string;
  type: 'opportunity' | 'threat' | 'trend' | 'anomaly';
  title: string;
  description: string;
  affectedBrands: string[];
  confidence: number;
  timestamp: string;
  actionTaken: boolean;
}

export interface NetworkGrowth {
  month: string;
  brands: number;
  dataPoints: number;
  insightsGenerated: number;
  accuracyBoost: number;
}

export const allianceMembers: AllianceMember[] = [
  { id: 'AM-01', name: 'Spice Drops', category: 'Food & Beverage', joinedDate: 'Sep 2025', dataPoints: 2400000, contributionScore: 94, status: 'active', isOwned: true },
  { id: 'AM-02', name: 'Cognitea', category: 'Health & Wellness', joinedDate: 'Sep 2025', dataPoints: 1800000, contributionScore: 91, status: 'active', isOwned: true },
  { id: 'AM-03', name: 'Frost Buddy', category: 'Outdoor & Sports', joinedDate: 'Oct 2025', dataPoints: 3200000, contributionScore: 97, status: 'active', isOwned: true },
  { id: 'AM-04', name: 'Legendary Foods', category: 'Food & Beverage', joinedDate: 'Oct 2025', dataPoints: 2900000, contributionScore: 95, status: 'active', isOwned: true },
  { id: 'AM-05', name: 'W for Her', category: 'Beauty & Personal Care', joinedDate: 'Nov 2025', dataPoints: 1500000, contributionScore: 88, status: 'active', isOwned: true },
  { id: 'AM-06', name: 'GRINDS Coffee', category: 'Food & Beverage', joinedDate: 'Nov 2025', dataPoints: 2100000, contributionScore: 92, status: 'active', isOwned: true },
  { id: 'AM-07', name: 'Hydrofy', category: 'Health & Wellness', joinedDate: 'Dec 2025', dataPoints: 1200000, contributionScore: 85, status: 'active', isOwned: true },
  { id: 'AM-08', name: 'NovaBark', category: 'Pet Supplies', joinedDate: 'Dec 2025', dataPoints: 980000, contributionScore: 82, status: 'active', isOwned: true },
  { id: 'AM-09', name: 'TerraBloom', category: 'Home & Garden', joinedDate: 'Jan 2026', dataPoints: 870000, contributionScore: 79, status: 'active', isOwned: true },
  { id: 'AM-10', name: 'PeakForm Athletics', category: 'Outdoor & Sports', joinedDate: 'Jan 2026', dataPoints: 1100000, contributionScore: 83, status: 'active', isOwned: true },
  { id: 'AM-11', name: 'VitaGlow Supplements', category: 'Health & Wellness', joinedDate: 'Jan 2026', dataPoints: 760000, contributionScore: 76, status: 'active', isOwned: true },
  { id: 'AM-12', name: 'CleanSlate Home', category: 'Home & Garden', joinedDate: 'Feb 2026', dataPoints: 540000, contributionScore: 71, status: 'active', isOwned: true },
  // External alliance partners (not managed by SIG)
  { id: 'AM-13', name: 'Brand Alpha', category: 'Food & Beverage', joinedDate: 'Jan 2026', dataPoints: 1900000, contributionScore: 89, status: 'active', isOwned: false },
  { id: 'AM-14', name: 'Brand Beta', category: 'Beauty & Personal Care', joinedDate: 'Jan 2026', dataPoints: 1400000, contributionScore: 84, status: 'active', isOwned: false },
  { id: 'AM-15', name: 'Brand Gamma', category: 'Outdoor & Sports', joinedDate: 'Feb 2026', dataPoints: 1100000, contributionScore: 78, status: 'active', isOwned: false },
  { id: 'AM-16', name: 'Brand Delta', category: 'Health & Wellness', joinedDate: 'Feb 2026', dataPoints: 820000, contributionScore: 73, status: 'active', isOwned: false },
  { id: 'AM-17', name: 'Brand Epsilon', category: 'Pet Supplies', joinedDate: 'Feb 2026', dataPoints: 650000, contributionScore: 68, status: 'active', isOwned: false },
  { id: 'AM-18', name: 'Brand Zeta', category: 'Electronics', joinedDate: 'Pending', dataPoints: 0, contributionScore: 0, status: 'pending', isOwned: false },
  { id: 'AM-19', name: 'Brand Eta', category: 'Home & Garden', joinedDate: 'Pending', dataPoints: 0, contributionScore: 0, status: 'invited', isOwned: false },
  { id: 'AM-20', name: 'Brand Theta', category: 'Food & Beverage', joinedDate: 'Pending', dataPoints: 0, contributionScore: 0, status: 'invited', isOwned: false },
];

export const categoryBenchmarks: CategoryBenchmark[] = [
  { category: 'Food & Beverage', avgAcos: 22.4, yourAcos: 16.8, avgConversion: 12.1, yourConversion: 15.7, avgCpc: 1.42, yourCpc: 1.18, avgRating: 4.21, yourRating: 4.52, brandCount: 5 },
  { category: 'Health & Wellness', avgAcos: 25.8, yourAcos: 19.2, avgConversion: 9.8, yourConversion: 13.4, avgCpc: 1.87, yourCpc: 1.54, avgRating: 4.15, yourRating: 4.41, brandCount: 4 },
  { category: 'Outdoor & Sports', avgAcos: 19.6, yourAcos: 14.1, avgConversion: 11.4, yourConversion: 14.9, avgCpc: 1.65, yourCpc: 1.32, avgRating: 4.31, yourRating: 4.58, brandCount: 3 },
  { category: 'Beauty & Personal Care', avgAcos: 28.2, yourAcos: 21.5, avgConversion: 8.9, yourConversion: 11.8, avgCpc: 2.14, yourCpc: 1.76, avgRating: 4.08, yourRating: 4.35, brandCount: 2 },
  { category: 'Pet Supplies', avgAcos: 21.1, yourAcos: 17.3, avgConversion: 13.2, yourConversion: 15.1, avgCpc: 1.28, yourCpc: 1.09, avgRating: 4.38, yourRating: 4.61, brandCount: 2 },
  { category: 'Home & Garden', avgAcos: 24.5, yourAcos: 20.1, avgConversion: 10.5, yourConversion: 12.8, avgCpc: 1.56, yourCpc: 1.41, avgRating: 4.19, yourRating: 4.44, brandCount: 3 },
];

export const crossBrandInsights: CrossBrandInsight[] = [
  {
    id: 'CBI-001', type: 'opportunity',
    title: 'Cross-category keyword arbitrage detected',
    description: 'The keyword "natural energy" converts at 18.2% for Cognitea but is untargeted by GRINDS Coffee. Alliance data shows 4 brands in Food & Beverage see similar conversion rates on wellness-adjacent keywords.',
    affectedBrands: ['Cognitea', 'GRINDS Coffee'], confidence: 91, timestamp: '12 min ago', actionTaken: false
  },
  {
    id: 'CBI-002', type: 'threat',
    title: 'Category-wide CPC inflation in Health & Wellness',
    description: 'Alliance-wide data shows a 23% CPC increase across Health & Wellness in the last 14 days. 3 of 4 alliance brands in this category are affected. Likely driven by new entrant with aggressive spend.',
    affectedBrands: ['Cognitea', 'Hydrofy', 'VitaGlow Supplements'], confidence: 87, timestamp: '2 hrs ago', actionTaken: true
  },
  {
    id: 'CBI-003', type: 'trend',
    title: 'TikTok-to-Amazon halo effect accelerating in Outdoor',
    description: 'Alliance brands in Outdoor & Sports see 3.2x higher branded search volume within 48hrs of TikTok content crossing 100K views. This is up from 2.1x last quarter. Frost Buddy and PeakForm should increase social content cadence.',
    affectedBrands: ['Frost Buddy', 'PeakForm Athletics'], confidence: 84, timestamp: '6 hrs ago', actionTaken: false
  },
  {
    id: 'CBI-004', type: 'anomaly',
    title: 'Unusual review velocity spike in Pet Supplies',
    description: 'NovaBark competitor "PawPure" received 47 reviews in 24 hours (normal: 3-5/day). Pattern matches known review manipulation. Alliance data from Brand Epsilon confirms similar anomaly on their competitor.',
    affectedBrands: ['NovaBark'], confidence: 93, timestamp: '1 hr ago', actionTaken: false
  },
  {
    id: 'CBI-005', type: 'opportunity',
    title: 'Seasonal demand signal: Spring garden prep starting early',
    description: 'Alliance search data shows "garden starter kit" and "spring planting" queries up 340% vs. same period last year. TerraBloom and CleanSlate Home should accelerate spring inventory positioning by 2 weeks.',
    affectedBrands: ['TerraBloom', 'CleanSlate Home'], confidence: 79, timestamp: '4 hrs ago', actionTaken: false
  },
  {
    id: 'CBI-006', type: 'trend',
    title: 'Premium pricing tolerance increasing in Food & Beverage',
    description: 'Alliance-wide conversion data shows products priced 15-20% above category average are converting at only 4% lower rate than average-priced products. Down from 12% penalty last quarter. Opportunity to test price increases.',
    affectedBrands: ['Spice Drops', 'Legendary Foods', 'GRINDS Coffee'], confidence: 76, timestamp: '8 hrs ago', actionTaken: true
  },
];

export const networkGrowthData: NetworkGrowth[] = [
  { month: 'Sep', brands: 4, dataPoints: 8.2, insightsGenerated: 12, accuracyBoost: 0 },
  { month: 'Oct', brands: 6, dataPoints: 14.5, insightsGenerated: 28, accuracyBoost: 3.2 },
  { month: 'Nov', brands: 8, dataPoints: 21.8, insightsGenerated: 47, accuracyBoost: 6.8 },
  { month: 'Dec', brands: 10, dataPoints: 30.1, insightsGenerated: 73, accuracyBoost: 9.4 },
  { month: 'Jan', brands: 15, dataPoints: 42.7, insightsGenerated: 118, accuracyBoost: 14.1 },
  { month: 'Feb', brands: 17, dataPoints: 51.3, insightsGenerated: 156, accuracyBoost: 17.8 },
];

export const allianceStats = {
  totalBrands: 17,
  activeBrands: 17,
  pendingBrands: 1,
  invitedBrands: 2,
  ownedBrands: 12,
  externalPartners: 5,
  totalDataPoints: 25740000,
  insightsThisMonth: 156,
  insightsDelta: 32.2,
  avgAccuracyBoost: 17.8,
  categoriesCovered: 6,
  crossBrandPlays: 34,
  networkValue: 2.4, // in millions
};

// ============================================
// DATA ALLIANCE — Enhanced Features Data
// ============================================

export interface KeywordArbitrage {
  id: string;
  keyword: string;
  sourceBrand: string;
  targetBrand: string;
  sourceConversion: number;
  sourceCpc: number;
  estimatedVolume: number;
  opportunity: 'high' | 'medium' | 'low';
  status: 'untested' | 'testing' | 'validated' | 'deployed';
  estimatedRevenue: number;
}

export interface CompetitorIntel {
  competitor: string;
  category: string;
  threatLevel: 'low' | 'medium' | 'high' | 'critical';
  reviewVelocity: number;
  reviewVelocityDelta: number;
  estimatedAdSpend: number;
  adSpendDelta: number;
  listingChanges: number;
  priceChanges: number;
  bsrTrend: 'rising' | 'falling' | 'stable';
  affectedBrands: string[];
  lastActivity: string;
}

export interface DataContribution {
  id: string;
  brand: string;
  type: 'ppc_data' | 'keyword_data' | 'review_data' | 'pricing_data' | 'inventory_data' | 'social_data';
  dataPoints: number;
  timestamp: string;
  quality: number;
}

export interface AllianceROI {
  metric: string;
  beforeAlliance: number;
  afterAlliance: number;
  improvement: number;
  unit: string;
  dollarImpact: number;
}

export const keywordArbitrageData: KeywordArbitrage[] = [
  { id: 'KA-01', keyword: 'natural energy boost', sourceBrand: 'Cognitea', targetBrand: 'GRINDS Coffee', sourceConversion: 18.2, sourceCpc: 1.24, estimatedVolume: 14200, opportunity: 'high', status: 'untested', estimatedRevenue: 31400 },
  { id: 'KA-02', keyword: 'outdoor water bottle insulated', sourceBrand: 'Frost Buddy', targetBrand: 'PeakForm Athletics', sourceConversion: 15.8, sourceCpc: 0.98, estimatedVolume: 22100, opportunity: 'high', status: 'testing', estimatedRevenue: 48600 },
  { id: 'KA-03', keyword: 'healthy snack protein', sourceBrand: 'Legendary Foods', targetBrand: 'Spice Drops', sourceConversion: 12.4, sourceCpc: 1.56, estimatedVolume: 8900, opportunity: 'medium', status: 'validated', estimatedRevenue: 18200 },
  { id: 'KA-04', keyword: 'womens wellness supplement', sourceBrand: 'W for Her', targetBrand: 'VitaGlow Supplements', sourceConversion: 14.1, sourceCpc: 2.18, estimatedVolume: 11300, opportunity: 'high', status: 'untested', estimatedRevenue: 27800 },
  { id: 'KA-05', keyword: 'pet dental chew natural', sourceBrand: 'NovaBark', targetBrand: 'Brand Epsilon', sourceConversion: 16.7, sourceCpc: 0.87, estimatedVolume: 19400, opportunity: 'high', status: 'deployed', estimatedRevenue: 42100 },
  { id: 'KA-06', keyword: 'garden starter organic', sourceBrand: 'TerraBloom', targetBrand: 'CleanSlate Home', sourceConversion: 11.2, sourceCpc: 1.34, estimatedVolume: 6700, opportunity: 'medium', status: 'untested', estimatedRevenue: 12400 },
  { id: 'KA-07', keyword: 'cold brew concentrate', sourceBrand: 'GRINDS Coffee', targetBrand: 'Brand Alpha', sourceConversion: 19.4, sourceCpc: 1.08, estimatedVolume: 16800, opportunity: 'high', status: 'testing', estimatedRevenue: 38900 },
  { id: 'KA-08', keyword: 'hiking hydration pack', sourceBrand: 'PeakForm Athletics', targetBrand: 'Frost Buddy', sourceConversion: 13.6, sourceCpc: 1.72, estimatedVolume: 9200, opportunity: 'medium', status: 'validated', estimatedRevenue: 19800 },
  { id: 'KA-09', keyword: 'anti aging serum natural', sourceBrand: 'Brand Beta', targetBrand: 'W for Her', sourceConversion: 10.8, sourceCpc: 2.94, estimatedVolume: 24600, opportunity: 'high', status: 'untested', estimatedRevenue: 54200 },
  { id: 'KA-10', keyword: 'indoor herb garden kit', sourceBrand: 'CleanSlate Home', targetBrand: 'TerraBloom', sourceConversion: 14.9, sourceCpc: 1.12, estimatedVolume: 7800, opportunity: 'medium', status: 'testing', estimatedRevenue: 16100 },
];

export const competitorIntelData: CompetitorIntel[] = [
  { competitor: 'PawPure Labs', category: 'Pet Supplies', threatLevel: 'critical', reviewVelocity: 47, reviewVelocityDelta: 840, estimatedAdSpend: 42000, adSpendDelta: 65, listingChanges: 8, priceChanges: 3, bsrTrend: 'rising', affectedBrands: ['NovaBark'], lastActivity: '1 hr ago' },
  { competitor: 'ZenBrew Co', category: 'Food & Beverage', threatLevel: 'high', reviewVelocity: 12, reviewVelocityDelta: 120, estimatedAdSpend: 78000, adSpendDelta: 34, listingChanges: 4, priceChanges: 1, bsrTrend: 'rising', affectedBrands: ['Cognitea', 'GRINDS Coffee'], lastActivity: '3 hrs ago' },
  { competitor: 'FrostKing Gear', category: 'Outdoor & Sports', threatLevel: 'high', reviewVelocity: 8, reviewVelocityDelta: 45, estimatedAdSpend: 56000, adSpendDelta: 22, listingChanges: 12, priceChanges: 5, bsrTrend: 'rising', affectedBrands: ['Frost Buddy', 'PeakForm Athletics'], lastActivity: '6 hrs ago' },
  { competitor: 'GlowVita Health', category: 'Health & Wellness', threatLevel: 'medium', reviewVelocity: 5, reviewVelocityDelta: 18, estimatedAdSpend: 34000, adSpendDelta: -8, listingChanges: 2, priceChanges: 0, bsrTrend: 'falling', affectedBrands: ['Hydrofy', 'VitaGlow Supplements'], lastActivity: '12 hrs ago' },
  { competitor: 'SpiceWorld Direct', category: 'Food & Beverage', threatLevel: 'medium', reviewVelocity: 6, reviewVelocityDelta: 25, estimatedAdSpend: 28000, adSpendDelta: 12, listingChanges: 3, priceChanges: 2, bsrTrend: 'stable', affectedBrands: ['Spice Drops', 'Legendary Foods'], lastActivity: '1 day ago' },
  { competitor: 'BeautyPure Naturals', category: 'Beauty & Personal Care', threatLevel: 'low', reviewVelocity: 3, reviewVelocityDelta: -5, estimatedAdSpend: 18000, adSpendDelta: -15, listingChanges: 1, priceChanges: 0, bsrTrend: 'falling', affectedBrands: ['W for Her'], lastActivity: '2 days ago' },
];

export const dataContributions: DataContribution[] = [
  { id: 'DC-01', brand: 'Frost Buddy', type: 'ppc_data', dataPoints: 48200, timestamp: '2 min ago', quality: 98 },
  { id: 'DC-02', brand: 'Brand Alpha', type: 'keyword_data', dataPoints: 12400, timestamp: '5 min ago', quality: 94 },
  { id: 'DC-03', brand: 'Legendary Foods', type: 'review_data', dataPoints: 3200, timestamp: '8 min ago', quality: 97 },
  { id: 'DC-04', brand: 'Cognitea', type: 'pricing_data', dataPoints: 8900, timestamp: '12 min ago', quality: 96 },
  { id: 'DC-05', brand: 'NovaBark', type: 'inventory_data', dataPoints: 5600, timestamp: '15 min ago', quality: 91 },
  { id: 'DC-06', brand: 'Brand Beta', type: 'social_data', dataPoints: 22100, timestamp: '18 min ago', quality: 89 },
  { id: 'DC-07', brand: 'W for Her', type: 'ppc_data', dataPoints: 34800, timestamp: '22 min ago', quality: 95 },
  { id: 'DC-08', brand: 'PeakForm Athletics', type: 'keyword_data', dataPoints: 15600, timestamp: '28 min ago', quality: 93 },
  { id: 'DC-09', brand: 'GRINDS Coffee', type: 'review_data', dataPoints: 4100, timestamp: '35 min ago', quality: 96 },
  { id: 'DC-10', brand: 'Brand Gamma', type: 'pricing_data', dataPoints: 7200, timestamp: '42 min ago', quality: 88 },
  { id: 'DC-11', brand: 'TerraBloom', type: 'ppc_data', dataPoints: 28400, timestamp: '48 min ago', quality: 92 },
  { id: 'DC-12', brand: 'Hydrofy', type: 'social_data', dataPoints: 18900, timestamp: '55 min ago', quality: 90 },
];

export const allianceROIData: AllianceROI[] = [
  { metric: 'Portfolio ACOS', beforeAlliance: 24.6, afterAlliance: 17.8, improvement: 27.6, unit: '%', dollarImpact: 182400 },
  { metric: 'Avg Conversion Rate', beforeAlliance: 10.2, afterAlliance: 14.1, improvement: 38.2, unit: '%', dollarImpact: 312000 },
  { metric: 'Avg CPC', beforeAlliance: 1.82, afterAlliance: 1.38, improvement: 24.2, unit: '$', dollarImpact: 96800 },
  { metric: 'Review Acquisition Rate', beforeAlliance: 2.1, afterAlliance: 4.8, improvement: 128.6, unit: '%', dollarImpact: 145000 },
  { metric: 'Inventory Stockout Events', beforeAlliance: 8, afterAlliance: 1, improvement: 87.5, unit: '/mo', dollarImpact: 234000 },
  { metric: 'Competitor Response Time', beforeAlliance: 72, afterAlliance: 4, improvement: 94.4, unit: 'hrs', dollarImpact: 168000 },
];

export const contributionTypeLabels: Record<string, { label: string; color: string }> = {
  ppc_data: { label: 'PPC Data', color: 'oklch(0.55 0.25 290)' },
  keyword_data: { label: 'Keyword Data', color: 'oklch(0.72 0.19 155)' },
  review_data: { label: 'Review Data', color: 'oklch(0.75 0.18 80)' },
  pricing_data: { label: 'Pricing Data', color: 'oklch(0.72 0.15 180)' },
  inventory_data: { label: 'Inventory Data', color: 'oklch(0.70 0.18 340)' },
  social_data: { label: 'Social Data', color: 'oklch(0.65 0.22 15)' },
};
