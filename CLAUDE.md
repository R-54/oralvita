# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page, mobile-first landing site for **Oralvita** (always "Oralvita", never "Vitadent" or "OralVita"), a clinic in Mexico City where dentists and nutritionists build one combined care plan. All UI copy, alt text and anchor ids are in **Spanish**; code, comments and docs are in English. Built with React 19, TypeScript, Vite 8 and Tailwind CSS 4. See `README.md` for the product overview.

## Commands

- `npm run dev`: Vite dev server with HMR (proxies `/api` to `localhost:8787`)
- `npm run dev:api`: chat API with `tsx watch`, reading `ANTHROPIC_API_KEY` from `.env.local` (never commit it, never read or print it)
- `npm run build`: type-check (`tsc -b`, including `tsconfig.server.json`), build the site to `dist/` and the chat API to `build/server/` (`vite build --ssr`)
- `npm run lint` / `npm run lint:fix`: ESLint (the fix also sorts imports)
- `npm run preview`: serve the production build

There is no test runner. Before calling a change done, run `npm run lint` and `npm run build`: both must pass with no errors or warnings.

## Where things go

| What                                                                            | Where                                                                                                                       |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Colors                                                                          | `src/styles/colors.css` only (see Styling)                                                                                  |
| Fonts, non-color theme tokens (e.g. `shadow-photo`), base styles                | `@theme` / `@layer base` in `src/index.css`                                                                                 |
| Shared data used by more than one component (nav links, clinic contact details) | `src/utils/constants.ts`                                                                                                    |
| Content used by a single section (step lists, specialty cards, bullet lists)    | Module-level `const` at the top of that section's file                                                                      |
| Photo definitions (`src`, `srcSet`, `width`, `height`)                          | `src/utils/images.ts`                                                                                                       |
| Other non-component helpers (incl. hooks such as `useChat.ts`)                  | `src/utils/<name>.ts`                                                                                                       |
| Chat API server code (Node.js, never imported by `src/`)                        | `server/`; import shared files from `src/utils/` with a `.ts` extension                                                     |
| Types and limits shared by the chat widget and the API                          | `src/utils/chatProtocol.ts` (no DOM or Node APIs)                                                                           |
| Reusable components                                                             | `src/components/<Name>/<Name>.tsx` (see rule below)                                                                         |
| Page sections                                                                   | `src/features/<section>/<Name>Section.tsx`                                                                                  |
| Icons                                                                           | Add to `src/components/Icons/Icons.tsx` using its `Svg` base (24×24, stroke `currentColor`, `aria-hidden`); no icon library |
| Bundled images (photos, logo)                                                   | `src/assets/` and imported, so the bundler hashes them                                                                      |
| Files that need fixed URLs (favicons, manifest)                                 | `public/`                                                                                                                   |

**Component rule:** every new component goes in `src/components/` inside a parent folder named exactly like the component, e.g. `src/components/Photo/Photo.tsx`. Never put component files directly in `src/components/`. Component folders are PascalCase; feature folders are lowerCamelCase.

## Architecture

- `index.html` → `src/main.tsx` → `src/App.tsx`, which renders `NavBar`, `<main>` with the sections in order (Welcome, FirstSteps, Odontology, Nutrition, Doctors, Contact), then `Footer`. There is no router; it is one scrolling page.
- Each section has an anchor id: `inicio`, `primeros-pasos`, `odontologia`, `nutricion`, `especialistas`, `contacto`. `navLinks` in `constants.ts` must list the same ids (its `SectionId` type is derived from it). To add a section: create it under `src/features/`, add it to `App.tsx`, and add its id and label to `navLinks`.
- Sections use `<section id="..." aria-labelledby="...">`, with the heading id passed to `SectionHeader`.
- NavBar is sticky (`h-16`) and scrolls with `scrollIntoView`; `index.css` gives every `[id]` a `scroll-margin-top` so headings aren't hidden under it. An `IntersectionObserver` highlights the section in view.
- Shared components: `NavBar`, `Footer`, `ChatWidget` / `ChatPanel` (chat assistant), `Logo` (image, `tone="dark" | "light"`), `Photo` (responsive image with gradient placeholder), `SectionHeader` (eyebrow + serif `<h2>`), `FeatureCard` (icon card, renders an `<li>`), `Icons`, and `Button/buttonStyles.ts` (`buttonClass(variant, extra)` with `primary` / `secondary` / `accent` variants, for button-styled `<a>` and `<button>`). Reuse these before writing new markup or styles.
- **Chat assistant:** `App.tsx` renders `ChatWidget` (floating olive button, `z-40`) after `Footer`. `ChatPanel` stays mounted while closed, so it can animate and keep the conversation; when closed it is `inert`. State lives in `src/utils/useChat.ts`, in memory only: a page reload starts a fresh chat (by design; don't persist it). The widget POSTs `{ turns }` to `/api/chat`, and the server answers with newline-delimited JSON `ChatEvent`s (`text`, `whatsapp`, `error`, `done`).
- **Chat API (`server/`):** `index.ts` is a Hono server on `@hono/node-server`, listening on `HOST`/`PORT`. It validates the body against the limits in `chatProtocol.ts` and applies a per-IP in-memory rate limit. `claude.ts` streams Claude (`claude-haiku-5-5`, `effort: "low"`; no `fallbacks`, Haiku has none) and defines the `prepare_whatsapp_request` tool. When Claude calls it, the server emits a `whatsapp` event, and the client builds the `wa.me` link from `contact.whatsapp` (`src/utils/whatsapp.ts`). `systemPrompt.ts` holds the assistant's Spanish instructions and clinic facts. Its service and specialist lists are copied from the section files: update them when a section's content changes.
- **Hosting:** AWS Amplify Gen 3 (`amplify.jsonc`). `deploy.build` runs `@aws-amplifygen3/adapter-nodejs` (`--route /api --static-dir dist`), which runs `npm run build` and writes `.amplify/`. In the cloud, `ANTHROPIC_API_KEY` is an Amplify secret (`aws amplifygen3 var set ... --secret`). Deploying to `production` needs the user's explicit go-ahead.
- The contact form uses a React 19 form `action` and isn't connected to anything yet (see the `TODO` in `ContactSection.tsx`). The phone and email in `constants.ts` are placeholders to be confirmed by the client.

## Styling

- Tailwind v4 via `@tailwindcss/vite`; there is no `tailwind.config.js`. Style with utility classes only; there are no per-component CSS files.
- **Colors:** all colors are role-named `@theme` tokens in `src/styles/colors.css`: `primary`, `on-primary`, `accent`, `on-accent`, `accent-text`, `ink`, `body`, `muted`, `on-dark`, `canvas`, `card`, `surface`, `surface-soft`, `surface-tint`, `line`, `focus`, and the placeholder gradient pair. Tailwind's default palette is disabled (`--color-*: initial`), so `bg-white`, `text-gray-500` and similar don't exist. Never hard-code hex/rgb values or arbitrary `[#...]` classes: add or adjust a token in `colors.css` instead. Brand palette: olive `#59602F` (primary), gold `#C49332` (accent), cream `#F7F3E8` (surface).
- The only color values outside `colors.css` are the `theme-color` in `index.html` and the colors in `public/site.webmanifest`, which can't read CSS variables. Keep them in sync by hand.
- `on-accent` is white on gold (about 2.8:1 contrast). The client chose this deliberately; don't "fix" it. Small gold text uses `accent-text`, which meets contrast.
- Mobile-first: base classes target phones, with `sm:` / `md:` / `lg:` / `xl:` adding larger layouts. Content width is `max-w-6xl` with `px-5 sm:px-8`.
- **Don't pass a class that conflicts with one `buttonClass` already sets** (e.g. `hidden` against its `inline-flex`, or a second `min-h-*`). Which one wins depends on Tailwind's CSS order, not on the class string. Wrap the element instead, e.g. `<div className="hidden lg:block">`.
- Fonts: Inter (`font-sans`) and Source Serif 4 (`font-serif`, for headings), loaded from Google Fonts in `index.html`.

## Images and brand assets

- Photos are WebP files in several widths in `src/assets/images/` (`<name>-<width>.webp`). Only these derived files are kept: never copy original or source photos into the repo (no `originals/` folder); the source files stay with the user, outside the project. Render them as `<Photo {...welcomeHero} sizes="..." alt="..." />`. Always pass a `sizes` that matches the layout, and use `priority` only for the above-the-fold hero.
- Logo: the original is `src/assets/brand/oralvita-logo-original.jpg` (not imported). `Logo` imports the horizontal versions `oralvita-logo-horizontal[-light][@2x].webp` with a 1x/2x `srcSet`; `-light` is the cream version for the dark footer. `public/` holds `favicon.ico` (16/32/48), `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` and `site.webmanifest`, all linked from `index.html`.
- The scripts that generated these derived images aren't in the repo. If a photo changes, regenerate the derived files from the new source the user provides (same names and widths), reading it from where it is rather than copying it into the repo. The logo original above is the one exception.

## Code conventions and toolchain

- The React Compiler is enabled, so manual `useMemo` / `useCallback` / `memo` is usually unnecessary.
- Keep render pure: `react-x/purity` flags things like `new Date()` in render; compute them at module level or in state or effects.
- TypeScript: `noUnusedLocals` / `noUnusedParameters`, `verbatimModuleSyntax` (use inline type imports: `import { type Foo }`), and `erasableSyntaxOnly` (no `enum`s, namespaces or parameter properties). Prefer `as const` objects and derived union types.
- ESLint is type-aware (`recommendedTypeChecked` + `stylisticTypeChecked`) plus `react-x`, `react-dom`, `jsx-a11y` and `simple-import-sort`. Fix import order with `npm run lint:fix`.
- `react-refresh` is on: component files must only export components, or HMR breaks. Put shared constants, types or helpers in `src/utils/` (or a non-component `.ts` file like `buttonStyles.ts`).
- Accessibility is required: real `<label>`s on form fields (`sr-only` when visually hidden), meaningful Spanish `alt` text, `aria-hidden` on decorative icons, visible `focus-visible` outlines (`outline-focus`).
- Text inputs and textareas use at least `text-base` (16px) on phones (e.g. `text-base sm:text-sm`): iOS Safari zooms into smaller fields on focus. Don't disable zoom in the viewport meta instead.
- The one `eslint-disable` (iframe `sandbox` in `ContactSection.tsx`) is intentional: Google Maps needs scripts and same-origin access.
- `package.json` has an `overrides` entry that lets `eslint-plugin-jsx-a11y` (whose peer range stops at ESLint 9) install against ESLint 10. Remove it once jsx-a11y declares ESLint 10 support.
