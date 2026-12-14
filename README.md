# Jubayer Alam Likhon — Software Engineer

A static, responsive portfolio built with React, TypeScript, Vite, and Tailwind CSS. It has no database or runtime API dependency and deploys to GitHub Pages at `https://b1nturi.github.io/portfolio/`.

## Local development

```bash
npm install
npm run dev
```

`npm run build` first runs `scripts/sync-github.mjs`, then type-checks and bundles the site. The sync script reads the curated project list and requests GitHub metadata only for those repository names. If GitHub is unavailable or rate-limits the build, it retains the checked-in metadata in `src/data/generated-projects.json`.

## Curating projects

Edit [`src/data/projects.txt`](./src/data/projects.txt) directly in GitHub’s web editor. Separate each project with a line containing `---`. Use one `key: value` per line; separate highlights with semicolons and technologies with commas. The `repo` value must match the GitHub repository name.

```text
repo: my-repository
title: A project title
category: Backend
problem: What user or engineering problem does it address?
solution: What does the project do to address it?
highlights: Important capability one; Important capability two
technologies: TypeScript, Node.js, PostgreSQL
```

The generated project metadata is build output from this text and GitHub’s public API. Project order in the text file is the display order. No client-side GitHub requests are made.

## Profile and deployment

Update the typed profile, availability, stack, links, experience, and education in [`src/data/portfolio.ts`](./src/data/portfolio.ts). Add the CV as `public/resume.pdf`; the download links already point to `/portfolio/resume.pdf`.

Push to `main` to run the GitHub Actions Pages build and deployment. The Vite base path is `/portfolio/`.
