import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://staging.unisonmentalhealth.com',
  integrations: [
    tailwind({
      config: {
        path: './tailwind.config.js'
      }
    }),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US'
        }
      }
    })
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  },
  vite: {
    optimizeDeps: {
      include: ['gray-matter', 'marked']
    }
  },
  build: {
    assets: '_assets'
  },
  server: {
    port: 3000,
    host: true
  },
  experimental: {
    assets: true
  }
});