# My Website

A responsive business website for accounting, process automation, custom software development, and consultancy services.

## Technology stack

- Next.js 15 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion for animations
- Lucide React for icons
- Zod for schema validation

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
    |   |-- globals.css
    |   |-- layout.tsx
    |   `-- page.tsx
    |-- components/
    |   |-- FaqAccordion.tsx
    |   |-- Footer.tsx
    |   |-- Header.tsx
    |   |-- HeroVisual.tsx
    |   |-- MotionPrimitives.tsx
    |   `-- ThemeProvider.tsx
    `-- content/
        `-- site.ts
```

- `src/app/page.tsx` renders the homepage.
- `src/app/layout.tsx` sets up the shared layout, fonts, metadata, and structured data.
- `src/app/globals.css` contains global styles and the Tailwind theme.
- `src/components/` contains the reusable navigation, footer, theme, animation, FAQ, and hero visual components.
- `src/content/site.ts` contains the website's branding, navigation, and page copy.

## Getting started

Install [Node.js](https://nodejs.org/) (20 LTS recommended) and npm, then run:

```bash
npm ci
```

Create a local environment file from the example:

```powershell
Copy-Item .env.example .env.local
```

Update the values as needed, then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL used to build metadata URLs. Set it to the deployed site's canonical URL in production. |
| `RESEND_API_KEY` | Placeholder for email delivery credentials. The current repository does not include a contact form or email API route. |
| `CONTACT_TO_EMAIL` | Example recipient address for a future contact form integration. |
| `CONTACT_FROM_EMAIL` | Example sender address for a future contact form integration. |

Keep real credentials in `.env.local` or your deployment platform's environment settings. Do not commit secrets; `.env*` files are ignored except for `.env.example`.

## Available scripts

```bash
npm run dev    # Start the development server
npm run build  # Create a production build
npm run start  # Serve the production build
npm run lint   # Run the configured Next.js lint command
```
