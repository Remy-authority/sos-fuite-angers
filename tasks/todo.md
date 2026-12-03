# TODO sos-fuite-angers.fr : bloc 1 de l'accueil sur les zones, les prestations et Tarifs (kickoff Rémy 30/11/2026)
Branche `bloc1-partout`, jamais main. Un aperçu, mise en ligne au GO de Rémy. Ancien TODO : tasks/todo-archive.md (grep).
Règles lues : ../tasks/regle-mise-a-jour-site.md, ../tasks/regle-formulaire.md. Aucun sous-agent pour le code ni les textes ;
une seule relecture à froid (Opus neuf) sur l'aperçu. Mac de 8 Go : un seul build, serveur ou Playwright à la fois.

## Note AVANT : 5/10 (haut des pages intérieures = titre noir sur blanc + photo 4:3 + bouton, aucun formulaire en haut)

## Plan
- [x] Recherches Search Console 90 j par page touchée (scratchpad requetes-protegees.json, résumé plus bas)
- [x] Photos du bloc 1 : photos du site agrandies en local (Real-ESRGAN, 0 $), scripts/photos-bloc1.py
- [x] Hero paramétrable (titre 2 lignes, phrase, photo), accueil inchangé
- [x] Zones : bloc 1, cartes fixes des prestations, texte de la commune mot pour mot, fonds alternés, FAQ, formulaire de fin
- [x] Prestations : bloc 1 (titre dégât des eaux raccourci), présentation mot pour mot, FAQ, formulaire de fin
- [x] Tarifs : bloc 1 (fourchette 200 à 400 € déjà sourcée), texte d'ouverture mot pour mot
- [x] Table des largeurs du titre (Bricolage Grotesque gras, mesurée au navigateur)
- [x] Build local, captures 390 / 485 / 820 / 1440 regardées, accueil 390 identique
- [x] Push de la branche, aperçu + lien de partage
- [x] Contrôles : check-nettete, audit-design 11 et 12, check-texte --interieure, footprint --depuis origin/main, vitesse mobile (3 mesures, médiane), curl des recherches, tout par controle.sh (533c8bf : nettete, design 11-12 sur 6 pages, texte x3, footprint complet, vitesse 97/99/99 → 98/98/98, 28 recherches gardées ; Trélazé passé sur la photo urgence, mur flou derrière le titre)
- [ ] Relecture à froid (1 sous-agent Opus neuf), chaque défaut revérifié
- [ ] Compte rendu à Rémy + question du GO
- [ ] Après GO : merge, curl 200, Rank OS (travaux + capture), Docteur « Terminé », indexation des seules pages non indexées, mesure J+14, docs/ETAT.md, check-fin-de-site CODE 0

## Recherches à protéger (90 j) : chaque expression doit rester dans le HTML de sa page
- Toutes les zones et prestations : « recherche de fuite angers »
- « recherche de fuite saumur » : detection, encastree, urgence, avrille, bouchemaine, verrieres
- « recherche de fuite cholet » : encastree, beaucouze, saint-barthelemy, trelaze
- « détection de fuite angers », « détection de réseaux angers » : detection
- « dépannage plomberie à avrillé », « dépannage plomberie à beaucouzé » ; trelaze : « recherche de fuite lilas », « intervention fuite plessé »
