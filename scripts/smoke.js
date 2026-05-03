import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const requiredImports = [
  './components/core/app-shell.css',
  './components/core/badge.css',
  './components/core/metric.css',
  './components/core/table.css',
  './components/core/tabs.css',
  './components/core/timeline.css',
  './patterns/executive-dashboard.css',
  './patterns/opportunity-board.css',
  './patterns/agent-activity-rail.css',
  './patterns/evidence-drawer.css',
  './patterns/approval-gate.css',
];

const css = fs.readFileSync(path.join(root, 'blanc.css'), 'utf8');
const failures = [];

for (const importPath of requiredImports) {
  if (!css.includes(importPath)) failures.push(`Missing import: ${importPath}`);
  const diskPath = path.join(root, importPath.replace('./', ''));
  if (!fs.existsSync(diskPath)) failures.push(`Missing file: ${diskPath}`);
}

for (const template of ['templates/product-dashboard.html', 'templates/seo-studio.html']) {
  const html = fs.readFileSync(path.join(root, template), 'utf8');
  if (!html.includes('blanc.css')) failures.push(`${template} does not import blanc.css`);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('Blanc smoke checks passed.');
