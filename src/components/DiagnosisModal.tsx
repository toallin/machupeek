"use client";

import { ExCharacter } from "@/types/ex";

interface DiagnosisModalProps {
  character: ExCharacter | null;
  onClose: () => void;
}

export function DiagnosisModal({ character, onClose }: DiagnosisModalProps) {
  if (!character) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="w-full max-w-md border-4 border-red-500 bg-zinc-950 p-5 text-zinc-100 shadow-[0_0_30px_rgba(239,68,68,0.5)] space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
          <span className="text-xs font-black uppercase tracking-widest text-red-400">
            EXPEDIENTE MACHUPEEK
          </span>
          <span className="bg-amber-300 px-2 py-0.5 text-xs font-black text-zinc-950">
            {character.badge}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-black uppercase text-white">
            {character.name}
          </h3>
          <p className="text-sm text-emerald-400 font-bold">
            ESTADO: DIAGNOSTICADO ({character.toxicity}% TOXICIDAD)
          </p>
          <p className="text-sm text-zinc-300 leading-relaxed">
            {character.description}
          </p>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="bg-red-600 px-4 py-2 text-xs font-black uppercase tracking-wider text-white hover:bg-red-500 cursor-pointer"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}