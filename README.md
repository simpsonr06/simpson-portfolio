# Simpson R. — Engineering Portfolio

Static-first personal engineering portfolio for **Simpson R.**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React, configured for GitHub Pages deployment.

## Architecture & Stack

- **Framework:** Next.js 16 (App Router, `output: "export"`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with custom dark minimalist design tokens (`#090B0A` background, `#111512` surface, `#10B981` accent)
- **Typography:** Geist & JetBrains Mono via `next/font/google`
- **Motion & Icons:** Framer Motion (with `prefers-reduced-motion` support) & Lucide React
- **Deployment:** GitHub Actions → GitHub Pages (`out/`)

## Local Development

```bash
npm install
npm run dev
```

## Verification & Static Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

For GitHub Pages project-site subpath builds:

```bash
NEXT_PUBLIC_BASE_PATH=/simpson-portfolio npm run build
```

## Content Configuration

All portfolio content is separated from presentation in `src/data/`:

- `src/data/profile.ts` — identity, headline, contact email (placeholder until configured), social links, optional resume & availability
- `src/data/projects.ts` — project showcase with verified implementation statuses
- `src/data/expertise.ts` — technical capabilities across 6 engineering domains
- `src/data/experience.ts` — verified internships, technical leadership, and engineering experience
- `src/data/research.ts` — applied research and experimentation tracks
