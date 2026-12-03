/**
 * Largeur d'un titre du bloc 1 en em (Bricolage Grotesque gras), pour le tenir sur DEUX lignes de
 * 320 à 1 279 px (#R70) : Hero règle la taille pour que la plus longue ligne remplisse 95 % de la
 * colonne. Table mesurée dans le navigateur (canvas, police du site) le 04/12/2026.
 */
const LARGEURS: Record<string, number> = {
  " ": 0.231, "'": 0.203, "(": 0.298, ")": 0.296, ",": 0.196, "-": 0.355, "A": 0.71, "B": 0.683,
  "C": 0.68, "D": 0.699, "G": 0.721, "L": 0.509, "P": 0.643, "R": 0.678, "S": 0.661, "T": 0.607,
  "U": 0.728, "V": 0.689, "a": 0.584, "c": 0.566, "d": 0.638, "e": 0.586, "f": 0.414, "g": 0.602,
  "h": 0.631, "i": 0.277, "j": 0.283, "l": 0.274, "m": 0.946, "n": 0.631, "o": 0.609, "p": 0.638,
  "r": 0.434, "s": 0.553, "t": 0.409, "u": 0.622, "v": 0.593, "x": 0.586, "y": 0.601, "z": 0.53,
  "à": 0.584, "â": 0.584, "è": 0.586, "é": 0.586, "’": 0.211
}
const PAR_DEFAUT = 0.75 // lettre absente de la table : la plus large (prudent, le titre rapetisse un peu)

export function largeurTitre(lignes: readonly string[]): number {
  const largeur = (t: string) => Array.from(t).reduce((somme, c) => somme + (LARGEURS[c] ?? PAR_DEFAUT), 0)
  return Math.max(...lignes.map(largeur))
}

/** « /services/urgence-fuite-eau.jpg » → « urgence-fuite-eau » : nom de la photo dans public/bloc1/. */
export function nomPhoto(chemin?: string): string {
  return (chemin ?? '').split('/').pop()!.replace(/\.[a-z]+$/, '')
}
