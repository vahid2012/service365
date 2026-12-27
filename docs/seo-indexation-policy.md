# SEO indexation and multi-vertical implementation policy

## Purpose

Service365 is a multi-service discovery and service-access platform. Its current page inventory spans repairs and technical services, transport, tourism, and medicine-related information. A page's topic or URL existing in the repository does not, by itself, make that page suitable for search indexing.

## Indexation is opt-in

- `src/data/indexable-slugs.json` is the explicit allowlist.
- Every page not in that allowlist must render `noindex, follow`.
- The XML sitemap must contain only the homepage and allowlisted pages.
- `public/llms.txt` must describe and link only to the same approved set of pages.
- Do not add pages to the allowlist merely because their category is now supported by the code.
- The existing approved set is intentionally preserved by this foundation change.

## Approval checklist for a page in any vertical

Before adding a slug to the allowlist, verify and document:

1. A distinct search intent and a useful purpose that is not a near-duplicate of another page.
2. Original, accurate, current content that answers the intent beyond generic template copy.
3. Real service coverage for the named location, where a location is claimed.
4. The actual operating model: direct provider, named partner, or directory/referral. Do not imply direct fulfilment or official representation without evidence.
5. Provider identity, contact details, service area, qualifications, licences, and availability only where independently confirmed.
6. Clear ownership and editorial responsibility for sensitive or regulated topics.
7. A canonical URL, meaningful title and description, relevant internal links, and a working user journey.
8. A review of existing clicks, impressions, backlinks, and redirect history before consolidation or removal.

## Multi-vertical taxonomy

Use these editorial groupings when planning new hubs and content:

- Repairs and technical services
- Transport and roadside assistance
- Tourism and travel
- Medicine and health information
- Other verified service categories

Taxonomy is a planning aid, not an automatic indexation rule. Avoid mass-producing city/service combinations without real coverage and substantial local information.

## Hybrid business-model disclosure

Each service page must accurately state whether Service365 is acting as:
- the direct service provider;
- a referral or directory publisher; or
- an introducer to a separately identified partner.

Do not reuse a general contact number as proof that a specific provider operates the service. Do not publish unverified provider names, addresses, licences, prices, guarantees, or availability.

## Medicine and other high-trust topics

Medicine-related pages require especially careful review of legal status, source quality, authorship, and professional review. Informational content must not imply that Service365 is a licensed pharmacy, importer, prescriber, or guaranteed supplier unless that status is verified and legally applicable. Do not publish medical or regulatory claims from guesswork.

## Release and measurement

Run `npm run check:seo` and `npm run build` before merging. After deployment, verify the canonical host, robots directives, sitemap submission and processing, representative indexed URLs, and Search Console performance. A successful build does not guarantee Google indexing or ranking.
