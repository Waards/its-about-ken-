# Kenaz Torres — Portfolio

Personal portfolio for **Kenaz Jezer Torres**, full-stack developer & automation specialist.
Live site: **https://waards.github.io/its-about-ken-/**

A warm editorial one-pager with a selective pixel-game aesthetic: a GSAP-animated hero,
Locomotive Scroll smooth scrolling + parallax, Framer Motion reveals, a "Career Quest Log"
experience timeline (all 10 roles, filterable), three visual case studies, and a downloadable résumé.

## Stack

- **React 19 + Vite 8**
- **GSAP 3** (hero timeline, heading reveals, scrub parallax, marquee)
- **Locomotive Scroll 5** (smooth scroll, parallax, scroll locking)
- **Framer Motion** (reveals, mobile menu, filters, tilt cards, copy feedback)
- **lucide-react** icons, self-hosted fonts via Fontsource (Bricolage Grotesque, Space Grotesk, JetBrains Mono, Silkscreen)
- Hand-written CSS with custom properties (no framework)

## Local development

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev        # http://127.0.0.1:5173/its-about-ken-/
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

The Vite `base` in `vite.config.js` is `/its-about-ken-/` to match the GitHub Pages project
URL. On Vercel (`VERCEL=1` during builds) it automatically switches to `/`, so the same source
deploys to both hosts. If the GitHub repo is renamed, update the base there as well.

## Deploying

### GitHub Pages (automatic)

Every push to `main` (or a manual run from the Actions tab) triggers
`.github/workflows/deploy.yml`, which installs dependencies, builds the site, and publishes
`dist/` to GitHub Pages.

### Vercel

Import the GitHub repo and use the default Vite setup:

| Setting | Value |
| --- | --- |
| Root Directory | `./` (repo root — leave empty/default) |
| Framework Preset | Vite (auto-detected) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Do not set `public` or `src` as the Root Directory. No environment variables are required.

## Editing content

All copy lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `src/data/resume.js` | Profile, contact links, services, skills, education, languages |
| `src/data/experience.js` | All 10 roles (dates, categories, bullet points) |
| `src/data/cases.js` | The three case studies and their deliverables |

To update the résumé PDF, replace `public/Resume.pdf`.

## Structure

```
src/
  App.jsx               page composition, Locomotive + GSAP setup
  components/           Header, Hero, Marquee, About, Services, Work (+ CaseVisuals),
                        Experience, Skills, Contact, Footer, Reveal, Cursor, etc.
  data/                 résumé, experience, and case-study content
  lib/scroll.js         smooth-scroll helpers (scrollTo, lock, refresh)
  styles/               one stylesheet per section + base tokens
public/
  favicon.svg
  Resume.pdf
.github/workflows/      GitHub Pages deployment
```
