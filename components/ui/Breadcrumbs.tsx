import Link from 'next/link'
import { breadcrumbJsonLd, jsonLdScript } from '@/lib/seo'

/**
 * Breadcrumbs, fil d'Ariane sur les pages profondes (services, zones, articles)
 * + JSON-LD BreadcrumbList. `items` = liste ordonnée (dernier = page courante).
 */
export default function Breadcrumbs({
  items,
  clair = false,
}: {
  items: { name: string; path: string }[]
  /** Posé sur la photo du bloc 1 des articles : texte clair, sans marge propre. */
  clair?: boolean
}) {
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={clair ? 'text-[13px] text-white/75 sm:text-sm [&_a]:text-white/80 [&_a:hover]:text-white' : 'container-site pt-4 text-sm text-slate-500'}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(items)) }}
      />
      <ol className={`flex flex-wrap items-center gap-1.5${clair ? ' justify-center lg:justify-start' : ''}`}>
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={i} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={clair ? 'line-clamp-1 text-white/90' : 'text-slate-700'}>{item.name}</span>
              ) : (
                <>
                  <Link href={item.path} className="hover:underline">{item.name}</Link>
                  <span aria-hidden="true">›</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
