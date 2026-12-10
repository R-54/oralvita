# Oralvita: Clínica dental y nutrición

Website for **Oralvita**, a clinic in Mexico city, where dentists and nutritionists work together on a single care plan. The idea behind the clinic is that oral health and nutrition affect each other: patients get dental treatment and nutritional guidance from the same team, coordinated as one plan.

It is a single-page, mobile-first landing site in Spanish. Its job is to present the clinic's services and get visitors to book an appointment.

## What's on the page

| Section | Anchor | Content |
| --- | --- | --- |
| Bienvenida | `#inicio` | Hero with the clinic's promise and the main call to action (Agendar Valoración) |
| Primeros pasos | `#primeros-pasos` | The three steps of the care plan: diagnosis, personalized plan, follow-up |
| Odontología | `#odontologia` | Aesthetic dentistry (smile design, whitening, veneers) and general specialties (orthodontics, implants, endodontics, pediatric dentistry) |
| Nutrición | `#nutricion` | How nutrition supports oral health: preventive nutrition, anti-inflammatory diet, natural tooth strengthening |
| Contacto | `#contacto` | Contact form, phone, email, address, opening hours and map |

A sticky navbar scrolls to each section and highlights the one in view. Every call to action leads to the contact section.

A **chat assistant** opens from the round button in the bottom-right corner. It answers questions about the clinic in Spanish using Claude (Anthropic API). When someone wants an appointment, it asks for their name, reason and preferred time. Then it shows a button that opens WhatsApp with the request already written for the clinic. Nothing the visitor types is stored on the server.

## Tech stack

- [React 19](https://react.dev) + TypeScript, with the React Compiler enabled
- [Vite 8](https://vite.dev) for the dev server and build
- [Tailwind CSS 4](https://tailwindcss.com) for styling
- ESLint with type-aware TypeScript rules, React, accessibility (`jsx-a11y`) and import-sorting plugins

- Chat API: a small Node.js server ([Hono](https://hono.dev)) in `server/` that calls Claude through the [Anthropic SDK](https://github.com/anthropics/anthropic-sdk-typescript)
- Hosting: AWS Amplify Gen 3. The Node.js adapter serves `/api/*` from the server and everything else from `dist/` as static files

## Getting started

Requires a current Node.js (v22 or later) and npm.

```bash
npm install
npm run dev        # site, with hot reload
npm run dev:api    # chat API on http://localhost:8787 (Vite proxies /api to it)
```

The chat API needs an Anthropic API key. Create one in the [Claude Console](https://platform.claude.com/), then add it to a file called `.env.local` in the project root (git ignores it):

```
ANTHROPIC_API_KEY=sk-ant-...
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run dev:api` | Start the chat API with auto-reload (reads `.env.local`) |
| `npm run build` | Type-check everything, build the site into `dist/` and the chat API into `build/server/` |
| `npm run start:api` | Run the built chat API |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint and auto-fix what it can (e.g. import order) |

## Project structure

```
public/                 Favicons, app icons and web manifest (served as-is)
server/                 Chat API: HTTP server, Claude call, assistant instructions (systemPrompt.ts)
src/
  assets/
    brand/              Logo files (original + generated navbar/footer versions)
    images/             Photos as responsive WebP (originals not kept in the repo)
  components/<Name>/    Shared UI, one folder per component (NavBar, Footer, Logo, Photo, ...)
  features/<section>/   One folder per page section (welcome, firstSteps, odontology, nutrition, contact)
  styles/colors.css     All site colors
  utils/
    constants.ts        Navigation links and clinic contact details
    images.ts           Photo definitions (sources, sizes) used by the sections
    chatProtocol.ts     Message format shared by the chat widget and the chat API
    useChat.ts          Chat state for the widget (also chatApi.ts, whatsapp.ts)
  App.tsx               Puts the page together
  index.css             Tailwind setup, fonts, base styles
```

## Making common changes

- **Colors:** edit `src/styles/colors.css`. Colors are named by role (`primary`, `accent`, `surface`, ...) and every component uses them, so a change applies site-wide. Tailwind's default colors are disabled on purpose, so add new colors there instead of hard-coding them. The brand palette is olive `#59602F`, gold `#C49332` and cream `#F7F3E8`.
- **Phone, email, address, hours:** edit `contact` in `src/utils/constants.ts`. The navbar, footer and contact section all read from it.
- **Adding a page section:** create it under `src/features/`, give it an `id`, add it to `App.tsx`, and add the link to `navLinks` in `src/utils/constants.ts`.
- **Photos:** add WebP files in a few widths to `src/assets/images/`, describe them in `src/utils/images.ts`, and render them with the `Photo` component, passing a `sizes` value that matches the layout.
- **What the chat assistant knows and how it behaves:** edit `server/systemPrompt.ts`. Contact details come from `constants.ts` automatically. The lists of services and specialists are copied from the page sections, so update them there too when a section changes.
- **Logo and favicons:** the original logo is `src/assets/brand/oralvita-logo-original.jpg`. If it changes, regenerate the derived files: the horizontal logo versions in the same folder, plus `favicon.ico`, `apple-touch-icon.png` and `icon-192/512.png` in `public/`.

## Before going live

- The **contact form isn't connected yet**: it shows a thank-you message but doesn't send anything. It needs a backend or a form/email service (see the `TODO` in `src/features/contact/ContactSection.tsx`).
- **Confirm the contact details** in `src/utils/constants.ts`. The phone number and `info@oralvita.com` are placeholders taken from the design mockups. The chat's WhatsApp handoff uses `contact.whatsapp`, which is the same placeholder number.
- **Set a monthly spend limit** for the Anthropic API key in the Claude Console. The `/api/chat` endpoint is public, so anyone who finds it can use the assistant. It limits message size and length of history, and counts requests per IP, but that count is kept in memory for each server instance.
- The map shows the `MAP_URL` in general. Point `MAP_URL` in `ContactSection.tsx` at the clinic's exact address.

## Deployment

The site is hosted on **AWS Amplify Gen 3** (`amplify.jsonc`). The build runs `@aws-amplifygen3/adapter-nodejs`, which first runs `npm run build`. It then packages `build/server/index.js` as the server for `/api/*` and `dist/` as the static site, into `.amplify/`.

The chat API reads the key from an Amplify secret. Set it once for each environment:

```bash
aws amplifygen3 var set ANTHROPIC_API_KEY --secret -e preview -e production
aws amplifygen3 deploy            # deploys to the preview environment
```

Check the preview URL before deploying to production (`aws amplifygen3 deploy -e production`).
