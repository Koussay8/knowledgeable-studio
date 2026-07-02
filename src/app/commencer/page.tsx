"use client";

import { useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GeneratingLoader } from "@/components/site/generating-loader";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";

export default function CommencerPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    window.setTimeout(() => setStatus("done"), 1800);
  }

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

          {status === "done" ? (
            <div className="mt-6 flex items-start gap-3 rounded-lg border border-line bg-paper p-4 text-sm text-ink">
              <CheckCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-success"
                weight="fill"
              />
              <p>
                Votre épisode est en préparation. On vous écrit dès qu&apos;il est
                prêt à écouter.
              </p>
            </div>
          ) : (
            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="source">Lien ou fichier</Label>
                <Input
                  id="source"
                  name="source"
                  required
                  placeholder="votrenewsletter.substack.com/p/..."
                  className="border-line bg-paper"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Adresse e-mail</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="vous@exemple.com"
                  className="border-line bg-paper"
                />
              </div>
              <Button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-ink text-paper hover:bg-ink/90 disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <GeneratingLoader label="Génération de votre épisode en cours" />
                    <span className="ml-2">Génération…</span>
                  </>
                ) : (
                  <>
                    Générer mon épisode
                    <ArrowRight className="ml-1.5 h-4 w-4" weight="bold" />
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
