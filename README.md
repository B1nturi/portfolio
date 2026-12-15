# Jubayer Alam Likhon — Software Engineer

A static, responsive portfolio built with React, TypeScript, Vite, and Tailwind CSS. It has no database or runtime API dependency and deploys to GitHub Pages at `https://b1nturi.github.io/portfolio/`.

## Local development

```bash
npm install
npm run dev
```

`npm run build` first runs `scripts/sync-github.mjs`, then type-checks and bundles the site. The sync script reads the repository names from `src/data/projects.ts` and requests GitHub metadata only for those. If GitHub is unavailable or rate-limits the build, it keeps the saved metadata in `src/data/generated-projects.json`.

## Editing your content

Everything about you lives in typed TypeScript files in [`src/data/`](./src/data/). A typo or missing field fails the build instead of breaking the page.

| File | What it holds |
| --- | --- |
| [`portfolio.ts`](./src/data/portfolio.ts) | Name, logo and footer name, role, location, time zone, email, CV path, bio, links, stack, experience, education |
| [`content.ts`](./src/data/content.ts) | Page text: navigation, hero badge and headline, each section's label, title and intro |
| [`projects.ts`](./src/data/projects.ts) | Featured projects, in display order |
| [`site.ts`](./src/data/site.ts) | Page title, search description, keywords, link-preview image, theme colour |
| `generated-projects.json` | Created by the build from GitHub. Don't edit it by hand |

To add a project, copy one entry in `projects.ts`. `repo` must match the GitHub repository name, and must stay on one line so the sync script can find it:

```ts
{
  repo: 'my-repository',
  title: 'A project title',
  category: 'Backend',
  problem: 'What user or engineering problem does it address?',
  solution: 'What does the project do to address it?',
  highlights: ['Important capability one', 'Important capability two'],
  technologies: ['TypeScript', 'Node.js', 'PostgreSQL'],
},
```

The page title and meta tags in `index.html` are written from `site.ts` at build time, so there is nothing to edit there. No client-side GitHub requests are made.

## CV and deployment

Add the CV as `public/resume.pdf`; `cvUrl` in `portfolio.ts` already points to `/portfolio/resume.pdf`.

Push to `main` to run the GitHub Actions Pages build and deployment. The Vite base path is `/portfolio/`.
