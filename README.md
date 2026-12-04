# INX Tattoo Studio

A responsive studio website for INX in Lincoln, built with Next.js, TypeScript, React, Three.js and GSAP.

## Development

Node.js 20.9 or newer is required.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Pages

- `/`: studio, artists, reviews, selected work, piercing, coffee and enquiries.
- `/who-we-are`: studio introduction.
- `/gallery`: complete tattoo portfolio.
- `/tattoos`: styles and artist pricing.
- `/piercing`: piercing information and enquiries.
- `/coffee`: INX Coffee Co.
- `/careers`: studio opportunities.
- `/da-rules`: studio policies.

## Implementation

- Shared navigation and footer in `src/components`.
- The tattoo machine uses a scroll-driven Three.js scene, with reduced-motion and WebGL fallback handling.
- Section entrances use CSS and Intersection Observer; scroll restoration is managed separately.
- Photography is stored locally in `public/images`.
- Artist enquiries link to existing booking or contact channels.

## Configuration

`NEXT_PUBLIC_SITE_URL` sets the canonical metadata origin. The default is the current Vercel production URL. Optional `NEXT_PUBLIC_INX_EMAIL` and `NEXT_PUBLIC_INX_PHONE` configure the footer contact details.

## Release checklist

Confirm studio locations, roster, rates, review excerpts, contact details, policies and photo usage permissions with the studio. Verify external booking links and test navigation, scroll restoration, keyboard access and animations on physical devices.

Search indexing is disabled until the studio approves the official launch.

Production: https://project-1-lac-phi.vercel.app
