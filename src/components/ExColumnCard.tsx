"use client";

import { ExCharacter } from "@/types/ex";

interface ExColumnCardProps {
  character: ExCharacter;
  isActive: boolean;
  isDiagnosed: boolean;
  onFocus: () => void;
  onSelect: () => void;
}

export function ExColumnCard({
  character,
  isActive,
  isDiagnosed,
  onFocus,
  onSelect,
}: ExColumnCardProps) {
  const isSelectable = character.selectable !== false;

  return (
    <button
      type="button"
      disabled={!isSelectable}
      onMouseEnter={isSelectable ? onFocus : undefined}
      onClick={isSelectable ? onSelect : undefined}
      style={
        {
          "--accent": character.accentColor,
        } as React.CSSProperties
      }
      className={`group relative flex min-h-[290px] sm:min-h-[370px] flex-col overflow-hidden border-4 text-left transition-all duration-150 ${
        !isSelectable
          ? "cursor-not-allowed border-zinc-700 bg-zinc-900/95 opacity-90"
          : isActive
          ? "-translate-y-1.5 border-[var(--accent)] shadow-[0_0_24px_var(--accent)] z-10 cursor-pointer"
          : "border-zinc-700 bg-zinc-900/90 opacity-85 hover:opacity-100 cursor-pointer"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b-4 border-zinc-950 px-2.5 py-2 text-xs sm:text-sm font-black uppercase tracking-wider ${
          isSelectable && isActive
            ? "bg-[var(--accent)] text-white"
            : "bg-zinc-800 text-zinc-200"
        }`}
      >
        <span className="flex items-center gap-1.5 truncate">
          <span
            className={`rounded-xs px-1.5 py-0.5 text-[11px] font-black ${
              isActive
                ? "bg-amber-300 text-zinc-950"
                : "bg-zinc-600 text-zinc-100"
            }`}
          >
            {character.badge}
          </span>
          <span className="truncate">{character.name}</span>
        </span>
      </div>

      <div
        style={{ backgroundColor: isActive ? character.bgTint : "#27272a" }}
        className="relative flex flex-1 items-center justify-center overflow-hidden p-2"
      >
        <img
          src={character.image}
          alt={character.name}
          className={`h-full w-full object-cover transition-all duration-300 ${
            character.isShadow ? "brightness-0 contrast-125" : ""
          } ${
            isSelectable && isActive
              ? "scale-105 grayscale-0"
              : "scale-100 grayscale"
          }`}
        />

        {!isSelectable && (
          <div className="absolute top-2 right-2 border border-amber-300 bg-black/85 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-300">
            DOCTORA
          </div>
        )}

        {isDiagnosed && (
          <div className="absolute bottom-2 left-2 right-2 border-2 border-red-500 bg-black/85 px-2 py-1 text-center text-[11px] font-black uppercase tracking-widest text-red-400">
            DIAGNOSTICADO
          </div>
        )}
      </div>
    </button>
  );
}