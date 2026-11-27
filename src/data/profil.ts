/**
 * Profil personnel d'OLOU'OU Alain Stéphane (page /profil), à partager sur les plateformes (LinkedIn, Facebook,
 * WhatsApp, candidatures…).
 *
 * Sources : CV fourni par le géomètre (novembre 2026) et son profil LinkedIn public. Ne rien ajouter qui ne soit
 * vérifié par lui. La page n'est pas indexée par Google (son nom ne doit pas sortir dans les résultats de recherche) :
 * elle se partage par son lien ou son code QR.
 */

export interface Experience {
  poste: string;
  structure: string;
  periode: string;
  points: string[];
}

export const profil = {
  nom: 'OLOU’OU',
  prenoms: 'Alain Stéphane',
  titre: 'Géomètre topographe',
  accroche: 'Topographie industrielle · Terrassements · Contrôle des travaux · Géomatique',
  ville: 'Yaoundé, Cameroun',
  disponibilite: 'Disponible pour des missions sur chantiers et sites industriels dans tout le Cameroun.',
  linkedin: 'https://www.linkedin.com/in/alain-stephane-olou-ou-484150327',
  /** Adresse publique du profil (code QR, carte de contact). */
  url: 'https://geometre-topo.vercel.app/profil',
  presentation: [
    'Géomètre topographe diplômé de l’ENSTP de Yaoundé (Master en Topographie et Cadastre), je réalise des levés au GNSS et à la station totale, l’implantation d’ouvrages, le contrôle des terrassements et le calcul des cubatures.',
    'Je travaille aussi la donnée géographique : traitement GNSS, orthophotos par drone, cartographie SIG et cartographie web. Fondateur de Géomètre Topo à Yaoundé, j’accompagne les projets fonciers, de BTP, d’aménagement et industriels.',
  ],
  chiffres: [
    { valeur: 'Master', libelle: 'Topographie et Cadastre, ENSTP Yaoundé (2022)' },
    { valeur: 'Depuis 2021', libelle: 'sur les chantiers et le terrain' },
    { valeur: '70 km', libelle: 'de levés GPS 3D pour une ligne électrique (Extrême-Nord)' },
    { valeur: '5 régions', libelle: 'Centre, Est, Littoral, Ouest et Extrême-Nord' },
  ],
  competences: [
    { icone: 'survey', titre: 'Levés', texte: 'GNSS RTK, GPS différentiel, station totale, niveau, drone.' },
    {
      icone: 'target',
      titre: 'Implantation et contrôle',
      texte: 'Ouvrages, réseaux et repères altimétriques ; nivellement ; contrôle des pentes, plateformes et cotes d’exécution ; guidage des engins.',
    },
    {
      icone: 'mountain',
      titre: 'Terrassements',
      texte: 'Cubatures déblais et remblais, volumes de stocks, profils en long et en travers, modèle numérique de terrain.',
    },
    {
      icone: 'layers',
      titre: 'Géomatique',
      texte: 'Orthophotos par drone, traitement GNSS, cartographie SIG et cartographie web, géoréférencement.',
    },
    { icone: 'map', titre: 'Foncier et cadastre', texte: 'Rétablissement et redressement de limites, recherche de bornes.' },
  ],
  logiciels: ['AutoCAD', 'COVADIS', 'Global Mapper', 'Leica Infinity', 'Agisoft Metashape', 'QGIS', 'ArcGIS', 'Google Earth Pro'],
  langues: ['Français (courant)', 'Anglais (intermédiaire)', 'Allemand (notions)'],
  experiences: [
    {
      poste: 'Géomètre topographe indépendant',
      structure: 'Géomètre Topo, Yaoundé',
      periode: 'Depuis janvier 2025',
      points: [
        'Projets fonciers, de BTP et d’aménagement à Yaoundé, Bertoua, Batchenga et Edéa : levés GNSS et station totale, plans topographiques, modélisation de terrain.',
        'Implantation d’ouvrages et de réseaux d’assainissement ; contrôle des distances, altitudes, pentes et alignements.',
      ],
    },
    {
      poste: 'Agent de mission, opérateur topographique et GNSS',
      structure: 'Electroplomb',
      periode: 'Décembre 2023 – janvier 2024',
      points: [
        'Ligne électrique ZINA–MAGA (Extrême-Nord) : levés GPS 3D sur un tronçon d’environ 70 km pour densifier le modèle numérique de terrain et optimiser le tracé.',
      ],
    },
    {
      poste: 'Stagiaire puis opérateur topographe',
      structure: 'CGE JM, Bertoua',
      periode: 'Juin 2021 – novembre 2023',
      points: [
        'Suivi des terrassements : implantation de repères et piquets altimétriques, guidage des niveleuses selon les cotes d’exécution, contrôle après passage des engins.',
        'Calcul des cubatures et des volumes de matériaux ; plans topographiques et projections routières.',
        'Levés terrestres et par drone, orthophotos et données 2D/3D ; gestion du matériel topographique.',
      ],
    },
    {
      poste: 'Stagiaire, géodata analyst',
      structure: 'NIS',
      periode: 'Janvier – mai 2021',
      points: ['Projet CICC (parcelles cacaoyères) : digitalisation et habillage de plans parcellaires sous QGIS.'],
    },
    {
      poste: 'Assistant topographe',
      structure: 'Labogénie / DIR',
      periode: 'Novembre 2020 – janvier 2021',
      points: [
        'Projet routier Foumbot–Galim : nivellement direct, contrôle des cotes des plateformes et du réglage altimétrique des couches de chaussée.',
      ],
    },
    {
      poste: 'Stagiaire académique',
      structure: 'CIMENCAM (centrale à béton), Yaoundé',
      periode: 'Septembre – octobre 2019',
      points: [],
    },
  ] as Experience[],
  formation: [
    { diplome: 'Master en Topographie et Cadastre', ecole: 'École nationale supérieure des travaux publics (ENSTP), Yaoundé', annee: '2022' },
    { diplome: 'Baccalauréat en Génie Civil', ecole: 'Lycée technique d’Ekounou', annee: '2017' },
  ],
  /** Photos de chantier (slugs de src/data/gallery.ts), légendes reprises de la galerie. */
  photos: [
    'leve-detail-geometre-gnss',
    'station-totale-mise-en-station',
    'geometre-releve-gnss-route',
    'implantation-prisme-mur',
    'pose-canalisation-tranchee',
    'gnss-vegetation-dense',
    'pose-borne-beton',
    'traitement-plans-ordinateur',
  ],
  /** Portrait et image de fond du haut de page. */
  portrait: 'portrait-geometre-topographe',
  couverture: 'gnss-vegetation-dense',
};
