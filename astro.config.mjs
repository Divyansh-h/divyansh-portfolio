import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

try {
  process.loadEnvFile();
} catch (err) {
  if (err && typeof err === 'object' && 'code' in err && err.code !== 'ENOENT') {
    throw err;
  }
}

const rawSiteUrl = process.env.SITE_URL?.trim();
const isVercelProduction = process.env.VERCEL_ENV === 'production';

if (isVercelProduction && !rawSiteUrl) {
  throw new Error('SITE_URL environment variable is required for Vercel production builds.');
}

const siteUrl = rawSiteUrl || 'http://localhost:4321';

try {
  new URL(siteUrl);
} catch {
  throw new Error(`Invalid SITE_URL environment variable: "${siteUrl}"`);
}

export default defineConfig({
  site: siteUrl,
  output: 'static',
  integrations: [sitemap()],
});
