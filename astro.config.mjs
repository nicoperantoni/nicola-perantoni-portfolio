import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { routes } from './src/i18n/ui';

const SITE = 'https://devastante.studio';

export default defineConfig({
  site: SITE,
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Space Grotesk',
      cssVariable: '--font-display',
      options: {
        variants: [{ src: ['./src/assets/fonts/SpaceGrotesk-SemiBold.woff2'], weight: 600, style: 'normal' }],
      },
      fallbacks: ['Helvetica', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Archivo',
      cssVariable: '--font-text',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Helvetica', 'Arial', 'sans-serif'],
    },
  ],
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      lastmod: new Date(),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const page = Object.values(routes).find((r) => r.it === path || r.en === path);
        if (page) {
          const abs = (p) => new URL(p, SITE).href;
          item.links = [
            { lang: 'it', url: abs(page.it) },
            { lang: 'en', url: abs(page.en) },
            { lang: 'x-default', url: abs(page.it) },
          ];
        }
        return item;
      },
    }),
  ],
});
