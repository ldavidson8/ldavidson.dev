import { defineConfig, envField, fontProviders } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import mdx from '@astrojs/mdx'
import Icons from 'unplugin-icons/vite'

import devtoolsJson from 'vite-plugin-devtools-json'
import aiRobotsTxt from 'astro-ai-robots-txt'
import robotsTxt from 'astro-robots-txt'

import AstroPWA from '@vite-pwa/astro'
import sitemap from '@astrojs/sitemap'
import partytown from '@astrojs/partytown'
import pagefind from 'astro-pagefind'

import cloudflare from '@astrojs/cloudflare'

import node from '@astrojs/node'

export default defineConfig({
  site: 'https://ldavidson.dev',
  output: 'static',

  server: {
    port: 3000,
  },

  env: {
    schema: {
      SPOTIFY_CLIENT_ID: envField.string({ context: 'server', access: 'secret' }),
      SPOTIFY_CLIENT_SECRET: envField.string({ context: 'server', access: 'secret' }),
      SPOTIFY_REDIRECT_URI: envField.string({ context: 'server', access: 'secret' }),
      SPOTIFY_REFRESH_TOKEN: envField.string({ context: 'server', access: 'secret' }),
    },
  },

  vite: {
    plugins: [
      devtoolsJson(),
      Icons({
        compiler: 'astro',
        autoInstall: true,
      }),
      tailwindcss(),
    ],
    build: {
      emptyOutDir: true,
    },
  },

  integrations: [
    mdx({}),
    robotsTxt(),
    aiRobotsTxt(),
    sitemap(),
    partytown(),
    pagefind(),
    AstroPWA({
      mode: 'production',
      registerType: 'autoUpdate',
      manifest: {
        name: 'Lewis Davidson - Portfolio',
        short_name: 'LDavidson',
        description: "Hey, I'm Lewis - a fullstack developer",
        theme_color: '#121212',
        background_color: '#121212',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-192-maskable.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icon-512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,gif,webp,woff,woff2}'],
      },
      devOptions: {
        enabled: false,
      },
    }),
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
  markdown: {
    shikiConfig: {
      themes: {
        light: 'vitesse-light',
        dark: 'vitesse-dark',
      },
    },
  },
})
