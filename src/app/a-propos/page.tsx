import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "À propos — Knowledgeable",
  description:
    "L'édition audio de ce que vous publiez déjà, pensée pour les auteurs qui écrivent avant tout.",
};

export default function AProposPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" className="flex-1">
        <section className="mx-auto max-w-2xl px-6 py-20 md:py-28">
          <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
            À propos
          </span>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            On édite, vous écrivez.
          </h1>
          <div className="mt-8 space-y-5 text-ink-soft">
            <p>
              Knowledgeable est né d&apos;une friction précise : les outils de
              recherche audio comme NotebookLM n&apos;acceptent que du PDF, et
              obligent chaque auteur de newsletter à convertir son propre
              article à la main avant de l&apos;écouter. Les studios de podcast,
              eux, supposent que vous produisez déjà une émission — pas que
              vous êtes un écrivain qui cherche un nouveau canal.
            </p>
            <p>
              Nous ne mesurons pas notre succès au nombre de sources que vous
              avez organisées, mais au nombre de personnes en plus qui vous
              ont entendu. C&apos;est la seule métrique qui compte pour un
              auteur qui republie sa plume en audio.
            </p>
            <p>
              Pas de co-animateur à réserver, pas de calendrier
              d&apos;enregistrement, pas de montage. Vous écrivez — c&apos;est le
              seul métier qu&apos;on vous demande de garder.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
