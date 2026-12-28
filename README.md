# Novo AI — Homepage Prototype

Interactive static homepage prototype for Novo AI, built with Next.js App Router (`output: "export"`), TypeScript, Tailwind CSS v4, Motion, and Phosphor Icons.

**Live preview:** https://lighthouse16.github.io/novo-ai-web/

## Scope

This repository covers the homepage UI prototype only. Demo form submission is handled client-side for preview purposes, and sample claim line items shown in interactive specimens are illustrative. Published company metrics, partner marks, and client quotes reflect existing public materials.

## Preview

| Hero (Interactive Scan Lens) | About & Metrics |
| :---: | :---: |
| ![Hero](docs/previews/01-hero.png) | ![About](docs/previews/02-about.png) |

| Problem Pipeline | Data Extraction & ICD-10 Mapping |
| :---: | :---: |
| ![Problem](docs/previews/03-problem.png) | ![Platform](docs/previews/04-platform.png) |

| Abuse Prevention & Cost Containment | Global Evidence (90+ Languages) |
| :---: | :---: |
| ![Abuse and Cost](docs/previews/05-abuse-and-cost.png) | ![Global Evidence](docs/previews/06-global-evidence.png) |

| Audiences & Ecosystem | Testimonials |
| :---: | :---: |
| ![Audiences](docs/previews/07-audiences.png) | ![Testimonials](docs/previews/08-testimonials.png) |

### Footer Wordmark (Hover Interaction)

![Footer](docs/previews/09-footer.png)

## Structure

```text
docs/
└── previews/            # Desktop section preview screenshots
src/
├── app/                 # App Router entry, metadata, and global styles
├── components/
│   ├── layout/          # Navigation bar, footer, and contact section
│   ├── sections/        # Homepage sections and interactive product specimens
│   └── ui/              # Shared modal primitives
└── lib/
    └── assets.ts        # Base-path-aware asset URL helper for static hosting
public/
└── assets/              # Local images, flags, logos, and dotted globe SVG
```

## Development

```bash
npm install
npm run dev
```

## Static Build

```bash
npm run typecheck
npm run build
```

For subpath hosting (such as GitHub Pages), set `NEXT_PUBLIC_BASE_PATH`:

```bash
NEXT_PUBLIC_BASE_PATH=/novo-ai-web npm run build
```

Deployment to GitHub Pages is automated via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) on pushes to `main`.
