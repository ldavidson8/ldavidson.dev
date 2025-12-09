import { defineConfig, fontProviders } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import mdx from '@astrojs/mdx'
import icon from 'astro-icon'

import devtoolsJson from 'vite-plugin-devtools-json'
import aiRobotsTxt from 'astro-ai-robots-txt'
import robotsTxt from 'astro-robots-txt'

import AstroPWA from '@vite-pwa/astro'
import sitemap from '@astrojs/sitemap'
import partytown from '@astrojs/partytown'
import pagefind from 'astro-pagefind'

import cloudflare from '@astrojs/cloudflare'

export default defineConfig({
  site: 'https://ldavidson.dev',
  output: 'static',

  server: {
    port: 3000,
  },

  vite: {
    plugins: [devtoolsJson(), tailwindcss()],
  },

  integrations: [
    icon(),
    mdx({}),
    robotsTxt(),
    aiRobotsTxt(),
    sitemap(),
    partytown(),
    pagefind(),
    AstroPWA(),
  ],
  experimental: {
    fonts: [
      {
        provider: fontProviders.fontsource(),
        name: 'IBM Plex Mono',
        cssVariable: '--font-ibm-plex-mono',
        weights: ['100 700'],
        fallbacks: ['monospace'],
      },
    ],
  },
  adapter: cloudflare({
    imageService: 'compile',
  }),
})
