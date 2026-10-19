# Captured route disposition

The crawl recorded 33 public URLs. The Next.js App Router renders 27 canonical pages. Five legacy spellings redirect to canonical pages. The former author archive returns HTTP 410 with `noindex` metadata. No captured route remains an unserved archive route.

| Captured route | Purpose | Disposition |
|---|---|---|
| `/` | Public company home and product overview | Redesigned public home page; indexable, canonical, included in sitemap |
| `/products/` | Product family catalog | Redesigned searchable product catalog; indexable and included in sitemap |
| `/products/low-voltage-panel/` | Low-voltage panel family | Redesigned product detail page; indexable and included in sitemap |
| `/products/variable-frequency-drive-panels/` | Variable frequency drive panels | Redesigned product detail page; indexable and included in sitemap |
| `/products/string-monitoring-box-manufacturer-in-india/` | Solar string monitoring equipment | Redesigned product detail page; indexable and included in sitemap |
| `/products/string-combiner-box/` | Solar string combiner equipment | Redesigned product detail page; indexable and included in sitemap |
| `/products/power-control-centre/` | Power Control Centre panels | Redesigned product detail page; indexable and included in sitemap |
| `/products/mcc-panels-manufacturer/` | Motor Control Centre panels | Redesigned product detail page; indexable and included in sitemap |
| `/products/disconnect-box/` | Electrical disconnect boxes | Redesigned product detail page; indexable and included in sitemap |
| `/products/dc-distribution-board/` | DC distribution boards | Redesigned product detail page; indexable and included in sitemap |
| `/products/ac-distribution-board/` | AC distribution boards | Redesigned product detail page; indexable and included in sitemap |
| `/products/automatic-power-factor-correction/` | Automatic power factor correction panels | Redesigned product detail page; indexable and included in sitemap |
| `/products/automatic-mains-failure-panel/` | Automatic mains failure panels | Redesigned product detail page; indexable and included in sitemap |
| `/about-vanguard-power-systems/` | Company background | Redesigned and anonymized company page with a Vanguard-branded canonical slug |
| `/electrical-panels-blog/` | Article archive | Redesigned insights archive; indexable and included in sitemap |
| `/electrical-panel/understanding-mcc-panels-types-functions-applications-benefits/` | MCC panel guide | Redesigned article; indexable and included in sitemap |
| `/electrical-panel/how-to-choose-the-right-lt-panels-for-your-industrial-facility/` | Low-tension panel selection guide | Redesigned article; indexable and included in sitemap |
| `/electrical-panel/choosing-the-right-electrical-panels-for-solar-projects-what-every-epc-and-developer-should-know/` | Solar project panel selection guide | Redesigned article; indexable and included in sitemap |
| `/electrical-panel/7-common-mistakes-epcs-make-while-specifying-electrical-panels-for-solar-projects/` | Solar specification checklist | Redesigned article; indexable and included in sitemap |
| `/electrical-panel/electrical-panel-manufacturer-in-india/` | Panel manufacturer selection guide | Redesigned article; indexable and included in sitemap |
| `/contact-us-electrical-panel-manufacturer-in-india/` | Contact route and enquiry preparation guidance | Redesigned page omits direct contact details, street addresses, and interactive forms; indexable and included in sitemap |
| `/manufacturing-and-capabilities/` | Manufacturing, engineering, and testing capabilities | Redesigned capability page based on captured claims; indexable and included in sitemap |
| `/careers/` | Careers information | Redesigned careers page; omits direct application contact details and lists no unverified job openings; indexable and included in sitemap |
| `/faqs/` | Product and project FAQs | Redesigned FAQ page with accessible disclosure controls; indexable and included in sitemap |
| `/category/electrical-panel/` | Electrical panel article category | Redesigned archive of all five captured articles; indexable and included in sitemap |
| `/category/manufacturer/` | Manufacturer article category | Redesigned archive of the captured manufacturer-selection article; indexable and included in sitemap |
| `/category/tips/` | Tips article category | Redesigned archive of the captured tips article; indexable and included in sitemap |
| `/low-voltage-panel` | Legacy low-voltage product URL | Permanent redirect to `/products/low-voltage-panel/` |
| `/low-voltage-panel/` | Legacy low-voltage product URL | Permanent redirect to `/products/low-voltage-panel/` |
| `/products/motor-control-centre/` | Legacy MCC product spelling | Permanent redirect to `/products/mcc-panels-manufacturer/` |
| `/products/string-combiner-box` | Missing-slash combiner URL | Permanent redirect to `/products/string-combiner-box/` |
| `/products/string-monitoring-box/` | Short legacy monitoring-box URL | Permanent redirect to `/products/string-monitoring-box-manufacturer-in-india/` |
| `/author/admin/` | WordPress author archive with no independent company purpose | Retired; HTTP 410, `noindex`, links to current insights |

## Indexing boundaries

- Public company, catalog, article, and category routes have canonical URLs, page titles, descriptions, Open Graph metadata, and sitemap entries.
- The path `/workspace/` is a separate Next.js route group with `noindex` metadata and an `X-Robots-Tag` response header. The sitemap omits this route. The route remains accessible without authentication because this repository has no authentication service. The `noindex` metadata prevents search indexing, but it does not restrict HTTP access.
- Query searches on `/products/?q=...` render on the server. Search variants are not separate sitemap entries.
- The captured files in `website-capture/` remain archival references. The redesign does not reuse their downloaded assets.
