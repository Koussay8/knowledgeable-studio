import { FileText, ChatsCircle, PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr";

const steps = [
  {
    icon: FileText,
    title: "1. Collez votre texte",
    body: "Une URL d'article, un PDF, une page Substack ou Ghost, ou un simple copier-coller. Une seule porte d'entrée, quelle que soit la source.",
  },
  {
    icon: ChatsCircle,
    title: "2. Deux voix en discutent",
    body: "Le script part de votre texte, pas d'un résumé générique. Vous choisissez le ton et la durée avant de lancer la génération.",
  },
  {
    icon: PaperPlaneTilt,
    title: "3. Renvoyez-le à votre audience",
    body: "Lecteur à embarquer, flux RSS ou fichier à télécharger. L'épisode part vers les gens qui vous lisent déjà, pas vers une nouvelle plateforme.",
  },
];

export function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-xl">
          <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
            Comment ça marche
          </span>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Zéro travail de production en plus.
          </h2>
          <p className="mt-4 text-ink-soft">
            Pas de co-animateur à trouver, pas de calendrier d&apos;enregistrement,
            pas de montage. Vous écrivez déjà — c&apos;est le seul métier qu&apos;on
            vous demande.
          </p>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step) => (
            <div key={step.title}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ledger">
                <step.icon className="h-5 w-5" weight="regular" />
              </span>
              <h3 className="mt-5 font-display text-xl font-medium text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
