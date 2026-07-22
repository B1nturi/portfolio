# 🚀 Jubayer Alam Likhon — Portfolio

A modern, responsive personal portfolio website built with **React + Vite + TypeScript + Tailwind CSS**, deployable to GitHub Pages with zero backend.

![Portfolio Preview](https://avatars.githubusercontent.com/u/114001916?v=4)

---

## ✨ Features

- 🌙 **Dark/Light mode** with system preference detection and localStorage persistence
- 🔴 **Live GitHub API data** — repos, stats, profile fetched at runtime
- 🎨 **Modern design** — custom fonts (Syne, JetBrains Mono, DM Sans), accent green palette
- 📱 **Mobile-first** responsive layout
- ⚡ **Skeleton loading** for GitHub API data
- 🔍 **Project search & language filter**
- 📊 **GitHub stats integration** (readme-stats cards)
- 🚀 **GitHub Actions CI/CD** — auto-deploy on push to `main`
- ♿ **Accessibility** — semantic HTML, ARIA labels, keyboard navigation
- 🔐 **SEO + Open Graph** meta tags

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── 404.html              # SPA routing fix for GitHub Pages
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Stats.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Education.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       └── Skeleton.tsx
│   ├── data/
│   │   └── index.ts          # ✏️ Edit your experience, education, skills here
│   ├── hooks/
│   │   ├── useGitHub.ts
│   │   ├── useTheme.ts
│   │   └── useScrollAnimation.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions auto-deployment
├── index.html
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

---

## 🛠️ Local Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# 1. Clone the repo
git clone https://github.com/B1nturi/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview   # Preview production build locally
```

---

## 🌐 Deploy to GitHub Pages

### Step 1 — Create GitHub Repository

1. Create a new repo named `portfolio` (or any name) on GitHub
2. Push this project to `main` branch

### Step 2 — Configure Vite Base Path

In `vite.config.ts`, set the base to your repo name:

```ts
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',  // ← change to your repo name
})
```

Also update `public/404.html` to match:
```js
window.location.replace('/portfolio/');  // ← same repo name
```

### Step 3 — Enable GitHub Pages

1. Go to **Settings → Pages**
2. Under **Source**, select **GitHub Actions**
3. Push to `main` — the workflow auto-deploys

### Step 4 — Your site is live at:
```
https://B1nturi.github.io/portfolio/
```

---

## ✏️ Personalization

### Update Experience & Education
Edit `src/data/index.ts`:

```ts
export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Your Job Title',
    company: 'Company Name',
    location: 'City, Country',
    period: '2023 — Present',
    description: ['What you did', 'Another thing you did'],
    technologies: ['React', 'Node.js'],
    type: 'work', // 'work' | 'internship' | 'freelance'
  },
];
```

### Update Contact Links
In `src/data/index.ts`:
```ts
export const socialLinks = {
  github: 'https://github.com/YOUR_USERNAME',
  linkedin: 'https://linkedin.com/in/YOUR_PROFILE',
  email: 'your@email.com',
  // ...
};
```

### Enable Contact Form
1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form, copy the form ID
3. In `src/components/sections/Contact.tsx`, replace `YOUR_FORM_ID`:
```ts
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

### Change GitHub Username
In `src/data/index.ts`:
```ts
export const GITHUB_USERNAME = 'YourGitHubUsername';
```

---

## 🎨 Theming

Colors are defined in `tailwind.config.js`. The accent color is `#00D4AA` (teal-green). Change it:

```js
colors: {
  accent: {
    DEFAULT: '#00D4AA',  // ← your accent color
    dark: '#00B894',
    light: '#55EFC4',
  },
}
```

---

## 📦 Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| TypeScript | Type safety |
| Tailwind CSS 3 | Styling |
| Lucide React | Icons |
| GitHub REST API | Live data |
| GitHub Actions | CI/CD |
| Formspree | Contact form (optional) |

---

## 📄 License

MIT — feel free to use this as a template for your own portfolio!

---

Made with ❤️ by [Jubayer Alam Likhon](https://github.com/B1nturi)
