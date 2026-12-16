import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
// Link previews need a full image address. Vercel supplies the domain at build time.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = domain ? `https://${domain}` : '';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        {
            name: 'site-url',
            transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
        },
    ],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/setup.ts',
        css: true,
    },
});
