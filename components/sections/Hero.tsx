import { getImageProps } from 'next/image'
import LeadForm from '@/components/ui/LeadForm'
import NetteteApresChargement from '@/components/ui/NetteteApresChargement'

const PAYSAGE = '/accueil/hero-recherche-fuite-angers.jpg'
const PORTRAIT = '/accueil/hero-recherche-fuite-angers-portrait.jpg'

/**
 * Bloc 1 des pages intérieures (Rémy 30/11/2026, « le bloc 1 de l'accueil et le formulaire en haut
 * partout ») : le MÊME bloc que l'accueil, avec son titre sur deux lignes, sa phrase et SA photo.
 * Photos agrandies par scripts/photos-bloc1.py : public/bloc1/ordi/<photo>.webp (2 880 px de large)
 * et public/bloc1/tel/<photo>.webp (bande verticale de ~2 700 px centrée sur le sujet).
 */
export interface HeroPage {
  surtitre: string
  /** Deux lignes, jamais coupées : la taille suit la largeur de la colonne (largeurTitre). */
  titre: [string, string]
  /** Largeur de la plus longue ligne en em (Bricolage Grotesque 700), mesurée par lib/largeur-titre.ts. */
  largeurEm: number
  phrase: string
  photo: string
  alt: string
}

export default function Hero({ page }: { page?: HeroPage }) {
  if (page) return <HeroPage page={page} />
  const commun = { alt: '', priority: true, quality: 72 }
  const { props: { srcSet: srcPaysage } } = getImageProps({ ...commun, src: PAYSAGE, width: 3136, height: 1344, sizes: '100vw' })
  const { props: { srcSet: srcPortrait, ...img } } = getImageProps({ ...commun, src: PORTRAIT, width: 1536, height: 2752, sizes: '180vw' })

  return (
    <section className="relative isolate overflow-hidden bg-nuit" aria-labelledby="titre-hero">
      {/* Ordinateur : paysage plein cadre. Téléphone : portrait recadré sur le détecteur (à gauche de la photo). */}
      <picture>
        <source media="(min-width: 1024px)" srcSet={srcPaysage} sizes="100vw" />
        <source srcSet={srcPortrait} sizes="180vw" />
        <img {...img} className="absolute inset-x-0 top-[-60%] -z-10 h-[162%] w-full object-cover object-[10%_50%] lg:top-0 lg:h-full lg:object-right" />
      </picture>
      <Voile />
      <Grille>
        <div className="flex flex-col justify-center text-center lg:text-left">
          <h1 id="titre-hero" className="font-display text-[clamp(1.75rem,7.6vw,3.6rem)] font-bold leading-[1.08] text-white [text-shadow:0_2px_18px_rgb(0_0_0/0.35)] lg:text-[clamp(2.5rem,4.5vw,3.6rem)]">
            Recherche de fuite d&apos;eau <span className="whitespace-nowrap text-accent-clair">à Angers</span>
          </h1>
          <Phrase>Nous trouvons la fuite sans casser&nbsp;: caméra thermique, gaz traceur, écoute.</Phrase>
        </div>
      </Grille>
    </section>
  )
}

/**
 * Pages intérieures. Photo : ordinateur au-delà de 1 024 px, bande verticale en dessous ; `sizes`
 * = la largeur réellement affichée (bloc de la hauteur de l'écran, photo en `cover`). Au téléphone,
 * la photo part d'abord en version légère puis passe en nette au chargement (NetteteApresChargement).
 */
function HeroPage({ page }: { page: HeroPage }) {
  const commun = { alt: page.alt, priority: true, quality: 72, fill: true }
  const { props: { srcSet: srcOrdi } } = getImageProps({ ...commun, src: `/bloc1/ordi/${page.photo}.webp`, sizes: TAILLES_ORDI })
  const { props: { srcSet: srcTel, ...img } } = getImageProps({ ...commun, src: `/bloc1/tel/${page.photo}.webp`, sizes: TAILLES_TEL_LEGERE })
  // Taille du titre : la plus longue ligne occupe 95 % de la colonne, sans dépasser celle de l'accueil.
  const cqi = Math.floor(950 / page.largeurEm) / 10

  return (
    <section className="relative isolate overflow-hidden bg-nuit" aria-labelledby="titre-hero">
      <picture>
        <source media="(min-width: 1024px)" srcSet={srcOrdi} sizes={TAILLES_ORDI} />
        <img
          {...img}
          style={undefined}
          srcSet={srcTel}
          sizes={TAILLES_TEL_LEGERE}
          data-tailles-nettes={TAILLES_TEL}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
      </picture>
      <NetteteApresChargement />
      <Voile />
      <Grille>
        <div className="flex flex-col justify-center text-center [container-type:inline-size] lg:text-left">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-white/80 sm:text-sm">{page.surtitre}</p>
          <h1
            id="titre-hero"
            className="font-display font-bold leading-[1.08] text-white [--taille:clamp(1.75rem,7.6vw,3.6rem)] [text-shadow:0_2px_18px_rgb(0_0_0/0.35)] lg:[--taille:clamp(2.5rem,4.5vw,3.6rem)]"
            style={{ fontSize: `min(var(--taille), ${cqi}cqi)` }}
          >
            <span className="block whitespace-nowrap">{page.titre[0]}</span>{' '}
            <span className="block whitespace-nowrap text-accent-clair">{page.titre[1]}</span>
          </h1>
          <Phrase>{page.phrase}</Phrase>
        </div>
      </Grille>
    </section>
  )
}

/**
 * Ordinateur : la photo (rapport 2,36 au plus) couvre un bloc de la hauteur de l'écran, soit
 * ~236 % de la hauteur sur un écran haut (1024 x 1180 : ~2 620 px), ~140 % de la largeur sinon.
 */
const TAILLES_ORDI = '(max-aspect-ratio: 5/3) 236vh, 140vw'
/** Téléphone et tablette : bande au rapport 1,12 qui couvre la hauteur de l'écran (~2,3 fois sa largeur). */
const TAILLES_TEL = '230vw'
/** Version légère servie d'abord au téléphone, remplacée par la nette au chargement. */
const TAILLES_TEL_LEGERE = '115vw'

function Voile() {
  return (
    <div className="absolute inset-0 -z-10 bg-neutral-950/50 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(6_20_38/0.66)_0%,rgb(6_20_38/0.45)_48%,rgb(6_20_38/0.12)_100%)]" aria-hidden="true" />
  )
}

/** Titre à gauche, formulaire à droite sur ordinateur ; empilés et centrés en hauteur au téléphone (#R70). */
function Grille({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-site grid lg:max-w-7xl min-h-[calc(100svh-4.25rem)] content-center items-stretch gap-6 py-7 sm:gap-8 lg:grid-cols-[minmax(0,600px)_minmax(0,450px)] lg:justify-between lg:gap-14 lg:py-12">
      {children}
      <div className="mx-auto flex w-full max-w-[450px] flex-col justify-center">
        <LeadForm ecran1 idPrefix="h1-" />
      </div>
    </div>
  )
}

function Phrase({ children }: { children: React.ReactNode }) {
  return (
    <p className="mx-auto mt-3 max-w-[34rem] text-[clamp(0.9rem,3.9vw,1.2rem)] leading-snug text-white/90 [text-shadow:0_1px_10px_rgb(0_0_0/0.4)] sm:mt-4 lg:mx-0">
      {children}
    </p>
  )
}
