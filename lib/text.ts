/**
 * lib/text.ts, utilitaires de mise en forme de texte pour l'affichage.
 *
 * Ne modifie jamais le contenu (texte SEO inchangé) : détecte uniquement une
 * structure déjà présente dans la prose (ex. liste numérotée "1. ... 2. ...")
 * pour permettre un rendu visuel (checklist) plutôt qu'un mur de texte.
 */

export interface NumberedSteps {
  /** Phrase d'intro avant le premier numéro (peut être vide). */
  lead: string
  steps: string[]
}

const STEP_MARKER = /(?:^|\s)([1-9])\.\s+(?=[A-ZÀ-Ý])/g

/**
 * Détecte une liste "1. Xxx 2. Xxx 3. Xxx…" (numéros consécutifs à partir de 1,
 * au moins 3 étapes) dans un corps de bloc et la découpe. Retourne `null` si le
 * texte ne suit pas ce motif (reste alors un paragraphe classique).
 */
export function extractNumberedSteps(body: string): NumberedSteps | null {
  const matches = Array.from(body.matchAll(STEP_MARKER))
  if (matches.length < 3) return null

  const sequential = matches.every((m, i) => Number(m[1]) === i + 1)
  if (!sequential) return null

  const lead = body.slice(0, matches[0].index).trim()
  const steps = matches.map((m, i) => {
    const start = m.index! + m[0].length
    const end = i + 1 < matches.length ? matches[i + 1].index! : body.length
    return body.slice(start, end).trim()
  })

  return { lead, steps }
}

/** Un morceau de texte affiché : un paragraphe, ou une phrase-liste rendue en puces. */
export type Morceau = string | { lead: string; puces: string[] }

/**
 * Découpe un corps de bloc en paragraphes de `max` mots au plus (règle #R67 : 45 mots par
 * paragraphe sur les pages intérieures), aux fins de phrase, sans changer un mot. Un double
 * saut de ligne dans le texte force une coupure. Une phrase seule de plus de `max` mots est
 * coupée à ses deux-points ; si elle énumère au moins trois éléments séparés par « ; », elle
 * devient une liste à puces (mots et ponctuation inchangés).
 */
export function decoupeParagraphes(body: string, max = 45): Morceau[] {
  const sortie: Morceau[] = []
  for (const bloc of body.split(/\n{2,}/)) {
    const phrases = bloc.trim().split(/(?<=[.!?…])\s+(?=[A-ZÀ-ÝÉ0-9«])/)
    let courant: string[] = []
    let mots = 0
    const vider = () => {
      if (courant.length) sortie.push(courant.join(' '))
      courant = []
      mots = 0
    }
    for (const p of phrases) {
      const n = compteMots(p)
      if (n > max) {
        vider()
        sortie.push(...decoupePhrase(p))
        continue
      }
      if (courant.length && mots + n > max) vider()
      courant.push(p)
      mots += n
    }
    vider()
  }
  return sortie.filter(Boolean)
}

function compteMots(texte: string): number {
  return texte.split(/\s+/).filter(Boolean).length
}

function decoupePhrase(phrase: string): Morceau[] {
  const i = phrase.indexOf(' : ')
  if (i < 0) return [phrase]
  const lead = phrase.slice(0, i + 2)
  const reste = phrase.slice(i + 3)
  const elements = reste.split(/\s;\s/)
  if (elements.length >= 3) {
    return [{ lead, puces: elements.map((e, k) => (k < elements.length - 1 ? `${e} ;` : e)) }]
  }
  return [lead, reste]
}
