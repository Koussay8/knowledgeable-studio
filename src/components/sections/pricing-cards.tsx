import Link from "next/link";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { pricingTiers } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export function PricingCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {pricingTiers.map((tier) => (
        <div
          key={tier.name}
          className={cn(
            "flex flex-col rounded-2xl border p-6",
            tier.featured
              ? "border-marginalia bg-white shadow-[0_1px_0_0_rgba(168,118,58,0.15)] ring-1 ring-marginalia"
              : "border-line bg-white"
          )}
        >
          {tier.featured && (
            <span className="mb-4 inline-flex w-fit items-center rounded-full bg-marginalia px-2.5 py-1 font-mono text-[0.65rem] font-medium uppercase tracking-wide text-ink">
              Le plus choisi
            </span>
          )}
          <h3 className="font-display text-xl font-medium text-ink">
            {tier.name}
          </h3>
          <p className="mt-1 min-h-[2.5rem] text-sm text-ink-soft">
            {tier.description}
          </p>
          <div className="mt-5 flex items-baseline gap-1">
            <span className="font-display text-3xl font-medium text-ink">
              {tier.price}
            </span>
            <span className="text-sm text-ink-soft">{tier.period}</span>
          </div>
          <p className="mt-1 font-mono text-xs text-ink-soft">
            {tier.minutes}
          </p>
          <Button
            asChild
            className={cn(
              "mt-6",
              tier.featured
                ? "bg-marginalia text-ink hover:bg-marginalia/90"
                : "bg-ink text-paper hover:bg-ink/90"
            )}
          >
            <Link href="/commencer">{tier.cta}</Link>
          </Button>
          <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
            {tier.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-ledger"
                  weight="bold"
                />
                {f}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
