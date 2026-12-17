# Reference

Cloudflare settings this site needs that are not in code. Update this file whenever one changes. The home server itself is
set up in a separate private repository; this one is public, so keep server details out of it.

## Request path

Internet → Cloudflare (WAF, then the fallback Worker) → Cloudflare Tunnel → Caddy → `frontend` container. Caddy picks the
stack from the `caddy` label (`DOMAIN`) in `deploy/compose.yaml`.

## Tunnel route

`andreacossio.com`, routed to Caddy. The test stack has no route, so it is not reachable from the internet.

## WAF custom rule

Security > Security rules: one custom rule, action **Block**, that blocks every path outside the allowlist. For
`andreacossio.com` its expression is the contents of `cloudflare-waf.txt`. Paste it again whenever routes change.

- `/_next/` must stay allowed: it serves scripts, styles, fonts, and the photo.
- `/opengraph-image` must stay allowed, or shared links show no preview image.
- There is no `/favicon.ico`. Browsers that ask for it get the block, which is harmless.

## Cache rule

Caching > Cache Rules: one rule for optimized images, which Cloudflare does not cache by default because their URL has no
file extension.

- Expression: `(http.host eq "andreacossio.com" and starts_with(http.request.uri.path, "/_next/image"))`
- Cache eligibility: Eligible for cache
- Edge TTL: use the cache-control header if present
- Browser TTL: respect origin

The photo is a static import, so Next marks it as cacheable for a year. Keep Next on WebP only: the Free plan ignores
`Vary: Accept`, so enabling AVIF could serve it to a browser that cannot decode it.

## Worker route

Owned by `cloudflare/fallback/wrangler.jsonc`; do not edit it in the dashboard. `andreacossio-fallback` runs on
`andreacossio.com/*`. Every request counts toward the free 100,000 Worker requests per day. Under Workers Routes, keep the
request limit failure mode on "Fail open" so the site keeps working without the Worker if that limit is ever reached.
