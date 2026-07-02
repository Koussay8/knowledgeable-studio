const testimonials = [
  {
    quote:
      "J'ai collé mon dernier post Substack, j'ai eu un épisode écoutable en une pause déjeuner. Zéro conversion PDF, zéro montage — c'est la seule chose qui m'a fait rester.",
    name: "Camille R.",
    role: "Newsletter tech, 4 200 abonnés",
  },
  {
    quote:
      "NotebookLM me demandait de découper chaque article en PDF à la main. Ici je colle l'URL de mon archive et c'est fait. Le format en deux voix ne sonne pas comme un robot qui résume.",
    name: "Julien M.",
    role: "Auteur indépendant, Ghost",
  },
  {
    quote:
      "Mes lecteurs qui préfèrent écouter plutôt que lire ont enfin un format pensé pour eux. Je n'ai rien changé à ma façon d'écrire.",
    name: "Sarah D.",
    role: "Créatrice, newsletter beauté & business",
  },
];

export function Testimonials() {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
              Premiers auteurs en accès anticipé
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Ce qu&apos;ils en disent.
            </h2>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-6"
            >
              <blockquote className="text-[0.95rem] leading-relaxed text-ink">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-marginalia/25 font-display text-sm text-marginalia-text"
                  aria-hidden="true"
                >
                  {t.name.charAt(0)}
                </span>
                <div className="text-sm">
                  <p className="font-medium text-ink">{t.name}</p>
                  <p className="text-ink-soft">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
