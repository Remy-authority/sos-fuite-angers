/**
 * publish-next-draft.mjs — publie le plus ancien article en attente.
 *
 * Appelé par .github/workflows/publish-article.yml (lun/mer/ven).
 * Logique :
 *  1. Liste content/drafts/*.mdx, tri alphabétique (préfixes 001-, 002-… => le plus petit d'abord).
 *  2. Si vide : log un avertissement clair et sort en succès (exit 0), sans rien publier.
 *  3. Sinon : déplace le 1er draft vers content/conseils/ en retirant le préfixe numérique,
 *     met `date:` du frontmatter à la date du jour (Europe/Paris), déplace un éventuel dossier
 *     d'assets « <nom-du-draft>.assets/ » vers public/conseils/.
 *  4. Écrit les sorties (published / file / slug) dans $GITHUB_OUTPUT pour l'étape commit.
 *
 * Ne fait AUCUN commit/push : c'est le workflow qui s'en charge (traçabilité + secrets).
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DRAFTS = path.join(ROOT, 'content', 'drafts')
const CONSEILS = path.join(ROOT, 'content', 'conseils')
const PUBLIC_CONSEILS = path.join(ROOT, 'public', 'conseils')

/** Écrit une sortie GitHub Actions (no-op en local si $GITHUB_OUTPUT absent). */
function setOutput(key, value) {
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`)
  }
}

/** Date du jour au format YYYY-MM-DD dans le fuseau Europe/Paris. */
function todayParis() {
  // en-CA donne directement YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date())
}

/**
 * Contrôle d'un brouillon AVANT publication. Renvoie la liste des refus (vide = publiable).
 *  - titre SERVI 30-60 caractères (metaTitle sinon title, suffixe « , <marque> » compris quand il
 *    tient, même calcul que lib/seo.ts titreServi) et description servie 120-160 (#R50, 18/11/2026) ;
 *  - FAQ du frontmatter : 3 questions au moins (20/12/2026, carte Docteur M3) ;
 *  - aucun tiret long (règle du portefeuille) ;
 *  - aucune image faite d'avance : ni fichier public/conseils/<slug>*, ni image dans le corps
 *    (#L600 : une image d'avance est gardée par le générateur et bloque l'image du jour).
 */
export function controlerBrouillon(raw, draftFile) {
  const refus = []
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return [`${draftFile} n'a pas de frontmatter YAML (--- … ---)`]
  const fm = m[1]
  const corps = raw.slice(m[0].length)
  const champ = (k) => (fm.match(new RegExp(`^${k}:\\s*"(.*)"\\s*$`, 'm')) || [])[1]
  const config = fs.readFileSync(path.join(ROOT, 'config', 'site.config.ts'), 'utf8')
  const marque = (config.match(/businessName:\s*["'`](.+?)["'`]/) || [])[1] || ''
  const titre = champ('metaTitle') || champ('title') || ''
  const desc = champ('metaDescription') || champ('description') || ''
  const suffixe = marque ? `, ${marque}`.length : 0
  const titreServi = titre.length + suffixe <= 60 ? titre.length + suffixe : titre.length
  if (titreServi < 30 || titreServi > 60) refus.push(`titre servi ${titreServi} caractères (30-60)`)
  if (desc.length < 120 || desc.length > 160) refus.push(`description ${desc.length} caractères (120-160)`)
  const questions = (fm.match(/^\s*-\s*q:/gm) || []).length
  if (questions < 3) refus.push(`FAQ de ${questions} question(s) (3 au moins)`)
  if (raw.includes('\u2014')) refus.push('tiret long présent')
  const slug = draftFile.replace(/\.mdx$/, '').replace(/^\d+[-_]/, '')
  const images = fs.existsSync(PUBLIC_CONSEILS)
    ? fs.readdirSync(PUBLIC_CONSEILS).filter((f) => f === slug || f.startsWith(`${slug}-`) || f.startsWith(`${slug}.`))
    : []
  if (images.length) refus.push(`image faite d'avance : public/conseils/${images.join(', ')}`)
  if (/!\[[^\]]*\]\(|<Figure|<Image/.test(corps)) refus.push("image déjà présente dans le corps")
  return refus
}

// Mode contrôle seul, sans rien publier : `node scripts/publish-next-draft.mjs --verifier <fichier.mdx> [...]`
// ou `--verifier --tous` pour tout le stock. Code 1 si un brouillon est refusé.
if (process.argv[2] === '--verifier') {
  const cibles = process.argv[3] === '--tous'
    ? fs.readdirSync(DRAFTS).filter((f) => f.endsWith('.mdx')).sort().map((f) => path.join(DRAFTS, f))
    : process.argv.slice(3)
  let ko = 0
  for (const f of cibles) {
    const refus = controlerBrouillon(fs.readFileSync(f, 'utf8'), path.basename(f))
    if (refus.length) { ko++; console.log(`REFUSÉ ${path.basename(f)} : ${refus.join(' ; ')}`) }
    else console.log(`ok ${path.basename(f)}`)
  }
  console.log(ko ? `ECHEC : ${ko} brouillon(s) refusé(s) sur ${cibles.length}` : `OK : ${cibles.length} brouillon(s) publiable(s)`)
  process.exit(ko ? 1 : 0)
}

const drafts = fs.existsSync(DRAFTS)
  ? fs.readdirSync(DRAFTS).filter((f) => f.endsWith('.mdx')).sort()
  : []

if (drafts.length === 0) {
  console.warn('::warning::content/drafts/ est vide — aucun article à publier aujourd\'hui. Fin sans erreur.')
  setOutput('published', 'false')
  process.exit(0)
}

const draftFile = drafts[0]
const draftBase = draftFile.replace(/\.mdx$/, '')
const targetFile = draftFile.replace(/^\d+[-_]/, '') // retire le préfixe 001- / 002_
const srcPath = path.join(DRAFTS, draftFile)
const destPath = path.join(CONSEILS, targetFile)

if (fs.existsSync(destPath)) {
  console.error(`::error::${targetFile} existe déjà dans content/conseils/ (collision de slug). Publication annulée, corrigez le nom du draft.`)
  process.exit(1)
}

const today = todayParis()

// Lecture + remplacement ciblé de la ligne `date:` dans le frontmatter (1re occurrence),
// sans re-sérialiser tout le YAML (préserve le fichier à l'identique ailleurs).
let raw = fs.readFileSync(srcPath, 'utf8')
const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
if (!fmMatch) {
  console.error(`::error::${draftFile} n'a pas de frontmatter YAML (--- … ---). Publication annulée.`)
  process.exit(1)
}
let fm = fmMatch[1]

const refus = controlerBrouillon(raw, draftFile)
if (refus.length) {
  console.error(`::error::${draftFile} refusé : ${refus.join(' ; ')}. Publication annulée.`)
  process.exit(1)
}

if (/^date:.*$/m.test(fm)) {
  fm = fm.replace(/^date:.*$/m, `date: "${today}"`)
} else {
  fm = `date: "${today}"\n${fm}`
}
raw = raw.replace(fmMatch[0], `---\n${fm}\n---`)

fs.mkdirSync(CONSEILS, { recursive: true })
fs.writeFileSync(destPath, raw)
fs.unlinkSync(srcPath)

// Assets optionnels : content/drafts/<draftBase>.assets/* -> public/conseils/*
const assetsDir = path.join(DRAFTS, `${draftBase}.assets`)
let movedAssets = 0
if (fs.existsSync(assetsDir) && fs.statSync(assetsDir).isDirectory()) {
  fs.mkdirSync(PUBLIC_CONSEILS, { recursive: true })
  for (const asset of fs.readdirSync(assetsDir)) {
    fs.renameSync(path.join(assetsDir, asset), path.join(PUBLIC_CONSEILS, asset))
    movedAssets++
  }
  fs.rmdirSync(assetsDir)
}

const slug = targetFile.replace(/\.mdx$/, '')
console.log(`Publié : content/drafts/${draftFile} -> content/conseils/${targetFile} (date: ${today}, ${movedAssets} asset(s) déplacé(s), ${drafts.length - 1} draft(s) restant(s)).`)
setOutput('published', 'true')
setOutput('file', targetFile)
setOutput('slug', slug)
