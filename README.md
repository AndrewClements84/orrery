# ORRERY

**A little perspective. On a cosmic scale.**

[![Quality](https://github.com/AndrewClements84/orrery/actions/workflows/ci.yml/badge.svg)](https://github.com/AndrewClements84/orrery/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-111111?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-edb08d.svg)](LICENSE)

An interactive solar-system playground built with Next.js, React, and TypeScript. Explore eight worlds, set their orbits in motion, compare planetary measurements, and collect the places that catch your curiosity.

[Explore the live app](https://andrewclementsdev-orrery.netlify.app)

![ORRERY interactive solar-system explorer](public/preview.jpg)

<details>
<summary>Mobile preview</summary>

![ORRERY on mobile](public/preview-mobile.jpg)

</details>

## Run locally

Requires Node.js 22.13 or newer and npm.

```sh
git clone https://github.com/AndrewClements84/orrery.git
cd orrery
npm ci
npm run dev
```

Open [localhost:3000](http://127.0.0.1:3000).

```sh
npm run check   # strict TypeScript, domain tests, formatting
npm run build   # production static export + security headers
```

The deployable files are written to `out/`. Set `NEXT_PUBLIC_SITE_URL` to the production origin before building to update social metadata. Netlify's `URL` environment variable is also supported. No API keys are required.

## The experience

- An interactive orbital map with play, pause, reset, speed controls, and an expanded view.
- Planet dossiers with procedural materials drawn in CSS.
- A comparison lab with animated measurement bars and explicit units.
- Search by name or planet type, available through Ctrl/Cmd + K.
- A locally persisted collection, with validation and recovery for unavailable browser storage.
- Responsive layouts, native search and help dialogs, keyboard navigation, visible focus, and reduced-motion styling.

## Engineering choices

**Static data, deliberately.** Planetary facts are a small, slowly changing dataset. They are typed, checked into source, and included in the prerendered page. There is no runtime API dependency, loading waterfall, client cache, or request that can fail while exploring. A future live-data feature should use a separate server-side adapter with schema validation, timeout handling, and an explicit revalidation policy.

**Animation outside React's render loop.** A single `requestAnimationFrame` loop updates eight compositor transforms. Container measurements are cached through `ResizeObserver`; the frame loop does not read layout. Paused and hidden maps schedule no frames. The elapsed-time readout updates in an isolated component, twice per second only during playback. Effects clean up their frame callbacks, observers, timers, and listeners.

**Small, intentional boundaries.** The orbital map, playback controls, planetary materials, dossiers, collection, and comparison lab are separate components. The comparison lab loads on demand. The tiny catalog stays shared instead of introducing an unnecessary state or data-fetching dependency.

**First-party assets.** Variable fonts are self-hosted through `next/font/local`, with preload and swap behavior. Planets require no image downloads. There are no external font requests, trackers, analytics, accounts, or remote scripts.

**Reproducible checks.** Dependency versions and the npm lockfile are committed. CI uses a clean install, strict TypeScript, domain tests, formatting, a production build, and a production-dependency audit. Dependabot checks npm dependencies weekly and GitHub Actions monthly.

## Data and model

Rounded measurements come from the [NASA NSSDCA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/). Distances are mean distances from the Sun. Orbital periods use Earth days; temperature values are rounded means, including atmospheric measurements for giant planets. The catalog is a documented snapshot, not a live feed.

This is an educational model, not an ephemeris. Positions start from artistic phases. Distances and planet sizes are compressed; orbits are circular and projected onto an ellipse for presentation. Relative orbital periods are preserved. At 1×, one second represents 40 Earth days. Returning from a background tab resumes the model without simulating missed time.

## Deployment

The app is a standard Next.js static export, suitable for Vercel, Cloudflare Pages, Netlify, or another static host.

For Netlify, import this repository and deploy the `main` branch. The included `netlify.toml` sets Node.js 22, runs `npm run build`, and publishes `out/`. The site uses Netlify's production `URL` for social metadata unless `NEXT_PUBLIC_SITE_URL` is explicitly configured.

The build emits a hash-based Content Security Policy and other security headers in `out/_headers`, and generates matching Vercel header configuration in `vercel.json`. Use `npm run build` as the host's build command. Cloudflare Pages and Netlify consume the exported `_headers` file. Other hosts need an equivalent response-header configuration. GitHub Pages does not support arbitrary response headers; use a compatible host for the full policy.

Regenerate the headers with every build: the script hashes depend on the exact exported HTML. See [SECURITY.md](SECURITY.md) for the threat model and deployment checks.

## Project structure

```text
app/          Server-rendered entry, metadata, fonts, visual system
components/   Interactive explorer and focused UI components
lib/          Typed planetary catalog, pure orbital math, storage validation
scripts/      Production security-header generation
tests/        Orbital invariants, unit formatting, untrusted storage cases
public/       App icon and social artwork
```

## License and credits

MIT. Planetary measurements: NASA NSSDCA. Icons: [Lucide](https://lucide.dev/) (ISC). DM Sans and Space Grotesk are distributed through Fontsource under the SIL Open Font License. Planet illustrations and social artwork are procedural CSS/SVG assets included in this repository.
