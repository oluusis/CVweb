// Renders cv/cv.html to cv/oliver-hruban-cv-cs.pdf and cv/oliver-hruban-cv-en.pdf with headless Chrome.
// Usage: node scripts/build-cv.mjs    (set CHROME=<path to chrome.exe / msedge.exe> if it is not found)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const candidates = [
    process.env.CHROME,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);
const chrome = candidates.find(existsSync);
if (!chrome) { console.error('Chrome/Edge not found, set CHROME'); process.exit(1); }

const src = pathToFileURL(join(root, 'cv', 'cv.html')).href;
for (const lang of ['cs', 'en']) {
    const out = join(root, 'cv', `oliver-hruban-cv-${lang}.pdf`);
    const profile = mkdtempSync(join(tmpdir(), 'cv-chrome-'));
    try {
        execFileSync(chrome, [
            '--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${profile}`,
            '--virtual-time-budget=3000', `--print-to-pdf=${out}`, `${src}?lang=${lang}`
        ], { stdio: 'inherit' });
    } finally { rmSync(profile, { recursive: true, force: true }); }
    console.log('wrote', out);
}
