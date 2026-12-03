import { getImageProps } from 'next/image'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import NetteteApresChargement from '@/components/ui/NetteteApresChargement'

/**
 * Bloc 1 des articles (règle #R89, Rémy 02/12/2026) : photo plein cadre, fil d'Ariane, catégorie,
 * titre (le seul H1), description, date et temps de lecture. PAS de formulaire ici : le lecteur
 * vient chercher une réponse, le formulaire est posé au milieu de l'article (FormulaireArticle).
 * Bloc moins haut que celui des prestations, pour que le texte arrive vite à l'écran.
 * Photo : ordinateur = photo de la prestation liée (public/bloc1/ordi) ; téléphone et tablette = photo verticale de la
 * prestation liée (public/bloc1/tel, nette en densité 3), d'abord légère puis nette au chargement.
 */
export default function ArticleHero({
  titre,
  categorie,
  description,
  meta,
  photoTel,
  fil,
}: {
  titre: string
  categorie: string
  description: string
  meta: React.ReactNode
  couverture?: string
  photoTel: string
  fil: { name: string; path: string }[]
}) {
  const commun = { alt: titre, priority: true, quality: 72, fill: true }
  // Ordinateur : photo de LA prestation liée (2 880 px, nette en plein cadre à 1440 px x2) ; les
  // couvertures d'articles (1 280 à 1 600 px) sortaient floues (check-nettete 0,44, 04/12).
  const srcOrdi = getImageProps({ ...commun, src: `/bloc1/ordi/${photoTel}.webp`, sizes: '100vw' }).props.srcSet
  const { props: { srcSet: srcTel, ...img } } = getImageProps({ ...commun, src: `/bloc1/tel/${photoTel}.webp`, sizes: TAILLES_TEL_LEGERE })
  const ombre = '[text-shadow:0_1px_12px_rgb(0_0_0/0.45)]'

  return (
    <section className="relative isolate flex min-h-[68svh] items-center overflow-hidden bg-nuit lg:min-h-[520px]" aria-labelledby="titre-article">
      <picture>
        <source media="(min-width: 1024px)" srcSet={srcOrdi} sizes="100vw" />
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
      <div
        className="absolute inset-0 -z-10 bg-neutral-950/55 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(6_20_38/0.56)_0%,rgb(6_20_38/0.42)_50%,rgb(6_20_38/0.1)_100%)]"
        aria-hidden="true"
      />
      <div className="container-site w-full py-10 lg:max-w-7xl lg:py-14">
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          <div className={ombre}>
            <Breadcrumbs items={fil} clair />
          </div>
          <p className={`mt-6 text-xs font-bold uppercase tracking-[0.14em] text-accent-clair sm:text-sm ${ombre}`}>{categorie}</p>
          <h1
            id="titre-article"
            className={`mt-3 font-display text-[clamp(1.6rem,6.6vw,2.75rem)] font-bold leading-[1.12] text-white [text-wrap:balance] ${ombre}`}
          >
            {titre}
          </h1>
          <p className={`mx-auto mt-4 max-w-2xl text-[clamp(0.95rem,3.9vw,1.15rem)] leading-snug text-white/90 lg:mx-0 ${ombre}`}>
            {description}
          </p>
          <p className={`mt-5 text-sm text-white/75 ${ombre}`}>{meta}</p>
        </div>
      </div>
    </section>
  )
}

/** Téléphone et tablette : bande au rapport 1,12 qui couvre un bloc de 68 % de la hauteur (~1,7 fois la largeur). */
const TAILLES_TEL = '170vw'
/** Version légère servie d'abord, remplacée par la nette au chargement. */
const TAILLES_TEL_LEGERE = '100vw'
