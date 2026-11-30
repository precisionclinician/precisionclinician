import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { injectRouteSeoIntoHtml } from './src/shared/htmlSeoRenderer.ts';
import { ALL_VALID_ROUTES, SITE_ORIGIN } from './src/shared/seoRoutes.ts';

const ROOT_DIR = import.meta.dirname ?? path.resolve('.');

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'prerender-seo-routes',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(ROOT_DIR, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) return;

          const template = fs.readFileSync(indexHtmlPath, 'utf-8');

          for (const route of ALL_VALID_ROUTES) {
            const routeHtml = injectRouteSeoIntoHtml(template, route, SITE_ORIGIN);
            if (route === '/') {
              fs.writeFileSync(indexHtmlPath, routeHtml, 'utf-8');
            } else {
              const targetDir = path.join(distDir, route.replace(/^\//, ''));
              fs.mkdirSync(targetDir, { recursive: true });
              fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf-8');
            }
          }

          const notFoundHtml = injectRouteSeoIntoHtml(template, '404', SITE_ORIGIN);
          fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(moduleId: string): string | undefined {
            if (moduleId.includes('node_modules/motion')) {
              return 'motion';
            }
            if (
              moduleId.includes('node_modules/react/') ||
              moduleId.includes('node_modules/react-dom/')
            ) {
              return 'vendor';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': ROOT_DIR,
      },
    },
    server: {
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
