// Profil d'OLOU'OU Alain Stéphane : partage du lien et « bip » qui garde l'écran allumé pendant une présentation.
(() => {
  const statut = document.querySelector('[data-status]');
  const dire = (message) => {
    if (!statut) return;
    statut.textContent = message;
    window.setTimeout(() => { if (statut.textContent === message) statut.textContent = ''; }, 4000);
  };

  // Partage : feuille de partage du téléphone, sinon copie du lien.
  const boutonPartage = document.querySelector('[data-share]');
  if (boutonPartage) {
    boutonPartage.addEventListener('click', async () => {
      const url = `${location.origin}/`;
      try {
        if (navigator.share) {
          await navigator.share({ title: document.title, text: 'Profil professionnel d’OLOU’OU Alain Stéphane, géomètre topographe', url });
          return;
        }
        await navigator.clipboard.writeText(url);
        dire('Lien du profil copié.');
      } catch {
        /* partage annulé ou presse-papiers indisponible */
      }
    });
  }

  // Écran maintenu allumé (API Wake Lock), proposé seulement si le navigateur la connaît.
  const boutonEcran = document.querySelector('[data-wakelock]');
  const libelle = document.querySelector('[data-wakelock-label]');
  if (!boutonEcran || !('wakeLock' in navigator)) return;

  let verrou = null;
  let voulu = false;
  const afficher = () => {
    boutonEcran.setAttribute('aria-pressed', String(Boolean(verrou)));
    if (libelle) libelle.textContent = verrou ? 'Écran allumé' : 'Garder l’écran allumé';
  };
  const prendre = async () => {
    try {
      verrou = await navigator.wakeLock.request('screen');
      verrou.addEventListener('release', () => { verrou = null; afficher(); });
    } catch {
      verrou = null;
      dire('Votre téléphone n’autorise pas cette option pour le moment.');
    }
    afficher();
  };

  boutonEcran.hidden = false;
  boutonEcran.addEventListener('click', async () => {
    if (verrou) {
      voulu = false;
      await verrou.release();
    } else {
      voulu = true;
      await prendre();
    }
  });
  // Le téléphone relâche l'écran quand la page passe en arrière-plan : on le reprend au retour.
  document.addEventListener('visibilitychange', () => {
    if (voulu && !verrou && document.visibilityState === 'visible') void prendre();
  });
})();
