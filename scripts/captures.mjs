// Génère l'image de partage public/og-image.png (1200 × 630) à partir de scripts/og-template.html :
//   node scripts/captures.mjs
// Navigateur : Chrome ou Edge installés, ou le chemin donné dans BROWSER_PATH.
import { copyFile, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const publicDir = path.join(root, 'public');

const browser = [
  process.env.BROWSER_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((candidate) => candidate && existsSync(candidate));

/** Lance Chrome ou Edge sans interface, avec un profil temporaire. */
async function headless(args) {
  if (!browser) throw new Error('Chrome ou Edge introuvable : indiquez son chemin dans BROWSER_PATH.');
  const profile = await mkdtemp(path.join(os.tmpdir(), 'portfolio-capture-'));
  try {
    await run(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--hide-scrollbars',
        '--force-color-profile=srgb',
        `--user-data-dir=${profile}`,
        ...args,
      ],
      { timeout: 90_000 },
    );
  } finally {
    await rm(profile, { recursive: true, force: true }).catch(() => undefined);
  }
}

async function og() {
  const fonts = path.join(root, 'node_modules');
  const dataUri = async (file, type) => `data:${type};base64,${(await readFile(file)).toString('base64')}`;
  const image = (name) => dataUri(path.join(root, 'src/assets', name), 'image/webp');

  const replacements = {
    BAGEL: await dataUri(path.join(fonts, '@fontsource/bagel-fat-one/files/bagel-fat-one-latin-400-normal.woff2'), 'font/woff2'),
    FIGTREE: await dataUri(path.join(fonts, '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2'), 'font/woff2'),
    COOKIE: await image('cookie/cookie-ferme.webp'),
    ARM: await image('objets/doigt.webp'),
    PIGEON: await image('objets/pigeon-droite.webp'),
  };
  let html = await readFile(path.join(root, 'scripts/og-template.html'), 'utf8');
  html = html.replace(/\{\{(\w+)\}\}/g, (match, key) => replacements[key] ?? match);

  const work = await mkdtemp(path.join(os.tmpdir(), 'portfolio-og-'));
  const page = path.join(work, 'og.html');
  const shot = path.join(work, 'og.png');
  try {
    await writeFile(page, html);
    await headless([`--screenshot=${shot}`, '--window-size=1200,630', '--virtual-time-budget=4000', `file:///${page.replace(/\\/g, '/')}`]);
    const output = path.join(publicDir, 'og-image.png');
    // Recadre au format exact et compresse l'image finale.
    await sharp(shot).resize(1200, 630, { fit: 'cover', position: 'top' }).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(output);
    await copyFile(output, path.join(dist, 'og-image.png')).catch(() => undefined);
    console.log(`Image de partage : ${path.relative(root, output)} (${Math.round((await stat(output)).size / 1024)} Ko)`);
  } finally {
    await rm(work, { recursive: true, force: true });
  }
}

await og();
