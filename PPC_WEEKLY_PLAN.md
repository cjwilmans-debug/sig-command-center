# PPC Weekly Plan — Week of Jun 22–28, 2026

Source data: `client/src/lib/gapMockData.ts` (gap matrix), `client/src/lib/mockData.ts`
(brand metrics, tickets, signals, flags). Portfolio snapshot: $1.66M revenue,
$228.6K ad spend, 18.2% blended ACOS across 12 brands.

Format per brand: **Posture → Keywords → Negatives → Placements → Videos / SBV → Concrete tickets for the week.**

---

## Portfolio-level priorities (do these first)

1. **Cognitea halo response** (active TikTok event, 240K views, climbing).
   Budget unlock and creative push — see Cognitea section. **Mon morning.**
2. **Spice Drops PPC throttle** (8 days inventory, ACOS 28.4%, critical).
   Pull spend until restock PO confirmed — see Spice Drops section. **Mon AM.**
3. **GRINDS Coffee defense** (ACOS spiked 22→34% on "coffee pouches",
   listing recently suppressed). Negatives + bid cap — see GRINDS section. **Mon.**
4. **Hydrofy hijack remediation** (unauthorized seller on B0D5678DEF). Pause
   PPC traffic to compromised ASIN until buy-box recovered. **Mon AM with Marcus.**
5. **SBV gap is the portfolio's biggest miss** — 10 of 12 brands have **zero**
   SBV coverage. Video Creative queue should produce 12 × 15s SBVs this week
   (one per brand, hero ASIN, hero keyword). **Brief to creative by Tue.**

---

## 1. Frost Buddy — `frost-buddy`
Drinkware · Healthy · Rev $287.4K (+12.3%) · ACOS 18.4% (-2.1pp) · Ad spend $34.2K

**Posture:** Scale-but-defend. Performing well, but TikTok @productreviewer
(340K) just posted a damaged-arrival video — expect a review-rating dip.

**Keywords**
- Promote **"stainless steel water bottle insulated"** (GK-006, ACOS 19.8%,
  ROAS 5.06) from SP-only to SP Phrase + Exact + SB Exact.
- Harvest converters from SP Broad on "insulated tumbler 40oz" (GK-001,
  ACOS 18.4%) — graduate top 10 search terms to SP Exact.
- Build branded defense set: `frost buddy`, `frost buddy 40oz`, `frost buddy lid`
  → SP Exact + SB Exact (currently no SB on brand terms).

**Negative keywords**
- Add as negative phrase across SP: `yeti`, `stanley`, `hydro flask`, `30 oz`,
  `replacement lid` (cannibalizes parts SKU).
- Add as negative exact on the broad "tumbler" campaign: `coffee tumbler`,
  `travel mug`, `kids tumbler`.

**Placements**
- SP: lift Top-of-Search modifier from 0% → 50% on `GK-001` Exact campaign
  (conv rate 5.95% supports it).
- SD: build a remarketing audience for B0CV4DFK75 (last 30/60/90 day viewers),
  CPC cap $0.40.
- SB Headline: launch on `insulated tumbler`, `40 oz tumbler with handle`.

**Videos / SBV**
- 15s SBV: lifestyle (beach asset AS-002) + drop test → hero shot. Counter the
  damaged-arrival narrative with durability visuals.
- TikTok-style UGC vertical clip for SD video placements.

**This week's tickets**
- [ ] Mon: Negatives push (SP) — Sarah
- [ ] Tue: Brand-defense SB Exact launch — Sarah
- [ ] Wed: SBV brief to Creative (durability angle) — Sarah
- [ ] Thu: TOS bid modifier change on GK-001 — auto-execute via PPC Doer
- [ ] Fri: Review packaging complaints flag (MT-001 follow-up) — Sarah

---

## 2. Legendary Foods — `legendary-foods`
Grocery/Snacks · Healthy · Rev $412.8K (+18.6%) · ACOS 15.2% (-3.4pp) · Ad spend $52.1K

**Posture:** Aggressive scale. Best ACOS in portfolio, daily SB budget cap
hitting at 2pm (FL-007) — raise budgets and add SBV.

**Keywords**
- Raise daily budget on SB "Protein Snacks Broad" +$200/day (TK-003 is pending
  — approve Monday).
- "keto protein chips" (GK-002, ACOS 15.2%) and "protein snacks high protein
  low carb" (GK-007, ACOS 16.0%) — both need SBV (none today) and HSA Phrase.
- Expand to: `low carb chips`, `keto snacks individually wrapped`,
  `high protein chips bag`, `cinnamon roll protein` (new SKU Q1).

**Negative keywords**
- Negative phrase: `vegan` (lifts conv on non-keto traffic), `tortilla`,
  `kettle cooked`, `family size`.
- Negative exact (SB): `quest chips`, `wilde chips` (let SP capture conquesting
  instead with proper bids).

**Placements**
- SP: TOS modifier +30% on GK-002 Exact, GK-007 Exact.
- SB Video: launch on top 6 keywords with the new Cinnamon Roll teaser.
- SD: contextual targeting on Quest Nutrition, Wilde Brands ASINs (competitor
  product pages).

**Videos / SBV**
- 15s SBV: BBQ chips crunch + macro overlay (P:C:F).
- 15s SBV: Cinnamon Roll reveal (ties to CE-004 A+ content deadline Feb 25 —
  reuse footage).

**This week's tickets**
- [ ] Mon: Approve TK-003 budget increase — Marcus
- [ ] Mon: Raise SB daily budgets +30% (per FL-007) — auto-execute
- [ ] Tue: SBV briefs (BBQ + Cinnamon Roll) — Sarah
- [ ] Wed: Conquesting negatives + SD product-page targeting — Sarah
- [ ] Fri: Prime Day Lightning Deal setup (MT-002) — Marcus

---

## 3. GRINDS Coffee — `grinds-coffee`
Coffee/Pouches · Warning · Rev $156.2K (-3.2%) · ACOS 22.1% (+4.3pp) · Ad spend $22.8K

**Posture:** Defend & diagnose. ACOS spike (FL-003 → 34% on "coffee pouches"),
listing image compliance issue (EM-003), org rank dropped 4 → 11 (TK-004).
**Do not scale until listing reinstated.**

**Keywords**
- Cap bid on "coffee pouches" Broad at $0.35 (currently CPC $0.32 climbing).
- Pause SP Broad on `coffee pouches nicotine free` (GK-003) — leave Exact only
  until listing is clean.
- New harvest from search-term report — focus on intent-loaded longtail:
  `nicotine free coffee chew`, `caffeine pouches energy`, `coffee bag pouch`.

**Negative keywords** (this is the #1 lever this week)
- Negative phrase: `zyn`, `on!`, `velo`, `lucy`, `rogue` (nicotine pouches —
  the spike is almost certainly nicotine-seeker traffic that doesn't convert).
- Negative exact: `coffee pods`, `k cups`, `coffee grounds`, `keurig`.
- Negative phrase: `decaf` (low LTV), `instant coffee`.

**Placements**
- Drop TOS modifier to 0% until listing reinstated.
- Pause SD entirely — wait for listing approval.
- SB: pause; redirect spend to SP Exact only.

**Videos / SBV**
- Hold all video work until image compliance resolved. Briefing time only.

**This week's tickets**
- [ ] Mon AM: Push negative keyword set (nicotine alternatives) — auto-execute
- [ ] Mon: Cap bids + pause Broad — Sarah
- [ ] Mon: Fix listing image compliance (MT-003, stuck) — Sarah, **unblock**
- [ ] Wed: Re-evaluate after 48h of new negatives — review ACOS trajectory
- [ ] Fri: Title restructure proposal (TK-004) — Marcus approval

---

## 4. Hydrofy — `hydrofy`
Health/Hydration · Healthy · Rev $98.4K (+24.8%) · ACOS 19.8% (-1.2pp) · Ad spend $14.2K

**Posture:** Hijack first, then aggressive growth. Listing hijack on B0D5678DEF
(FL-002, in progress with Marcus). PPC stays paused on that ASIN until buy-box
is back.

**Keywords**
- Hold spend on hijacked ASIN.
- For non-hijacked ASINs: scale `electrolyte powder packets` (GK-004,
  ACOS 19.8%) — add HSA Broad/Phrase/Exact (currently 0/3 HSA).
- Expand: `electrolytes no sugar`, `keto electrolytes`, `hydration packets
  travel`, `electrolyte sticks`.

**Negative keywords**
- Negative phrase: `liquid IV`, `lmnt`, `pedialyte` (conquest via SP not SB).
- Negative exact: `electrolyte tablets`, `dissolvable tablets` (own SKU is
  powder; new tablets launch is April — not yet).

**Placements**
- SD: launch contextual on top 5 electrolyte competitors' ASINs.
- SP: TOS modifier +40% on GK-004 Exact.
- SBV: launch on `electrolyte powder` cluster — already have SBV exact (only
  brand with SBV Exact, weirdly) but missing Broad/Phrase.

**Videos / SBV**
- Expand existing SBV exact to SBV Phrase + SBV Broad (creative already
  approved).
- New SBV for the tablets pre-launch teaser (Apr launch, start awareness
  build now).

**This week's tickets**
- [ ] Mon: Buy-box recovery (MT-005) — Marcus
- [ ] Tue (once hijack cleared): Resume + scale spend
- [ ] Wed: HSA campaign build (Broad/Phrase/Exact) on GK-004 — Sarah
- [ ] Thu: SBV Phrase + Broad expansion — Sarah
- [ ] Fri: SD competitor ASIN list compiled — Sarah

---

## 5. W for Her — `w-for-her`
Women's Wellness · Healthy · Rev $124.6K (+15.7%) · ACOS 17.6% (-2.8pp) · Ad spend $18.4K

**Posture:** Build top of funnel. Solid SP only. Zero HSA, zero SBV — biggest
upside in the portfolio for a clean SB/SBV expansion.

**Keywords**
- "women supplements wellness" (GK-008, ACOS 17.6%) — needs full HSA + SBV.
- Build new cluster: `women multivitamin`, `women's daily vitamin`,
  `hormonal balance supplement`, `women energy supplement`, `pms support`.
- Branded defense: `w for her`, `w for her multivitamin`, `w for her wellness`
  → SP Exact + SB Exact.

**Negative keywords**
- Negative phrase: `pregnancy`, `prenatal`, `menopause` (separate SKU
  consideration later; not the current line).
- Negative exact: `mens multivitamin`, `kids vitamins`, `gummy vitamins` (if
  current SKU is not gummy).

**Placements**
- Pause main image-compliant traffic until listing image swapped (MT-008).
  Once swapped, **TOS modifier +50%** on GK-008 Exact.
- SD remarketing audience for B0D3456JKL.
- SB Headline above-the-fold on `women wellness`.

**Videos / SBV**
- 15s SBV: leverage @wellnesswithsara Instagram unboxing content (SM-003,
  positive, 89K followers, 12.4K engagement) — repurpose for SBV.
- Brand video for SB.

**This week's tickets**
- [ ] Mon: Image compliance swap (MT-008, TK-008) — Sarah
- [ ] Tue: Brand-defense SP + SB Exact launch — Sarah
- [ ] Wed: HSA campaign buildout (Broad/Phrase/Exact) — Sarah
- [ ] Thu: SBV brief using influencer footage — Sarah
- [ ] Fri: Mother's Day promo prep (CE-009, April) — start asset list

---

## 6. Spice Drops — `spice-drops`
Spices/Seasonings · **Critical** · Rev $42.1K (-8.7%) · ACOS 28.4% (+6.2pp) · Ad spend $8.9K

**Posture:** Throttle hard. 8 days of inventory (FL-001), FBA receiving stuck
72h (SIG-006), branded keyword ACOS 28.4% (GK-011). Do not push spend until
restock PO confirmed.

**Keywords**
- **Pause** all SP Broad and SD campaigns this week.
- Keep SP Exact on top 3 converters only — `spice drops seasoning`,
  `spice drops variety pack`, `spice drops blend`.
- Cap daily budget at $80/day (down from current run rate).

**Negative keywords**
- Aggressive cleanup: negative phrase `bulk`, `wholesale`, `restaurant`,
  `5 lb`, `large container` — anything implying high-quantity orders we can't
  fulfill on 8 days of stock.
- Negative exact: any competitor brand terms (don't pay to send shoppers to
  people who can ship).

**Placements**
- TOS modifier 0%. Rest of search only. Cheapest impressions only.

**Videos / SBV**
- **Hold all video production.** Reallocate Sarah's creative time to Cognitea
  halo response this week.

**This week's tickets**
- [ ] Mon AM: Emergency restock PO (MT-004 working_on_it) — Marcus, **escalate**
- [ ] Mon AM: Throttle PPC (pause Broad, cap budget) — auto-execute via PPC Doer
- [ ] Mon: Chase FBA receiving (SIG-006) — Marcus
- [ ] Wed: Packaging damage review (3 1-star reviews this week) — Sarah
- [ ] Fri: Inventory-confirmed → re-evaluate spend posture

---

## 7. Visionary Pets — `visionary-pets`
Pet Products · Healthy · Rev $89.2K (+6.2%) · ACOS 19.2% (-1.4pp) · Ad spend $12.4K

**Posture:** Steady scale. Competitor keyword campaign just launched (MT-010,
done). Now build SB and SBV layers.

**Keywords**
- "natural dog supplements joint health" (GK-009, ACOS 19.2%) — missing SP
  Phrase, all HSA, all SBV.
- Expand: `glucosamine for dogs`, `senior dog joint`, `large breed joint
  supplement`, `chewable dog supplements`.
- Track competitor (SIG-010 — new "dog supplements" launch monitored): set
  alert on their ASIN BSR; if it climbs, contextual SD on their PDP.

**Negative keywords**
- Negative phrase: `cat`, `puppy` (separate funnel), `human grade` (low LTV).
- Negative exact: competitor brand terms that converted < 1% last 30d.

**Placements**
- SP TOS modifier +30% on GK-009 Exact.
- SD contextual on top 5 joint supplement competitors.
- SB Headline new launch on `dog supplements`.

**Videos / SBV**
- 15s SBV: senior dog mobility before/after, owner testimonial overlay.

**This week's tickets**
- [ ] Tue: SP Phrase campaign on GK-009 — Sarah
- [ ] Wed: HSA full buildout — Sarah
- [ ] Thu: SBV brief (mobility testimonial) — Sarah
- [ ] Fri: Competitor SD audience build (per SIG-010) — Sarah

---

## 8. Cognitea — `cognitea`
Functional Tea · Healthy · Rev $73.8K (+31.2%) · ACOS 16.8% (-4.1pp) · Ad spend $11.2K

**Posture:** ⚡ HALO MODE — best signal of the week. @healthguru TikTok at
240K views and climbing (SIG-001, SM-001). Playbook PB-001 (Halo Response
Protocol, 94% confidence) has triggered. Unlock budgets, capture demand,
defend brand.

**Keywords**
- **Brand defense first** (this is what wins halo events): `cognitea`,
  `cognitea focus tea`, `cognitea nootropic`, `cognitea tea` — SP Exact + SB
  Exact at max bid, TOS modifier +75%.
- "focus tea nootropic" (GK-010, ACOS 16.8%) — add full HSA + SBV.
- Category capture: `focus tea`, `nootropic tea`, `productivity tea`,
  `morning focus drink`, `coffee alternative tea`, `l-theanine tea`.

**Negative keywords**
- Negative exact: `caffeine free tea` (TK-005 already executed — confirm and
  layer in more variants: `decaf tea`, `herbal sleep tea`).
- Negative phrase: `bedtime`, `sleep`, `chamomile`.

**Placements**
- SP TOS modifier +75% on brand terms and GK-010 Exact.
- SD remarketing window expanded to 90 days (capture TikTok bounce traffic).
- SB Video on every brand-defense term.

**Videos / SBV**
- **Top creative priority this week.** Clip @healthguru TikTok (with permission)
  → 15s SBV. Run on `focus tea`, `nootropic`, `morning focus`, and brand terms.
- TikTok Shop: ensure synced product catalog ahead of TikTok Shop launch
  (CE-007, Mar 10).

**This week's tickets**
- [ ] Mon AM: Trigger PB-001 Halo Response Protocol — auto-execute
- [ ] Mon: Brand defense SP + SB Exact at max bids — Sarah
- [ ] Mon: License/clip @healthguru content (MT-007) — Sarah
- [ ] Tue: SBV launch on harvested halo content — Sarah
- [ ] Wed: SD 90-day remarketing audience — Sarah
- [ ] Fri: Halo event performance retro — measure attributed lift

---

## 9. Perfy Soda — `perfy-soda`
Beverages · Healthy · Rev $168.4K (+22.4%) · ACOS 17.1% (-3.2pp) · Ad spend $24.6K

**Posture:** SBV scale week. Only brand with full SP + full HSA (9/9 except
SBV). MT-006 already queues "Generate SBV campaigns for top 10 keywords."
SBV asset AS-004 ready.

**Keywords**
- Generate SBV (Broad/Phrase/Exact) on top 10 keywords: `healthy soda`,
  `zero sugar soda`, `prebiotic soda`, `healthy cola`, `diet soda alternative`,
  `gut healthy drink`, `no sugar soda`, plus 3 from search-term report.
- Reddit positive mention (SM-002 in r/healthydrinks) — boost SD audience on
  Reddit-style intent.

**Negative keywords**
- Negative phrase: `diet coke`, `coke zero`, `pepsi`, `olipop` (already
  conquest via SP — don't pay SB premium).
- Negative phrase: `bubly`, `la croix` (sparkling water, not cola).

**Placements**
- SBV: full Broad/Phrase/Exact rollout this week. **This is the headline
  action for Perfy.**
- SP TOS +30% on Cola SKU.
- SD remarketing 60-day window.

**Videos / SBV**
- AS-004 (15s Cola SBV) ready — deploy.
- New brief for variety pack SBV (Mar 5 influencer campaign Wave 2 tie-in,
  CE-006).

**This week's tickets**
- [ ] Mon: SBV bulk file generation for top 10 keywords (MT-006) — Sarah
- [ ] Tue: Upload SBV bulk file (manual in Seller Central — SBV API limited)
- [ ] Wed: TOS modifier increase on Cola Exact — auto-execute
- [ ] Thu: Variety pack SBV brief — Sarah
- [ ] Fri: Wave 2 influencer prep (CE-006 Mar 5) — Marcus

---

## 10. Hume Supernatural — `hume-supernatural`
Natural Seasonings · Healthy · Rev $81.2K (+11.3%) · ACOS 18.9% (-1.6pp) · Ad spend $11.8K

**Posture:** Brand defense + category build. GK-012 is a branded keyword
already at full SP coverage — needs SB/SBV for brand-term defense.

**Keywords**
- Brand defense: `hume supernatural`, `hume seasoning`, `hume garlic`,
  `hume blend` → SP Exact + SB Exact + SBV Exact.
- Category build: `garlic seasoning blend`, `all purpose seasoning`,
  `clean seasoning`, `no msg seasoning`, `garlic powder organic`.

**Negative keywords**
- Negative phrase: `salt free` (only if SKU contains salt — confirm), `bulk`,
  `commercial`.
- Negative exact: `lawry's`, `tony chachere's`, `slap ya mama` (conquest via
  SP, not SB).

**Placements**
- SP TOS +25% on brand terms.
- SD: contextual on competitor seasoning ASINs.
- SB Headline on category terms.

**Videos / SBV**
- 15s SBV: cooking shot + macro on the garlic blend hitting the pan, hero ASIN.

**This week's tickets**
- [ ] Tue: Brand-defense SB Exact launch — Sarah
- [ ] Wed: HSA category buildout — Sarah
- [ ] Thu: SBV brief — Sarah
- [ ] Fri: Audit search terms, harvest top 5 to Exact — Sarah

---

## 11. Forward Farms — `forward-farms`
Sustainable Foods · Warning · Rev $54.2K (+2.1%) · ACOS 23.4% (+1.8pp) · Ad spend $8.2K

**Posture:** Conservative. No gap data in current sheet. Restock window
closing (FL-006, 14 days remaining vs 21-day lead time). Reduce spend in
parallel with Spice Drops style.

**Keywords**
- Hold all expansion. Run audit only.
- Pull search-term report for past 30 days; identify top 10 converters and 10
  highest-spend zero-conv terms.

**Negative keywords**
- Negative phrase: `bulk`, `wholesale`, `case`, `restaurant` (mirror Spice
  Drops logic — inventory constraint).
- Negative phrase: `organic` (only if SKU isn't certified — confirm with brand).

**Placements**
- TOS modifier 0%. Rest of search only.
- Cap daily budget to 70% of recent average.

**Videos / SBV**
- Hold.

**This week's tickets**
- [ ] Mon: Restock PO decision (MT-009 waiting) — Marcus
- [ ] Mon: Throttle spend until PO confirmed — auto-execute
- [ ] Tue: Pull and review 30-day STR — Sarah
- [ ] Fri: Re-evaluate posture once PO is in flight

---

## 12. Inerth Naturals — `inerth-naturals`
Natural Products · Healthy · Rev $67.3K (+8.4%) · ACOS 20.3% (-0.8pp) · Ad spend $9.8K

**Posture:** Audit week. No gap data in current matrix — needs a fresh search-
term report uploaded to Gap Analyzer.

**Keywords**
- Action item: upload bulk + STR to `/gaps` to populate the 9-combination
  matrix.
- Until then: hold expansion; harvest 14-day converters from existing SP
  campaigns to Exact.

**Negative keywords**
- Pull negative-candidates report: any search term > 15 clicks 0 orders → add
  as negative exact.

**Placements**
- TOS modifier hold.

**Videos / SBV**
- Hold pending Gap Analyzer output.

**This week's tickets**
- [ ] Tue: Upload bulk + STR to Gap Analyzer — Sarah
- [ ] Wed: Review gap matrix; build deployment queue — Sarah
- [ ] Fri: Plan finalized for Week of Jun 29 based on findings

---

## Cross-cutting actions (apply portfolio-wide)

**Negative keywords (this week's universal sweep)**
- Pull last-14-day search-term reports for all 12 brands.
- Auto-negative rule: ≥ 15 clicks, 0 orders, ≥ $5 spent → negative exact at
  campaign level. Route through PPC Doer; auto-execute tier.

**Placements**
- Audit TOS modifiers across all brands; the Exact campaigns with conv rate
  > 5% should be at +30–75%. Several aren't.
- Build SD remarketing audiences (30/60/90 day) for all hero ASINs that don't
  have them yet. Audience cost is free; only pay on impression.

**Videos**
- Video Creative queue this week: **12 SBV briefs**, one per brand, 15s each,
  hero ASIN × hero keyword. Bulk-file deploy (SBV is manual upload — SBV API
  is limited).
- Priority order: Cognitea (halo), Perfy (queue-ready), Frost Buddy
  (durability counter-narrative), Legendary (Cinnamon Roll), W for Her,
  Hydrofy, Hume, Visionary Pets. Hold: Spice Drops, GRINDS, Forward Farms,
  Inerth.

**Keywords (Gap Analyzer cadence)**
- Mon AM: re-run Gap Analyzer on all 12 brands.
- Top deployment-queue candidates (from current matrix):
  - Frost Buddy GK-006: add SP Phrase + HSA Broad/Phrase/Exact
  - Legendary GK-002: add HSA Phrase + SBV Broad/Phrase/Exact
  - GRINDS GK-003: add SP Phrase only (Defer SB/SBV until ACOS normalizes)
  - W for Her GK-008: add HSA + SBV full (clean slate)
  - Cognitea GK-010: add HSA + SBV full (halo response)
  - Perfy GK-005: add SBV full (queue-ready)

---

## Daily cadence

| Day | Focus |
|-----|-------|
| Mon | Halo + crisis (Cognitea unlock, Spice Drops throttle, GRINDS negatives, Hydrofy hijack), pending ticket approvals (TK-003, TK-004, TK-007) |
| Tue | Brand-defense SB/SBV launches across 4–5 brands; SBV briefs to Creative |
| Wed | HSA buildouts (W for Her, Hydrofy, Visionary, Hume) |
| Thu | TOS modifier sweep; SD remarketing audience builds |
| Fri | Search-term-report negative sweep; halo retro; plan next week |

## Success criteria for the week

- Portfolio ACOS: hold ≤ 18.5% (currently 18.2%)
- GRINDS "coffee pouches" ACOS: down from 34% → ≤ 26%
- Spice Drops daily spend: ≤ $80/day until restock confirmed
- Cognitea: capture attributed lift from halo (target +40% revenue WoW)
- SBV coverage: 0 → 8 brands with at least 1 live SBV campaign
- Negative keyword adds across portfolio: ≥ 150
