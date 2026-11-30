import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';

const distDir = 'dist';

// Find the generated CSS file anywhere in dist
function findCssFile(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const found = findCssFile(`${dir}/${entry.name}`);
      if (found) return found;
    } else if (entry.name.endsWith('.css')) {
      return `${dir}/${entry.name}`;
    }
  }
  return null;
}

const cssFile = findCssFile(distDir);

if (!cssFile) {
  console.error('No CSS file found in dist/');
  process.exit(1);
}

const css = readFileSync(cssFile, 'utf-8');
let html = readFileSync(`${distDir}/index.html`, 'utf-8');

// Inject CSS as a <style> tag right before </head>
const styleTag = `<style>${css}</style>`;
if (html.includes('</head>')) {
  html = html.replace('</head>', `${styleTag}\n</head>`);
} else {
  console.error('No </head> found in HTML');
  process.exit(1);
}

writeFileSync(`${distDir}/index.html`, html);
console.log(`Inlined ${cssFile} (${css.length} bytes) into index.html`);
