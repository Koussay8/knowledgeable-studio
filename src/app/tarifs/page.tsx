import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PricingCards } from "@/components/sections/pricing-cards";
import { pricingFaq } from "@/lib/pricing";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Tarifs — Knowledgeable",
  description:
    "Simple, par minutes générées. Gratuit pour votre premier épisode, sans carte bancaire.",
};

export default function TarifsPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" className="flex-1">
        <section className="border-b border-line">
          <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
            <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
              Tarifs
            </span>
            <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Payez pour la distribution, pas pour la documentation.
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-ink-soft">
              Un seul indicateur : les minutes d&apos;épisode générées chaque
              mois. Pas de frais caché sur le nombre de sources ou d&apos;épisodes
              publiés.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <PricingCards />
        </section>

        <section className="border-t border-line bg-white">
          <div className="mx-auto max-w-2xl px-6 py-16 md:py-20">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">
              Questions fréquentes
            </h2>
            <Accordion type="single" collapsible className="mt-6">
              {pricingFaq.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="text-left text-ink hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-ink-soft">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
