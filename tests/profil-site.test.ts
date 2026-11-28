import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Le profil personnel d'OLOU'OU Alain Stéphane est un site à part (dossier profil-alain-stephane/, publié sur
 * alain-stephane-olouou.vercel.app). À sa demande, il n'a rien à voir avec l'entreprise Géomètre Topo et son site :
 * ces tests empêchent de mélanger à nouveau les deux.
 */
const DOSSIER = 'profil-alain-stephane';
const URL_PROFIL = 'https://alain-stephane-olouou.vercel.app';
const EMAIL = 'alainstephaneolouou@gmail.com';
const lire = (fichier: string) => readFileSync(join(DOSSIER, fichier), 'utf8');
const PUBLIES = ['index.html', 'styles.css', 'app.js', 'vercel.json', 'alain-stephane-olouou.vcf', 'qr.svg'];

const MENTIONS_ENTREPRISE = [
  /g[ée]om[èe]tre[\s-]*topo(?![a-zà-ÿ])/i, // « Géomètre Topo », geometre-topo (mais pas « géomètre topographe »)
  /geometretopogeometre/i,
  /cradat/i,
  /geometregeometregeometre|geometre_topo_/i, // pages Facebook et Instagram de l'entreprise
];

test('le profil ne mentionne pas l’entreprise', () => {
  for (const fichier of PUBLIES) {
    const contenu = lire(fichier);
    for (const motif of MENTIONS_ENTREPRISE) assert.ok(!motif.test(contenu), `${fichier} contient ${motif}`);
  }
});

test('le site de l’entreprise ne mentionne pas le profil personnel', () => {
  const fichiers = (dossier: string): string[] =>
    readdirSync(dossier).flatMap((nom) => {
      const chemin = join(dossier, nom);
      return statSync(chemin).isDirectory() ? fichiers(chemin) : [chemin];
    });
  for (const fichier of [...fichiers('src'), 'astro.config.mjs', 'vercel.json']) {
    if (!/\.(astro|ts|mjs|js|json|css|md)$/.test(fichier)) continue;
    const contenu = readFileSync(fichier, 'utf8');
    assert.ok(!contenu.includes('alain-stephane-olouou'), `${fichier} renvoie vers le profil personnel`);
    assert.ok(!contenu.includes('alainstephaneolouou'), `${fichier} contient l'e-mail personnel`);
  }
  assert.ok(!existsSync('src/pages/profil'), 'le site de l’entreprise ne doit plus avoir de page /profil');
});

test('coordonnées personnelles et adresse propre au profil', () => {
  const html = lire('index.html');
  assert.ok(html.includes(`mailto:${EMAIL}`));
  assert.ok(html.includes(`${URL_PROFIL}/og-image.jpg`));
  assert.ok(html.includes('tel:+237697813446'));
  const vcf = lire('alain-stephane-olouou.vcf');
  assert.ok(vcf.includes(`EMAIL;TYPE=INTERNET:${EMAIL}`));
  assert.ok(vcf.includes(`URL:${URL_PROFIL}`));
});

test('la carte de contact est une vCard valide (CRLF, lignes de 75 octets au plus)', () => {
  const vcf = readFileSync(join(DOSSIER, 'alain-stephane-olouou.vcf'));
  const texte = vcf.toString('utf8');
  assert.ok(texte.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n'));
  assert.ok(texte.endsWith('END:VCARD\r\n'));
  assert.equal(texte.replace(/\r\n/g, '').includes('\n'), false, 'fins de ligne CRLF uniquement');
  for (const ligne of texte.split('\r\n')) assert.ok(Buffer.byteLength(ligne) <= 75, `ligne trop longue : ${ligne.slice(0, 30)}`);
});

test('tous les fichiers appelés par la page existent', () => {
  const html = lire('index.html');
  const chemins = new Set<string>();
  for (const [, valeur] of html.matchAll(/(?:src|href|srcset)="([^"]+)"/g)) {
    for (const morceau of valeur.split(',')) {
      const chemin = morceau.trim().split(/\s+/)[0];
      if (chemin.startsWith('/') && !chemin.startsWith('//')) chemins.add(chemin.split(/[?#]/)[0]);
    }
  }
  assert.ok(chemins.size > 20);
  for (const chemin of chemins) {
    const fichier = chemin === '/' ? 'index.html' : chemin.slice(1);
    assert.ok(existsSync(join(DOSSIER, fichier)), `fichier manquant : ${chemin}`);
  }
});

test('non indexé, et outils non publiés', () => {
  assert.match(lire('index.html'), /<meta name="robots" content="noindex/);
  const config = JSON.parse(lire('vercel.json'));
  const global = config.headers.find((h: { source: string }) => h.source === '/(.*)');
  assert.ok(global.headers.some((h: { key: string; value: string }) => h.key === 'X-Robots-Tag' && h.value.startsWith('noindex')));
  const ignores = lire('.vercelignore').split('\n');
  assert.ok(ignores.includes('outils') && ignores.includes('README.md'));
});
