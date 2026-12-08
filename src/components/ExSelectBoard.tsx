"use client";

import { ExCharacter } from "@/types/ex";
import { ExColumnCard } from "./ExColumnCard";

interface ExSelectBoardProps {
  characters: ExCharacter[];
  activeIndex: number | null;
  diagnosedIds?: string[];
  onFocusIndex: (index: number) => void;
  onSelectIndex: (index: number) => void;
}

export function ExSelectBoard({
  characters,
  activeIndex,
  diagnosedIds = [],
  onFocusIndex,
  onSelectIndex,
}: ExSelectBoardProps) {
  return (
    <section className="grid grid-cols-2 gap-3 border-4 border-zinc-800 bg-zinc-900/80 p-3 sm:grid-cols-4">
      {characters.map((ex, idx) => (
        <ExColumnCard
          key={ex.id}
          character={ex}
          isActive={idx === activeIndex}
          isDiagnosed={diagnosedIds.includes(ex.id)}
          onFocus={() => onFocusIndex(idx)}
          onSelect={() => onSelectIndex(idx)}
        />
      ))}
    </section>
  );
}