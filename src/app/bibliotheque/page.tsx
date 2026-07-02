import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { EpisodeLibrary } from "@/components/sections/episode-library";

export const metadata: Metadata = {
  title: "Bibliothèque d'épisodes — Knowledgeable",
  description:
    "Des posts, articles et archives déjà édités en épisodes à deux voix par des auteurs en accès anticipé.",
};

export default function BibliothequePage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" className="flex-1">
        <section className="border-b border-line">
          <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
            <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
              Bibliothèque
            </span>
            <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Des posts, déjà édités en épisodes.
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-ink-soft">
              Un aperçu de ce que d&apos;autres auteurs ont déjà transformé — pour
              vous donner une idée du résultat avant de coller votre propre
              texte.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <EpisodeLibrary />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
