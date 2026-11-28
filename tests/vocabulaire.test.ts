import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

/**
 * Géomètre Topo est une jeune entreprise, pas un cabinet : au Cameroun ce statut est réglementé et l'entreprise ne
 * l'a pas encore. Le mot ne doit apparaître ni sur le site ni sur le profil personnel. Alain Stéphane signalera un
 * changement de statut ; alors seulement, ce test pourra être revu.
 */
const TEXTE = new Set(['.astro', '.ts', '.mjs', '.js', '.py', '.md', '.json', '.css', '.html', '.txt', '.webmanifest', '.svg', '.vcf']);

const fichiers = (dossier: string): string[] =>
  readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) return fichiers(chemin);
    return TEXTE.has(extname(nom)) ? [chemin] : [];
  });

test('le mot « cabinet » n’apparaît ni sur le site ni sur le profil personnel', () => {
  const liste = [...fichiers('src'), ...fichiers('public'), ...fichiers('profil-alain-stephane')];
  assert.ok(liste.length > 50);
  for (const fichier of liste) {
    assert.ok(!/\bcabinets?\b/i.test(readFileSync(fichier, 'utf8')), `« cabinet » trouvé dans ${fichier}`);
  }
});
