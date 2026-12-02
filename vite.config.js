import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function resolveSiteUrl() {
  const raw =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    'https://bk-b-paud.vercel.app';
  return raw.replace(/\/+$/, '');
}

function seoStaticFilesPlugin() {
  const siteUrl = resolveSiteUrl();
  const buildDate = new Date().toISOString().slice(0, 10);
  const gscCode = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();
  const gscMeta = gscCode
    ? `<meta name="google-site-verification" content="${gscCode}" />`
    : '';

  return {
    name: 'seo-site-url-replace',
    transformIndexHtml(html) {
      return html
        .replaceAll('__SITE_URL__', siteUrl)
        .replace('__GSC_META__', gscMeta);
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      for (const fileName of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
        const filePath = path.join(distDir, fileName);
        if (!fs.existsSync(filePath)) continue;
        const updated = fs
          .readFileSync(filePath, 'utf8')
          .replaceAll('__SITE_URL__', siteUrl)
          .replaceAll('__BUILD_DATE__', buildDate);
        fs.writeFileSync(filePath, updated, 'utf8');
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [seoStaticFilesPlugin()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
