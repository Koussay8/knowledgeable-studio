import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Éditer mon premier post — Knowledgeable",
  description: "Collez un lien, obtenez un épisode. Gratuit, sans carte bancaire.",
};

export default function CommencerPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" className="flex flex-1 items-center justify-center px-6 py-20">
        <div className="w-full max-w-md rounded-2xl border border-line bg-white p-8">
          <h1 className="font-display text-2xl font-medium tracking-tight text-ink">
            Éditer votre premier post
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Collez le lien d&apos;un article, d&apos;une newsletter ou d&apos;un PDF.
            Le premier épisode est gratuit.
          </p>
          <form className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="source">Lien ou fichier</Label>
              <Input
                id="source"
                placeholder="votrenewsletter.substack.com/p/..."
                className="border-line bg-paper"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Adresse e-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="vous@exemple.com"
                className="border-line bg-paper"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-ink text-paper hover:bg-ink/90"
            >
              Générer mon épisode
              <ArrowRight className="ml-1.5 h-4 w-4" weight="bold" />
            </Button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
