import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { portfolio } from './src/data/portfolio'
import { site } from './src/data/site'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Writes the page title, meta tags and structured data into index.html from src/data/site.ts and portfolio.ts. */
function siteMeta(): Plugin {
  const meta = (attribute: 'name' | 'property', key: string, value: string): HtmlTagDescriptor => ({
    tag: 'meta',
    attrs: { [attribute]: key, content: value },
    injectTo: 'head',
  })

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: portfolio.name,
        alternateName: portfolio.username,
        jobTitle: portfolio.role,
        email: portfolio.email,
        address: { '@type': 'PostalAddress', addressLocality: portfolio.location.split(',')[0].trim(), addressCountry: site.country },
        url: site.url,
        sameAs: [portfolio.links.github, portfolio.links.linkedin],
        knowsAbout: site.knowsAbout,
      },
      { '@type': 'WebSite', name: `${portfolio.name} — ${portfolio.role}`, url: site.url, inLanguage: 'en' },
    ],
  }

  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return {
        html: html.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(site.title)}</title>`),
        tags: [
          meta('name', 'description', site.description),
          meta('name', 'keywords', site.keywords.join(', ')),
          meta('name', 'author', portfolio.name),
          meta('name', 'theme-color', site.themeColor),
          { tag: 'link', attrs: { rel: 'canonical', href: site.url }, injectTo: 'head' },
          meta('property', 'og:type', 'website'),
          meta('property', 'og:url', site.url),
          meta('property', 'og:title', site.title),
          meta('property', 'og:description', site.shareDescription),
          meta('property', 'og:image', site.image),
          meta('name', 'twitter:card', 'summary_large_image'),
          meta('name', 'twitter:title', site.title),
          meta('name', 'twitter:description', site.shareDescription),
          meta('name', 'twitter:image', site.image),
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            // Escape "<" so text in the data can never close the script tag early.
            children: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
            injectTo: 'head',
          },
        ],
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), siteMeta()],
  base: '/portfolio/', // Change to your repo name e.g. '/your-repo-name/'
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
