import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { RangeRequestsPlugin } from 'workbox-range-requests';


// https://vite.dev/config/
export default defineConfig({
  plugins:
  [react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'SONUS — Sons ambientes em loop',
        short_name: 'SONUS',
        description: 'Player de sons ambientes em loop infinito para foco, sono e inspiração.',
        start_url: '/',
        display: 'standalone',
        background_color: '#0f0f1a',
        theme_color: '#0f0f1a',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      },
      workbox: {
        runtimeCaching: [{
          urlPattern: /^https:\/\/firebasestorage\.googleapis\.com\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'sonus-audios',
            expiration: { maxAgeSeconds: 60 * 60 * 24 * 30 },
            plugins: [new RangeRequestsPlugin()]
          }
        }]
      }
    })
  ],  
})
