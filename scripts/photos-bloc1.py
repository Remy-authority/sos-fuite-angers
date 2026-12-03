#!/usr/bin/env python3
"""Photos du bloc 1 des pages zones, prestations et Tarifs, nettes en plein cadre (kickoff Rémy
30/11/2026, « le bloc 1 de l'accueil et le formulaire en haut partout »).

Aucune photo neuve, rien de payé : chaque page garde SA photo du site (public/services, public/zones,
1 600 x 678 ou 1 200 x 805, trop petite en plein écran), agrandie en local (Real-ESRGAN x4, gratuit) :
  - TÉLÉPHONE : bande au rapport largeur/hauteur 1,12 centrée sur le sujet (CENTRE), ramenée à
    2 412 px de haut (~2 700 px de large), public/bloc1/tel/<nom>.webp ;
  - ORDINATEUR : la photo entière ramenée à 2 880 px de large, public/bloc1/ordi/<nom>.webp.
Une photo par fichier source : une commune qui garde la photo d'une prestation sert le même fichier.

Usage : ESRGAN=~/outils/realesrgan/realesrgan-ncnn-vulkan python3 scripts/photos-bloc1.py [noms…]
        environ 1 minute par photo, 10 minutes en tout ; CODE 0 si tout est écrit.
"""
import os, subprocess, sys, tempfile
from PIL import Image

ESRGAN = os.path.expanduser(os.environ.get("ESRGAN", ""))
if not os.access(ESRGAN, os.X_OK):
    print("ECHEC : variable ESRGAN absente ou binaire introuvable (voir l'usage en tête du script)")
    sys.exit(2)
HAUTEUR_TEL, LARGEUR_ORDI, RAPPORT = 2412, 2880, 1.12
# nom servi : (photo du site, centre du sujet en fraction de la largeur, vu photo par photo le 03/12)
PHOTOS = {
    "assechement-degat-des-eaux": ("services/assechement-degat-des-eaux.jpg", 0.52),
    "detection-fuite-non-destructive": ("services/detection-fuite-non-destructive.jpg", 0.45),
    "recherche-fuite-canalisation-enterree": ("services/recherche-fuite-canalisation-enterree.jpg", 0.42),
    "recherche-fuite-encastree": ("services/recherche-fuite-encastree.jpg", 0.55),
    "recherche-fuite-piscine": ("services/recherche-fuite-piscine.jpg", 0.74),
    "urgence-fuite-eau": ("services/urgence-fuite-eau.jpg", 0.56),
    "recherche-fuite-encastree-mur": ("services/recherche-fuite-encastree-mur.jpg", 0.5),
    "recherche-fuite-encastree-sol": ("services/recherche-fuite-encastree-sol.jpg", 0.58),
    "zone-sol": ("zones/zone-sol.jpg", 0.47),
    "zone-interieur": ("zones/zone-interieur.jpg", 0.6),
}
racine = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
choix = sys.argv[1:] or list(PHOTOS)
for d in ("tel", "ordi"):
    os.makedirs(os.path.join(racine, "public", "bloc1", d), exist_ok=True)


def agrandir(im):
    with tempfile.TemporaryDirectory() as tmp:
        entree, x4 = os.path.join(tmp, "in.png"), os.path.join(tmp, "x4.png")
        im.save(entree)
        subprocess.run([ESRGAN, "-i", entree, "-o", x4, "-n", "realesrgan-x4plus",
                        "-m", os.path.join(os.path.dirname(ESRGAN), "models")], check=True, capture_output=True)
        return Image.open(x4).convert("RGB")


faits = 0
for nom in choix:
    source, centre = PHOTOS[nom]
    im = Image.open(os.path.join(racine, "public", source)).convert("RGB")
    l, h = im.size
    bande = min(l, round(h * RAPPORT))
    x0 = min(max(round(centre * l - bande / 2), 0), l - bande)
    tel = agrandir(im.crop((x0, 0, x0 + bande, h))).resize((round(HAUTEUR_TEL * bande / h), HAUTEUR_TEL), Image.LANCZOS)
    tel.save(os.path.join(racine, "public", "bloc1", "tel", f"{nom}.webp"), "WEBP", quality=88, method=6)
    ordi = agrandir(im).resize((LARGEUR_ORDI, round(LARGEUR_ORDI * h / l)), Image.LANCZOS)
    ordi.save(os.path.join(racine, "public", "bloc1", "ordi", f"{nom}.webp"), "WEBP", quality=88, method=6)
    faits += 1
    print(f"{nom:40} {l}x{h} : téléphone {tel.size[0]}x{tel.size[1]}, ordinateur {ordi.size[0]}x{ordi.size[1]}", flush=True)
print(f"OK : {faits} photos écrites dans public/bloc1/")
