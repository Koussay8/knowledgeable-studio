import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Se connecter — Knowledgeable",
};

export default function ConnexionPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" className="flex flex-1 items-center justify-center px-6 py-20">
        <div className="w-full max-w-sm rounded-2xl border border-line bg-white p-8">
          <h1 className="font-display text-2xl font-medium tracking-tight text-ink">
            Se connecter
          </h1>
          <form className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Adresse e-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="vous@exemple.com"
                className="border-line bg-paper"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input id="password" type="password" className="border-line bg-paper" />
            </div>
            <Button
              type="submit"
              className="w-full bg-ink text-paper hover:bg-ink/90"
            >
              Continuer
            </Button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
