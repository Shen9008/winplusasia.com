# Owner input checklist — winplusasia.com SEO programme

| Group | Items | High | Medium | Low |
|-------|------:|-----:|-------:|----:|
| 1. Site status | 1 | 1 | 0 | 0 |
| 2. Authors and team | 3 | 2 | 1 | 0 |
| 3. Company and contact | 2 | 1 | 1 | 0 |
| 4. Licence and safety | 3 | 2 | 1 | 0 |
| 5. Product facts | 2 | 1 | 1 | 0 |
| 6. Bonus terms | 1 | 1 | 0 | 0 |
| 7. Affiliate | 1 | 1 | 0 | 0 |
| 8. Content decisions | 2 | 0 | 2 | 0 |
| 9. Markets and legal | 1 | 1 | 0 | 0 |
| 10. Images | 1 | 0 | 1 | 0 |
| **Total** | **17** | **10** | **7** | **0** |

**Top 5 unblockers:** OI-001, OI-004, OI-007, OI-010, OI-002

---

## 1. Site status

### OI-001 — Operator vs independent guide
- **What:** Confirm whether winplusasia.com is the **operator’s own site** or an **independent affiliate/editorial guide**.
- **Why:** Drives all “official portal” copy, Organization schema tone, and CTA wording (Phase 2 trust).
- **Where:** `config/site-trust.json`, `about-us.html`, `help-center.html`, `partials/header.html`, `SEO_TODO.md`
- **Format:** One sentence: “Independent affiliate” OR “Operator-owned” + relationship to WinPlus brand.
- **Priority:** High  
- **Owner answer:** ______

---

## 2. Authors and team

### OI-011 — Author profile (Fazal Abbas)
- **What:** Legal name, job title, 2–3 sentence bio, credentials, optional photo URL and `sameAs` links.
- **Why:** E-E-A-T author pages, Article/Person schema, bylines on 25 posts.
- **Where:** `author/fazal-abbas/index.html` (lines 7, 13, 25), `config/site-trust.json`
- **Format:** `name | title | bio | photo URL | LinkedIn optional`
- **Priority:** High  
- **Owner answer:** ______

### OI-012 — Named editor (separate from author)
- **What:** Confirm editor display name and role (repo previously used Adrian Yong on some pages; now consolidated to Fazal until confirmed).
- **Why:** YMYL consistency across metadata, “Reviewed by”, and schema.
- **Where:** `products.html`, `editorial-policy.html`, `index.html` Person `#editor-*`
- **Format:** `editor full name | title | same bio rules as author`
- **Priority:** High  
- **Owner answer:** ______

### OI-016 — Editorial corrections workflow
- **What:** Who receives factual corrections (email/ticket) and target response SLA.
- **Why:** Trust pages (`contact.html`, `editorial-policy.html`).
- **Where:** `contact.html`, `partials/longform-contact.html`
- **Format:** Email + short process (1 paragraph)
- **Priority:** Medium  
- **Owner answer:** ______

---

## 3. Company and contact

### OI-015 — Support channels and hours (for Quick facts)
- **What:** Public support hours and channels **for this guide site** (not operator CS unless you are the operator).
- **Why:** Homepage Quick facts table (`index.html` ~776–779).
- **Where:** `index.html`, `config/site-facts.json`
- **Format:** e.g. `Mon–Fri 09:00–18:00 MYT · corrections@domain`
- **Priority:** Medium  
- **Owner answer:** ______

### OI-017 — Legal/trading name of site publisher
- **What:** Entity name behind winplusasia.com for privacy/terms.
- **Why:** Compliance copy in `terms-conditions.html`, `privacy-policy.html`.
- **Where:** `terms-conditions.html`, `privacy-policy.html`, Organization schema
- **Format:** Registered name + jurisdiction
- **Priority:** High  
- **Owner answer:** ______

---

## 4. Licence and safety

### OI-004 — Licence holder + register verification
- **What:** Confirm licence **OGL/2024/1262/0493** still applies, legal holder name on CGA register, screenshot or register URL with entity match.
- **Why:** Repeated licence claims on home, editorial policy, insight packs; Quick facts.
- **Where:** `index.html`, `editorial-policy.html`, `config/site-facts.json`, `config/site-trust.json`
- **Format:** Holder name + register deep link + date you verified
- **Priority:** High  
- **Owner answer:** ______

### OI-006 — Testing-lab certificates
- **What:** Public certificate URLs for RNG/fairness claims (eCOGRA/GLI/iTech/BMM) **for WinPlus**, not generic lab homepages.
- **Why:** Remove unsupported “certified fairness” claims or add proof.
- **Where:** `index.html` (trust sections), `editorial-policy.html`
- **Format:** List of `lab name | certificate URL | game scope`
- **Priority:** Medium  
- **Owner answer:** ______

### OI-018 — “How to verify licence” steps
- **What:** Owner-approved 3–5 step checklist for readers (screenshots optional).
- **Why:** Dedicated licence section; reduces duplicate homepage licence blocks.
- **Where:** Planned pillar “Is WinPlus legit?” / `about-us.html`
- **Format:** Numbered steps
- **Priority:** Medium  
- **Owner answer:** ______

---

## 5. Product facts

### OI-003 — Catalogue stats
- **What:** Confirm or correct total games, slots, live tables, studios, sports verticals.
- **Why:** `config/site-facts.json`; inconsistent 2,800+ / 320+ copy site-wide.
- **Where:** `config/site-facts.json`, homepage stats, `products.html`
- **Format:** Integers + “as of YYYY-MM-DD”
- **Priority:** High  
- **Owner answer:** ______

### OI-005 — Withdrawals timing + OI-004 payments
- **What:** Typical withdrawal times, limits, fees; payment methods **by country**; crypto on/off per market.
- **Why:** Conflicting copy (24h marketing vs KYC delays); FAQ in `help-center.html`.
- **Where:** `help-center.html`, `config/site-facts.json`, deposit/withdrawal guides
- **Format:** Table: country | methods | min dep | min wd | typical wd time | crypto y/n
- **Priority:** High  
- **Owner answer:** ______

### OI-013 — Session-mix chart data
- **What:** Source, date range, methodology for any session-share / product-mix infographic.
- **Why:** Homepage chart footnote is TODO after Phase 3 removed unsourced 2025 data.
- **Where:** `index.html` (~468)
- **Format:** Dataset description or “remove chart”
- **Priority:** Medium  
- **Owner answer:** ______

---

## 6. Bonus terms

### OI-007 — Full bonus terms
- **What:** Current welcome/reload/VIP terms: match %, cap, FS count, wagering, weighting, min deposit, expiry, max bet, excluded games/countries.
- **Why:** `/bonus-terms` stub; every promotion mention should link here.
- **Where:** `bonus-terms.html`, `promotions.html`, `config/site-facts.json`
- **Format:** Paste operator terms + **last-checked date**
- **Priority:** High  
- **Owner answer:** ______

---

## 7. Affiliate

### OI-008 — Programme disclosure approval
- **What:** Approve disclosure text in `partials/affiliate-disclosure.html`; list all tracking domains (e.g. reffpa.com) and programme name.
- **Why:** Compliance on every page with outbound play links.
- **Where:** `partials/affiliate-disclosure.html`, all `rel="sponsored"` links
- **Format:** Approved paragraph + domain list
- **Priority:** High  
- **Owner answer:** ______

---

## 8. Content decisions

### OI-009 — GSC traffic before slug changes
- **What:** Export impressions/clicks for the 25 blog URLs (especially login, withdrawal, bonus clusters).
- **Why:** Informs merge vs keep; avoids killing URLs with demand.
- **Where:** `SEO_AUDIT.md` cannibalisation table; Phase 6 merges
- **Format:** CSV or screenshot with URL + clicks 90d
- **Priority:** Medium  
- **Owner answer:** ______

### OI-010 — Approve cluster 301 map
- **What:** Sign off on 9 redirects in `config/content-clusters.json` / `_redirects` (retired URL → pillar).
- **Why:** Phase 6 consolidation; content files retained, traffic sent to pillars.
- **Where:** `_redirects` (bottom block), `config/content-clusters.json`
- **Format:** “Approved” or edited mapping
- **Priority:** High  
- **Owner answer:** ______

---

## 9. Markets and legal

### OI-002 — Target market legal review
- **What:** Written confirmation that content for VN, TH, PH, MY, ID, SG was reviewed for local gambling advertising law.
- **Why:** Hard rule #7; geo messaging and indexability.
- **Where:** `SEO_TODO.md`, `responsible-gaming.html`, market-specific posts
- **Format:** Markets allowed | markets excluded | reviewer name/date
- **Priority:** High  
- **Owner answer:** ______

---

## 10. Images

### OI-019 — Original screenshots
- **What:** Provide cashier, KYC, lobby screenshots (no fake UI); list pages that need them.
- **Why:** Generic studio cards / missing alt context on `products.html`, guides.
- **Where:** `products.html`, `promotions.html`, pillar guides
- **Format:** WebP, recommended 1200×675, descriptive filename
- **Priority:** Medium  
- **Owner answer:** ______

---

## 11. Locale / hreflang

### OI-014 — og:locale and hreflang
- **What:** Choose `og:locale` (currently `en_US` in audit) vs Southeast Asia English; list real hreflang variants if any.
- **Why:** Phase 7; no fabricated `hreflang`.
- **Where:** `config/site-facts.json`, page `<meta property="og:locale">`
- **Format:** e.g. `en_MY` only, or no hreflang
- **Priority:** Medium  
- **Owner answer:** ______

---

*Cross-check: every `[TODO: …]` in HTML/JSON should map to an OI-* above. Run `npm run build` after filling answers and update `config/site-facts.json` + `config/site-trust.json` first.*