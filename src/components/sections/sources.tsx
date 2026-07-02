import { Check } from "@phosphor-icons/react/dist/ssr";

const sources = [
  "Article Substack",
  "Newsletter Ghost ou Beehiiv",
  "Page web ou blog",
  "PDF ou document",
  "Archive complète",
  "Sujet libre",
];

export function Sources() {
  return (
    <section id="sources" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-xl">
          <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
            N&apos;importe quelle source, une seule édition
          </span>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Pas seulement du PDF.
          </h2>
          <p className="mt-4 text-ink-soft">
            Les outils de recherche s&apos;arrêtent au PDF. Les outils de podcast
            supposent que vous produisez déjà un flux. Nous partons de ce que
            vous avez publié n&apos;importe où sur le web.
          </p>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {sources.map((s) => (
            <li
              key={s}
              className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink"
            >
              <Check className="h-4 w-4 shrink-0 text-ledger" weight="bold" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
