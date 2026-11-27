import type { APIRoute } from 'astro';
import { site } from '../../config/site.ts';
import { profil } from '../../data/profil.ts';

/** Échappement des valeurs vCard 3.0 (virgules, points-virgules, barres obliques inverses). */
const esc = (value: string) => value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;');

/** Carte de contact du profil (« Ajouter à mes contacts »), générée avec les coordonnées du site. */
export function vcard(): string {
  const tel = site.phoneHref.replace(/^tel:/, '');
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc('Olou’ou')};${esc(profil.prenoms)};;;`,
    `FN:${esc(`${profil.prenoms} Olou’ou`)}`,
    `ORG:${esc(site.name)}`,
    `TITLE:${esc(profil.titre)}`,
    tel && `TEL;TYPE=CELL,VOICE:${tel}`,
    site.email && `EMAIL;TYPE=INTERNET:${site.email}`,
    `URL:${profil.url}`,
    `ADR;TYPE=WORK:;;${esc(site.district)};${esc(site.city)};;;Cameroun`,
    `NOTE:${esc('Géomètre topographe diplômé de l’ENSTP (Master en Topographie et Cadastre) : levés GNSS et station totale, implantation, terrassements, géomatique.')}`,
    'END:VCARD',
  ].filter(Boolean);
  return `${lines.join('\r\n')}\r\n`;
}

export const GET: APIRoute = () =>
  new Response(vcard(), { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
