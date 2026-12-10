// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://mxmw.au',
  trailingSlash: 'ignore',
  vite: {
    resolve: {
      alias: {
        // Lets content files refer to images as "@media/<folder>/<file>".
        '@media': fileURLToPath(new URL('./content/media', import.meta.url)),
      },
    },
  },
});
