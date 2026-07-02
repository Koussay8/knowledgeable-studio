/**
 * Adapted from Uiverse.io by Satwinder04 (MIT) — .agents/resources/uiverse-galaxy/loaders/Satwinder04_swift-donkey-38.html
 * Recolored to Ledger, tied to brand motion tokens, with a reduced-motion fallback
 * (brand/03-identity-system.md §Motion: opacity fade instead of scale when reduced-motion is set).
 */
export function GeneratingLoader({ label = "Génération en cours" }: { label?: string }) {
  return (
    <span
      role="status"
      aria-label={label}
      className="inline-flex items-center gap-[3px]"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="w-1 rounded-full bg-paper motion-safe:animate-[eq_1s_ease-in-out_infinite] motion-reduce:animate-[eq-fade_1s_ease-in-out_infinite]"
          style={{
            height: "10px",
            animationDelay: `${i * -0.12}s`,
          }}
        />
      ))}
      <span className="sr-only">{label}…</span>
    </span>
  );
}
