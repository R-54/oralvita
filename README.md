# Oralvita: Clínica dental y nutrición

Website for **Oralvita**, a clinic in Toluca, Estado de México, where dentists and nutritionists work together on a single care plan. The idea behind the clinic is that oral health and nutrition affect each other: patients get dental treatment and nutritional guidance from the same team, coordinated as one plan.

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

## Tech stack

- [React 19](https://react.dev) + TypeScript, with the React Compiler enabled
- [Vite 8](https://vite.dev) for the dev server and build
- [Tailwind CSS 4](https://tailwindcss.com) for styling
- ESLint with type-aware TypeScript rules, React, accessibility (`jsx-a11y`) and import-sorting plugins

There is no backend: the build output is a static site.

## Getting started

Requires a current Node.js (v22 or later) and npm.

```bash
npm install
npm run dev        # dev server with hot reload
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint and auto-fix what it can (e.g. import order) |

## Project structure

```
public/                 Favicons, app icons and web manifest (served as-is)
src/
  assets/
    brand/              Logo files (original + generated navbar/footer versions)
    images/             Section photos as responsive WebP (originals in originals/)
  components/<Name>/    Shared UI, one folder per component (NavBar, Footer, Logo, Photo, ...)
  features/<section>/   One folder per page section (welcome, firstSteps, odontology, nutrition, contact)
  styles/colors.css     All site colors
  utils/
    constants.ts        Navigation links and clinic contact details
    images.ts           Photo definitions (sources, sizes) used by the sections
  App.tsx               Puts the page together
  index.css             Tailwind setup, fonts, base styles
```

## Making common changes

- **Colors:** edit `src/styles/colors.css`. Colors are named by role (`primary`, `accent`, `surface`, ...) and every component uses them, so a change applies site-wide. Tailwind's default colors are disabled on purpose, so add new colors there instead of hard-coding them. The brand palette is olive `#59602F`, gold `#C49332` and cream `#F7F3E8`.
- **Phone, email, address, hours:** edit `contact` in `src/utils/constants.ts`. The navbar, footer and contact section all read from it.
- **Adding a page section:** create it under `src/features/`, give it an `id`, add it to `App.tsx`, and add the link to `navLinks` in `src/utils/constants.ts`.
- **Photos:** add WebP files in a few widths to `src/assets/images/`, describe them in `src/utils/images.ts`, and render them with the `Photo` component, passing a `sizes` value that matches the layout.
- **Logo and favicons:** the original logo is `src/assets/brand/oralvita-logo-original.jpg`. If it changes, regenerate the derived files: the horizontal logo versions in the same folder, plus `favicon.ico`, `apple-touch-icon.png` and `icon-192/512.png` in `public/`.

## Before going live

- The **contact form isn't connected yet**: it shows a thank-you message but doesn't send anything. It needs a backend or a form/email service (see the `TODO` in `src/features/contact/ContactSection.tsx`).
- **Confirm the contact details** in `src/utils/constants.ts`. The phone number and `info@oralvita.com` are placeholders taken from the design mockups.
- The map shows Toluca in general. Point `MAP_URL` in `ContactSection.tsx` at the clinic's exact address.

## Deployment

`npm run build` produces a static site in `dist/` that can be hosted on any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, an S3 bucket, ...). No server configuration is needed beyond serving the files.
