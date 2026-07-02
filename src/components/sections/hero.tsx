import Link from "next/link";
import { ArrowRight, Play } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-24">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center rounded-full border border-line bg-white px-3 py-1 font-mono text-xs uppercase tracking-wide text-ink-soft">
            L&apos;édition audio
          </span>
          <h1 className="mt-6 font-display text-[2.75rem] font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Votre dernier post,
            <br />
            <span className="italic text-marginalia-text">en épisode.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg text-ink-soft">
            Collez un article, une page ou une archive. Knowledgeable en fait un
            épisode à deux voix — prêt à renvoyer vers les gens qui vous lisent
            déjà. Sans enregistrement, sans montage.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-ink px-6 text-paper hover:bg-ink/90"
            >
              <Link href="/commencer">
                Éditer mon premier post
                <ArrowRight className="ml-1.5 h-4 w-4" weight="bold" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-line px-6 text-ink hover:bg-white"
            >
              <Link href="#exemple">
                <Play className="mr-1.5 h-4 w-4" weight="fill" />
                Écouter un exemple
              </Link>
            </Button>
          </div>
          <p className="mt-5 text-sm text-ink-soft">
            Gratuit pour votre premier épisode. Aucune carte bancaire.
          </p>
        </div>

        <div className="flex items-center">
          <div className="w-full rounded-2xl border border-line bg-white p-6 shadow-[0_1px_0_0_rgba(29,26,23,0.04)]">
            <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">
              Depuis
            </p>
            <div className="mt-3 rounded-lg border border-line bg-paper px-4 py-3 text-sm text-ink-soft">
              votrenewsletter.substack.com/p/le-dernier-post
            </div>
            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-line" />
              <span className="text-xs text-ink-soft">devient</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <div className="rounded-lg border border-line bg-paper p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper">
                  <Play className="h-4 w-4" weight="fill" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    Le dernier post — épisode
                  </p>
                  <p className="text-xs text-ink-soft">2 voix · 11 min</p>
                </div>
              </div>
              <div className="mt-4 flex h-8 items-end gap-[3px]">
                {waveform.map((h, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-ledger/70"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const waveform = [
  30, 55, 40, 70, 45, 90, 60, 35, 50, 80, 42, 65, 38, 72, 48, 30, 58, 44, 68,
  36, 52, 76, 40, 62, 34, 84, 46, 56, 40, 30,
];
