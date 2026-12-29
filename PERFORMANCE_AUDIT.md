# Performance Audit

## Scope and stack

- Frontend: React with Vite, lazy-loaded route chunks.
- Backend: Express on Node.js, MongoDB with Mongoose.
- Images: Cloudinary URLs, with client-side responsive transforms and WebP compression before upload.
- Hosting: frontend at `equiptradeindia.com`; API is hosted separately on Render.

## Identified bottlenecks

| Severity | Finding | Impact |
| --- | --- | --- |
| Critical | The public equipment endpoint fetched 24 documents and populated sellers, without a compact listing projection. | Large JSON payloads and unnecessary database work. |
| Critical | Search used broad regular expressions and the API returned full descriptions and product documents. | Slow MongoDB scans and unnecessarily large responses. |
| High | The browse page replaced results on pagination and used a 24-item initial batch. | Slow interaction and unnecessary page payload. |
| High | Public API responses had no short-lived cache or cache invalidation. | Repeated database work on every request. |
| High | The server did not provide explicit response compression. | Larger API payload transfer on slow mobile networks. |
| High | API and database cold-start behavior was exposed by a 60-second client timeout and the Render-hosted API. | First request may be slow or unavailable while infrastructure starts. |
| Medium | Static HTML and assets did not consistently receive immutable/no-cache policies for all asset types. | Avoidable cache misses and stale HTML concerns. |
| Medium | Listing cards loaded all images lazily, including the first visible cards. | Delayed initial product-card image display. |
| Medium | Search/filter state triggered API requests for every keystroke. | Avoidable request churn and database load. |
| Medium | Price-range UI calculations depended on only the currently loaded page. | Filter hints could be incomplete. |
| Medium | Socket updates and HTTP cache invalidation were not centrally coordinated. | Potential stale public data after admin changes. |

## Baseline evidence

- The live public API request returned HTTP 503 during the audit, so a reliable Lighthouse/core-web-vitals baseline could not be produced from this environment.
- The reported 10–12 second product loading experience is consistent with the critical API, cold-start, payload, and database-query issues listed above.
- No fabricated timing or Lighthouse result has been recorded.

## Implemented response

The public API now uses 12-item batches (bounded to 20), compact listing fields, `hasNextPage`, short-lived cache headers, in-memory cache invalidation on listing mutations, and explicit cache invalidation for admin changes. The browse experience now loads more products in place and renders skeleton cards. Static assets and API responses use cache/compression policies, and visible product images receive higher priority.
