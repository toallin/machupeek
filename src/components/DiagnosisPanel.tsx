"use client";

import { ExCharacter } from "@/types/ex";

interface DiagnosisPanelProps {
  character: ExCharacter;
  isDiagnosed: boolean;
  hasAnyDiagnosed: boolean;
  onDiagnose: () => void;
  onReset: () => void;
}

export function DiagnosisPanel({
  character,
  isDiagnosed,
  hasAnyDiagnosed,
  onDiagnose,
  onReset,
}: DiagnosisPanelProps) {
  return (
    <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-2 border-zinc-800 bg-zinc-900 p-4">
      <div className="space-y-1.5 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-amber-300 px-2 py-0.5 text-xs font-black text-zinc-950">
            {character.badge}
          </span>
          <h2 className="text-lg font-black uppercase text-white">
            {character.name}
          </h2>
          <span className="text-xs text-zinc-400">
            • Toxicidad: {character.toxicity}%
          </span>
          {isDiagnosed && (
            <span className="border border-emerald-400 px-2 py-0.5 text-xs font-bold text-emerald-400">
              DIAGNOSTICADO
            </span>
          )}
        </div>
        <p className="text-sm text-zinc-300">{character.description}</p>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
        {hasAnyDiagnosed && (
          <button
            type="button"
            onClick={onReset}
            className="border border-zinc-600 px-3 py-2 text-xs font-bold uppercase text-zinc-300 hover:bg-zinc-800 cursor-pointer"
          >
            Reiniciar
          </button>
        )}
        <button
          type="button"
          onClick={onDiagnose}
          className="bg-red-600 px-4 py-2 text-xs sm:text-sm font-black uppercase tracking-wider text-white hover:bg-red-500 cursor-pointer"
        >
          Diagnosticar
        </button>
      </div>
    </section>
  );
}