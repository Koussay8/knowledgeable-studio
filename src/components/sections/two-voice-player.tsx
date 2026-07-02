"use client";

import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

type Chapter = {
  time: string;
  label: string;
  speaker: "A" | "B";
};

const chapters: Chapter[] = [
  { time: "00:00", label: "Pourquoi ce post, maintenant", speaker: "A" },
  { time: "02:40", label: "Le contre-argument évident", speaker: "B" },
  { time: "05:15", label: "Ce que les données montrent", speaker: "A" },
  { time: "08:30", label: "Ce qu'on en retient", speaker: "B" },
];

export function TwoVoicePlayer({
  title = "Le dernier post — édition audio",
  duration = "11 min",
}: {
  title?: string;
  duration?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(0);

  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">
            Exemple d&apos;épisode
          </p>
          <h3 className="mt-1 font-display text-xl font-medium text-ink">
            {title}
          </h3>
          <p className="mt-1 text-sm text-ink-soft">2 voix · {duration}</p>
        </div>
        <div className="flex -space-x-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-marginalia text-xs font-medium text-ink">
            A
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-ledger text-xs font-medium text-paper">
            B
          </span>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          aria-label="Reculer de 10 secondes"
          className="text-ink-soft transition-colors hover:text-ink"
        >
          <SkipBack className="h-5 w-5" weight="fill" />
        </button>
        <button
          type="button"
          aria-label={playing ? "Mettre en pause" : "Lire"}
          onClick={() => setPlaying((p) => !p)}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-transform active:scale-95"
        >
          {playing ? (
            <Pause className="h-5 w-5" weight="fill" />
          ) : (
            <Play className="h-5 w-5 translate-x-0.5" weight="fill" />
          )}
        </button>
        <button
          type="button"
          aria-label="Avancer de 10 secondes"
          className="text-ink-soft transition-colors hover:text-ink"
        >
          <SkipForward className="h-5 w-5" weight="fill" />
        </button>

        <div className="ml-2 flex h-9 flex-1 items-end gap-[3px]">
          {waveform.map((h, i) => (
            <span
              key={i}
              className={cn(
                "w-1 rounded-full transition-colors",
                i < 12 ? "bg-ledger" : "bg-line"
              )}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <span className="font-mono text-xs text-ink-soft">03:12 / {duration}</span>
      </div>

      <ul className="mt-7 space-y-1 border-t border-line pt-5">
        {chapters.map((chapter, i) => (
          <li key={chapter.time}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                active === i ? "bg-paper" : "hover:bg-paper/60"
              )}
            >
              <span className="font-mono text-xs text-ink-soft">
                {chapter.time}
              </span>
              <span
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full",
                  active === i
                    ? chapter.speaker === "A"
                      ? "bg-marginalia"
                      : "bg-ledger"
                    : "bg-line"
                )}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "truncate",
                  active === i ? "text-ink" : "text-ink-soft"
                )}
              >
                {chapter.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const waveform = [
  40, 60, 35, 75, 50, 90, 45, 65, 30, 80, 55, 70, 38, 62, 48, 85, 40, 58, 33,
  72, 46, 64, 28, 78,
];
