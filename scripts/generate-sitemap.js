// scripts/generate-sitemap.js
// Run this with: node scripts/generate-sitemap.js

const fs = require('fs');
const path = require('path');

const baseUrl = 'https://yourportfolio.com'; // Change this to your actual domain

const pages = [
  { path: '', changefreq: 'weekly', priority: '1.0' },
  { path: '#about', changefreq: 'monthly', priority: '0.8' },
  { path: '#projects', changefreq: 'weekly', priority: '0.9' },
  { path: '#contact', changefreq: 'monthly', priority: '0.7' },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.path}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

const sitemapPath = path.join(__dirname, '../public/sitemap.xml');
fs.writeFileSync(sitemapPath, sitemap);
console.log('✓ Sitemap generated successfully!');
