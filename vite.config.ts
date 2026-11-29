// ABOUTME: Vite configuration with Preact, Tailwind, and prerendering.
// ABOUTME: Prerenders the main site and includes the standalone trip page.

import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'
import tailwindcss from '@tailwindcss/vite'
import blogPosts from './plugins/blog-posts.ts'
import artBooks from './plugins/art-books.ts'
import rssFeed from './plugins/rss-feed.ts'
import photoCollections from './plugins/photo-collections.ts'
import siteConfig from './plugins/site-config.ts'

export default defineConfig({
  plugins: [
    preact({
      prerender: {
        enabled: true,
        renderTarget: '#app',
      },
    }),
    tailwindcss(),
    blogPosts(),
    artBooks(),
    photoCollections(),
    siteConfig(),
    rssFeed(),
  ],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        japanTrip: fileURLToPath(new URL('./japan-trip/index.html', import.meta.url)),
      },
    },
  },
})
