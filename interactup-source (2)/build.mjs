import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const out = await build({ entryPoints: ['src/main.jsx'], bundle: true, minify: true, write: false, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' } });
const js = out.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = readFileSync('src/styles.css', 'utf8');
const icon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23493326'/%3E%3Cpath d='M9 21l7-10 7 10' fill='none' stroke='%23f4efe6' stroke-width='3'/%3E%3C/svg%3E";
const title = 'InteractUp | Youth leadership and public speaking community';
const desc = 'Build confidence, real-world skills and connections with InteractUp.';

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', `<!doctype html>
<html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta name="twitter:card" content="summary"><link rel="icon" href="${icon}">
<script>try{if(localStorage.getItem('iu-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Manrope:wght@500;600;800&family=Playfair+Display:ital,wght@0,500;1,400;1,500&display=swap">
<style>${css}</style></head><body><div id="root"></div><noscript>This site needs JavaScript.</noscript><script>${js}</script></body></html>`);
console.log('dist/index.html', Math.round((js.length + css.length) / 1024), 'KB');
