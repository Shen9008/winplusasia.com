# Post-deploy SEO checklist (winplusasia.com)

## Search Console
- [ ] Submit `https://winplusasia.com/sitemap.xml`
- [ ] URL Inspection: `/`, `/blog/`, `/products`, `/promotions`, `/author/fazal-abbas/`
- [ ] Validate fix for “Crawled – not indexed” after cluster 301s (OI-010 approved)
- [ ] Monitor Coverage weekly for 4 weeks

## Rich results
- [ ] Rich Results Test on home FAQ (visible questions only)
- [ ] Rich Results Test on one Article URL
- [ ] Confirm no Review / AggregateRating schema in output

## Performance (mobile)
- [ ] PageSpeed Insights mobile — LCP hero image, font display, GTM impact
- [ ] Confirm affiliate redirects (reffpa) not blocking main thread

## Crawl
- [ ] `site:winplusasia.com` spot check count vs sitemap (38 URLs)
- [ ] Crawl internal links to `/bonus-terms`, `/author/fazal-abbas/`
- [ ] Verify cluster 301s with curl -I (9 paths in `config/content-clusters.json`)

## Brand / trust
- [ ] Monthly search for “WinPlus official” impersonation domains
- [ ] Re-verify licence on CGA register when owner updates OI-004

## Monthly
- [ ] Refresh `config/site-facts.json` after owner answers in `OWNER_INPUT_NEEDED.md`
- [ ] Run `npm run build` before deploy