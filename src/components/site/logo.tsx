import { cn } from "@/lib/utils";

/**
 * "Signe de tour de parole" — deux virgules-larmes qui se font face,
 * séparées par un espace optique. Ni micro, ni onde sonore.
 * cf. brand/03-identity-system.md — grille 120×120, symétrie miroir.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-6 w-6", className)}
      aria-hidden="true"
    >
      <path
        d="M50 20C33 20 20 34 20 52c0 16 11 29 26 32-3 8-9 14-17 18a2 2 0 0 0 1 3.8c19-2.7 34-15 34-35.8V52c0-17.7-14.3-32-34-32Z"
        fill="currentColor"
      />
      <path
        d="M70 100c17 0 30-14 30-32 0-16-11-29-26-32 3-8 9-14 17-18a2 2 0 0 0-1-3.8C71 16.9 56 29.2 56 50v18c0 17.7 14.3 32 34 32Z"
        fill="currentColor"
        opacity="0.55"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-ink", className)}>
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="font-display text-[1.15rem] font-medium tracking-tight leading-none">
        Knowledgeable
      </span>
    </span>
  );
}
