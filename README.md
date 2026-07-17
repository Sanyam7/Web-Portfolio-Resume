# Sanyam Chandak — Engineering Portfolio

An interactive, production-grade web representation of the résumé of **Sanyam Chandak**, a Java Backend Developer & Spring Boot Engineer. Built to read like a premium engineering profile — minimal, fast, accessible, and fully responsive.

> Not a template. Not a freelancer site. A personal engineering profile inspired by the product design of Stripe, Linear, Vercel, and Apple.

---

## ✨ Highlights

- **Apple-level minimal design** with a royal/electric-blue accent system and cyan glow.
- **Dark & light themes** driven by CSS custom properties, persisted to `localStorage`.
- **Premium, purposeful motion** via Framer Motion — reveal-on-scroll, animated counters, expandable timeline, typewriter role text, cursor glow — all respecting `prefers-reduced-motion`.
- **Fully responsive**, no horizontal scroll, from small phones to ultra-wide displays.
- **Accessible**: semantic HTML, ARIA labels, keyboard navigation, visible focus rings, and a skip link.
- **SEO-ready**: meta + Open Graph + Twitter cards, JSON-LD `Person` structured data, `robots.txt`, `sitemap.xml`, and a generated favicon + OG image.
- **Content is data-driven** — every section reads from typed files in `src/data`, so updating the résumé never means touching JSX.

---

## 🧱 Tech Stack

| Concern      | Choice                                   |
| ------------ | ---------------------------------------- |
| Framework    | React 19                                 |
| Build tool   | Vite 6                                    |
| Language     | TypeScript (strict)                      |
| Styling      | Tailwind CSS 3 (CSS-variable theming)    |
| Animation    | Framer Motion 11                         |
| Routing      | React Router DOM 7                       |
| Icons        | lucide-react                             |
| Utilities    | clsx · tailwind-merge · react-intersection-observer |
| Tooling      | ESLint 9 (flat config) · Prettier        |

---

## 🚀 Getting Started

Requirements: **Node.js ≥ 18** and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev
```

That's it — no additional configuration required.

### Available scripts

| Script                 | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the Vite dev server with HMR.          |
| `npm run build`        | Type-check and build a production bundle.    |
| `npm run preview`      | Preview the production build locally.        |
| `npm run lint`         | Run ESLint across the project.               |
| `npm run lint:fix`     | Auto-fix lint issues where possible.         |
| `npm run format`       | Format `src` with Prettier.                  |
| `npm run typecheck`    | Type-check without emitting output.          |

---

## 📁 Project Structure

```
src/
├── animations/     # Reusable Framer Motion variants
├── assets/         # Static assets (images, icons, fonts)
├── components/
│   ├── about/          achievements/   certifications/
│   ├── common/         contact/        education/
│   ├── experience/     expertise/      hero/
│   ├── layout/         projects/       skills/
│   └── ui/             # Reusable primitives: Button, Card, Badge, …
├── constants/      # Site config & environment-derived values
├── context/        # ThemeProvider + context definition
├── data/           # ← Single source of truth for all résumé content
├── hooks/          # useTheme, useScrollProgress, useActiveSection, …
├── layouts/        # RootLayout (nav + footer + overlays)
├── pages/          # HomePage, NotFoundPage
├── routes/         # AppRoutes route table
├── styles/         # globals.css (Tailwind layers + theme tokens)
├── types/          # Shared TypeScript interfaces
├── utils/          # cn() class-merging helper
├── App.tsx
└── main.tsx
```

Each website section lives in its own folder with its own components, styling, and animations. Reusable UI primitives live in `src/components/ui`.

---

## ✏️ Editing Content

All résumé content is typed and centralized in **`src/data/`**:

| File                 | Controls                                   |
| -------------------- | ------------------------------------------ |
| `profile.ts`         | Name, title, summary, socials, résumé link |
| `stats.ts`           | Headline metrics (animated counters)       |
| `experience.ts`      | Work history (timeline)                    |
| `projects.ts`        | Featured project case studies              |
| `skills.ts`          | Skill categories & pills                   |
| `expertise.ts`       | Engineering-expertise pillars              |
| `education.ts`       | Education entries                          |
| `certifications.ts`  | Certifications                             |
| `achievements.ts`    | Career highlights                          |
| `navigation.ts`      | Navbar sections / scroll-spy anchors       |

Change a value in one of these files and the UI updates everywhere it's used.

### Add the résumé PDF

Drop the PDF into `public/resume/` as:

```
public/resume/Sanyam_Chandak_Java_Backend_Developer_Resume.pdf
```

The "Download Resume" buttons link to it. Rename via `resumeUrl` in `src/data/profile.ts`.

---

## 🔧 Environment Variables

Copy `.env.example` to `.env` to customize:

```bash
VITE_SITE_URL=https://sanyamchandak.dev   # canonical URL for SEO
VITE_CONTACT_ENDPOINT=                     # optional POST endpoint for the contact form
```

If `VITE_CONTACT_ENDPOINT` is empty, the contact form gracefully falls back to opening a prefilled `mailto:` draft.

---

## ☁️ Deployment

### Vercel (recommended)

1. Push this repo to GitHub.
2. Import the project in Vercel — it auto-detects Vite.
3. Build command `npm run build`, output directory `dist`.
4. `vercel.json` already rewrites all routes to `/` for client-side routing.

### Netlify

Build command `npm run build`, publish directory `dist`. SPA routing is handled by `public/_redirects`.

### Static hosts (GitHub Pages, S3, Cloudflare Pages)

Serve the contents of `dist/` and configure a catch-all rewrite to `index.html`.

---

## ♿ Accessibility & Performance

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and a skip link.
- Color contrast tuned for both themes; visible `:focus-visible` outlines.
- All motion honors `prefers-reduced-motion`.
- Route-split vendor chunks, lazy counters/observers, and system fonts fallback for fast first paint.

---

## 📄 License

MIT — free to adapt for your own engineering profile.
