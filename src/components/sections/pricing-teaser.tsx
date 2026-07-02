import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PricingCards } from "@/components/sections/pricing-cards";

export function PricingTeaser() {
  return (
    <section id="tarifs" className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
              Tarifs
            </span>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Simple, par minutes générées.
            </h2>
          </div>
          <Link
            href="/tarifs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ledger hover:text-ledger/80"
          >
            Voir le détail et les questions fréquentes
            <ArrowRight className="h-4 w-4" weight="bold" />
          </Link>
        </div>
        <div className="mt-12">
          <PricingCards />
        </div>
      </div>
    </section>
  );
}
