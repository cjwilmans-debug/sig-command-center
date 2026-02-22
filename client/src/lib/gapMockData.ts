// Gap Analyzer & Deployment Engine mock data

export interface GapKeyword {
  id: string;
  keyword: string;
  asin: string;
  sku: string;
  nickname: string;
  asinGroup: string;
  category: 'longtail' | 'shorttail' | 'branded' | 'competitor';
  impressions: number;
  clicks: number;
  orders: number;
  sales: number;
  spent: number;
  acos: number;
  conversionRate: number;
  cpc: number;
  ctr: number;
  roas: number;
  hasSpBroad: boolean;
  hasSpPhrase: boolean;
  hasSpExact: boolean;
  hasHsaBroad: boolean;
  hasHsaPhrase: boolean;
  hasHsaExact: boolean;
  hasSbvBroad: boolean;
  hasSbvPhrase: boolean;
  hasSbvExact: boolean;
  brandId: string;
  firstSeenAt: string;
  lastSeenAt: string;
}

export interface DeploymentItem {
  id: string;
  keyword: string;
  asin: string;
  targetType: 'SP' | 'SB' | 'SBV';
  matchType: 'Broad' | 'Phrase' | 'Exact';
  suggestedBid: number;
  status: 'queued' | 'generating' | 'ready' | 'deployed';
  campaignName: string;
}

export interface Flag {
  id: string;
  brand: string;
  brandId: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  title: string;
  description: string;
  source: string;
  status: 'new' | 'acknowledged' | 'in_progress' | 'resolved';
  createdAt: string;
  assignee?: string;
}

export interface EmailThread {
  id: string;
  brand: string;
  brandId: string;
  from: string;
  subject: string;
  preview: string;
  timestamp: string;
  unread: boolean;
  labels: string[];
  messages: number;
}

export interface MondayTask {
  id: string;
  brand: string;
  brandId: string;
  title: string;
  status: 'not_started' | 'working_on_it' | 'stuck' | 'done' | 'waiting';
  priority: 'critical' | 'high' | 'medium' | 'low';
  assignee: string;
  dueDate: string;
  group: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  brand?: string;
  brandId?: string;
  date: string;
  type: 'amazon_event' | 'content_deadline' | 'promotion' | 'launch' | 'review';
  color: string;
}

export interface SocialMention {
  id: string;
  platform: 'tiktok' | 'instagram' | 'x' | 'reddit' | 'youtube';
  brand: string;
  brandId: string;
  content: string;
  author: string;
  followers: number;
  engagement: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  timestamp: string;
  url: string;
}

export interface Asset {
  id: string;
  brand: string;
  brandId: string;
  asin?: string;
  name: string;
  type: 'image' | 'video' | 'render' | 'screenshot' | 'document';
  url: string;
  thumbnail: string;
  uploadedAt: string;
  size: string;
}

// Gap Keywords mock data
export const gapKeywords: GapKeyword[] = [
  { id: 'GK-001', keyword: 'insulated tumbler 40oz', asin: 'B0CV4DFK75', sku: 'FB-TUMBLER-40', nickname: 'Frost Buddy 40oz', asinGroup: 'Tumblers', category: 'shorttail', impressions: 142000, clicks: 4820, orders: 287, sales: 8610, spent: 1584, acos: 18.4, conversionRate: 5.95, cpc: 0.33, ctr: 3.39, roas: 5.43, hasSpBroad: true, hasSpPhrase: true, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: true, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'frost-buddy', firstSeenAt: '2026-01-15', lastSeenAt: '2026-02-22' },
  { id: 'GK-002', keyword: 'keto protein chips', asin: 'B0CX7K2M1P', sku: 'LF-CHIPS-BBQ', nickname: 'Legendary Chips BBQ', asinGroup: 'Protein Chips', category: 'shorttail', impressions: 198000, clicks: 8940, orders: 412, sales: 12360, spent: 1879, acos: 15.2, conversionRate: 4.61, cpc: 0.21, ctr: 4.52, roas: 6.58, hasSpBroad: true, hasSpPhrase: true, hasSpExact: true, hasHsaBroad: true, hasHsaPhrase: false, hasHsaExact: true, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'legendary-foods', firstSeenAt: '2026-01-10', lastSeenAt: '2026-02-22' },
  { id: 'GK-003', keyword: 'coffee pouches nicotine free', asin: 'B0D1234ABC', sku: 'GC-POUCH-MINT', nickname: 'GRINDS Mint', asinGroup: 'Coffee Pouches', category: 'longtail', impressions: 87000, clicks: 3210, orders: 156, sales: 4680, spent: 1034, acos: 22.1, conversionRate: 4.86, cpc: 0.32, ctr: 3.69, roas: 4.53, hasSpBroad: true, hasSpPhrase: false, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: false, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'grinds-coffee', firstSeenAt: '2026-01-20', lastSeenAt: '2026-02-22' },
  { id: 'GK-004', keyword: 'electrolyte powder packets', asin: 'B0D5678DEF', sku: 'HY-ELEC-30PK', nickname: 'Hydrofy 30-Pack', asinGroup: 'Electrolytes', category: 'shorttail', impressions: 56000, clicks: 2140, orders: 124, sales: 3720, spent: 737, acos: 19.8, conversionRate: 5.79, cpc: 0.34, ctr: 3.82, roas: 5.05, hasSpBroad: true, hasSpPhrase: true, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: false, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: true, brandId: 'hydrofy', firstSeenAt: '2026-02-01', lastSeenAt: '2026-02-22' },
  { id: 'GK-005', keyword: 'healthy soda no sugar', asin: 'B0D9012GHI', sku: 'PS-COLA-12PK', nickname: 'Perfy Cola 12-Pack', asinGroup: 'Sodas', category: 'longtail', impressions: 94000, clicks: 3640, orders: 198, sales: 5940, spent: 1016, acos: 17.1, conversionRate: 5.44, cpc: 0.28, ctr: 3.87, roas: 5.85, hasSpBroad: true, hasSpPhrase: true, hasSpExact: true, hasHsaBroad: true, hasHsaPhrase: true, hasHsaExact: true, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'perfy-soda', firstSeenAt: '2026-01-05', lastSeenAt: '2026-02-22' },
  { id: 'GK-006', keyword: 'stainless steel water bottle insulated', asin: 'B0CV4DFK75', sku: 'FB-TUMBLER-40', nickname: 'Frost Buddy 40oz', asinGroup: 'Tumblers', category: 'longtail', impressions: 68000, clicks: 2340, orders: 142, sales: 4260, spent: 842, acos: 19.8, conversionRate: 6.07, cpc: 0.36, ctr: 3.44, roas: 5.06, hasSpBroad: true, hasSpPhrase: false, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: false, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'frost-buddy', firstSeenAt: '2026-01-18', lastSeenAt: '2026-02-22' },
  { id: 'GK-007', keyword: 'protein snacks high protein low carb', asin: 'B0CX7K2M1P', sku: 'LF-CHIPS-BBQ', nickname: 'Legendary Chips BBQ', asinGroup: 'Protein Chips', category: 'longtail', impressions: 124000, clicks: 5420, orders: 298, sales: 8940, spent: 1430, acos: 16.0, conversionRate: 5.50, cpc: 0.26, ctr: 4.37, roas: 6.25, hasSpBroad: true, hasSpPhrase: true, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: true, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'legendary-foods', firstSeenAt: '2026-01-12', lastSeenAt: '2026-02-22' },
  { id: 'GK-008', keyword: 'women supplements wellness', asin: 'B0D3456JKL', sku: 'WH-MULTI-60', nickname: 'W for Her Multi 60ct', asinGroup: 'Multivitamins', category: 'shorttail', impressions: 72000, clicks: 2680, orders: 167, sales: 5010, spent: 882, acos: 17.6, conversionRate: 6.23, cpc: 0.33, ctr: 3.72, roas: 5.68, hasSpBroad: true, hasSpPhrase: true, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: false, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'w-for-her', firstSeenAt: '2026-02-05', lastSeenAt: '2026-02-22' },
  { id: 'GK-009', keyword: 'natural dog supplements joint health', asin: 'B0D7890MNO', sku: 'VP-JOINT-90', nickname: 'Visionary Joint 90ct', asinGroup: 'Dog Supplements', category: 'longtail', impressions: 48000, clicks: 1840, orders: 98, sales: 2940, spent: 564, acos: 19.2, conversionRate: 5.33, cpc: 0.31, ctr: 3.83, roas: 5.21, hasSpBroad: true, hasSpPhrase: false, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: false, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'visionary-pets', firstSeenAt: '2026-02-10', lastSeenAt: '2026-02-22' },
  { id: 'GK-010', keyword: 'focus tea nootropic', asin: 'B0D2345PQR', sku: 'CT-FOCUS-20', nickname: 'Cognitea Focus 20pk', asinGroup: 'Focus Teas', category: 'shorttail', impressions: 42000, clicks: 1620, orders: 112, sales: 3360, spent: 565, acos: 16.8, conversionRate: 6.91, cpc: 0.35, ctr: 3.86, roas: 5.95, hasSpBroad: true, hasSpPhrase: true, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: false, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'cognitea', firstSeenAt: '2026-02-08', lastSeenAt: '2026-02-22' },
  { id: 'GK-011', keyword: 'spice drops seasoning blend', asin: 'B0D6789STU', sku: 'SD-BLEND-4PK', nickname: 'Spice Drops Variety', asinGroup: 'Seasonings', category: 'branded', impressions: 24000, clicks: 890, orders: 52, sales: 1560, spent: 443, acos: 28.4, conversionRate: 5.84, cpc: 0.50, ctr: 3.71, roas: 3.52, hasSpBroad: true, hasSpPhrase: false, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: false, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'spice-drops', firstSeenAt: '2026-02-15', lastSeenAt: '2026-02-22' },
  { id: 'GK-012', keyword: 'hume supernatural seasoning', asin: 'B0D0123VWX', sku: 'HS-GARLIC-6', nickname: 'Hume Garlic 6oz', asinGroup: 'Seasonings', category: 'branded', impressions: 45000, clicks: 1720, orders: 94, sales: 2820, spent: 533, acos: 18.9, conversionRate: 5.47, cpc: 0.31, ctr: 3.82, roas: 5.29, hasSpBroad: true, hasSpPhrase: true, hasSpExact: true, hasHsaBroad: false, hasHsaPhrase: false, hasHsaExact: false, hasSbvBroad: false, hasSbvPhrase: false, hasSbvExact: false, brandId: 'hume-supernatural', firstSeenAt: '2026-02-12', lastSeenAt: '2026-02-22' },
];

// Flags mock data
export const flags: Flag[] = [
  { id: 'FL-001', brand: 'Spice Drops', brandId: 'spice-drops', severity: 'critical', category: 'Inventory', title: 'Stockout imminent: 8 days remaining', description: 'Current sell-through rate will exhaust stock in 8 days. Lead time is 21 days. Emergency restock required.', source: 'Inventory Watcher', status: 'new', createdAt: '15 min ago' },
  { id: 'FL-002', brand: 'Hydrofy', brandId: 'hydrofy', severity: 'critical', category: 'Listing', title: 'Listing hijack detected on B0D5678DEF', description: 'Unauthorized seller "ChinaDirect" appeared on your ASIN with a price 30% below MAP.', source: 'Listing Watcher', status: 'in_progress', createdAt: '1 hr ago', assignee: 'Marcus' },
  { id: 'FL-003', brand: 'GRINDS Coffee', brandId: 'grinds-coffee', severity: 'high', category: 'PPC', title: 'ACOS spike: "coffee pouches" campaign at 34%', description: 'Campaign ACOS jumped from 22% to 34% in last 48 hours. Competitor bid war suspected.', source: 'PPC Watcher', status: 'acknowledged', createdAt: '2 hrs ago', assignee: 'Sarah' },
  { id: 'FL-004', brand: 'W for Her', brandId: 'w-for-her', severity: 'high', category: 'Account Health', title: 'Policy violation: Image compliance', description: 'Amazon flagged main image for lifestyle content in primary slot. 48-hour fix window.', source: 'Account Health Watcher', status: 'in_progress', createdAt: '3 hrs ago', assignee: 'Marcus' },
  { id: 'FL-005', brand: 'Frost Buddy', brandId: 'frost-buddy', severity: 'medium', category: 'Reviews', title: '3 negative reviews in 24 hours', description: 'Packaging damage complaints trending. 3 x 1-star reviews mentioning "arrived broken".', source: 'Review Watcher', status: 'new', createdAt: '4 hrs ago' },
  { id: 'FL-006', brand: 'Forward Farms', brandId: 'forward-farms', severity: 'medium', category: 'Inventory', title: 'Restock window closing: 14 days remaining', description: 'Lead time is 21 days. If PO not placed within 48 hours, stockout is guaranteed.', source: 'Inventory Watcher', status: 'acknowledged', createdAt: '5 hrs ago' },
  { id: 'FL-007', brand: 'Legendary Foods', brandId: 'legendary-foods', severity: 'low', category: 'PPC', title: 'Budget cap approaching on Sponsored Brands', description: 'Daily spend at 87% of cap by 2pm. Consider increasing daily budget.', source: 'PPC Watcher', status: 'new', createdAt: '6 hrs ago' },
  { id: 'FL-008', brand: 'Cognitea', brandId: 'cognitea', severity: 'low', category: 'Social', title: 'TikTok mention trending — potential halo event', description: 'Video by @healthguru mentioning Cognitea at 240K views and climbing. Monitor for sales spike.', source: 'Social Watcher', status: 'acknowledged', createdAt: '6.5 hrs ago' },
];

// Email threads mock data
export const emailThreads: EmailThread[] = [
  { id: 'EM-001', brand: 'Frost Buddy', brandId: 'frost-buddy', from: 'jake@frostbuddy.com', subject: 'Q2 Launch Timeline — New Colors', preview: 'Hey team, wanted to align on the Q2 launch for the new colorways. We need to finalize...', timestamp: '10 min ago', unread: true, labels: ['Launch', 'Product'], messages: 4 },
  { id: 'EM-002', brand: 'Legendary Foods', brandId: 'legendary-foods', from: 'sean@legendaryfoods.com', subject: 'RE: Prime Day Strategy 2026', preview: 'Looks good. Can we also add the new Cinnamon Roll flavor to the Prime Day deals? I think...', timestamp: '45 min ago', unread: true, labels: ['Promotions', 'Strategy'], messages: 7 },
  { id: 'EM-003', brand: 'GRINDS Coffee', brandId: 'grinds-coffee', from: 'pat@grindscoffee.com', subject: 'Urgent: Listing Suppressed', preview: 'Our main listing just got suppressed. Amazon says image compliance issue. Can you look...', timestamp: '2 hrs ago', unread: false, labels: ['Urgent', 'Listing'], messages: 3 },
  { id: 'EM-004', brand: 'Perfy Soda', brandId: 'perfy-soda', from: 'alex@perfysoda.com', subject: 'Influencer Campaign Results', preview: 'The TikTok campaign with @drinkreviews drove 847 orders last week. Here are the full...', timestamp: '4 hrs ago', unread: false, labels: ['Social', 'Report'], messages: 2 },
  { id: 'EM-005', brand: 'Hydrofy', brandId: 'hydrofy', from: 'maria@hydrofy.com', subject: 'New Product Brief: Hydration Tablets', preview: 'Attached is the product brief for the new hydration tablets. Target launch is April...', timestamp: '6 hrs ago', unread: false, labels: ['Launch', 'Product'], messages: 5 },
  { id: 'EM-006', brand: 'W for Her', brandId: 'w-for-her', from: 'lisa@wforher.com', subject: 'A+ Content Approval', preview: 'The new A+ content looks great. Approved for upload. One small change on module 3...', timestamp: '1 day ago', unread: false, labels: ['Creative', 'Approved'], messages: 6 },
];

// Monday tasks mock data
export const mondayTasks: MondayTask[] = [
  { id: 'MT-001', brand: 'Frost Buddy', brandId: 'frost-buddy', title: 'Upload new A+ Content modules', status: 'working_on_it', priority: 'high', assignee: 'Sarah', dueDate: '2026-02-24', group: 'Creative' },
  { id: 'MT-002', brand: 'Legendary Foods', brandId: 'legendary-foods', title: 'Set up Prime Day Lightning Deals', status: 'not_started', priority: 'critical', assignee: 'Marcus', dueDate: '2026-02-28', group: 'Promotions' },
  { id: 'MT-003', brand: 'GRINDS Coffee', brandId: 'grinds-coffee', title: 'Fix listing image compliance', status: 'stuck', priority: 'critical', assignee: 'Sarah', dueDate: '2026-02-23', group: 'Listing' },
  { id: 'MT-004', brand: 'Spice Drops', brandId: 'spice-drops', title: 'Place emergency restock PO', status: 'working_on_it', priority: 'critical', assignee: 'Marcus', dueDate: '2026-02-22', group: 'Inventory' },
  { id: 'MT-005', brand: 'Hydrofy', brandId: 'hydrofy', title: 'Remove unauthorized seller from listing', status: 'working_on_it', priority: 'high', assignee: 'Marcus', dueDate: '2026-02-23', group: 'Account Health' },
  { id: 'MT-006', brand: 'Perfy Soda', brandId: 'perfy-soda', title: 'Generate SBV campaigns for top 10 keywords', status: 'not_started', priority: 'medium', assignee: 'Sarah', dueDate: '2026-02-26', group: 'PPC' },
  { id: 'MT-007', brand: 'Cognitea', brandId: 'cognitea', title: 'Capitalize on TikTok halo event', status: 'working_on_it', priority: 'high', assignee: 'Sarah', dueDate: '2026-02-22', group: 'Social' },
  { id: 'MT-008', brand: 'W for Her', brandId: 'w-for-her', title: 'Swap main image to compliant version', status: 'not_started', priority: 'high', assignee: 'Sarah', dueDate: '2026-02-23', group: 'Listing' },
  { id: 'MT-009', brand: 'Forward Farms', brandId: 'forward-farms', title: 'Review and approve restock quantities', status: 'waiting', priority: 'medium', assignee: 'Marcus', dueDate: '2026-02-25', group: 'Inventory' },
  { id: 'MT-010', brand: 'Visionary Pets', brandId: 'visionary-pets', title: 'Launch competitor keyword campaign', status: 'done', priority: 'low', assignee: 'Sarah', dueDate: '2026-02-20', group: 'PPC' },
];

// Calendar events mock data
export const calendarEvents: CalendarEvent[] = [
  { id: 'CE-001', title: 'Amazon Spring Sale', date: '2026-03-15', type: 'amazon_event', color: '#F59E0B' },
  { id: 'CE-002', title: 'Prime Day 2026', date: '2026-07-15', type: 'amazon_event', color: '#F59E0B' },
  { id: 'CE-003', title: 'Frost Buddy: New Color Launch', date: '2026-03-01', brand: 'Frost Buddy', brandId: 'frost-buddy', type: 'launch', color: '#3B82F6' },
  { id: 'CE-004', title: 'LF: Cinnamon Roll A+ Content Due', date: '2026-02-25', brand: 'Legendary Foods', brandId: 'legendary-foods', type: 'content_deadline', color: '#EF4444' },
  { id: 'CE-005', title: 'Hydrofy: Tablets Product Photography', date: '2026-02-28', brand: 'Hydrofy', brandId: 'hydrofy', type: 'content_deadline', color: '#EF4444' },
  { id: 'CE-006', title: 'Perfy Soda: Influencer Campaign Wave 2', date: '2026-03-05', brand: 'Perfy Soda', brandId: 'perfy-soda', type: 'promotion', color: '#8B5CF6' },
  { id: 'CE-007', title: 'Cognitea: TikTok Shop Launch', date: '2026-03-10', brand: 'Cognitea', brandId: 'cognitea', type: 'launch', color: '#3B82F6' },
  { id: 'CE-008', title: 'Q1 Performance Review — All Brands', date: '2026-03-31', type: 'review', color: '#10B981' },
  { id: 'CE-009', title: 'W for Her: Mother\'s Day Promo Setup', date: '2026-04-15', brand: 'W for Her', brandId: 'w-for-her', type: 'promotion', color: '#8B5CF6' },
  { id: 'CE-010', title: 'Black Friday Prep Begins', date: '2026-09-01', type: 'amazon_event', color: '#F59E0B' },
];

// Social mentions mock data
export const socialMentions: SocialMention[] = [
  { id: 'SM-001', platform: 'tiktok', brand: 'Cognitea', brandId: 'cognitea', content: 'This focus tea is INSANE. I replaced my morning coffee with Cognitea and my productivity went through the roof 🧠', author: '@healthguru', followers: 1200000, engagement: 240000, sentiment: 'positive', timestamp: '3 hrs ago', url: '#' },
  { id: 'SM-002', platform: 'reddit', brand: 'Perfy Soda', brandId: 'perfy-soda', content: 'Just discovered Perfy Soda. Finally a healthy soda that actually tastes good. The cola flavor is spot on.', author: 'u/healthydrinks_fan', followers: 0, engagement: 847, sentiment: 'positive', timestamp: '5 hrs ago', url: '#' },
  { id: 'SM-003', platform: 'instagram', brand: 'W for Her', brandId: 'w-for-her', content: 'Unboxing my new W for Her wellness bundle! The packaging is gorgeous and the supplements are exactly what I needed.', author: '@wellnesswithsara', followers: 89000, engagement: 12400, sentiment: 'positive', timestamp: '8 hrs ago', url: '#' },
  { id: 'SM-004', platform: 'tiktok', brand: 'Frost Buddy', brandId: 'frost-buddy', content: 'My Frost Buddy arrived BROKEN. The lid was cracked and there was a dent. Third time this has happened to people I know.', author: '@productreviewer', followers: 340000, engagement: 18700, sentiment: 'negative', timestamp: '12 hrs ago', url: '#' },
  { id: 'SM-005', platform: 'x', brand: 'Legendary Foods', brandId: 'legendary-foods', content: 'The new Legendary Foods protein chips are actually addictive. Keto snacking has never been this good.', author: '@ketolifestyle', followers: 67000, engagement: 3400, sentiment: 'positive', timestamp: '1 day ago', url: '#' },
  { id: 'SM-006', platform: 'youtube', brand: 'GRINDS Coffee', brandId: 'grinds-coffee', content: 'GRINDS Coffee Pouches Review — Are they worth it? Full taste test and comparison with competitors.', author: 'CoffeeReviewChannel', followers: 245000, engagement: 34000, sentiment: 'neutral', timestamp: '2 days ago', url: '#' },
];

// Assets mock data
export const assets: Asset[] = [
  { id: 'AS-001', brand: 'Frost Buddy', brandId: 'frost-buddy', asin: 'B0CV4DFK75', name: 'Main Image — 40oz Tumbler', type: 'image', url: '#', thumbnail: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200', uploadedAt: '2026-02-15', size: '2.4 MB' },
  { id: 'AS-002', brand: 'Frost Buddy', brandId: 'frost-buddy', asin: 'B0CV4DFK75', name: 'Lifestyle Shot — Beach', type: 'image', url: '#', thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200', uploadedAt: '2026-02-15', size: '3.1 MB' },
  { id: 'AS-003', brand: 'Legendary Foods', brandId: 'legendary-foods', asin: 'B0CX7K2M1P', name: 'Product Render — BBQ Chips', type: 'render', url: '#', thumbnail: 'https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=200', uploadedAt: '2026-02-10', size: '1.8 MB' },
  { id: 'AS-004', brand: 'Perfy Soda', brandId: 'perfy-soda', asin: 'B0D9012GHI', name: 'SBV — Cola 15sec', type: 'video', url: '#', thumbnail: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200', uploadedAt: '2026-02-08', size: '24.6 MB' },
  { id: 'AS-005', brand: 'Cognitea', brandId: 'cognitea', asin: 'B0D2345PQR', name: 'A+ Content Module 1', type: 'image', url: '#', thumbnail: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200', uploadedAt: '2026-02-05', size: '1.2 MB' },
  { id: 'AS-006', brand: 'W for Her', brandId: 'w-for-her', name: 'Brand Guidelines PDF', type: 'document', url: '#', thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=200', uploadedAt: '2026-01-20', size: '4.5 MB' },
];
