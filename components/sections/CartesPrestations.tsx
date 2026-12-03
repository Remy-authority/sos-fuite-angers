import Image from 'next/image'
import Link from 'next/link'
import Apparition from '@/components/ui/Apparition'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import type { Service } from '@/lib/content'

/**
 * Prestations en cartes FIXES sous le bloc 1 d'une commune (Rémy 30/11/2026) : jamais de carrousel.
 * Photo de la prestation entière et son nom ; deux par ligne au téléphone, trois sur ordinateur.
 */
export default function CartesPrestations({ services, titre }: { services: Service[]; titre: string }) {
  return (
    <Apparition as="section" className="section bg-white" aria-labelledby="prestations-titre">
      <div className="container-site">
        <h2 id="prestations-titre" className="glisse text-center font-display text-[1.6rem] font-bold leading-tight text-nuit md:text-[2rem]">
          {titre}
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:mt-10 lg:grid-cols-3 lg:gap-6" role="list">
          {services.map((s, i) => (
            <li key={s.slug} className="glisse" style={{ ['--retard' as string]: `${(i % 3) * 110}ms` }}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
                  {s.image && (
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 1152px) 360px, (min-width: 1024px) 31vw, 48vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  )}
                </span>
                <span className="flex flex-1 items-center justify-center gap-2.5 p-3 text-center md:justify-start md:p-4 md:text-left">
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-card bg-primary/10 text-primary md:flex">
                    <ServiceIcon icon={s.icon} anime className="h-5 w-5" />
                  </span>
                  <span className="font-display text-[15px] font-bold leading-snug text-nuit group-hover:text-primary md:text-lg">{s.navTitle}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Apparition>
  )
}
