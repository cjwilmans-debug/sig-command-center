# SIG Command Center — Claude Code Handoff Document

## What This Is

This is the **Savage Intelligence Group (SIG) Command Center** — an autonomous commerce intelligence platform that manages 12+ e-commerce brands across Amazon, Walmart, TikTok Shop, and Target. The frontend is fully built (18 pages, React 19 + Tailwind 4 + shadcn/ui). Your job is to wire up the backend, replace mock data with live feeds, and connect the existing n8n orchestration layer.

---

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | React 19, Tailwind CSS 4, shadcn/ui, Recharts, Framer Motion | Fully built, 18 pages |
| Routing | Wouter | Client-side routing |
| State | React Context (BrandContext) | Global brand selector filters all pages |
| Build | Vite 7 | Dev server on port 3000 |
| Package Manager | pnpm | `pnpm install` to set up |
| Backend (TO BUILD) | Express / Fastify | Needs API routes |
| Database (TO BUILD) | PostgreSQL | For persistent state |
| Queue (TO BUILD) | Redis / BullMQ | For async job processing |
| Orchestration | n8n (self-hosted) | Already exists, needs webhook connections |
| AI Brain | Claude API (Anthropic) | Decision engine |
| Amazon APIs | SP-API, Advertising API | Data ingestion |

---

## File Structure

```
client/
  src/
    pages/                    ← 18 page components (see Page Map below)
    components/
      DashboardLayout.tsx     ← Persistent sidebar + top bar + brand selector
      ErrorBoundary.tsx       ← Error boundary wrapper
      ui/                     ← shadcn/ui components (button, card, dialog, etc.)
    contexts/
      BrandContext.tsx         ← Global brand selection state (selectedBrandId, selectedBrand, allBrands)
      ThemeContext.tsx          ← Dark/light theme (locked to dark)
    lib/
      mockData.ts              ← Primary mock data (brands, tickets, signals, playbooks, reviews, etc.)
      gapMockData.ts           ← Gap Analyzer, Deployment, Flags, Comms, Tasks, Calendar, Social, Assets
      utils.ts                 ← cn() utility for classnames
    App.tsx                    ← Routes + providers
    index.css                  ← Global theme (dark navy, oklch colors)
    main.tsx                   ← React entry point
  index.html                   ← HTML shell with Google Fonts (Space Grotesk + JetBrains Mono)
server/
  index.ts                     ← Minimal Express server (static file serving only — needs API routes)
```

---

## Page Map — Every Page and What It Does

### Operations

| Route | Page | File | Purpose |
|-------|------|------|---------|
| `/` | Command Center | `Dashboard.tsx` | Hero overview: portfolio metrics (revenue, orders, ACOS, ad spend), revenue trend chart, system activity stats, brand health grid (12 brands), live signal ticker, intelligence feed. Right panel: Pending Approvals (6 items with Approve/Review buttons). |
| `/brand` | Brand Dashboard | `BrandDashboard.tsx` | Individual brand deep-dive. Revenue chart, key metrics (revenue, orders, ACOS, sessions, conversion rate, BSR), review stats, inventory status, platform presence indicators. Filtered by global brand selector. |
| `/brand/:brandId` | Brand Detail | `BrandDetail.tsx` | Detailed brand view with URL parameter. Full metrics, trend charts, recent signals, active tickets for that brand. |
| `/tickets` | Tickets | `Tickets.tsx` | Three-tier ticket system: Auto-Execute (green), Review Required (amber), Human Only (red). Expandable detail view per ticket. Filter by tier, priority, brand. Search. Status badges. |
| `/flags` | Flags & Alerts | `FlagsAlerts.tsx` | Real-time monitoring alerts. Severity levels (critical/high/medium/low). Categories: Inventory, PPC, Listing, Compliance, Review. Status tracking (new → acknowledged → in_progress → resolved). |

### PPC

| Route | Page | File | Purpose |
|-------|------|------|---------|
| `/gaps` | Gap Analyzer | `GapAnalyzer.tsx` | **Critical page.** Multi-file upload (search term reports, bulk sheets). 9-combination gap matrix (SP/SB/SBV × Broad/Phrase/Exact). Shows which keywords are missing which campaign types. Filterable by brand, category, ACOS range. Color-coded coverage indicators (green = has, red = gap). |
| `/deploy` | Deployment Engine | `DeploymentEngine.tsx` | **Critical page.** Hybrid system: auto-deploy via Amazon Advertising API where possible (SP campaigns, keyword bids, negatives), generate ready-to-upload bulk files for everything else (SB, SBV). Queue with status tracking (queued → generating → ready → deployed). Campaign name generator following naming convention. |

### Growth

| Route | Page | File | Purpose |
|-------|------|------|---------|
| `/reviews` | Review Engine | `ReviewEngine.tsx` | Perpetual Review Engine dashboard. Acquisition funnel (orders → eligible → solicited → reviewed). Sentiment breakdown (positive/neutral/negative). Vine tracking. Review velocity trends. SP-API solicitation stats. |
| `/echo` | Echo Chamber | `EchoChamber.tsx` | Social media amplification. Halo Effect events (TikTok viral → Amazon sales spike). Influencer army management. Content atom library (hooks, visuals, CTAs with performance scores). |
| `/playbooks` | Playbooks | `Playbooks.tsx` | Playbook Engine. Three-stage pipeline: Observation → Testing → Graduated. Each play has confidence score, win rate, avg ROI, signal count. Create new playbook flow. |
| `/video` | Video Creative | `VideoCreative.tsx` | AI video generation queue. Template library. Quick generate with brand/product/style selection. Status tracking (queued → rendering → complete). |

### Workspace

| Route | Page | File | Purpose |
|-------|------|------|---------|
| `/communications` | Communications | `Communications.tsx` | Email inbox view. Brand-filtered threads. Unread indicators. Labels. Message count per thread. Preview text. |
| `/tasks` | Monday Tasks | `MondayTasks.tsx` | Task management board. Status columns (Not Started, Working On It, Stuck, Done, Waiting). Priority levels. Assignees. Due dates. Group categorization. |
| `/calendar` | Creative Calendar | `CreativeCalendar.tsx` | Monthly calendar view. Event types: Amazon Events, Content Deadlines, Promotions, Launches, Reviews. Color-coded by type. |
| `/social` | Social Listener | `SocialListener.tsx` | Social media monitoring. Platform filters (TikTok, Instagram, X, Reddit, YouTube). Sentiment analysis. Author follower counts. Engagement metrics. |
| `/assets` | Asset Library | `AssetLibrary.tsx` | Media asset management. File types: images, videos, renders, screenshots, documents. Brand filtering. Upload date. File size. Grid/list view. |

### Intelligence

| Route | Page | File | Purpose |
|-------|------|------|---------|
| `/teach` | Teach the Twin | `TeachTwin.tsx` | **Critical page.** Three tabs: (1) Knowledge Rules — full CRUD for IF/THEN rules with category filtering and search, (2) Correction History — timeline of human overrides with reasoning, (3) Learning Curve — accuracy charts, corrections vs rules created, knowledge source breakdown. |
| `/alliance` | Data Alliance | `DataAlliance.tsx` | **Critical page.** 8 tabs: Network Growth (flywheel chart), Category Benchmarks (6 categories), Cross-Brand Insights (actionable intelligence), Alliance Members (20 members), Network Map (visual), Keyword Heatmap, Contribution Feed, ROI Calculator. |
| `/settings` | Settings | `SettingsPage.tsx` | System configuration. Tabs: General, API Connections (SP-API, Advertising API, n8n, Claude), Notifications, Team, Billing. |

---

## Data Models — What the Backend Needs to Serve

### Core Interfaces (from `mockData.ts`)

```typescript
interface Brand {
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

interface BrandMetrics {
  revenue: number;
  revenueDelta: number;      // % change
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

interface Ticket {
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

interface Signal {
  id: string;
  type: 'social' | 'competitor' | 'review' | 'inventory' | 'ppc' | 'listing' | 'halo';
  brand: string;
  message: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
  source: string;
}

interface PlaybookPlay {
  id: string;
  name: string;
  status: 'observation' | 'testing' | 'graduated' | 'archived';
  confidence: number;
  signalCount: number;
  winRate: number;
  avgROI: number;
  lastTriggered: string;
}
```

### PPC Interfaces (from `gapMockData.ts`)

```typescript
interface GapKeyword {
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
  // 9-combination coverage matrix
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

interface DeploymentItem {
  id: string;
  keyword: string;
  asin: string;
  targetType: 'SP' | 'SB' | 'SBV';
  matchType: 'Broad' | 'Phrase' | 'Exact';
  suggestedBid: number;
  status: 'queued' | 'generating' | 'ready' | 'deployed';
  campaignName: string;
}

interface Flag {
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

interface EmailThread {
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

interface MondayTask {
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

interface CalendarEvent {
  id: string;
  title: string;
  brand?: string;
  brandId?: string;
  date: string;
  type: 'amazon_event' | 'content_deadline' | 'promotion' | 'launch' | 'review';
  color: string;
}

interface SocialMention {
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

interface Asset {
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
```

---

## Global State — BrandContext

The `BrandContext` provides a global brand selector that lives in the top bar of every page. When a brand is selected, every page should filter its data to show only that brand's information. When "All Brands" is selected (`selectedBrandId === null`), pages show aggregate/portfolio-level data.

```typescript
interface BrandContextType {
  selectedBrandId: string | null;  // null = "All Brands"
  selectedBrand: Brand | null;
  setSelectedBrandId: (id: string | null) => void;
  allBrands: Brand[];
}
```

Every page component should call `const { selectedBrandId, selectedBrand } = useBrand();` and filter accordingly.

---

## Backend API Routes to Build

### Priority 1 — Core Data (Wire First)

```
GET  /api/brands                    → Brand[] (from SP-API + database)
GET  /api/brands/:id                → Brand with full metrics
GET  /api/brands/:id/metrics        → BrandMetrics (from SP-API reports)
GET  /api/signals                   → Signal[] (from n8n watchers)
GET  /api/tickets                   → Ticket[] (from n8n + database)
POST /api/tickets/:id/approve       → Approve a pending ticket
POST /api/tickets/:id/reject        → Reject a pending ticket
GET  /api/flags                     → Flag[] (from n8n watchers)
PATCH /api/flags/:id                → Update flag status
```

### Priority 2 — PPC Engine (The Money Maker)

```
POST /api/gaps/upload               → Upload search term report + bulk sheet files
POST /api/gaps/analyze              → Run gap analysis, return GapKeyword[]
GET  /api/gaps/keywords             → GapKeyword[] (cached results)
POST /api/deploy/generate           → Generate bulk files for selected gaps
POST /api/deploy/push               → Push via Amazon Advertising API (SP only)
GET  /api/deploy/queue              → DeploymentItem[] status
GET  /api/deploy/download/:id       → Download generated bulk file
```

### Priority 3 — Growth Systems

```
GET  /api/reviews/funnel            → Review acquisition funnel data
POST /api/reviews/solicit           → Trigger SP-API review solicitation
GET  /api/reviews/sentiment         → Sentiment breakdown
GET  /api/playbooks                 → PlaybookPlay[]
POST /api/playbooks                 → Create new playbook
PATCH /api/playbooks/:id            → Update playbook status/confidence
GET  /api/echo/halo-events          → Halo effect events
GET  /api/echo/influencers          → Influencer army data
```

### Priority 4 — Workspace Integrations

```
GET  /api/communications            → EmailThread[] (Gmail API or webhook)
GET  /api/tasks                     → MondayTask[] (Monday.com API)
PATCH /api/tasks/:id                → Update task status
GET  /api/calendar                  → CalendarEvent[]
GET  /api/social/mentions           → SocialMention[] (social listening service)
GET  /api/assets                    → Asset[]
POST /api/assets/upload             → Upload new asset
```

### Priority 5 — Intelligence

```
GET  /api/teach/rules               → Knowledge rules
POST /api/teach/rules               → Create new rule
PATCH /api/teach/rules/:id          → Update rule
DELETE /api/teach/rules/:id         → Delete rule
POST /api/teach/correct             → Log a correction (human override)
GET  /api/teach/history             → Correction history
GET  /api/alliance/members          → Alliance member data
GET  /api/alliance/benchmarks       → Category benchmarks
GET  /api/alliance/insights         → Cross-brand insights
```

---

## External Service Connections

### Amazon SP-API
- **Purpose:** Brand metrics, orders, inventory, reviews, BSR, sessions, conversion rate
- **Endpoints needed:** Reports API (GET_FLAT_FILE_ALL_ORDERS_DATA_BY_ORDER_DATE, GET_MERCHANT_LISTINGS_ALL_DATA), Catalog Items API, Solicitations API (createProductReviewAndSellerFeedbackSolicitation)
- **Auth:** LWA (Login with Amazon) OAuth2 refresh token flow

### Amazon Advertising API
- **Purpose:** PPC data (campaigns, keywords, search terms, bids), campaign creation/modification
- **Endpoints needed:** Sponsored Products, Sponsored Brands, Sponsored Display — Reports, Campaigns, Keywords, Negative Keywords, Bid Recommendations
- **Auth:** LWA OAuth2 with advertising scope
- **Note:** SP campaigns can be created/modified via API. SB and SBV campaigns have limited API support — generate bulk files for manual upload.

### n8n (Self-Hosted)
- **Purpose:** Orchestration layer. Watchers send signals, Doers execute actions.
- **Connection:** Webhook triggers from n8n → SIG backend. SIG backend → n8n API to trigger workflows.
- **Existing workflows:** The user has existing n8n workflows for PPC monitoring, inventory alerts, review tracking, competitor monitoring.

### Monday.com API
- **Purpose:** Task management sync
- **Connection:** REST API or MCP server

### Gmail API
- **Purpose:** Communications inbox
- **Connection:** OAuth2 with Gmail read scope

### Claude API (Anthropic)
- **Purpose:** AI Brain for decisions, report generation, content creation
- **Key uses:** Gap analysis recommendations, playbook suggestions, client report generation, listing optimization

---

## Design System Reference

The UI uses a dark navy Intelligence Hub theme. Key color tokens (oklch format):

```css
/* Background layers */
--background: oklch(0.14 0.025 260);     /* Deep navy base */
oklch(0.13 0.025 260)                     /* Sidebar/panels */
oklch(0.16 0.025 260)                     /* Elevated surfaces */
oklch(0.19 0.03 260)                      /* Cards/containers */

/* Accent colors */
oklch(0.55 0.25 290)                      /* Primary violet (buttons, active states) */
oklch(0.65 0.20 290)                      /* Light violet (text accents) */
oklch(0.55 0.20 175)                      /* Teal (secondary accent) */

/* Status colors */
oklch(0.72 0.19 155)                      /* Green (healthy/success) */
oklch(0.75 0.18 80)                       /* Amber (warning) */
oklch(0.65 0.22 15)                       /* Red (critical/error) */

/* Typography */
Font: Space Grotesk (headings/body) + JetBrains Mono (data/mono)
```

---

## 12 Managed Brands

| Brand | Category | ID |
|-------|----------|----|
| Frost Buddy | Drinkware | `frost-buddy` |
| Legendary Foods | Grocery/Snacks | `legendary-foods` |
| GRINDS Coffee | Coffee/Oral Nicotine Alt | `grinds-coffee` |
| Hydrofy | Health/Hydration | `hydrofy` |
| Perfy Soda | Beverages | `perfy-soda` |
| W for Her | Women's Supplements | `w-for-her` |
| Cognitea | Functional Tea | `cognitea` |
| Spice Drops | Seasonings | `spice-drops` |
| Hume Supernatural | Seasonings | `hume-supernatural` |
| Visionary Pets | Pet Supplements | `visionary-pets` |
| Arctic Chill | Cooling Products | `arctic-chill` |
| Bare Bones | Bone Broth/Collagen | `bare-bones` |

---

## Deployment Architecture

### Recommended Setup (Cheap + Powerful)

```
Hetzner CX32 VPS ($15-25/mo)
├── Docker Compose
│   ├── sig-frontend (Nginx serving built React app)
│   ├── sig-backend (Express/Fastify API server)
│   ├── postgres (Database)
│   ├── redis (Queue + cache)
│   ├── n8n (Orchestration — already exists, connect via webhook)
│   └── caddy (Reverse proxy + auto SSL)
```

### Environment Variables Needed

```bash
# Amazon SP-API
SP_API_REFRESH_TOKEN=
SP_API_CLIENT_ID=
SP_API_CLIENT_SECRET=
SP_API_MARKETPLACE_ID=ATVPDKIKX0DER

# Amazon Advertising API
ADS_API_REFRESH_TOKEN=
ADS_API_CLIENT_ID=
ADS_API_CLIENT_SECRET=
ADS_API_PROFILE_IDS=

# Claude API
ANTHROPIC_API_KEY=

# n8n
N8N_WEBHOOK_URL=
N8N_API_KEY=

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/sig

# Redis
REDIS_URL=redis://localhost:6379

# Monday.com
MONDAY_API_KEY=

# Gmail
GMAIL_CLIENT_ID=
GMAIL_CLIENT_SECRET=
GMAIL_REFRESH_TOKEN=
```

---

## Build Order — What to Wire First

1. **Database schema** — Create tables matching the interfaces above
2. **Brand metrics ingestion** — SP-API reports → database → `/api/brands` endpoint
3. **Signals pipeline** — n8n webhooks → database → `/api/signals` endpoint
4. **Tickets system** — n8n creates tickets → database → approve/reject flow
5. **Gap Analyzer** — File upload → parser → gap matrix calculation → results
6. **Deployment Engine** — Gap results → bulk file generator → API push (SP only)
7. **Review Engine** — SP-API solicitation automation → tracking
8. **Everything else** — Workspace integrations, Intelligence features

---

## PPC-Specific Notes

- **ScaleInsights** handles most day-to-day PPC bid management. The SIG Command Center handles the strategic layer: gap analysis, campaign structure decisions, and deployment of new campaigns.
- **Gap Analyzer** is the crown jewel. It takes search term reports and bulk sheets, cross-references them, and shows which keywords are missing which of the 9 campaign type combinations (SP/SB/SBV × Broad/Phrase/Exact).
- **Deployment Engine** is hybrid: SP campaigns can be created/modified via Amazon Advertising API. SB and SBV campaigns need bulk file generation for manual upload to Seller Central.
- **Naming convention** for campaigns: `BRAND|PRODUCT AGG_LEVEL METRIC1, METRIC2` (must be < 80 characters)
- **Rule processing order:** Negation rules first, then bidding rules, then status rules (pause/enable).
- **Target ACOS** must be configurable per product/ASIN.
- **High spend no sales threshold:** 2.5× profit (aggressive) or 2× profit (conservative), configurable.

---

## What NOT to Touch

- The frontend design system (colors, fonts, layout) — it's finalized
- The sidebar navigation structure — it's finalized
- The BrandContext pattern — it works, just wire it to real data
- The page component structure — replace mock data imports with API calls, keep the JSX

## What TO Change

- Replace all `import { ... } from '@/lib/mockData'` with API calls using `useEffect` + `useState` or a data fetching library (React Query recommended)
- Replace all `import { ... } from '@/lib/gapMockData'` with API calls
- Add loading states and error states to every page
- Add WebSocket or SSE for real-time signal updates on the Command Center
- Add file upload handlers for Gap Analyzer and Asset Library
