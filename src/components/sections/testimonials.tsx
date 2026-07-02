import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

/**
 * Bento layout adapted from a real 21st.dev pattern (Card + Avatar grid,
 * one lead quote spanning two rows). Avatars stay initials-only —
 * brand/03-identity-system.md explicitly rejects stock headset photos.
 */
const testimonials = [
  {
    quote:
      "J'ai collé mon dernier post Substack, j'ai eu un épisode écoutable en une pause déjeuner. Zéro conversion PDF, zéro montage — c'est la seule chose qui m'a fait rester.",
    name: "Camille R.",
    role: "Newsletter tech, 4 200 abonnés",
    lead: true,
  },
  {
    quote:
      "NotebookLM me demandait de découper chaque article en PDF à la main. Ici je colle l'URL de mon archive et c'est fait.",
    name: "Julien M.",
    role: "Auteur indépendant, Ghost",
  },
  {
    quote:
      "Le format en deux voix ne sonne pas comme un robot qui résume mes phrases.",
    name: "Sarah D.",
    role: "Créatrice, newsletter beauté & business",
  },
];

export function Testimonials() {
  const [lead, ...rest] = testimonials;

  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <span className="font-mono text-xs uppercase tracking-wide text-ink-soft">
          Premiers auteurs en accès anticipé
        </span>
        <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Ce qu&apos;ils en disent.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <TestimonialCard t={lead} className="md:row-span-2" large />
          {rest.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  t,
  large,
  className,
}: {
  t: (typeof testimonials)[number];
  large?: boolean;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "justify-between border-line bg-paper ring-0",
        className
      )}
    >
      <CardHeader>
        <span
          className="font-display text-3xl leading-none text-marginalia/50"
          aria-hidden="true"
        >
          &ldquo;
        </span>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-6">
        <blockquote
          className={cn(
            "text-ink",
            large ? "text-lg leading-relaxed" : "text-[0.95rem] leading-relaxed"
          )}
        >
          {t.quote}
        </blockquote>
        <figcaption className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-marginalia/25 font-display text-marginalia-text">
              {t.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <p className="font-medium text-ink">{t.name}</p>
            <p className="text-ink-soft">{t.role}</p>
          </div>
        </figcaption>
      </CardContent>
    </Card>
  );
}
