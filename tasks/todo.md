# TODO sos-fuite-angers.fr : recharge des brouillons, carte Docteur DOC2012 M3 (GO Rémy 20/12/2026)
Kickoff : carte du Docteur, suivi à la lettre. Aucun sous-agent. Verrou lourd partagé avec toiture-saint-quentin.fr.

## Plan
- [x] Données : Search Console 16 mois, 90 j, 28 j, requêtes et pages (10 clics, 1 876 vues, position 31,8 sur 28 j)
- [x] Inventaire : 77 publiés, 11 anciens brouillons (067 à 077), doublons écartés (vanne bloquée, assureur en copropriété, lave-vaisselle, vice caché)
- [x] 11 anciens brouillons repris aux exigences de la carte, 30 neufs (078 à 107), 0 image créée d'avance
- [x] Garde-fou : publish-next-draft --verifier --tous CODE 0 (41 publiables), faux brouillon refusé
- [x] Tableaux rendus (remark-gfm + styles), plan éditorial docs/PLAN-EDITORIAL.md, cron lun/mer/ven gardé
- [x] Relecture à froid de 8 brouillons, affirmations locales non sourcées adoucies
- [x] Paraphrase interne à 0, build et preuve du tableau
- [x] Commit, check-footprint et check-fin-de-site par controle.sh
- [x] Push, un passage du workflow, article test regardé (2 images, curl 200)
- [x] Rank OS : parSemaine 3, releveLe, autoblogEndsAt 2027-03-22, travaux ; tâche D-sos-fuite-angers-M3 cochée
- [ ] Docteur « Terminé » : à cocher par Rémy sur la carte
- [ ] check-fin-de-site CODE 1 : seul défaut Resend sans trace (aucun test tant que le formulaire ne change pas)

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
- [x] Relecture à froid (1 sous-agent Opus neuf), chaque défaut revérifié (piscine recadrée 0,74 → 0,70)
- [x] Compte rendu à Rémy + question du GO
- [x] Articles au nouveau format #R89 (demande Rémy 04/12) : ArticleHero (photo de la prestation, ordi et tel), FormulaireArticle avant la 3e partie, 68 publiés + 20 brouillons par le modèle de page (a6f9735)
- [x] Après GO (Rémy « ok vas y », 04/12) : merge e8ee94c, curl 200 vrais titres, Rank OS travaux + capture (cockpit 03a9d4b7f), indexation : rien à envoyer (seule page non indexée déjà dans l'onglet), docs/ETAT.md
- [ ] Docteur « Terminé » : à cocher par Rémy sur la carte
- [ ] Mesure J+14 le 18/12 : clics, vues, formulaires commencés sur zones, prestations, Tarifs et articles
- [ ] check-fin-de-site CODE 1 : seul défaut = Resend sans trace (aucun envoi depuis la création ; demande test interdite tant que le formulaire ne change pas, #R47)

## Recherches à protéger (90 j) : chaque expression doit rester dans le HTML de sa page
- Toutes les zones et prestations : « recherche de fuite angers »
- « recherche de fuite saumur » : detection, encastree, urgence, avrille, bouchemaine, verrieres
- « recherche de fuite cholet » : encastree, beaucouze, saint-barthelemy, trelaze
- « détection de fuite angers », « détection de réseaux angers » : detection
- « dépannage plomberie à avrillé », « dépannage plomberie à beaucouzé » ; trelaze : « recherche de fuite lilas », « intervention fuite plessé »
