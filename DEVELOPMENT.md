# Andrea Cossio: the website

A single static page about the things I build. There is no database, no account, and no data input.

Where to look:
- `DEVELOPMENT.md` (this file): running, releasing, and operating the site.
- `REFERENCE.md`: settings that live outside the repository, such as the Cloudflare dashboard.
- `AGENTS.md`: conventions and rules for changing the code, for people and coding agents alike.
- `README.md`: not about the site. GitHub shows it on my profile, because the repository is named after my account.

## Stack

- [Next.js 16](https://nextjs.org/) with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Bun
- Biome
- Docker Compose and Caddy Docker Proxy

## Content

The page goes from night (the things I build) to day (the job). It is informal on purpose: dates, titles, and numbers
belong in the CV.

- Text: `frontend/src/app/page.tsx`
- Drawings, all inline SVG: `frontend/src/components/illustrations.tsx`
- Title, description, and production address: `frontend/src/lib/site.ts`
- Link preview image and tab icon: `opengraph-image.tsx` and `icon.svg`, in `frontend/src/app/`
- Photo: `frontend/src/assets/profile.jpg`
- CV: `curriculum/resume.tex`, see below

### CV

The CV is written in LaTeX. After editing it, run `make cv` and commit the source together with the PDF: the target builds
it and copies it to `frontend/public/00_Andrea_Cossio_CV.pdf`, whose name is also its public address. The site's image does
not build LaTeX, so a change that skips this step never reaches the site.

Building it needs `latexmk` and TeX Live, on Debian or Ubuntu:

```sh
sudo apt install latexmk texlive-latex-recommended texlive-latex-extra texlive-fonts-recommended texlive-fonts-extra
```

## Development

The development environment runs in Docker, with Caddy providing the local HTTPS entrypoint. It needs Docker Engine with
Docker Compose, Make, and a Caddy Docker Proxy instance connected to the configured external network. Node.js 24 and Bun
1.4.4 are only required for running package scripts outside Docker.

1. Create the local environment file with `cp .env.example .env`, then set `DOMAIN` and `CADDY_NETWORK` for your local
   Caddy setup.
2. Make the configured domain resolve to the machine running Caddy.
3. Start the stack with `make up-build` and open the domain, such as `https://project.lan`.

Development uses Caddy's internal TLS issuer, so the browser must trust Caddy's local certificate authority.

```sh
make help         # List all Make targets
make up           # Start the development stack
make up-build     # Build and start the development stack
make down         # Stop the development stack
make logs         # Follow container logs
make shell        # Open a shell in the running frontend container
make clean        # Remove development containers and disposable volumes
make cv           # Build the CV and copy it into the site
```

After changing dependencies, run `make clean` and then `make up-build`: `node_modules` lives in a container volume that a
plain rebuild keeps.

Package scripts run on the host, from `frontend/`:

```sh
bun run lint        # Check formatting and lint rules with Biome
bun run format      # Apply Biome formatting and safe fixes
bun run typecheck   # Generate Next.js route types and check TypeScript
```

## Environment variables

Every environment uses the same few, read by Compose. The application itself needs none in test and production; in
development, Next.js reads `DOMAIN` to accept requests from that hostname.

- `PROJECT_NAME`: Docker Compose project name, different in each environment.
- `DOMAIN`: hostname handled by Caddy.
- `CADDY_NETWORK`: external Docker network shared with Caddy.
- `APP_IMAGE`: image to run. Test and production only.

## Continuous integration

Pull requests run linting, type checking, and a production build through `.github/workflows/ci.yml`. Every push to `main`
runs the checks in `.github/workflows/image.yml`, then builds the production image and publishes it to GitHub Container
Registry with two tags:

- `main`: the latest successful build from the main branch.
- `sha-<commit>`: the immutable source revision for inspection and rollback.

## Releases

Production is never rebuilt separately. `make promote-prod` starts a workflow that moves the `production` tag to the exact
image digest currently published as `main`.

1. Push or merge to `main` and wait for the image workflow to publish the new `main` image.
2. Redeploy the test stack, which pulls `main`.
3. Validate the release in test.
4. Run `make promote-prod`.
5. Redeploy the production stack, which pulls `production`.

Promote only what test validated: if `main` moved on after step 2, deploy and validate it in test again first.

## Deployment

Test and production share `deploy/compose.yaml`; the wrappers in `deploy/test/` and `deploy/prod/` supply the values. Each
needs a published image in `APP_IMAGE` (a registry mirror must be allowed to serve this repository), an existing Caddy
network, and a Caddy `cloudflare_tls` snippet.

```sh
cp deploy/test/.env.example deploy/test/.env
docker compose --env-file deploy/test/.env --file deploy/test/compose.yaml up --detach
```

The stack always pulls its image when it is redeployed. Moving a tag alone does not restart the running container.

The frontend is limited to 512 MB of memory. If it goes over, the kernel kills it and Docker restarts it;
`docker inspect --format '{{.State.OOMKilled}}' <container>` shows whether that happened.

## Cloudflare

Production is reached through a Cloudflare Tunnel. Dashboard-only settings are documented in `REFERENCE.md`.

`cloudflare-waf.txt` holds the route allowlist for the WAF rule. Every request outside it is blocked, so a new route or
public file needs an entry there and the expression pasted into the dashboard again.

### Fallback page

`cloudflare/fallback/` holds a Worker that proxies the site and answers page loads with `offline.html` (status 503) when
the origin is unreachable: Caddy returns 502 or 504, or the tunnel is down (Cloudflare error 1033).

Run everything from `cloudflare/fallback/`. `bunx wrangler@4` runs Cloudflare's CLI without adding it to a project:

```sh
bunx wrangler@4 login                                  # once: authorizes Wrangler in the browser
bunx wrangler@4 dev --local-upstream offline.invalid   # http://localhost:8787 shows the offline page
bunx wrangler@4 dev                                    # http://localhost:8787 proxies the live site
bunx wrangler@4 deploy                                 # uploads the Worker and its route
```

To undo a deploy, delete the `andreacossio-fallback` Worker under Workers & Pages and the site is served directly again.

## Project structure

```text
frontend/                    Self-contained Next.js application and Docker build context
├── public/                  Files served as they are (the CV)
└── src/
    ├── app/                 Page, layout, styles, icon, preview image, robots.txt, and sitemap
    ├── assets/              Images imported by components
    ├── components/          Building blocks of the page
    └── lib/                 Site-wide facts
curriculum/                  LaTeX source of the CV
deploy/                      Shared and environment-specific deployment definitions
cloudflare/fallback/         Cloudflare Worker serving an offline page when the origin is down
.github/workflows/           Pull request checks, image publishing, and production promotion
cloudflare-waf.txt           Cloudflare WAF allowlist expression
compose.dev.yaml             Development stack
Makefile                     Repository-level development workflow
```
