# content/drafts/

File d'attente des articles préparés en avance : ils sont **invisibles du site** (aucun loader ne lit ce dossier) jusqu'à ce que la GitHub Action `publish-article` en publie un (lun/mer/ven) en le déplaçant vers `content/conseils/`.

Convention : nommer chaque fichier `NNN-slug.mdx` (`001-…`, `002-…`) ; le plus petit numéro part en premier, le préfixe `NNN-` est retiré à la publication.

**AUCUNE IMAGE D'AVANCE** (règle portefeuille #L587 et #L600, rappelée le 20/12/2026) : un brouillon déclare seulement `cover:` (`/conseils/<slug>-cover.jpg`), `coverAlt:` et `visuelAlt:` (scènes de résultat en français, servent de texte alternatif) et `imageEn:` / `visuelEn:` (les mêmes scènes en anglais, lues par le générateur). Aucun fichier dans `public/conseils/`, aucune image dans le corps : les deux images sont créées par `scripts/generate-article-images.mjs` le jour de la publication.

Avant de pousser un brouillon : `node scripts/publish-next-draft.mjs --verifier --tous` doit finir par « OK ». Le script refuse un titre servi hors 30-60 caractères, une description hors 120-160, une FAQ de moins de 3 questions, un tiret long ou une image faite d'avance.
