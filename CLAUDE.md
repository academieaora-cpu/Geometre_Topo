# Consignes permanentes du client (à respecter dans toute session)

- **Géomètre Topo est une jeune entreprise, pas un « cabinet ».** Au Cameroun, ce statut est réglementé et
  l'entreprise ne l'a pas encore. N'écrire « cabinet » nulle part : site, documents, messages au client. Alain
  Stéphane dira lui-même quand cela changera. `tests/vocabulaire.test.ts` le vérifie sur le site et le profil.
- Ne présenter aucune qualification, aucun agrément ni aucune prestation réglementée qui n'a pas été vérifiée.
- Le nom d'OLOU'OU Alain Stéphane ne doit apparaître sur **aucune page indexée** du site de l'entreprise (seulement
  les mentions légales et la confidentialité, en `data-nosnippet`).
- Son **profil personnel** (`profil-alain-stephane/`, https://alain-stephane-olouou.vercel.app) n'a **aucun lien**
  avec l'entreprise, dans un sens comme dans l'autre : pas de mention, pas de lien, pas de mesure d'audience
  commune (`tests/profil-site.test.ts`). Son e-mail sur le profil : celui de son CV. Voir `profil-alain-stephane/README.md`.
- Ne pas poser de questions dont la réponse est dans les documents fournis (CV, échanges précédents).
- Aucune dépense sans accord explicite ; pas de faux avis, pas de fausse adresse ou implantation, aucune promesse
  de première position sur Google.
- Ne jamais publier de coordonnées GNSS, de noms de clients, de numéros de titres fonciers ni de plans
  confidentiels ; flouter visages, plaques et données (et retirer les métadonnées GPS) avant toute publication.
- Distinguer dans les comptes rendus ce qui est proposé, validé par le client et réellement exécuté.
- Publication : manuelle, l'intégration GitHub de Vercel n'est pas installée (voir `docs/deploiement.md` et
  `profil-alain-stephane/README.md`).
