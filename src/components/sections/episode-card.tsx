import { Play } from "@phosphor-icons/react/dist/ssr";
import { Badge } from "@/components/ui/badge";
import type { Episode } from "@/lib/episodes";

export function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <button
      type="button"
      className="group flex flex-col items-start rounded-2xl border border-line bg-white p-5 text-left transition-colors hover:border-marginalia/60"
    >
      <div className="flex w-full items-center justify-between">
        <Badge
          variant="outline"
          className="border-line font-mono text-[0.65rem] uppercase tracking-wide text-ink-soft"
        >
          {episode.category}
        </Badge>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink transition-colors group-hover:bg-ink group-hover:text-paper">
          <Play className="h-3.5 w-3.5 translate-x-0.5" weight="fill" />
        </span>
      </div>
      <h2 className="mt-4 font-display text-lg font-medium leading-snug text-ink">
        {episode.title}
      </h2>
      <p className="mt-2 text-sm text-ink-soft">
        {episode.source} · {episode.author}
      </p>
      <p className="mt-4 font-mono text-xs text-ink-soft">
        2 voix · {episode.duration}
      </p>
    </button>
  );
}
