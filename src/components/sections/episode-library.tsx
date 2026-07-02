"use client";

import { useState } from "react";
import { EpisodeCard } from "@/components/sections/episode-card";
import { episodes, categories } from "@/lib/episodes";
import { cn } from "@/lib/utils";

export function EpisodeLibrary() {
  const [active, setActive] = useState<(typeof categories)[number]>("Tous");

  const filtered =
    active === "Tous" ? episodes : episodes.filter((e) => e.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              active === cat
                ? "border-ink bg-ink text-paper"
                : "border-line bg-white text-ink-soft hover:text-ink"
            )}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((episode) => (
          <EpisodeCard key={episode.title} episode={episode} />
        ))}
      </div>
    </div>
  );
}
