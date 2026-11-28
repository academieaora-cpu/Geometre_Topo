#!/usr/bin/env python3
"""Génère les fichiers dérivés du profil : courbes de niveau (décor), code QR et carte de contact (.vcf).

À relancer après tout changement d'adresse du site, de téléphone ou d'e-mail :
    python3 profil-alain-stephane/outils/generer.py
Dépendances : Pillow et qrcode (pip install pillow qrcode).
"""
import base64
import io
import math
import random
from pathlib import Path

import qrcode
import qrcode.image.svg
from PIL import Image

ICI = Path(__file__).resolve().parent.parent  # dossier publié (profil-alain-stephane/)

PROFIL = {
    'url': 'https://alain-stephane-olouou.vercel.app',
    'nom': 'Olou’ou',
    'prenoms': 'Alain Stéphane',
    'titre': 'Géomètre topographe',
    'telephone': '+237697813446',
    'email': 'alainstephaneolouou@gmail.com',
    'linkedin': 'https://www.linkedin.com/in/alain-stephane-olou-ou-484150327',
    'ville': 'Yaoundé',
    'pays': 'Cameroun',
    'note': 'Géomètre topographe diplômé de l’ENSTP (Master en Topographie et Cadastre) : levés GNSS et station '
            'totale, implantation, terrassements, géomatique.',
}

VERT_FORET = '#0f3d2e'


# --- Courbes de niveau (motif décoratif, clin d'œil à la topographie) -------------------------------------------

def _chemin_lisse(points):
    """Courbe fermée passant par les points (Catmull-Rom convertie en Bézier cubiques)."""
    n = len(points)
    d = [f'M{points[0][0]:.0f},{points[0][1]:.0f}']
    for i in range(n):
        p0, p1, p2, p3 = points[i - 1], points[i], points[(i + 1) % n], points[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f'C{c1[0]:.0f},{c1[1]:.0f} {c2[0]:.0f},{c2[1]:.0f} {p2[0]:.0f},{p2[1]:.0f}')
    return ''.join(d) + 'Z'


def courbes_svg():
    rnd = random.Random(2022)
    largeur, hauteur = 1200, 800
    collines = [(260, 210, 15), (930, 560, 17), (1080, 90, 7), (90, 720, 8)]
    chemins = []
    for cx, cy, niveaux in collines:
        harmoniques = [(rnd.uniform(4, 11), rnd.uniform(0, 2 * math.pi)) for _ in range(4)]
        for j in range(1, niveaux + 1):
            rayon = 22 * j
            pts = []
            for i in range(36):
                t = 2 * math.pi * i / 36
                r = rayon + sum(a * (0.35 + j / niveaux) * math.sin((k + 2) * t + p) for k, (a, p) in enumerate(harmoniques))
                pts.append((cx + r * math.cos(t), cy + r * 0.78 * math.sin(t)))
            chemins.append(f'<path d="{_chemin_lisse(pts)}"/>')
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {largeur} {hauteur}" '
        f'preserveAspectRatio="xMidYMid slice" fill="none" stroke="#ffffff" stroke-opacity="0.10" stroke-width="1.3">'
        + ''.join(chemins) + '</svg>\n'
    )


# --- Code QR -----------------------------------------------------------------------------------------------------

def qr_svg(url):
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=2,
                       image_factory=qrcode.image.svg.SvgPathImage)
    qr.add_data(url)
    qr.make(fit=True)
    svg = qr.make_image().to_string(encoding='unicode')
    # Modules vert forêt sur fond blanc (contraste suffisant pour tous les lecteurs).
    svg = svg.replace('fill="#000000"', f'fill="{VERT_FORET}"')
    taille = qr.modules_count + 2 * qr.border
    fond = f'<rect width="{taille}" height="{taille}" fill="#ffffff"/>'
    return svg.replace('<path', fond + '<path', 1)


# --- Carte de contact vCard 3.0 ------------------------------------------------------------------------------------

def _esc(valeur):
    return valeur.replace('\\', '\\\\').replace(',', '\\,').replace(';', '\\;')


def _plier(ligne):
    """Plie une ligne à 75 octets (RFC 2425), sans couper un caractère UTF-8."""
    morceaux, courant, limite = [], '', 75
    for ch in ligne:
        if len((courant + ch).encode('utf-8')) > limite:
            morceaux.append(courant)
            courant, limite = ' ' + ch, 75
        else:
            courant += ch
    morceaux.append(courant)
    return '\r\n'.join(morceaux)


def photo_contact():
    """Portrait recadré en carré (256 px), pour que la photo apparaisse dans le carnet d'adresses."""
    im = Image.open(ICI / 'img' / 'portrait-720.webp').convert('RGB')
    cote = min(im.size)
    gauche = (im.width - cote) // 2
    im = im.crop((gauche, 0, gauche + cote, cote)).resize((256, 256), Image.LANCZOS)
    tampon = io.BytesIO()
    im.save(tampon, 'JPEG', quality=82, optimize=True)
    return base64.b64encode(tampon.getvalue()).decode('ascii')


def vcard(p):
    lignes = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        f'N:{_esc(p["nom"])};{_esc(p["prenoms"])};;;',
        f'FN:{_esc(p["prenoms"])} {_esc(p["nom"])}',
        f'TITLE:{_esc(p["titre"])}',
        f'TEL;TYPE=CELL,VOICE:{p["telephone"]}',
        f'EMAIL;TYPE=INTERNET:{p["email"]}',
        f'URL:{p["url"]}',
        f'X-SOCIALPROFILE;TYPE=linkedin:{p["linkedin"]}',
        f'ADR;TYPE=WORK:;;;{_esc(p["ville"])};;;{_esc(p["pays"])}',
        f'NOTE:{_esc(p["note"])}',
        f'PHOTO;ENCODING=b;TYPE=JPEG:{photo_contact()}',
        'END:VCARD',
    ]
    return '\r\n'.join(_plier(l) for l in lignes) + '\r\n'


if __name__ == '__main__':
    (ICI / 'img' / 'courbes.svg').write_text(courbes_svg(), encoding='utf-8')
    (ICI / 'qr.svg').write_text(qr_svg(PROFIL['url']), encoding='utf-8')
    (ICI / 'alain-stephane-olouou.vcf').write_bytes(vcard(PROFIL).encode('utf-8'))
    print('Fichiers générés : img/courbes.svg, qr.svg, alain-stephane-olouou.vcf')
