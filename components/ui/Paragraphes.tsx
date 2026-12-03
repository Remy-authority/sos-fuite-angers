import type { Morceau } from '@/lib/text'

/**
 * Affiche le résultat de decoupeParagraphes : paragraphes de 45 mots au plus, et une phrase-liste
 * en puces sobres (carré accent), sans changer un mot.
 */
export default function Paragraphes({ morceaux, className }: { morceaux: Morceau[]; className: string }) {
  return (
    <>
      {morceaux.map((m, i) =>
        typeof m === 'string' ? (
          <p key={i} className={className}>
            {m}
          </p>
        ) : (
          <div key={i}>
            <p className={className}>{m.lead}</p>
            <ul className="mt-3 space-y-2 text-left" role="list">
              {m.puces.map((p) => (
                <li key={p} className="flex gap-3 leading-relaxed text-slate-700">
                  <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ),
      )}
    </>
  )
}
