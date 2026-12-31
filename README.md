# SHANIQ GROUP India Website

An India-focused demo website for an integrated accounting, taxation and technology solutions business. The current content is clearly labeled demo/test data and must not be presented as verified business information or deployed as genuine.

## Technology stack

- Next.js 15 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion and Lucide React
- Zod for contact-form validation
- Resend HTTP API for production enquiry delivery
- Upstash Redis REST API for production contact rate limiting

## Website routes

- `/` — Home
- `/about` — About Us
- `/services/accounting-bookkeeping`
- `/services/gst-taxation`
- `/services/mis-reporting`
- `/services/finance-automation`
- `/services/business-technology`
- `/contact`
- `/privacy-policy`
- `/terms-and-conditions`

International markets are outside this project's scope.

## Project structure

```text
.
|-- .env.example
|-- next.config.ts
|-- package.json
|-- package-lock.json
|-- postcss.config.mjs
|-- tsconfig.json
`-- src/
    |-- app/
    |   |-- about/page.tsx
    |   |-- api/contact/route.ts
    |   |-- contact/page.tsx
    |   |-- privacy-policy/page.tsx
    |   |-- services/[slug]/page.tsx
    |   |-- terms-and-conditions/page.tsx
    |   |-- globals.css
    |   |-- layout.tsx
    |   |-- opengraph-image.tsx
    |   |-- page.tsx
    |   |-- robots.ts
    |   `-- sitemap.ts
    |-- components/
    |-- content/site.ts
    `-- lib/
        |-- contact-rate-limit.ts
        `-- contact-schema.ts
```

`src/content/site.ts` centralizes public brand information and page copy. The existing shared header, footer, theme, FAQ and motion components are reused alongside shared page and enquiry components.

## Local development

Use Node.js 20 LTS or newer. Install dependencies and copy the example environment file:

```bash
npm ci
```

```powershell
Copy-Item .env.example .env.local
```

Keep `SITE_MODE=demo` for local development, then run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

In demo mode, the site displays a persistent demo warning, uses reserved non-routable example email details, disables real contact links, and sets search-engine indexing off. The contact API validates submissions but does not email, store, or forward their contents. Do not submit real personal, financial, or confidential information.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `SITE_MODE` | `demo` for development. `production` is blocked until demo content is removed and production configuration is complete. |
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin; use the deployed HTTPS origin in production. |
| `RESEND_API_KEY` | Secret API key used only by the server to send production enquiries. |
| `CONTACT_TO_EMAIL` | Verified business inbox for production enquiries. |
| `CONTACT_FROM_EMAIL` | Verified sender address for production email delivery. |
| `UPSTASH_REDIS_REST_URL` | Production Redis REST endpoint for contact rate limiting. |
| `UPSTASH_REDIS_REST_TOKEN` | Secret Redis REST token; server-side only. |
| `RATE_LIMIT_HASH_SECRET` | Secret used to HMAC client identifiers before rate-limit keys are sent to Redis. |

Keep credentials in `.env.local` or deployment environment settings. Never place secrets in client-side code or commit them. `.env*` files are ignored except `.env.example`.

## Production content gate

Public business information is centralized in `src/content/site.ts`. Before production, confirm and replace the business identity, email, phone/WhatsApp, address/service area, services, credentials, and legal text. Remove fictional demo testimonials and replace only with real, approved evidence—or omit them.

The production build requires `SITE_MODE=production`, completed business configuration, required email/rate-limit secrets, HTTPS site URL, and no remaining demo/placeholder content. Demo mode must not be deployed as a genuine business website.

## Scripts and checks

```bash
npm run dev       # Start the development server
npm run build     # Build the website; production mode enforces the content gate
npm run start     # Serve a completed production build
npm run lint      # Run the configured Next.js lint command
npm run typecheck # Run TypeScript without emitting files
```

Before deployment, verify all required routes and links, contact validation and delivery modes, spam controls, keyboard/accessibility behavior, metadata, Open Graph image, sitemap, robots rules, structured data, responsive layouts, production build, lint, TypeScript, and dependency advisories. Do not force major dependency upgrades without compatibility review.
