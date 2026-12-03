# Archive des leçons sos-fuite-angers.fr (histoire complète, la plus récente en tête ; grep seulement)

## 04/12/2026 : couverture d'article floue en plein cadre ordinateur
Le nouveau haut d'article (#R89) servait la couverture de l'article sur ordinateur. check-nettete l'a refusée : 0,44 (photo de 1 280 px affichée sur 1 440 px en densité 2). Les couvertures du site font 1 600 px au plus, donc toutes trop petites. Correctif (a6f9735) : le haut d'article prend la photo bloc1 de la prestation liée (/bloc1/ordi, 2 880 px), comme le dit #R89 (« photo plein cadre de la prestation »), et le voile passe sous 0,6. Règle : un article est toujours dans la série check-nettete.

## 04/12/2026 : redirection 308 et footprint
Un script de vérification en Python (urllib) lisait le domaine nu, qui répond par une redirection 308 qu'urllib ne suit pas : des pages paraissaient vides. Toujours viser l'adresse www. check-footprint lancé depuis la racine du portefeuille ne trouvait pas le site : il se lance depuis le dossier du site (../tasks/controle.sh . footprint …).
