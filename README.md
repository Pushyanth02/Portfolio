<div align="center">

# Pushyanth ∞ — Portfolio

**Two universes, one URL: a warm sticker-notebook student world and a dark phosphor dev terminal, folded together by an animated Infinity Fold.**

[Live site](https://pushyanth02.github.io/Portfolio/) · [About the fold](#two-universes-one-url) · [Getting started](#getting-started) · [Deploy](#deployment-github-pages)

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5_strict-3E7C4F?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5 (strict)">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-F2B33D?style=flat-square&logo=tailwindcss&logoColor=201A14" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/License-MIT-3E7C4F?style=flat-square" alt="License: MIT">
  <img src="https://img.shields.io/badge/deploy-GitHub_Pages-2EA44F?style=flat-square&logo=github&logoColor=white" alt="Deploy: GitHub Pages">
</p>

</div>

---

The personal portfolio of **Vulavala Pushyanth Reddy** — CS undergrad and full-stack developer from Bangalore, India — built as a single Next.js page that renders **two complete interfaces for the same content** and transitions between them with a page-turn animation called the Infinity Fold.

## Two universes, one URL

The **Notebook** opens on a taped portrait, warm paper, coral ink, and a grid you can draw on. **Dev** uses phosphor green, a command prompt with three working commands, and pixel-art versions of each project. Switch from the header or tap the ∞ tile in the dock. The Infinity Fold keeps your place and the project you have open. Visitors who prefer reduced motion get a short fade.

Use `#student` or `#dev` to share a specific view. The last theme and unlocked discoveries stay in the visitor’s browser. If storage is unavailable the controls still work for the current visit.

## Features

- Flip the portrait, switch themes, and open all six projects to collect discoveries in the awards section. Look for Rover’s costume next to each project.
- Open Lemniscate, One Shot: Vector Recall, Riftbound: Crownfall, JalSetu, Archmage, or Dungeoncore Necromancer for a short case study. Press the left or right arrow key on a project button to browse. Each project has live and source links.
- Select a tool for an example of where it was used. Browse awards with a mouse, touch or keyboard. Hack Club Haven links to One Shot, and certificates with attached files open the original PDFs.
- View the résumé as a PDF or readable HTML. The download serves the original supplied document.
- Prepare a Gmail draft from the contact form. Visitors review and send it themselves in Gmail.

## Updating the content

Edit `src/lib/portfolio.ts` for the profile, project links and copy, and awards shared by both themes. Project art lives in `public/art/projects/`. Run `node scripts/project-art.mjs` from the repository root with dependencies installed to regenerate the illustrations. The site uses the checked-in WebP files at build time.

For an award with a document, add a PDF and matching WebP preview to `public/art/certs/` and use `documentFiles` in its entry. Otherwise the viewer renders the award details. The résumé source is `public/Pushyanth_Reddy_Resume.pdf`. When replacing it, run `node scripts/generate_resume_pdf.mjs` to sync the alias, update the HTML transcription and refresh the SHA-256 assertion in the portfolio test.

## Tech stack

| Layer | Tools |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, static export) |
| **UI runtime** | [React 19](https://react.dev) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) (strict) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) (CSS-first) + hand-written CSS (`globals` / `student` / `dev` / `fold`) |
| **State** | [Zustand](https://zustand.docs.pmnd.rs) — mode, fold orchestration, dialogs |
| **Motion** | [Motion](https://motion.dev) (framer-motion) + CSS keyframes |
| **Visual components** | [Originkit](https://originkit.com) — Prism Grid, DotMatrix (WebGL), SVG Particles, Glass Icon, Text Morph |
| **Navigation** | [Lightswind](https://lightswind.com) Dock + `use-visual-lift` viewport hook |
| **UX chrome** | [shadcn/ui](https://ui.shadcn.com) patterns, [sonner](https://sonner.emilkowal.ski) toasts, [Lucide](https://lucide.dev) icons |
| **Typography** | Fraunces · Epilogue · Space Mono (via `next/font`) |

## Project structure

```
.
├── .github/
│   ├── workflows/deploy.yml        # GitHub Pages build & deploy (Bun + static export)
│   └── PULL_REQUEST_TEMPLATE.md    # PR checklist (mode parity, lint, mobile, a11y)
├── .vscode/                        # shared editor settings + recommended extensions
├── public/
│   ├── .nojekyll                   # tell GitHub Pages to skip Jekyll processing
│   ├── art/                        # illustrations & project art (WebP)
│   │   └── certs/                  # certificate images + original PDFs
│   ├── Pushyanth_Reddy_Resume.pdf  # resume for the modal & download
│   └── favicon.svg · icons · site.webmanifest · robots.txt
├── src/
│   ├── app/
│   │   ├── page.tsx                # the single page — both universes + fold state
│   │   ├── layout.tsx              # fonts, metadata, JSON-LD, toaster
│   │   ├── globals.css             # design tokens + base styles
│   │   ├── student.css             # student-universe sticker-notebook skin
│   │   ├── dev.css                 # dev-universe terminal skin
│   │   ├── portfolio.css           # shared layout and theme overrides
│   │   ├── fold.css                # the Infinity Fold transition
│   ├── components/
│   │   ├── site/                   # student universe: about, work, tech, beliefs,
│   │   │                           # certificates, connect, docks, resume modal, …
│   │   ├── dev/                    # dev universe: terminal windows per section
│   │   ├── originkit/              # Prism Grid, Hover Image Reveal, Liquid Grid,
│   │   │                           # DotMatrix, SVG Particles, Glass Icon, Text Morph
│   │   ├── lightswind/             # magnifying Dock + visual-viewport lift hook
│   │   └── ui/                     # shadcn/ui-style sonner toaster
│   └── lib/                        # zustand store, mode routing, tech data, utils
├── LICENSE                         # MIT
├── next.config.ts                  # static export + basePath wiring
├── package.json
├── tsconfig.json
└── README.md
```

## Getting started

**Prerequisites:** [Node.js](https://nodejs.org) ≥ 20 and [Bun](https://bun.sh) ≥ 1.1 (or your favorite npm-compatible runner).

```bash
git clone https://github.com/Pushyanth02/Portfolio.git
cd Portfolio
bun install
bun run dev        # → http://localhost:3000
```

Other scripts:

| Command | What it does |
| :--- | :--- |
| `bun run test` | Content, assets, discoveries and mode checks |
| `bun run typecheck` | TypeScript checks |
| `bun run lint` | ESLint over the whole project |
| `bun run build` | Static export → self-contained site in `out/` |
| `bun run start` | Preview the export locally (`npx serve out`) |

Building for a sub-path (e.g. a project page)? `next.config.ts` reads `NEXT_PUBLIC_BASE_PATH`:

```bash
NEXT_PUBLIC_BASE_PATH=/Portfolio bun run build
```

`next dev` ignores the export settings — local development is unaffected either way.

## Deployment (GitHub Pages)

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): it installs dependencies with Bun, computes `NEXT_PUBLIC_BASE_PATH` from the repository name (empty for `owner.github.io` sites, `/<repo>` for project sites), runs the static build, and deploys `out/` through the official Pages actions. `public/.nojekyll` is included so Pages serves the export verbatim, with no Jekyll pass.

**One-time setup** (per repository):

1. Push the repo to GitHub (default branch `main`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Done — every push to `main` (or a manual *Run workflow*) redeploys the site.

### Custom domain (optional)

Add a `CNAME` file with your domain to `public/`, point your DNS at GitHub Pages ([GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)), then enforce HTTPS in **Settings → Pages**. Since a custom domain serves the site from the root, build with an empty `NEXT_PUBLIC_BASE_PATH`.

## Credits

- [Aceternity UI](https://ui.aceternity.com/components/card-spotlight) inspired the pointer spotlight and [3D card](https://ui.aceternity.com/components/3d-card-effect) tilt. The implementation uses local CSS and Motion.
- Portfolio references from [Awwwards](https://www.awwwards.com/websites/portfolio/) and [Dribbble](https://dribbble.com/tags/portfolio) informed the typography and illustrated project index. The editorial and design passes drew on [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Impeccable](https://github.com/pbakaus/impeccable), and [Humanizer](https://github.com/blader/humanizer).

- **[Originkit](https://originkit.com)** — Prism Grid, DotMatrix, Data Pixel Arc, Glass Icon and Text Morph.
- **[Lightswind](https://lightswind.com)** — the magnifying Dock pattern, hardened here with a visual-viewport lift hook for mobile browsers.
- **[shadcn/ui](https://ui.shadcn.com)** — dialog/toast primitives and component conventions.

## License

Released under the [MIT License](LICENSE) — the code is yours to learn from and build on. The personal content (portrait, artwork, resume, copy) remains Pushyanth's own; please don't rehost it as a portfolio of yours.

## Author

**Vulavala Pushyanth Reddy** — full-stack developer, CS undergrad, Bangalore, India.

- GitHub — [Pushyanth02](https://github.com/Pushyanth02)
- LinkedIn — [pushyanth-reddy](https://www.linkedin.com/in/pushyanth-reddy)
- Email — [pushyanth2008@gmail.com](mailto:pushyanth2008@gmail.com)

<div align="center">

<sub>∞ — fold responsibly.</sub>

</div>
