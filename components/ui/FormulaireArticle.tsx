import LeadForm from './LeadForm'

/**
 * Formulaire posé AU MILIEU de l'article, seul, avant sa troisième partie (règle #R89, Rémy
 * 02/12/2026). Même formulaire que partout (tasks/regle-formulaire.md : champs et envoi
 * intouchables) ; `idPrefix="article-"` évite les `id` en double avec celui du bas de page.
 * Côte à côte sur ordinateur, empilés au téléphone.
 */
export default function FormulaireArticle() {
  return (
    <aside
      id="demande-article"
      aria-label="Demande de devis"
      className="mx-auto my-12 max-w-3xl scroll-mt-24 rounded-card bg-neige p-5 sm:p-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center lg:gap-8"
    >
      <div className="text-center lg:text-left">
        <p className="surtitre justify-center lg:justify-start">Votre projet</p>
        <p className="mt-2 font-display text-[1.5rem] font-bold leading-tight text-nuit sm:text-[1.75rem]">
          L&apos;eau coule et vous ne savez pas d&apos;où&nbsp;?
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
          Dites-nous où elle se montre : nous vous rappelons pour organiser la recherche.
        </p>
      </div>
      <div className="mx-auto mt-6 max-w-[440px] lg:mx-0 lg:mt-0 lg:max-w-none">
        <LeadForm idPrefix="article-" />
      </div>
    </aside>
  )
}
