# SEO audit (Phase 1 — local, 2026-12-23)

## Stack (≤10 lines)

- **Framework:** Static HTML site (no SSR framework); partials loaded via `js/load-partials.js`.
- **Content:** Hand-built hub `.html` files; 25 blog posts under `blog/{slug}/index.html`; optional sync from CMS via `scripts/content-sync.js` + `assets/data/blogs.json`.
- **Templates:** `scripts/templates/article.template.html`, partials in `partials/`.
- **Routing:** Cloudflare Pages; canonical extensionless hubs; blog uses trailing-slash URLs + `_redirects` 301.
- **Deploy:** `wrangler pages deploy` (`package.json`).
- **robots.txt:** Root file; disallows `/cdn-cgi/`, `/author/`, `/*.html$`.
- **Sitemap:** Static `sitemap.xml` (regenerated partially by `scripts/lib/generate-sitemap.js`).
- **Build:** No compile step; validation via `npm run build` (added in Phase 1).

## Page inventory (37 URLs)

| URL | type | title (len) | meta desc (len) | H1 | words | canonical | robots | schema | in | out | byline | updated | imgs (empty/miss) | WinPlus× | keywords |
|-----|------|-------------|-----------------|-----|-------|-----------|--------|--------|----|----|--------|---------|-------------------|----------|----------|
| / | hub | WinPlus Casino Asia — 2,800+ Slots &amp; L (63) | Play 2,800+ slots, 320+ live tables and … (137) | WinPlus Casino — slots, live tables | 2260 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 18 | y | y | 14/0/0 | 191 | y |
| /products | hub | WinPlus Games: 2,800+ Slots &amp; Live Cas (56) | Browse the full WinPlus game library: 2,… (144) | WinPlus Casino games — slots, live  | 2168 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 18 | y | y | 4/0/0 | 137 | y |
| /promotions | hub | WinPlus Bonuses: Welcome Pack, Reloads &am (60) | Claim the WinPlus welcome pack, weekend … (145) | WinPlus Casino bonuses &amp; offers | 1985 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 19 | y | y | 5/0/0 | 138 | y |
| /about-us | hub | About WinPlus Asia — Licensing, Team &amp; (55) | Meet the WinPlus Asia team behind winplu… (148) | About WinPlus — Asia's fast-growing | 2018 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 17 | y | y | 1/0/0 | 138 | y |
| /editorial-policy | hub | WinPlus Editorial Standards — How We Verif (54) | See how the WinPlus Asia team verifies g… (147) | Editorial standards &amp; accuracy | 2135 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 16 | y | y | 1/1/0 | 106 | y |
| /privacy-policy | hub | WinPlus Asia Privacy Policy — Data &amp; C (58) | How WinPlus Asia collects, uses and prot… (140) | Privacy policy | 1604 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 17 | y | y | 1/1/0 | 79 | n |
| /contact | hub | Contact WinPlus Asia — Support, Press &amp (56) | Reach the WinPlus Asia team for correcti… (143) | Contact us | 1845 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 16 | y | y | 1/1/0 | 112 | y |
| /help-center | hub | WinPlus Help Center — Login, KYC &amp; Wit (54) | Get instant answers on WinPlus login, KY… (150) | WinPlus help center &amp; FAQs | 1528 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 16 | y | y | 1/0/0 | 184 | y |
| /terms-conditions | hub | WinPlus Asia Website Terms — Rules for Usi (53) | Terms for using winplusasia.com: content… (148) | Terms &amp; conditions | 1633 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 17 | y | y | 1/1/0 | 76 | n |
| /responsible-gaming | hub | WinPlus Responsible Gambling: Limits &amp; (59) | See every WinPlus safer-play tool: depos… (153) | WinPlus responsible gambling | 1944 | y | index, follow, max-i | Organization, ImageObject, Con | 36 | 16 | y | y | 1/0/0 | 100 | y |
| /404 | utility | Page Not Found / WinPlus Asia (29) | This page is not on WinPlus Asia. Browse… (117) | Page not found | 113 | n | noindex, follow |  | 0 | 11 | y | n | 0/0/0 | 17 | n |
| /blog/ | hub | WinPlus Asia Blog / Guides &amp; Articles (41) | 25 WinPlus Asia guides: login fixes, wit… (148) | Guides &amp; articles | 1925 | y | index, follow, max-i | Organization, ImageObject, Web | 36 | 36 | y | n | 50/49/0 | 252 | n |
| /blog/an-introduction-to-the-gaming-experience-offered-by-winplusasia/ | article | WinPlus Casino Intro: Slots, Live Tables & (59) | New to WinPlus? This guide covers the 2,… (148) | An Introduction to the Gaming Exper | 1554 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 16 | y | n | 1/0/0 | 88 | y |
| /blog/common-winplusasia-login-problems-and-why-they-happen/ | article | WinPlus Login Problems? 6 Fixes That Actua (50) | Can't log in to WinPlus? Step-by-step fi… (141) | Common WinPlusAsia Login Problems a | 1438 | y | index, follow, max-i | Article, ImageObject, Person,  | 11 | 16 | y | n | 1/0/0 | 81 | y |
| /blog/comparing-live-baccarat-and-roulette-gameplay-on-winplusasia/ | article | WinPlus Live Baccarat vs Roulette: Which G (58) | We compared WinPlus live baccarat (RTP 9… (149) | Comparing Live Baccarat and Roulett | 1786 | y | index, follow, max-i | Article, ImageObject, Person,  | 2 | 15 | y | n | 1/0/0 | 68 | y |
| /blog/exploring-winplusasias-football-and-esports-betting-markets/ | article | WinPlus Sports Betting: Football & Esports (60) | WinPlus covers 40+ sports with live foot… (147) | Exploring WinPlusAsia's Football an | 2198 | y | index, follow, max-i | Article, ImageObject, Person,  | 2 | 15 | y | n | 1/0/0 | 95 | y |
| /blog/how-bonus-campaigns-are-structured-on-winplusasia-casino/ | article | How WinPlus Bonus Campaigns Work: Welcome, (55) | WinPlus bonuses explained: 150% welcome … (151) | How Bonus Campaigns Are Structured  | 1802 | y | index, follow, max-i | Article, ImageObject, Person,  | 11 | 16 | y | n | 1/0/0 | 78 | y |
| /blog/how-online-transactions-are-managed-on-winplusasia-casino/ | article | WinPlus Payments: All Deposit & Withdrawal (60) | How WinPlus handles deposits (instant) a… (149) | How Online Transactions Are Managed | 1493 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 16 | y | n | 1/0/0 | 78 | y |
| /blog/how-slot-game-features-improve-player-engagement-on-winplusasia/ | article | WinPlus Slot Mechanics: Megaways, Free Spi (57) | From Megaways to bonus-buy slots, this g… (143) | How Slot Game Features Improve Play | 1712 | y | index, follow, max-i | Article, ImageObject, Person,  | 2 | 15 | y | n | 1/0/0 | 84 | y |
| /blog/how-sports-betting-complements-casino-entertainment-on-winplusasia/ | article | WinPlus Sports + Casino: Why One Wallet Wo (54) | WinPlus combines 40+ sports markets with… (140) | How Sports Betting Complements Casi | 1566 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 15 | y | n | 1/0/0 | 88 | y |
| /blog/how-winplusasia-combines-entertainment-and-convenience-for-players/ | article | WinPlus All-in-One: Slots, Live Casino & S (61) | WinPlus merges 2,800+ slots, 320+ live t… (145) | How WinPlusAsia Combines Entertainm | 1547 | y | index, follow, max-i | Article, ImageObject, Person,  | 3 | 15 | y | n | 1/0/0 | 84 | y |
| /blog/how-winplusasia-supports-secure-online-gaming-transactions/ | article | Is WinPlus Safe? CGA Licence, SSL Encrypti (59) | WinPlus holds CGA licence OGL/2024/1262/… (146) | How WinPlusAsia Supports Secure Onl | 1794 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 16 | y | n | 1/0/0 | 93 | y |
| /blog/important-things-new-players-should-know-before-joining-winplusasia/ | article | WinPlus New Player Guide: Bonus, KYC & Fir (62) | Everything a new WinPlus player needs be… (140) | Important Things New Players Should | 1760 | y | index, follow, max-i | Article, ImageObject, Person,  | 2 | 17 | y | n | 1/0/0 | 89 | y |
| /blog/key-features-that-differentiate-winplusasia-from-other-platforms/ | article | WinPlus Review: What Sets It Apart From Ot (58) | WinPlus tested against comparable Asia o… (146) | Key Features That Differentiate Win | 1815 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 15 | y | n | 1/0/0 | 87 | y |
| /blog/managing-casino-sessions-more-effectively-on-winplusasia/ | article | How to Manage Your WinPlus Sessions Withou (58) | Practical WinPlus session management: ho… (139) | Managing Casino Sessions More Effec | 1690 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 16 | y | n | 1/0/0 | 76 | y |
| /blog/player-trends-and-community-discussions-around-winplusasia/ | article | What WinPlus Players Are Playing in 2026 — (61) | Based on WinPlus platform data (2025): s… (149) | Player Trends and Community Discuss | 1869 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 15 | y | n | 1/0/0 | 78 | y |
| /blog/popular-online-slot-categories-available-on-winplusasia/ | article | WinPlus Slot Categories: Megaways, Jackpot (59) | WinPlus's 2,100+ slots span Megaways, ja… (146) | Popular Online Slot Categories Avai | 1725 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 16 | y | n | 1/0/0 | 90 | y |
| /blog/smart-gameplay-techniques-for-winplusasia-casino-users/ | article | Smart WinPlus Casino Habits That Actually  (61) | Practical WinPlus habits: which slots to… (144) | Smart Gameplay Techniques for WinPl | 1910 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 15 | y | n | 1/0/0 | 83 | y |
| /blog/the-mobile-gaming-experience-on-winplusasia-reviewed/ | article | WinPlus Mobile Review: Speed, App & Game L (55) | WinPlus tested on Android and iOS: load … (136) | The Mobile Gaming Experience on Win | 1639 | y | index, follow, max-i | Article, ImageObject, Person,  | 11 | 16 | y | n | 1/0/0 | 83 | y |
| /blog/the-real-time-casino-experience-available-on-winplusasia/ | article | WinPlus Live Casino: 320+ Tables, Baccarat (60) | WinPlus hosts 320+ live dealer tables — … (157) | The Real Time Casino Experience Ava | 1813 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 15 | y | n | 1/0/0 | 83 | y |
| /blog/trending-jackpot-games-players-explore-on-winplusasia/ | article | WinPlus Jackpot Games: 180+ Slots with Dai (55) | WinPlus hosts 180+ jackpot slots includi… (149) | Trending Jackpot Games Players Expl | 1914 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 15 | y | n | 1/0/0 | 76 | y |
| /blog/understanding-fair-play-systems-used-on-winplusasia/ | article | How WinPlus Ensures Fair Play: RNG, RTP &  (55) | WinPlus games use certified RNGs audited… (151) | Understanding Fair Play Systems Use | 1747 | y | index, follow, max-i | Article, ImageObject, Person,  | 11 | 15 | y | n | 1/0/0 | 95 | y |
| /blog/understanding-reward-features-available-for-winplusasia-members/ | article | WinPlus VIP & Rewards Explained: Points, T (57) | How WinPlus VIP tiers work — Bronze to D… (144) | Understanding Reward Features Avail | 1778 | y | index, follow, max-i | Article, ImageObject, Person,  | 2 | 16 | y | n | 1/0/0 | 81 | y |
| /blog/what-new-members-should-explore-first-on-winplusasia/ | article | New WinPlus Player Guide: First Steps Afte (56) | Just registered at WinPlus? Start here: … (142) | What New Members Should Explore Fir | 2051 | y | index, follow, max-i | Article, ImageObject, Person,  | 3 | 16 | y | n | 1/0/0 | 84 | y |
| /blog/why-smartphone-players-prefer-accessing-winplusasia-games/ | article | WinPlus on Mobile: Full Lobby Access & Fas (57) | WinPlus's mobile platform delivers the f… (150) | Why Smartphone Players Prefer Acces | 1560 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 15 | y | n | 1/0/0 | 81 | y |
| /blog/why-winplusasia-is-attracting-more-online-gaming-players-in-asia/ | article | Why WinPlus Is Growing Fast in Asia — What (61) | WinPlus is one of Asia's fastest-growing… (150) | Why WinPlusAsia Is Attracting More  | 1618 | y | index, follow, max-i | Article, ImageObject, Person,  | 1 | 15 | y | n | 1/0/0 | 88 | y |
| /blog/withdrawal-processing-and-verification-explained-for-winplusasia/ | article | WinPlus Withdrawals: Processing Times, KYC (60) | WinPlus withdrawal guide: which methods … (152) | Withdrawal Processing and Verificat | 1623 | y | index, follow, max-i | Article, ImageObject, Person,  | 13 | 15 | y | n | 1/0/0 | 78 | y |

## Flags summary

### Duplicate titles

### Thin content (hub <800w, article <600w)

### Official / operator-voice wording (sample grep)
- / official=FLAG operator=
- /products official=FLAG operator=
- /promotions official=FLAG operator=
- /about-us official=FLAG operator=FLAG
- /editorial-policy official=FLAG operator=
- /privacy-policy official=FLAG operator=
- /contact official=FLAG operator=
- /help-center official=FLAG operator=
- /terms-conditions official=FLAG operator=
- /responsible-gaming official=FLAG operator=

### Affiliate links missing rel=sponsored (reffpa/tracking)

### robots.txt
```
User-agent: *
Allow: /
Disallow: /cdn-cgi/
Disallow: /author/
Disallow: /*.html$

Sitemap: https://winplusasia.com/sitemap.xml

```
- `/author/` disallow: **blocks author E-E-A-T pages** if they exist (none in repo today).
- `/*.html$`: blocks explicit `.html` URLs; hubs served extensionless — OK if no inbound .html links.

### Sitemap
- URLs: 36
- Unique lastmod values: 1 (2026-12-20)
- changefreq/priority still present: true
- Blog trailing slash: true vs hubs without slash

### hreflang / locale
- Articles use `hreflang="en"` + `x-default`; `og:locale` commonly `en_US` while content targets SEA — mismatch risk.

### Typos / QA (manual grep)
- Search `sportsin` in index.html and fix in Phase 4.
- Author split: Fazal Abbas (meta/articles) vs Adrian Yong (products editorial footer, editorial-policy).

### Cannibalisation clusters (25 posts)
| Cluster | Slugs |
|---------|-------|
| Login / account | common-winplusasia-login-problems, important-things-new-players |
| Payments / KYC / withdrawal | withdrawal-processing, how-online-transactions, how-winplusasia-supports-secure |
| Bonuses / rewards | how-bonus-campaigns, understanding-reward-features |
| Mobile | why-smartphone-players, the-mobile-gaming-experience |
| Sports | exploring-football-esports, how-sports-betting-complements |
| Live casino | comparing-live-baccarat-roulette, the-real-time-casino |
| Slots / features | how-slot-game-features, popular-online-slot-categories, trending-jackpot |
| Fair play / trust | understanding-fair-play, key-features-differentiate |

### Low inbound internal links (<2)
- /blog/an-introduction-to-the-gaming-experience-offered-by-winplusasia/ (inbound=1)
- /blog/how-online-transactions-are-managed-on-winplusasia-casino/ (inbound=1)
- /blog/how-sports-betting-complements-casino-entertainment-on-winplusasia/ (inbound=1)
- /blog/how-winplusasia-supports-secure-online-gaming-transactions/ (inbound=1)
- /blog/key-features-that-differentiate-winplusasia-from-other-platforms/ (inbound=1)
- /blog/managing-casino-sessions-more-effectively-on-winplusasia/ (inbound=1)
- /blog/player-trends-and-community-discussions-around-winplusasia/ (inbound=1)
- /blog/popular-online-slot-categories-available-on-winplusasia/ (inbound=1)
- /blog/smart-gameplay-techniques-for-winplusasia-casino-users/ (inbound=1)
- /blog/the-real-time-casino-experience-available-on-winplusasia/ (inbound=1)
- /blog/trending-jackpot-games-players-explore-on-winplusasia/ (inbound=1)
- /blog/why-smartphone-players-prefer-accessing-winplusasia-games/ (inbound=1)
- /blog/why-winplusasia-is-attracting-more-online-gaming-players-in-asia/ (inbound=1)
