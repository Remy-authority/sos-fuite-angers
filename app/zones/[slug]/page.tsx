import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getZone, getZones, getServices, aLaCommune } from '@/lib/content'
import { buildMetadata, zoneJsonLd, jsonLdScript } from '@/lib/seo'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Hero from '@/components/sections/Hero'
import CartesPrestations from '@/components/sections/CartesPrestations'
import { largeurTitre, nomPhoto } from '@/lib/largeur-titre'
import Faq from '@/components/ui/Faq'
import CtaBanner from '@/components/ui/CtaBanner'
import ServiceBlock from '@/components/ui/ServiceBlock'
import Apparition from '@/components/ui/Apparition'
import { BlockIcon } from '@/components/ui/ServiceIcon'
import CarteSecteur from '@/components/sections/CarteSecteur'

/**
 * Page d'une commune (Rémy 30/11/2026) : le bloc 1 de l'accueil (photo de LA PRESTATION, jamais
 * une maison ni un paysage, #R60 ; titre, une phrase de la commune, le formulaire court), les
 * prestations en cartes fixes, le texte de la commune mot pour mot avec son fait sourcé
 * (geo.api.gouv.fr), blocs alternés photo / texte, carte compacte du secteur de 40 km, autres
 * communes, FAQ et formulaire de fin. Aucun numéro, aucune promesse de délai.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return getZones().map((z) => ({ slug: z.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const z = getZone(params.slug)
  if (!z) return {}
  return buildMetadata({ title: z.metaTitle, description: z.metaDescription, path: `/zones/${z.slug}`, ogImage: z.image })
}

const nombre = (n: number) => n.toLocaleString('fr-FR').replace(/ /g, ' ')
const kilometres = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 })

export default function ZonePage({ params }: { params: { slug: string } }) {
  const zone = getZone(params.slug)
  if (!zone) notFound()

  const autres = getZones().filter((z) => z.slug !== zone.slug)
  const services = getServices()
  let rangImage = 0

  const reperes = [
    {
      icone: 'zone couverte',
      texte:
        zone.population && zone.distanceKm
          ? `${nombre(zone.population)} habitants, à ${kilometres(zone.distanceKm)} km d’Angers`
          : `Dans notre secteur de 40 km`,
    },
    { icone: 'localisation', texte: 'Fuite localisée sans casse' },
    { icone: 'rapport', texte: 'Rapport pour l’assurance' },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(zoneJsonLd(zone)) }} />
      <Hero
        page={{
          surtitre: `Commune · ${zone.postalCode}`,
          titre: zone.bloc1.titre,
          largeurEm: largeurTitre(zone.bloc1.titre),
          phrase: zone.bloc1.phrase,
          photo: nomPhoto(zone.image),
          alt: zone.imageAlt || zone.h1,
        }}
      />
      <Breadcrumbs
        items={[
          { name: 'Accueil', path: '/' },
          { name: 'Zones', path: '/zones' },
          { name: zone.name, path: `/zones/${zone.slug}` },
        ]}
      />
      <CartesPrestations services={services} titre={`Nos prestations ${aLaCommune(zone)}`} />

      {/* Texte de la commune, mot pour mot, et ses trois repères dont le fait sourcé */}
      <section className="section bg-neige">
        <div className="container-site">
          <p className="mx-auto max-w-3xl text-center text-[1.05rem] leading-relaxed text-slate-700">{zone.intro}</p>
          <ul className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-3" role="list">
            {reperes.map((r, i) => (
              <Apparition
                as="li"
                key={r.texte}
                className="glisse flex h-full items-center justify-center gap-3 rounded-card border border-slate-200 bg-white px-5 py-4 shadow-sm sm:justify-start"
                style={{ ['--retard' as string]: `${i * 90}ms` }}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card bg-primary/10 text-primary">
                  <BlockIcon heading={r.icone} className="h-5 w-5" anime />
                </span>
                <span className="font-semibold text-slate-800">{r.texte}</span>
              </Apparition>
            ))}
          </ul>
          {zone.population && (
            <p className="mt-3 text-center text-xs text-slate-500">
              Population légale et position de la commune : geo.api.gouv.fr (Insee), code commune {zone.codeInsee}.
            </p>
          )}
        </div>
      </section>

      {/* Blocs : fonds alternés, photo d'un côté puis de l'autre */}
      {zone.blocks.map((b, i) => {
        const inverse = b.image ? rangImage++ % 2 === 1 : false
        return (
          <section key={b.heading} className={`section ${i % 2 === 0 ? 'bg-white' : 'bg-neige'}`}>
            <div className="container-site">
              <ServiceBlock block={b} inverse={inverse} />
            </div>
          </section>
        )
      })}

      {/* Secteur : carte compacte à gauche, autres communes à droite */}
      <section className={`section ${zone.blocks.length % 2 === 0 ? 'bg-white' : 'bg-neige'}`} aria-labelledby="communes-titre">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,460px)] lg:justify-center lg:gap-16">
          <CarteSecteur compacte commune={zone.slug} titre={`${zone.name} dans notre secteur de 40 km`} />

          <div>
            <h2 id="communes-titre" className="text-center font-display text-xl font-bold leading-tight text-nuit lg:text-left">Autres communes</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-center text-[15px] sm:grid-cols-3 lg:grid-cols-2 lg:text-left" role="list">
              {autres.map((z, i) => (
                <li key={z.slug} className={i === autres.length - 1 && autres.length % 2 === 1 ? 'col-span-full' : undefined}>
                  <Link href={`/zones/${z.slug}`} className="font-medium text-primary underline-offset-2 hover:underline">
                    {z.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faq items={zone.faq} fond={zone.blocks.length % 2 === 0 ? 'bg-neige' : 'bg-white'} />
      <CtaBanner
        fond={zone.blocks.length % 2 === 0 ? 'bg-white' : 'bg-neige'}
        title={`Recherche de fuite ${aLaCommune(zone)} : votre devis gratuit`}
        subtitle="Trois questions, puis nous revenons vers vous avec la méthode prévue et son prix."
      />
    </>
  )
}
