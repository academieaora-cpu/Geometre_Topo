// Rend les images du profil avec Playwright : aperçu de partage (og-image.jpg), icônes et PDF de présentation.
// Usage : node profil-alain-stephane/outils/rendre.mjs [chemin-du-pdf]
// (Playwright doit être installé ; le PDF n'est créé que si un chemin est donné.)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ICI = join(dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.vcf': 'text/vcard' };

// Petit serveur local pour que les chemins absolus (/styles.css, /img/…) fonctionnent comme en ligne.
const serveur = createServer(async (req, res) => {
  const chemin = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  const fichier = chemin || 'index.html';
  try {
    const corps = await readFile(join(ICI, fichier));
    res.writeHead(200, { 'Content-Type': TYPES[extname(fichier)] ?? 'application/octet-stream' });
    res.end(corps);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${serveur.address().port}`;

const POLICE = `@font-face { font-family: 'Manrope'; font-weight: 200 800; src: url('/fonts/manrope-latin-wght-normal.woff2') format('woff2'); }
  * { box-sizing: border-box; margin: 0; } body { font-family: 'Manrope', sans-serif; }`;

const apercu = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>${POLICE}
  body { width: 1200px; height: 630px; display: grid; grid-template-columns: 470px 1fr; background: #0f3d2e; overflow: hidden; }
  .photo { background: url('/img/leve-gnss-rue-1080.webp') center 28% / cover; }
  .texte { position: relative; padding: 58px 60px; color: #fff; display: flex; flex-direction: column;
    background: url('/img/courbes.svg') center / cover, #0f3d2e; }
  .kicker { align-self: flex-start; padding: 7px 16px; border-radius: 999px; border: 2px solid #8fd19e; color: #8fd19e;
    font-size: 19px; font-weight: 800; letter-spacing: .14em; }
  h1 { margin-top: 30px; font-size: 76px; line-height: .98; font-weight: 800; letter-spacing: .01em; }
  h1 span { display: block; font-size: 58px; font-weight: 700; letter-spacing: -.01em; }
  .titre { margin-top: 20px; font-size: 31px; font-weight: 700; color: #bfe5c7; }
  .trait { width: 84px; height: 5px; margin: 26px 0 22px; border-radius: 3px; background: #8fd19e; }
  .domaines { font-size: 24px; line-height: 1.45; color: #d7e8dc; }
  .bas { margin-top: auto; display: flex; flex-direction: column; gap: 4px; white-space: nowrap; font-size: 22px; font-weight: 700; color: #8fd19e; }
  .bas span + span { color: #ffffff; }
</style></head><body>
  <div class="photo"></div>
  <div class="texte">
    <p class="kicker">PROFIL PROFESSIONNEL</p>
    <h1>OLOU’OU<span>Alain Stéphane</span></h1>
    <p class="titre">Géomètre topographe · Master ENSTP</p>
    <div class="trait"></div>
    <p class="domaines">Levés GNSS et station totale · Implantation<br>Terrassements · Géomatique · SIG</p>
    <p class="bas"><span>Yaoundé · tout le Cameroun</span><span>alain-stephane-olouou.vercel.app</span></p>
  </div>
</body></html>`;

const icone = (taille) => `<!doctype html><html><head><meta charset="utf-8"><style>${POLICE}
  body { width: ${taille}px; height: ${taille}px; display: grid; place-items: center; overflow: hidden;
    background: url('/img/courbes.svg') 30% 30% / 600% auto, #0f3d2e; color: #fff; }
  b { font-size: ${Math.round(taille * 0.46)}px; font-weight: 800; letter-spacing: -.04em; }
  i { color: #8fd19e; font-style: normal; }
</style></head><body><b>A<i>O</i></b></body></html>`;

const navigateur = await chromium.launch();
try {
  const page = await navigateur.newPage({ viewport: { width: 1200, height: 630 } });
  // On se place sur le serveur local pour que les chemins /img/… et /fonts/… du gabarit se résolvent.
  await page.goto(`${base}/`);
  await page.setContent(apercu, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(ICI, 'og-image.jpg'), type: 'jpeg', quality: 86 });

  for (const [taille, nom] of [[180, 'apple-touch-icon.png'], [32, 'favicon-32.png']]) {
    await page.setViewportSize({ width: taille, height: taille });
    await page.setContent(icone(taille), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(ICI, nom) });
  }

  const sortiePdf = process.argv[2];
  if (sortiePdf) {
    const pdf = await navigateur.newPage({ viewport: { width: 1100, height: 1400 } });
    await pdf.goto(`${base}/`, { waitUntil: 'networkidle' });
    for (const img of await pdf.$$('img[loading="lazy"]')) await img.evaluate((el) => { el.loading = 'eager'; });
    await pdf.waitForLoadState('networkidle');
    await pdf.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
    await pdf.emulateMedia({ media: 'print' });
    await pdf.pdf({ path: sortiePdf, format: 'A4', printBackground: true, scale: 0.74, preferCSSPageSize: true });
    console.log(`PDF : ${sortiePdf}`);
  }
  console.log('Images rendues : og-image.jpg, apple-touch-icon.png, favicon-32.png');
} finally {
  await navigateur.close();
  serveur.close();
}
