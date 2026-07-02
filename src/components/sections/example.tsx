import { TwoVoicePlayer } from "@/components/sections/two-voice-player";

export function Example() {
  return (
    <section id="exemple" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[0.8fr_1fr] md:py-28">
        <div>
          <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
            À l&apos;écoute
          </span>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Sonner comme soi, pas comme tout le monde.
          </h2>
          <p className="mt-4 max-w-[42ch] text-ink-soft">
            Une voix d&apos;épisode reconnaissable — pas les deux mêmes voix
            entendues sur chaque outil de résumé audio. Le script suit
            fidèlement votre texte, chapitre par chapitre, cliquable comme un
            sommaire.
          </p>
        </div>
        <TwoVoicePlayer />
      </div>
    </section>
  );
}
