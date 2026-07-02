import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Votre prochain post mérite d&apos;être entendu, pas seulement lu.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          Le premier épisode est gratuit. Collez un lien, écoutez le résultat
          avant de décider.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 bg-ink px-7 text-paper hover:bg-ink/90"
        >
          <Link href="/commencer">
            Éditer mon premier post
            <ArrowRight className="ml-1.5 h-4 w-4" weight="bold" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
