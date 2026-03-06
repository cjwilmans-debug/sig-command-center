/*
 * Virtual Bundle Creator — Semi-Automated Bundle Engine
 * ═══════════════════════════════════════════════════════════════════
 * Technical Spec v1.0 — March 2026
 *
 * 5-Step Wizard:
 *   Step 1 — Enter ASINs + Max Bundle Size → Pull SP-API data
 *   Step 2 — Review ASIN data & select images
 *   Step 3 — Review generated bundle images (approve / redo)
 *   Step 4 — Review & edit listing copy + keyword table
 *   Step 5 — Configure PPC → Full preview → Confirm & Deploy
 *
 * Combination logic:
 *   Max 2 SKUs → C(n,2) pairs only
 *   Max 3 SKUs → C(n,2) + C(n,3) pairs + triplets
 *
 * Campaign structure: {BRAND}|BUNDLE {A}+{B} EX SKW BOOST
 *   → Sponsored Products, Manual Keyword, Exact Match only
 *   → Negative keywords auto-seeded from brand profile
 *   → Hard preview gate before any ADS-API call
 */

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Plus, X, ArrowRight, ArrowLeft, Loader2, Check, Sparkles,
  Download, Rocket, ChevronRight, Image as ImageIcon, Edit3, RefreshCw,
  AlertTriangle, CheckCircle2, Layers, Target, Zap, FileText,
  DollarSign, Tag, Settings, Eye, Trash2, RotateCcw, Info,
  ShieldCheck, BarChart3, ListChecks, Search, Copy, ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useBrand } from '@/contexts/BrandContext';

// ═══════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════

type WizardStep = 1 | 2 | 3 | 4 | 5;
type MaxBundleSize = 2 | 3;
type FetchStatus = 'idle' | 'fetching' | 'done' | 'error';
type GenStatus = 'idle' | 'generating' | 'done' | 'error';
type DeployStatus = 'idle' | 'previewing' | 'deploying' | 'deployed' | 'error';
type BiddingStrategy = 'down_only' | 'fixed' | 'dynamic_up_down';

interface AsinData {
  asin: string;
  title: string;
  bullets: string[];
  brand: string;
  price: number;
  rating: number;
  reviewCount: number;
  mainImageUrl: string;
  pt01ImageUrl?: string;
  allImages: string[];
  selectedImageUrl: string; // user can override
  fetchStatus: FetchStatus;
  error?: string;
}

interface BundleKeyword {
  id: string;
  keyword: string;
  matchType: 'exact';
  source: 'llm_generated' | 'user_added';
  bidOverride: number | null; // null = use campaign default
}

interface BundleItem {
  id: string;
  asins: string[]; // 2 or 3 ASINs
  label: string;   // e.g. "AB", "ABC"
  size: 2 | 3;
  // Step 3 — images
  composedImageDataUrl?: string;
  imageApproved: boolean;
  imageGenStatus: GenStatus;
  // Step 4 — copy
  bundleTitle: string;
  bundleBullets: string[];
  searchKeywords: string;
  keywords: BundleKeyword[];
  copyGenStatus: GenStatus;
  // Step 5 — campaign
  bundleAsin: string; // user must enter after creating in Seller Central
  bundleSku: string;
  deployStatus: DeployStatus;
  campaignName?: string;
  campaignId?: string;
}

interface PpcSessionConfig {
  dailyBudget: number;
  defaultBid: number;
  targetAcos: number;
  biddingStrategy: BiddingStrategy;
  startDate: string;
  endDate: string;
  negativeKeywords: string[];
}

// ═══════════════════════════════════════════════════════════════════
// COMBINATION ENGINE
// ═══════════════════════════════════════════════════════════════════

function getCombinations<T>(arr: T[], size: number): T[][] {
  if (size === 0) return [[]];
  if (arr.length < size) return [];
  const [first, ...rest] = arr;
  const withFirst = getCombinations(rest, size - 1).map(c => [first, ...c]);
  const withoutFirst = getCombinations(rest, size);
  return [...withFirst, ...withoutFirst];
}

function generateBundleCombinations(asins: string[], maxSize: MaxBundleSize): BundleItem[] {
  const letters = 'ABCDEFGHIJ';
  const asinLetters: Record<string, string> = {};
  asins.forEach((a, i) => { asinLetters[a] = letters[i]; });

  const items: BundleItem[] = [];
  for (let size = 2; size <= maxSize; size++) {
    const combos = getCombinations(asins, size);
    combos.forEach(combo => {
      const label = combo.map(a => asinLetters[a]).join('');
      const brandCode = 'SIG';
      const asinSuffix = combo.map(a => a.slice(-4)).join('+');
      items.push({
        id: combo.join('-'),
        asins: combo,
        label,
        size: size as 2 | 3,
        imageApproved: false,
        imageGenStatus: 'idle',
        bundleTitle: '',
        bundleBullets: ['', '', '', '', ''],
        searchKeywords: '',
        keywords: [],
        copyGenStatus: 'idle',
        bundleAsin: '',
        bundleSku: `${brandCode}-BUNDLE-${asinSuffix}`,
        deployStatus: 'idle',
      });
    });
  }
  return items;
}

function getBundleCount(n: number, maxSize: MaxBundleSize): number {
  const c2 = n >= 2 ? (n * (n - 1)) / 2 : 0;
  const c3 = maxSize === 3 && n >= 3 ? (n * (n - 1) * (n - 2)) / 6 : 0;
  return c2 + c3;
}

// ═══════════════════════════════════════════════════════════════════
// MOCK API CALLS (replace with real Express endpoints)
// ═══════════════════════════════════════════════════════════════════

function makePlaceholderSvg(text: string, bg = '#1a1f35', fg = '#8b5cf6'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500"><rect width="500" height="500" fill="${bg}"/><text x="250" y="260" font-family="monospace" font-size="36" fill="${fg}" text-anchor="middle" dominant-baseline="middle">${text}</text></svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

async function spApiFetchAsin(asin: string): Promise<AsinData> {
  await new Promise(r => setTimeout(r, 700 + Math.random() * 800));
  const placeholder = makePlaceholderSvg(asin);
  return {
    asin,
    title: `${asin} — Premium Quality Product for Everyday Use`,
    bullets: [
      'HIGH QUALITY MATERIALS: Built to last with premium-grade components and rigorous quality control',
      'VERSATILE DESIGN: Works seamlessly in multiple settings and use cases for maximum utility',
      'EASY TO USE: Simple setup with intuitive controls — no tools or expertise required',
      'SATISFACTION GUARANTEED: Backed by our 30-day hassle-free return policy and lifetime support',
      'GREAT GIFT: Arrives in attractive packaging perfect for gifting on any occasion',
    ],
    brand: 'SIG Brand',
    price: 19.99 + Math.random() * 30,
    rating: 4.2 + Math.random() * 0.7,
    reviewCount: Math.floor(Math.random() * 8000) + 200,
    mainImageUrl: placeholder,
    pt01ImageUrl: placeholder,
    allImages: [placeholder, placeholder],
    selectedImageUrl: placeholder,
    fetchStatus: 'done',
  };
}

async function aiGenerateBundleImage(bundle: BundleItem, asinMap: Record<string, AsinData>): Promise<string> {
  await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));
  // In production: call /api/ai/generate-bundle-image with product images + titles
  // Returns a data URL of the composed image
  return makePlaceholderSvg(`Bundle ${bundle.label}`, '#0f1629', '#8b5cf6');
}

async function aiGenerateBundleCopy(bundle: BundleItem, asinMap: Record<string, AsinData>): Promise<{
  title: string; bullets: string[]; searchKeywords: string; keywords: BundleKeyword[];
}> {
  await new Promise(r => setTimeout(r, 1500 + Math.random() * 1000));
  const products = bundle.asins.map(a => asinMap[a]);
  const names = products.map(p => p?.title.split('—')[0].trim() ?? p?.asin ?? '').join(' + ');
  const brand = products[0]?.brand ?? 'Brand';

  const title = `${brand} Bundle Set — ${names} | Complete Combo Pack (${bundle.size}-Item Set)`;
  const bullets = [
    `COMPLETE ${bundle.size}-ITEM BUNDLE: Get ${names} together in one convenient set — everything you need in a single purchase`,
    `SAVE MORE TOGETHER: Bundle pricing delivers significant savings vs. purchasing each item separately — more value, less spend`,
    `PERFECT PAIRING: These products are specifically curated to complement each other for the ultimate user experience`,
    `PREMIUM QUALITY GUARANTEED: Every item in this bundle is crafted from high-grade materials and backed by our satisfaction guarantee`,
    `GIFT-READY PACKAGING: Arrives in premium packaging — the ideal gift set for any occasion, ready to give right out of the box`,
  ];
  const searchKeywords = `${names.toLowerCase()} bundle set combo pack gift`;

  // AI-extracted exact match seed keywords
  const seedTerms = [
    `${names.toLowerCase()} bundle`,
    `${names.toLowerCase()} set`,
    `${brand.toLowerCase()} bundle set`,
    `${names.toLowerCase()} combo`,
    `${names.toLowerCase()} gift set`,
    `${names.toLowerCase()} pack`,
    `${brand.toLowerCase()} combo pack`,
    `${names.toLowerCase()} together`,
    `buy ${names.toLowerCase()} together`,
    `${names.toLowerCase()} value pack`,
  ];

  const keywords: BundleKeyword[] = seedTerms.slice(0, 10).map((kw, i) => ({
    id: `kw-${bundle.id}-${i}`,
    keyword: kw,
    matchType: 'exact',
    source: 'llm_generated',
    bidOverride: null,
  }));

  return { title, bullets, searchKeywords, keywords };
}

async function adsApiDeployCampaign(bundle: BundleItem, config: PpcSessionConfig, brandCode: string): Promise<{
  campaignId: string; campaignName: string;
}> {
  await new Promise(r => setTimeout(r, 2000 + Math.random() * 1000));
  const asinSuffix = bundle.asins.map(a => a.slice(-4)).join('+');
  const campaignName = `${brandCode}|BUNDLE ${asinSuffix} EX SKW BOOST`.slice(0, 80);
  return { campaignId: `C${Date.now()}`, campaignName };
}

// ═══════════════════════════════════════════════════════════════════
// STEP INDICATOR
// ═══════════════════════════════════════════════════════════════════

const STEPS = [
  { id: 1, label: 'Input ASINs', short: 'ASINs' },
  { id: 2, label: 'Review Data', short: 'Data' },
  { id: 3, label: 'Bundle Images', short: 'Images' },
  { id: 4, label: 'Copy & Keywords', short: 'Copy' },
  { id: 5, label: 'Deploy Campaigns', short: 'Deploy' },
] as const;

function StepIndicator({ current }: { current: WizardStep }) {
  return (
    <div className="flex items-center gap-0 px-6 py-3 border-b border-border/10 overflow-x-auto scrollbar-hide">
      {STEPS.map((step, i) => (
        <div key={step.id} className="flex items-center shrink-0">
          <div className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all',
            current === step.id
              ? 'bg-[oklch(0.55_0.25_290_/_12%)] text-[oklch(0.75_0.20_290)]'
              : current > step.id
              ? 'text-[oklch(0.72_0.19_155_/_70%)]'
              : 'text-muted-foreground/30'
          )}>
            <div className={cn(
              'w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0',
              current === step.id ? 'bg-[oklch(0.55_0.25_290)] text-white' :
              current > step.id ? 'bg-[oklch(0.72_0.19_155_/_30%)] text-[oklch(0.72_0.19_155)]' :
              'bg-accent/20 text-muted-foreground/40'
            )}>
              {current > step.id ? <Check className="w-2.5 h-2.5" /> : step.id}
            </div>
            <span className="hidden sm:inline">{step.label}</span>
            <span className="sm:hidden">{step.short}</span>
          </div>
          {i < STEPS.length - 1 && (
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/20 mx-0.5" />
          )}
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 1 — ASIN INPUT
// ═══════════════════════════════════════════════════════════════════

function Step1Input({ onNext }: {
  onNext: (asins: string[], maxSize: MaxBundleSize) => void;
}) {
  const [rawInput, setRawInput] = useState('');
  const [maxSize, setMaxSize] = useState<MaxBundleSize>(2);

  const parsedAsins = useMemo(() => {
    return rawInput
      .split(/[\n,\s]+/)
      .map(s => s.trim().toUpperCase())
      .filter(s => /^[A-Z0-9]{10}$/.test(s))
      .slice(0, 4);
  }, [rawInput]);

  const invalidEntries = rawInput
    .split(/[\n,\s]+/)
    .map(s => s.trim().toUpperCase())
    .filter(s => s.length > 0 && !/^[A-Z0-9]{10}$/.test(s));

  const bundleCount = parsedAsins.length >= 2 ? getBundleCount(parsedAsins.length, maxSize) : 0;
  const canProceed = parsedAsins.length >= 2;

  const letters = 'ABCD';

  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="w-full max-w-xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[oklch(0.55_0.25_290_/_12%)] border border-[oklch(0.55_0.25_290_/_20%)] flex items-center justify-center mx-auto">
            <Package className="w-7 h-7 text-[oklch(0.75_0.20_290)]" />
          </div>
          <h2 className="text-xl font-bold">Enter Your ASINs</h2>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Enter 2–4 ASINs (comma-separated or one per line). The system will generate all valid bundle combinations and process each one through the full workflow.
          </p>
        </div>

        {/* ASIN input */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            ASINs (2–4)
          </label>
          <textarea
            value={rawInput}
            onChange={e => setRawInput(e.target.value)}
            rows={4}
            placeholder="B0CV4DFK75&#10;B09XYZ12AB&#10;B08ABCDE12&#10;B07WXYZ456"
            className="w-full rounded-xl border border-border/30 bg-accent/10 px-4 py-3 text-sm font-mono resize-none focus:outline-none focus:border-[oklch(0.55_0.25_290_/_60%)] transition-colors placeholder:text-muted-foreground/30"
          />
          {/* Parsed chips */}
          {parsedAsins.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {parsedAsins.map((asin, i) => (
                <div key={asin} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[oklch(0.72_0.19_155_/_10%)] border border-[oklch(0.72_0.19_155_/_25%)] text-[11px] font-mono">
                  <span className="text-[oklch(0.55_0.25_290)] font-bold">{letters[i]}</span>
                  <span className="text-[oklch(0.72_0.19_155)]">{asin}</span>
                  <Check className="w-2.5 h-2.5 text-[oklch(0.72_0.19_155)]" />
                </div>
              ))}
              {invalidEntries.map((s, i) => (
                <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[oklch(0.65_0.22_15_/_10%)] border border-[oklch(0.65_0.22_15_/_25%)] text-[11px] font-mono text-[oklch(0.65_0.22_15)]">
                  <AlertTriangle className="w-2.5 h-2.5" />
                  {s} (invalid)
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Max bundle size */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Max SKUs per Bundle
          </label>
          <div className="grid grid-cols-2 gap-3">
            {([2, 3] as MaxBundleSize[]).map(size => (
              <button
                key={size}
                onClick={() => setMaxSize(size)}
                className={cn(
                  'rounded-xl border p-3 text-left transition-all',
                  maxSize === size
                    ? 'border-[oklch(0.55_0.25_290)] bg-[oklch(0.55_0.25_290_/_10%)]'
                    : 'border-border/30 hover:border-border/60 bg-accent/10'
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold">{size} SKUs max</span>
                  {maxSize === size && <Check className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" />}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  {size === 2
                    ? 'Pairs only — C(n,2) combinations'
                    : 'Pairs + Triplets — C(n,2) + C(n,3)'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Combination preview */}
        {canProceed && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-[oklch(0.55_0.25_290_/_20%)] bg-[oklch(0.55_0.25_290_/_5%)] p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[oklch(0.75_0.20_290)]">
                {bundleCount} Bundle{bundleCount !== 1 ? 's' : ''} Will Be Created
              </span>
              <span className="text-[10px] font-mono text-muted-foreground/50">
                {parsedAsins.length} ASINs × max {maxSize} SKUs
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {generateBundleCombinations(parsedAsins, maxSize).map(b => (
                <div key={b.id} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[oklch(0.55_0.25_290_/_15%)] text-[10px] font-mono text-[oklch(0.75_0.20_290)]">
                  {b.label}
                  {b.size === 3 && <span className="text-[8px] text-[oklch(0.82_0.16_85)] ml-0.5">3-SKU</span>}
                </div>
              ))}
            </div>
            <div className="text-[10px] text-muted-foreground/60 flex items-start gap-1.5">
              <Info className="w-3 h-3 shrink-0 mt-0.5" />
              Order does not create a new bundle — CB is the same as BC.
            </div>
          </motion.div>
        )}

        {/* CTA */}
        <button
          onClick={() => canProceed && onNext(parsedAsins, maxSize)}
          disabled={!canProceed}
          className={cn(
            'w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-sm font-semibold transition-all',
            canProceed
              ? 'bg-gradient-to-r from-[oklch(0.55_0.25_290)] to-[oklch(0.55_0.25_230)] hover:from-[oklch(0.50_0.25_290)] hover:to-[oklch(0.50_0.25_230)] text-white shadow-lg shadow-[oklch(0.55_0.25_290_/_25%)]'
              : 'bg-accent/20 text-muted-foreground/40 cursor-not-allowed'
          )}
        >
          <Zap className="w-4 h-4" />
          Pull SP-API Data for {parsedAsins.length} ASIN{parsedAsins.length !== 1 ? 's' : ''}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 2 — REVIEW ASIN DATA
// ═══════════════════════════════════════════════════════════════════

function Step2ReviewData({ asinMap, onNext, onBack }: {
  asinMap: Record<string, AsinData>;
  onNext: (updated: Record<string, AsinData>) => void;
  onBack: () => void;
}) {
  const [localMap, setLocalMap] = useState<Record<string, AsinData>>(asinMap);
  const asins = Object.keys(localMap);
  const allReady = asins.every(a => localMap[a].fetchStatus === 'done');
  const letters = 'ABCD';

  // Sync when parent resolves async SP-API fetches
  useEffect(() => {
    setLocalMap(prev => {
      const next = { ...prev };
      let changed = false;
      Object.keys(asinMap).forEach(asin => {
        if (asinMap[asin].fetchStatus !== prev[asin]?.fetchStatus) {
          next[asin] = asinMap[asin];
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [asinMap]);

  const selectImage = (asin: string, url: string) => {
    setLocalMap(prev => ({ ...prev, [asin]: { ...prev[asin], selectedImageUrl: url } }));
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/10">
        <div>
          <h2 className="text-sm font-bold">Review Product Data</h2>
          <p className="text-[11px] text-muted-foreground mt-0.5">Confirm the SP-API data is correct. Select the image to use for each ASIN.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/30 hover:bg-accent/50 text-xs font-medium transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <button
            onClick={() => allReady && onNext(localMap)}
            disabled={!allReady}
            className={cn(
              'flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all',
              allReady
                ? 'bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white'
                : 'bg-accent/20 text-muted-foreground/40 cursor-not-allowed'
            )}
          >
            Confirm & Continue <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {asins.map((asin, idx) => {
            const data = localMap[asin];
            return (
              <motion.div
                key={asin}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="rounded-xl border border-border/30 bg-[oklch(0.14_0.02_260_/_60%)] overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border/20">
                  <div className="w-6 h-6 rounded-lg bg-[oklch(0.55_0.25_290_/_20%)] flex items-center justify-center text-[11px] font-bold text-[oklch(0.75_0.20_290)]">
                    {letters[idx]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-mono text-[oklch(0.55_0.25_290)]">{asin}</div>
                    <div className="text-xs font-medium truncate">{data.brand}</div>
                  </div>
                  {data.fetchStatus === 'fetching' && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
                  {data.fetchStatus === 'done' && <CheckCircle2 className="w-4 h-4 text-[oklch(0.72_0.19_155)]" />}
                  {data.fetchStatus === 'error' && <AlertTriangle className="w-4 h-4 text-[oklch(0.65_0.22_15)]" />}
                </div>

                {data.fetchStatus === 'fetching' ? (
                  <div className="flex items-center justify-center h-32 text-xs text-muted-foreground gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Fetching from SP-API…
                  </div>
                ) : data.fetchStatus === 'error' ? (
                  <div className="flex items-center justify-center h-32 text-xs text-[oklch(0.65_0.22_15)] gap-2">
                    <AlertTriangle className="w-4 h-4" /> Failed to fetch. Check ASIN and credentials.
                  </div>
                ) : (
                  <div className="p-4 space-y-3">
                    {/* Images */}
                    <div>
                      <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Select Image for Bundle Composition
                      </div>
                      <div className="flex gap-2">
                        {[data.mainImageUrl, data.pt01ImageUrl].filter(Boolean).map((url, i) => (
                          <button
                            key={i}
                            onClick={() => selectImage(asin, url!)}
                            className={cn(
                              'relative rounded-lg overflow-hidden border-2 transition-all',
                              data.selectedImageUrl === url
                                ? 'border-[oklch(0.55_0.25_290)]'
                                : 'border-border/20 hover:border-border/50'
                            )}
                          >
                            <img
                              src={url}
                              alt=""
                              className="w-16 h-16 object-cover"
                              onError={e => { (e.target as HTMLImageElement).src = `https://via.placeholder.com/64/1a1f35/8b5cf6?text=${i === 0 ? 'MAIN' : 'PT01'}`; }}
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-[8px] text-center py-0.5 font-mono text-white">
                              {i === 0 ? 'MAIN' : 'PT01'}
                            </div>
                            {data.selectedImageUrl === url && (
                              <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[oklch(0.55_0.25_290)] flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-white" />
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Title */}
                    <div>
                      <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Title</div>
                      <div className="text-xs text-foreground/80 leading-relaxed line-clamp-2">{data.title}</div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-mono">
                      <span>${data.price.toFixed(2)}</span>
                      <span>★ {data.rating.toFixed(1)}</span>
                      <span>{data.reviewCount.toLocaleString()} reviews</span>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 3 — BUNDLE IMAGES
// ═══════════════════════════════════════════════════════════════════

function ImageCanvas({ bundle, asinMap, onComposed }: {
  bundle: BundleItem;
  asinMap: Record<string, AsinData>;
  onComposed: (dataUrl: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [layout, setLayout] = useState<'side-by-side' | 'stacked' | 'overlap'>('side-by-side');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [rendering, setRendering] = useState(false);

  const renderCanvas = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setRendering(true);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = 1000, H = 1000;
    canvas.width = W; canvas.height = H;
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, W, H);

    const loadImg = (url: string): Promise<HTMLImageElement> =>
      new Promise(resolve => {
        const img = new Image(); img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(img);
        img.src = url;
      });

    const drawFit = (img: HTMLImageElement, x: number, y: number, w: number, h: number) => {
      if (!img.naturalWidth) {
        ctx.fillStyle = '#e5e7eb'; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = '#9ca3af'; ctx.font = '20px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Product', x + w / 2, y + h / 2);
        return;
      }
      const ar = img.naturalWidth / img.naturalHeight;
      let dw = w, dh = h;
      if (ar > 1) dh = w / ar; else dw = h * ar;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    };

    const images = await Promise.all(bundle.asins.map(a => loadImg(asinMap[a]?.selectedImageUrl ?? '')));
    const n = images.length;
    const pad = 40;

    if (layout === 'side-by-side') {
      const iw = (W - pad * (n + 1)) / n;
      const ih = H - pad * 2 - 60;
      images.forEach((img, i) => drawFit(img, pad + i * (iw + pad), pad, iw, ih));
      ctx.fillStyle = bgColor === '#FFFFFF' ? '#111827' : '#f9fafb';
      ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`${n}-ITEM BUNDLE SET`, W / 2, H - 16);
    } else if (layout === 'stacked') {
      const ih = (H - pad * (n + 1) - 40) / n;
      images.forEach((img, i) => drawFit(img, pad, pad + i * (ih + pad), W - pad * 2, ih));
      ctx.fillStyle = bgColor === '#FFFFFF' ? '#111827' : '#f9fafb';
      ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`${n}-ITEM BUNDLE SET`, W / 2, H - 10);
    } else {
      drawFit(images[0], pad, pad, W * 0.65, H * 0.65);
      if (images[1]) drawFit(images[1], W * 0.35 - pad, H * 0.35 - pad, W * 0.65, H * 0.65);
      ctx.fillStyle = bgColor === '#FFFFFF' ? '#111827' : '#f9fafb';
      ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`${n}-ITEM BUNDLE SET`, W / 2, H - 10);
    }

    // Brand stripe
    ctx.fillStyle = '#7c3aed'; ctx.fillRect(0, H - 5, W, 5);

    const dataUrl = canvas.toDataURL('image/png');
    onComposed(dataUrl);
    setRendering(false);
  }, [layout, bgColor, bundle, asinMap, onComposed]);

  useEffect(() => { renderCanvas(); }, [renderCanvas]);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1 rounded-lg border border-border/30 p-1 bg-accent/10">
          {(['side-by-side', 'stacked', 'overlap'] as const).map(l => (
            <button key={l} onClick={() => setLayout(l)}
              className={cn('px-2 py-0.5 rounded text-[10px] font-medium transition-all',
                layout === l ? 'bg-[oklch(0.55_0.25_290)] text-white' : 'text-muted-foreground hover:text-foreground')}>
              {l === 'side-by-side' ? 'Side by Side' : l === 'stacked' ? 'Stacked' : 'Overlap'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          {['#FFFFFF', '#000000', '#F5F5F5', '#1a1f35'].map(c => (
            <button key={c} onClick={() => setBgColor(c)}
              className={cn('w-5 h-5 rounded border-2 transition-all', bgColor === c ? 'border-[oklch(0.55_0.25_290)] scale-110' : 'border-border/30')}
              style={{ backgroundColor: c }} />
          ))}
        </div>
        <button onClick={renderCanvas} disabled={rendering}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent/30 hover:bg-accent/50 text-[10px] font-medium transition-colors disabled:opacity-50">
          {rendering ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
          Re-render
        </button>
        <button onClick={() => {
          const link = document.createElement('a');
          link.download = `bundle-${bundle.label}.png`;
          link.href = canvasRef.current?.toDataURL('image/png') ?? '';
          link.click();
        }} className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.75_0.20_290)] text-[10px] font-medium transition-colors hover:bg-[oklch(0.55_0.25_290_/_25%)]">
          <Download className="w-3 h-3" /> Download
        </button>
      </div>
      <div className="relative rounded-xl border border-border/30 overflow-hidden bg-[oklch(0.12_0.02_260)]">
        {rendering && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
            <div className="flex items-center gap-2 text-xs text-white"><Loader2 className="w-4 h-4 animate-spin" />Compositing…</div>
          </div>
        )}
        <canvas ref={canvasRef} className="w-full max-w-sm mx-auto block" />
      </div>
      <p className="text-[9px] text-muted-foreground/40 font-mono">1000×1000px PNG — Amazon main image compliant</p>
    </div>
  );
}

function Step3Images({ bundles, asinMap, onUpdate, onNext, onBack }: {
  bundles: BundleItem[];
  asinMap: Record<string, AsinData>;
  onUpdate: (id: string, updates: Partial<BundleItem>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [selectedId, setSelectedId] = useState(bundles[0]?.id ?? '');
  const selected = bundles.find(b => b.id === selectedId);
  const approvedCount = bundles.filter(b => b.imageApproved).length;
  const allApproved = approvedCount === bundles.length;

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left: bundle list */}
      <div className="w-52 shrink-0 border-r border-border/20 flex flex-col">
        <div className="px-3 py-3 border-b border-border/10 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Bundles</span>
          <span className="text-[10px] font-mono text-muted-foreground">{approvedCount}/{bundles.length}</span>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {bundles.map(b => (
            <button key={b.id} onClick={() => setSelectedId(b.id)}
              className={cn('w-full text-left rounded-lg px-2.5 py-2 transition-all border',
                selectedId === b.id ? 'border-[oklch(0.55_0.25_290_/_40%)] bg-[oklch(0.55_0.25_290_/_10%)]' : 'border-transparent hover:bg-accent/20')}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className={cn('w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center',
                    selectedId === b.id ? 'bg-[oklch(0.55_0.25_290)] text-white' : 'bg-accent/30 text-muted-foreground')}>
                    {b.label}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{b.size}-SKU</span>
                </div>
                {b.imageApproved
                  ? <CheckCircle2 className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)]" />
                  : <div className="w-3.5 h-3.5 rounded-full border border-border/30" />}
              </div>
            </button>
          ))}
        </div>
        <div className="p-3 border-t border-border/10 space-y-2">
          <button onClick={onBack} className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-accent/30 hover:bg-accent/50 text-[10px] font-medium transition-colors">
            <ArrowLeft className="w-3 h-3" /> Back
          </button>
          <button onClick={() => allApproved && onNext()} disabled={!allApproved}
            className={cn('w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-semibold transition-all',
              allApproved ? 'bg-[oklch(0.55_0.25_290)] text-white hover:bg-[oklch(0.50_0.25_290)]' : 'bg-accent/20 text-muted-foreground/40 cursor-not-allowed')}>
            Continue <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Right: editor */}
      {selected && (
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold">Bundle {selected.label} — Image Composition</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {selected.asins.join(' + ')} · {selected.size}-SKU bundle
              </p>
            </div>
            <button
              onClick={() => onUpdate(selected.id, { imageApproved: !selected.imageApproved })}
              className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                selected.imageApproved
                  ? 'bg-[oklch(0.72_0.19_155_/_15%)] text-[oklch(0.72_0.19_155)] border border-[oklch(0.72_0.19_155_/_30%)]'
                  : 'bg-accent/30 hover:bg-accent/50 text-muted-foreground')}
            >
              {selected.imageApproved ? <><CheckCircle2 className="w-3.5 h-3.5" />Approved</> : <><Eye className="w-3.5 h-3.5" />Approve Image</>}
            </button>
          </div>
          <ImageCanvas
            bundle={selected}
            asinMap={asinMap}
            onComposed={dataUrl => onUpdate(selected.id, { composedImageDataUrl: dataUrl })}
          />
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 4 — COPY & KEYWORDS
// ═══════════════════════════════════════════════════════════════════

function Step4Copy({ bundles, asinMap, onUpdate, onNext, onBack }: {
  bundles: BundleItem[];
  asinMap: Record<string, AsinData>;
  onUpdate: (id: string, updates: Partial<BundleItem>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [selectedId, setSelectedId] = useState(bundles[0]?.id ?? '');
  const [generating, setGenerating] = useState<Record<string, boolean>>({});
  const selected = bundles.find(b => b.id === selectedId);
  const allHasCopy = bundles.every(b => b.bundleTitle.length > 0 && b.keywords.length > 0);

  const generateAll = async () => {
    for (const b of bundles) {
      setGenerating(prev => ({ ...prev, [b.id]: true }));
      try {
        const result = await aiGenerateBundleCopy(b, asinMap);
        onUpdate(b.id, {
          bundleTitle: result.title,
          bundleBullets: result.bullets,
          searchKeywords: result.searchKeywords,
          keywords: result.keywords,
          copyGenStatus: 'done',
        });
      } catch {
        onUpdate(b.id, { copyGenStatus: 'error' });
      }
      setGenerating(prev => ({ ...prev, [b.id]: false }));
    }
  };

  const generateOne = async (bundle: BundleItem) => {
    setGenerating(prev => ({ ...prev, [bundle.id]: true }));
    try {
      const result = await aiGenerateBundleCopy(bundle, asinMap);
      onUpdate(bundle.id, {
        bundleTitle: result.title,
        bundleBullets: result.bullets,
        searchKeywords: result.searchKeywords,
        keywords: result.keywords,
        copyGenStatus: 'done',
      });
    } catch {
      onUpdate(bundle.id, { copyGenStatus: 'error' });
    }
    setGenerating(prev => ({ ...prev, [bundle.id]: false }));
  };

  const updateKeyword = (bundleId: string, kwId: string, updates: Partial<BundleKeyword>) => {
    const b = bundles.find(x => x.id === bundleId);
    if (!b) return;
    onUpdate(bundleId, { keywords: b.keywords.map(k => k.id === kwId ? { ...k, ...updates } : k) });
  };

  const removeKeyword = (bundleId: string, kwId: string) => {
    const b = bundles.find(x => x.id === bundleId);
    if (!b) return;
    onUpdate(bundleId, { keywords: b.keywords.filter(k => k.id !== kwId) });
  };

  const addKeyword = (bundleId: string) => {
    const b = bundles.find(x => x.id === bundleId);
    if (!b) return;
    const newKw: BundleKeyword = {
      id: `kw-manual-${Date.now()}`,
      keyword: '',
      matchType: 'exact',
      source: 'user_added',
      bidOverride: null,
    };
    onUpdate(bundleId, { keywords: [...b.keywords, newKw] });
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left: bundle list */}
      <div className="w-52 shrink-0 border-r border-border/20 flex flex-col">
        <div className="px-3 py-3 border-b border-border/10">
          <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Bundles</span>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {bundles.map(b => (
            <button key={b.id} onClick={() => setSelectedId(b.id)}
              className={cn('w-full text-left rounded-lg px-2.5 py-2 transition-all border',
                selectedId === b.id ? 'border-[oklch(0.55_0.25_290_/_40%)] bg-[oklch(0.55_0.25_290_/_10%)]' : 'border-transparent hover:bg-accent/20')}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className={cn('w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center',
                    selectedId === b.id ? 'bg-[oklch(0.55_0.25_290)] text-white' : 'bg-accent/30 text-muted-foreground')}>
                    {b.label}
                  </div>
                  {generating[b.id] && <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />}
                </div>
                {b.copyGenStatus === 'done'
                  ? <CheckCircle2 className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)]" />
                  : <div className="w-3.5 h-3.5 rounded-full border border-border/30" />}
              </div>
            </button>
          ))}
        </div>
        <div className="p-3 border-t border-border/10 space-y-2">
          <button onClick={generateAll}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[oklch(0.55_0.25_290_/_15%)] text-[oklch(0.75_0.20_290)] text-[10px] font-medium transition-colors hover:bg-[oklch(0.55_0.25_290_/_25%)]">
            <Sparkles className="w-3 h-3" /> Generate All
          </button>
          <button onClick={onBack} className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-accent/30 hover:bg-accent/50 text-[10px] font-medium transition-colors">
            <ArrowLeft className="w-3 h-3" /> Back
          </button>
          <button onClick={() => allHasCopy && onNext()} disabled={!allHasCopy}
            className={cn('w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-semibold transition-all',
              allHasCopy ? 'bg-[oklch(0.55_0.25_290)] text-white hover:bg-[oklch(0.50_0.25_290)]' : 'bg-accent/20 text-muted-foreground/40 cursor-not-allowed')}>
            Continue <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Right: copy editor */}
      {selected && (
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold">Bundle {selected.label} — Copy & Keywords</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">{selected.asins.join(' + ')}</p>
            </div>
            <button onClick={() => generateOne(selected)} disabled={generating[selected.id]}
              className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                generating[selected.id]
                  ? 'bg-accent/20 text-muted-foreground cursor-not-allowed'
                  : 'bg-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.50_0.25_290)] text-white')}>
              {generating[selected.id] ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Generating…</> : <><Sparkles className="w-3.5 h-3.5" />Generate with AI</>}
            </button>
          </div>

          {/* Title */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Bundle Title</label>
              <span className={cn('text-[10px] font-mono', selected.bundleTitle.length > 180 ? 'text-[oklch(0.65_0.22_15)]' : 'text-muted-foreground/40')}>
                {selected.bundleTitle.length}/200
              </span>
            </div>
            <textarea value={selected.bundleTitle}
              onChange={e => onUpdate(selected.id, { bundleTitle: e.target.value })}
              rows={2} maxLength={200} placeholder="Bundle title…"
              className="w-full rounded-xl border border-border/30 bg-accent/10 px-3 py-2 text-sm resize-none focus:outline-none focus:border-[oklch(0.55_0.25_290_/_60%)] transition-colors placeholder:text-muted-foreground/30" />
          </div>

          {/* Bullets */}
          <div className="space-y-2">
            <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Bullet Points</label>
            {selected.bundleBullets.map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-[oklch(0.55_0.25_290_/_20%)] text-[oklch(0.75_0.20_290)] text-[9px] font-bold flex items-center justify-center shrink-0 mt-2">
                  {idx + 1}
                </div>
                <textarea value={bullet}
                  onChange={e => {
                    const updated = [...selected.bundleBullets];
                    updated[idx] = e.target.value;
                    onUpdate(selected.id, { bundleBullets: updated });
                  }}
                  rows={2} maxLength={500} placeholder={`Bullet ${idx + 1}…`}
                  className="flex-1 rounded-xl border border-border/30 bg-accent/10 px-3 py-2 text-xs resize-none focus:outline-none focus:border-[oklch(0.55_0.25_290_/_60%)] transition-colors placeholder:text-muted-foreground/30" />
              </div>
            ))}
          </div>

          {/* Keyword table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                Exact Match Seed Keywords ({selected.keywords.length})
              </label>
              <button onClick={() => addKeyword(selected.id)}
                className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] text-[oklch(0.55_0.25_290)] hover:bg-[oklch(0.55_0.25_290_/_10%)] transition-colors">
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            <div className="rounded-xl border border-border/30 overflow-hidden">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-border/20 bg-accent/10">
                    <th className="text-left px-3 py-2 font-semibold text-muted-foreground">Keyword</th>
                    <th className="text-center px-3 py-2 font-semibold text-muted-foreground w-20">Match</th>
                    <th className="text-center px-3 py-2 font-semibold text-muted-foreground w-24">Bid Override</th>
                    <th className="text-center px-3 py-2 font-semibold text-muted-foreground w-8">Source</th>
                    <th className="w-8" />
                  </tr>
                </thead>
                <tbody>
                  {selected.keywords.map((kw, i) => (
                    <tr key={kw.id} className={cn('border-b border-border/10 last:border-0', i % 2 === 0 ? '' : 'bg-accent/5')}>
                      <td className="px-3 py-1.5">
                        <input value={kw.keyword}
                          onChange={e => updateKeyword(selected.id, kw.id, { keyword: e.target.value })}
                          className="w-full bg-transparent outline-none text-foreground/80 font-mono text-[11px] focus:text-foreground" />
                      </td>
                      <td className="px-3 py-1.5 text-center">
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[oklch(0.72_0.19_155_/_10%)] text-[oklch(0.72_0.19_155)]">EXACT</span>
                      </td>
                      <td className="px-3 py-1.5 text-center">
                        <input type="number" min={0.02} max={10} step={0.01}
                          value={kw.bidOverride ?? ''}
                          placeholder="default"
                          onChange={e => updateKeyword(selected.id, kw.id, { bidOverride: e.target.value ? parseFloat(e.target.value) : null })}
                          className="w-full bg-transparent outline-none text-center font-mono text-[11px] text-[oklch(0.82_0.16_85)] placeholder:text-muted-foreground/30" />
                      </td>
                      <td className="px-3 py-1.5 text-center">
                        <span className={cn('text-[8px] font-mono', kw.source === 'llm_generated' ? 'text-[oklch(0.55_0.25_290_/_60%)]' : 'text-[oklch(0.82_0.16_85_/_60%)]')}>
                          {kw.source === 'llm_generated' ? 'AI' : 'USR'}
                        </span>
                      </td>
                      <td className="px-2 py-1.5">
                        <button onClick={() => removeKeyword(selected.id, kw.id)} className="p-0.5 rounded hover:bg-[oklch(0.65_0.22_15_/_20%)] transition-colors">
                          <X className="w-3 h-3 text-muted-foreground hover:text-[oklch(0.65_0.22_15)]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {selected.keywords.length === 0 && (
                    <tr><td colSpan={5} className="px-3 py-4 text-center text-[11px] text-muted-foreground/50">No keywords yet — click "Generate with AI" or add manually</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="text-[9px] text-muted-foreground/40 font-mono">Bid Override = null uses the campaign default bid. All keywords deploy as Exact Match only.</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// STEP 5 — PPC DEPLOY
// ═══════════════════════════════════════════════════════════════════

function Step5Deploy({ bundles, asinMap, onUpdate, onBack }: {
  bundles: BundleItem[];
  asinMap: Record<string, AsinData>;
  onUpdate: (id: string, updates: Partial<BundleItem>) => void;
  onBack: () => void;
}) {
  const [config, setConfig] = useState<PpcSessionConfig>({
    dailyBudget: 25,
    defaultBid: 1.50,
    targetAcos: 30,
    biddingStrategy: 'down_only',
    startDate: new Date().toISOString().slice(0, 10),
    endDate: '',
    negativeKeywords: ['cheap', 'free', 'diy', 'used', 'refurbished'],
  });
  const [negInput, setNegInput] = useState(config.negativeKeywords.join('\n'));
  const [confirmed, setConfirmed] = useState(false);
  const [deploying, setDeploying] = useState(false);
  const [allDeployed, setAllDeployed] = useState(false);
  const [selectedBundleId, setSelectedBundleId] = useState(bundles[0]?.id ?? '');

  const brandCode = 'SIG';
  const totalKeywords = bundles.reduce((sum, b) => sum + b.keywords.length, 0);
  const totalCampaigns = bundles.length;

  const handleDeploy = async () => {
    if (!confirmed) return;
    setDeploying(true);
    const negKws = negInput.split('\n').map(s => s.trim()).filter(Boolean);
    for (const bundle of bundles) {
      if (bundle.deployStatus === 'deployed') continue;
      onUpdate(bundle.id, { deployStatus: 'deploying' });
      try {
        const result = await adsApiDeployCampaign(bundle, { ...config, negativeKeywords: negKws }, brandCode);
        onUpdate(bundle.id, { deployStatus: 'deployed', campaignName: result.campaignName, campaignId: result.campaignId });
      } catch {
        onUpdate(bundle.id, { deployStatus: 'error' });
      }
    }
    setDeploying(false);
    setAllDeployed(true);
  };

  const deployedCount = bundles.filter(b => b.deployStatus === 'deployed').length;
  const selectedBundle = bundles.find(b => b.id === selectedBundleId);

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left: bundle list */}
      <div className="w-52 shrink-0 border-r border-border/20 flex flex-col">
        <div className="px-3 py-3 border-b border-border/10 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Campaigns</span>
          <span className="text-[10px] font-mono text-muted-foreground">{deployedCount}/{bundles.length}</span>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {bundles.map(b => (
            <button key={b.id} onClick={() => setSelectedBundleId(b.id)}
              className={cn('w-full text-left rounded-lg px-2.5 py-2 transition-all border',
                selectedBundleId === b.id ? 'border-[oklch(0.55_0.25_290_/_40%)] bg-[oklch(0.55_0.25_290_/_10%)]' : 'border-transparent hover:bg-accent/20')}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className={cn('w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center',
                    selectedBundleId === b.id ? 'bg-[oklch(0.55_0.25_290)] text-white' : 'bg-accent/30 text-muted-foreground')}>
                    {b.label}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{b.keywords.length} kws</span>
                </div>
                {b.deployStatus === 'deployed' && <CheckCircle2 className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)]" />}
                {b.deployStatus === 'deploying' && <Loader2 className="w-3.5 h-3.5 animate-spin text-[oklch(0.82_0.16_85)]" />}
                {b.deployStatus === 'error' && <AlertTriangle className="w-3.5 h-3.5 text-[oklch(0.65_0.22_15)]" />}
              </div>
            </button>
          ))}
        </div>
        <div className="p-3 border-t border-border/10">
          <button onClick={onBack} className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-accent/30 hover:bg-accent/50 text-[10px] font-medium transition-colors">
            <ArrowLeft className="w-3 h-3" /> Back
          </button>
        </div>
      </div>

      {/* Right: config + preview + deploy */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {!allDeployed ? (
          <>
            <div>
              <h3 className="text-sm font-bold">Configure & Deploy Campaigns</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {totalCampaigns} campaigns · {totalKeywords} total keywords · All Exact Match · Boost EX_SKW structure
              </p>
            </div>

            {/* Session config */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Daily Budget ($)', key: 'dailyBudget', type: 'number', min: 1, step: 1 },
                { label: 'Default Bid ($)', key: 'defaultBid', type: 'number', min: 0.02, step: 0.01 },
                { label: 'Target ACOS (%)', key: 'targetAcos', type: 'number', min: 1, step: 1 },
                { label: 'Start Date', key: 'startDate', type: 'date', min: undefined, step: undefined },
              ].map(field => (
                <div key={field.key} className="space-y-1">
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{field.label}</label>
                  <input type={field.type} min={field.min} step={field.step}
                    value={(config as any)[field.key]}
                    onChange={e => setConfig(prev => ({ ...prev, [field.key]: field.type === 'number' ? parseFloat(e.target.value) : e.target.value }))}
                    className="w-full rounded-xl border border-border/30 bg-accent/10 px-3 py-2 text-xs font-mono focus:outline-none focus:border-[oklch(0.55_0.25_290_/_60%)] transition-colors" />
                </div>
              ))}
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Bidding Strategy</label>
                <select value={config.biddingStrategy}
                  onChange={e => setConfig(prev => ({ ...prev, biddingStrategy: e.target.value as BiddingStrategy }))}
                  className="w-full rounded-xl border border-border/30 bg-accent/10 px-3 py-2 text-xs focus:outline-none focus:border-[oklch(0.55_0.25_290_/_60%)] transition-colors">
                  <option value="down_only">Down Only (default)</option>
                  <option value="fixed">Fixed Bids</option>
                  <option value="dynamic_up_down">Dynamic Up & Down</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">End Date (optional)</label>
                <input type="date" value={config.endDate}
                  onChange={e => setConfig(prev => ({ ...prev, endDate: e.target.value }))}
                  className="w-full rounded-xl border border-border/30 bg-accent/10 px-3 py-2 text-xs font-mono focus:outline-none focus:border-[oklch(0.55_0.25_290_/_60%)] transition-colors" />
              </div>
            </div>

            {/* Negative keywords */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                Negative Keywords (auto-seeded from brand profile)
              </label>
              <textarea value={negInput} onChange={e => setNegInput(e.target.value)} rows={4}
                className="w-full rounded-xl border border-border/30 bg-accent/10 px-3 py-2 text-xs font-mono resize-none focus:outline-none focus:border-[oklch(0.55_0.25_290_/_60%)] transition-colors" />
              <p className="text-[9px] text-muted-foreground/40">One per line. Applied as Negative Exact to all campaigns in this session.</p>
            </div>

            {/* Bidding logic info box */}
            <div className="rounded-xl border border-[oklch(0.55_0.25_290_/_20%)] bg-[oklch(0.55_0.25_290_/_5%)] p-3 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[oklch(0.75_0.20_290)] uppercase tracking-wider">
                <BarChart3 className="w-3 h-3" /> Launch-Phase Bidding Logic
              </div>
              {[
                'No impressions → Increase bid +$0.05 daily until impressions received',
                'Impressions, no clicks → Hold bid for 3 days, then +$0.05',
                'Clicks received → Hand off to ACOS-based optimization rules',
              ].map((rule, i) => (
                <div key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground/70">
                  <span className="text-[oklch(0.55_0.25_290_/_60%)] font-mono shrink-0">{i + 1}.</span>
                  {rule}
                </div>
              ))}
              <p className="text-[9px] text-muted-foreground/40 pt-1">Target ACOS: {config.targetAcos}% — stored with campaign record for optimization threshold</p>
            </div>

            {/* Campaign preview table */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <Eye className="w-3.5 h-3.5 text-[oklch(0.55_0.25_290)]" />
                Full Campaign Preview — Review Before Deploying
              </div>
              <div className="rounded-xl border border-border/30 overflow-hidden">
                <table className="w-full text-[10px]">
                  <thead>
                    <tr className="border-b border-border/20 bg-accent/10">
                      <th className="text-left px-3 py-2 font-semibold text-muted-foreground">Campaign Name</th>
                      <th className="text-left px-3 py-2 font-semibold text-muted-foreground">Bundle</th>
                      <th className="text-center px-3 py-2 font-semibold text-muted-foreground">Keywords</th>
                      <th className="text-center px-3 py-2 font-semibold text-muted-foreground">Budget</th>
                      <th className="text-center px-3 py-2 font-semibold text-muted-foreground">Bid</th>
                      <th className="text-center px-3 py-2 font-semibold text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bundles.map((b, i) => {
                      const asinSuffix = b.asins.map(a => a.slice(-4)).join('+');
                      const campaignName = `${brandCode}|BUNDLE ${asinSuffix} EX SKW BOOST`.slice(0, 80);
                      return (
                        <tr key={b.id} className={cn('border-b border-border/10 last:border-0', i % 2 === 0 ? '' : 'bg-accent/5')}>
                          <td className="px-3 py-2 font-mono text-[oklch(0.75_0.20_290)] max-w-[200px] truncate">{campaignName}</td>
                          <td className="px-3 py-2">
                            <span className="px-1.5 py-0.5 rounded bg-accent/20 font-mono">{b.label}</span>
                          </td>
                          <td className="px-3 py-2 text-center">{b.keywords.length}</td>
                          <td className="px-3 py-2 text-center font-mono">${config.dailyBudget}/day</td>
                          <td className="px-3 py-2 text-center font-mono">${config.defaultBid.toFixed(2)}</td>
                          <td className="px-3 py-2 text-center">
                            {b.deployStatus === 'deployed' && <span className="text-[oklch(0.72_0.19_155)]">✓ Live</span>}
                            {b.deployStatus === 'deploying' && <span className="text-[oklch(0.82_0.16_85)]">Deploying…</span>}
                            {b.deployStatus === 'error' && <span className="text-[oklch(0.65_0.22_15)]">Failed</span>}
                            {(b.deployStatus === 'idle' || b.deployStatus === 'previewing') && <span className="text-muted-foreground/50">Pending</span>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bundle ASIN prompt */}
            <div className="rounded-xl border border-[oklch(0.82_0.16_85_/_25%)] bg-[oklch(0.82_0.16_85_/_5%)] p-3 space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[oklch(0.82_0.16_85)] uppercase tracking-wider">
                <AlertTriangle className="w-3 h-3" /> Required: Bundle ASINs in Seller Central
              </div>
              <p className="text-[10px] text-muted-foreground/70">
                Amazon Virtual Bundles require each bundle to have its own ASIN assigned in Seller Central before the campaign can target it. Enter the bundle ASIN for each combination below — this is the one manual step that cannot be automated.
              </p>
              <div className="space-y-1.5">
                {bundles.map(b => (
                  <div key={b.id} className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-[oklch(0.55_0.25_290)] w-8 shrink-0">
                      {b.label}
                    </span>
                    <input
                      value={b.bundleAsin}
                      onChange={e => onUpdate(b.id, { bundleAsin: e.target.value.toUpperCase() })}
                      placeholder="B0XXXXXXXXX (bundle ASIN from Seller Central)"
                      maxLength={10}
                      className="flex-1 rounded-lg border border-border/30 bg-accent/10 px-2.5 py-1.5 text-[11px] font-mono focus:outline-none focus:border-[oklch(0.55_0.25_290_/_60%)] transition-colors placeholder:text-muted-foreground/30"
                    />
                    {b.bundleAsin.length === 10 && /^[A-Z0-9]{10}$/.test(b.bundleAsin) && (
                      <Check className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)] shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Confirm gate */}
            <div className="rounded-xl border border-border/30 bg-accent/10 p-4 space-y-3">
              <div className="flex items-start gap-3">
                <button onClick={() => setConfirmed(!confirmed)}
                  className={cn('w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all',
                    confirmed ? 'bg-[oklch(0.55_0.25_290)] border-[oklch(0.55_0.25_290)]' : 'border-border/50 hover:border-[oklch(0.55_0.25_290_/_50%)]')}>
                  {confirmed && <Check className="w-3 h-3 text-white" />}
                </button>
                <div className="text-xs text-muted-foreground leading-relaxed">
                  I have reviewed the campaign preview above and confirm that all {totalCampaigns} campaigns with {totalKeywords} keywords are correct. I understand this will make live ADS-API calls and create real campaigns in my Amazon Advertising account.
                </div>
              </div>
            </div>

            {/* Deploy button */}
            <button onClick={handleDeploy} disabled={!confirmed || deploying}
              className={cn('w-full flex items-center justify-center gap-2.5 py-4 rounded-xl text-sm font-bold transition-all',
                confirmed && !deploying
                  ? 'bg-gradient-to-r from-[oklch(0.55_0.25_290)] to-[oklch(0.55_0.25_230)] hover:from-[oklch(0.50_0.25_290)] hover:to-[oklch(0.50_0.25_230)] text-white shadow-lg shadow-[oklch(0.55_0.25_290_/_30%)]'
                  : 'bg-accent/20 text-muted-foreground/40 cursor-not-allowed')}>
              {deploying
                ? <><Loader2 className="w-4 h-4 animate-spin" />Deploying {deployedCount}/{totalCampaigns} campaigns…</>
                : <><Rocket className="w-4 h-4" />Confirm & Deploy {totalCampaigns} Campaign{totalCampaigns !== 1 ? 's' : ''}</>}
            </button>
          </>
        ) : (
          /* Success state */
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center h-full text-center space-y-5 py-12">
            <div className="w-16 h-16 rounded-2xl bg-[oklch(0.72_0.19_155_/_15%)] border border-[oklch(0.72_0.19_155_/_25%)] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[oklch(0.72_0.19_155)]" />
            </div>
            <div>
              <h3 className="text-lg font-bold">All Campaigns Deployed</h3>
              <p className="text-sm text-muted-foreground mt-1">{deployedCount} Exact Match campaigns are now live in Amazon Advertising</p>
            </div>
            <div className="w-full max-w-md rounded-xl border border-border/30 bg-accent/10 divide-y divide-border/10">
              {bundles.filter(b => b.deployStatus === 'deployed').map(b => (
                <div key={b.id} className="flex items-center justify-between px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-[oklch(0.72_0.19_155_/_15%)] flex items-center justify-center text-[9px] font-bold text-[oklch(0.72_0.19_155)]">{b.label}</div>
                    <span className="text-[11px] font-mono text-muted-foreground truncate max-w-[200px]">{b.campaignName}</span>
                  </div>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[oklch(0.72_0.19_155)] shrink-0" />
                </div>
              ))}
            </div>
            <p className="text-[11px] text-muted-foreground/60 max-w-sm">
              Campaigns are live. Launch-phase bidding logic is documented in campaign notes. Monitor impressions and apply ACOS rules once click data is available.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════════

export default function VirtualBundleCreator() {
  const [step, setStep] = useState<WizardStep>(1);
  const [asins, setAsins] = useState<string[]>([]);
  const [maxSize, setMaxSize] = useState<MaxBundleSize>(2);
  const [asinMap, setAsinMap] = useState<Record<string, AsinData>>({});
  const [bundles, setBundles] = useState<BundleItem[]>([]);
  const [fetchingAsins, setFetchingAsins] = useState(false);

  const deployedCount = bundles.filter(b => b.deployStatus === 'deployed').length;

  const updateBundle = (id: string, updates: Partial<BundleItem>) => {
    setBundles(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const handleStep1Next = async (inputAsins: string[], size: MaxBundleSize) => {
    setAsins(inputAsins);
    setMaxSize(size);
    setFetchingAsins(true);

    // Init asin map with fetching status
    const initMap: Record<string, AsinData> = {};
    inputAsins.forEach(asin => {
      initMap[asin] = {
        asin, title: '', bullets: [], brand: '', price: 0, rating: 0, reviewCount: 0,
        mainImageUrl: '', allImages: [], selectedImageUrl: '', fetchStatus: 'fetching',
      };
    });
    setAsinMap(initMap);
    setStep(2);

    // Fetch all ASINs in parallel (SP-API rate: 2 req/s, 4 ASINs = fine)
    const results = await Promise.allSettled(inputAsins.map(a => spApiFetchAsin(a)));
    const updatedMap: Record<string, AsinData> = { ...initMap };
    results.forEach((result, i) => {
      const asin = inputAsins[i];
      if (result.status === 'fulfilled') {
        updatedMap[asin] = result.value;
      } else {
        updatedMap[asin] = { ...initMap[asin], fetchStatus: 'error', error: 'Fetch failed' };
      }
    });
    setAsinMap(updatedMap);
    setFetchingAsins(false);

    // Generate combinations
    setBundles(generateBundleCombinations(inputAsins, size));
  };

  const handleStep2Next = (updated: Record<string, AsinData>) => {
    setAsinMap(updated);
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setAsins([]);
    setAsinMap({});
    setBundles([]);
    setFetchingAsins(false);
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col h-full">
        {/* Page header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/20 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[oklch(0.55_0.25_290_/_15%)] border border-[oklch(0.55_0.25_290_/_25%)] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5 text-[oklch(0.75_0.20_290)]" />
            </div>
            <div>
              <h1 className="text-base font-bold">Virtual Bundle Creator</h1>
              <p className="text-[11px] text-muted-foreground">
                SP-API data pull → AI image composition → Copy generation → Exact Match campaign deployment
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {deployedCount > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-[oklch(0.72_0.19_155)] bg-[oklch(0.72_0.19_155_/_10%)] px-3 py-1.5 rounded-full border border-[oklch(0.72_0.19_155_/_20%)]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {deployedCount} campaign{deployedCount > 1 ? 's' : ''} live
              </div>
            )}
            {step > 1 && (
              <button onClick={handleReset}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/30 hover:bg-accent/50 text-xs font-medium transition-colors">
                <RotateCcw className="w-3.5 h-3.5" /> New Session
              </button>
            )}
          </div>
        </div>

        {/* Step indicator */}
        <div className="shrink-0">
          <StepIndicator current={step} />
        </div>

        {/* Wizard content */}
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full">
                <Step1Input onNext={handleStep1Next} />
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full">
                <Step2ReviewData
                  asinMap={asinMap}
                  onNext={handleStep2Next}
                  onBack={() => setStep(1)}
                />
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full">
                <Step3Images
                  bundles={bundles}
                  asinMap={asinMap}
                  onUpdate={updateBundle}
                  onNext={() => setStep(4)}
                  onBack={() => setStep(2)}
                />
              </motion.div>
            )}
            {step === 4 && (
              <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full">
                <Step4Copy
                  bundles={bundles}
                  asinMap={asinMap}
                  onUpdate={updateBundle}
                  onNext={() => setStep(5)}
                  onBack={() => setStep(3)}
                />
              </motion.div>
            )}
            {step === 5 && (
              <motion.div key="s5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full">
                <Step5Deploy
                  bundles={bundles}
                  asinMap={asinMap}
                  onUpdate={updateBundle}
                  onBack={() => setStep(4)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
}
