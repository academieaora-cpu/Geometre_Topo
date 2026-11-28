# Profil personnel d'OLOU'OU Alain Stéphane

Site autonome, publié à part : **https://alain-stephane-olouou.vercel.app**
(projet Vercel `alain-stephane-olouou`, dossier racine `profil-alain-stephane`).

Il n'a **aucun lien avec le site du cabinet** : pas de mention, pas de lien, pas de mesure d'audience commune.
Ne pas le rattacher au site du cabinet, et ne pas y ajouter de lien vers lui.

## Contenu

- `index.html`, `styles.css`, `app.js` : la page (sans étape de construction). Le contenu reprend le CV et le
  profil LinkedIn d'Alain Stéphane : ne rien ajouter qu'il n'ait validé.
- `img/` : photos de chantier (sans métadonnées), portrait, motif de courbes de niveau.
- `fonts/` : police Manrope (licence SIL OFL, jointe).
- `alain-stephane-olouou.vcf`, `qr.svg`, `og-image.jpg`, `apple-touch-icon.png`, `favicon-32.png` : fichiers générés.
- `vercel.json` : en-têtes (non indexé par les moteurs de recherche, CSP stricte).
- `outils/` et ce fichier ne sont pas publiés (`.vercelignore`).

## Modifier

Après un changement d'adresse, de téléphone ou d'e-mail : mettre à jour `index.html` et `outils/generer.py`, puis

```sh
python3 profil-alain-stephane/outils/generer.py                      # QR, carte de contact, courbes de niveau
node profil-alain-stephane/outils/rendre.mjs /chemin/Profil.pdf      # aperçu de partage, icônes, PDF
```

## Publier

L'intégration GitHub de Vercel n'est pas installée : un push ne publie rien. Après le push sur `main`, créer un
déploiement de production du projet `alain-stephane-olouou` à partir de `main` (outil Vercel `create_deployment`,
`gitSource` GitHub `academieaora-cpu/Geometre_Topo`).

## Surveillance

`.github/workflows/bipeur-profil.yml` vérifie régulièrement que la page répond (alerte par e-mail de GitHub en cas
d'échec). Le bouton « Garder l'écran allumé » de la page empêche la mise en veille du téléphone pendant une
présentation.
