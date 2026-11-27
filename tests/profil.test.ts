import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { profil } from '../src/data/profil.ts';
import { gallery } from '../src/data/gallery.ts';

const images = JSON.parse(readFileSync(new URL('../src/data/images.json', import.meta.url), 'utf8')) as Record<string, unknown>;

test('les photos du profil existent et sont générées', () => {
  for (const slug of [profil.portrait, profil.couverture, ...profil.photos]) {
    assert.ok(gallery.some((g) => g.slug === slug), `photo absente de la galerie : ${slug}`);
    assert.ok(images[slug], `photo non générée (npm run images) : ${slug}`);
  }
});

test('le profil est complet', () => {
  assert.ok(profil.experiences.length > 0);
  assert.ok(profil.formation.length > 0);
  assert.ok(profil.competences.length > 0);
  assert.match(profil.linkedin, /^https:\/\/www\.linkedin\.com\/in\//);
  assert.equal(profil.url, 'https://geometre-topo.vercel.app/profil');
});
