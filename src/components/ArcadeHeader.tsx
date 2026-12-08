"use client";

interface ArcadeHeaderProps {
  diagnosedCount: number;
  totalCount: number;
}

export function ArcadeHeader({
  diagnosedCount,
  totalCount,
}: ArcadeHeaderProps) {
  return (
    <header className="flex flex-col gap-3 border-y-2 border-zinc-800 bg-zinc-900/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-400">
          Centro de diagnóstico
        </p>
        <p className="mt-1 text-xs font-bold text-zinc-300">
          Usa [←] [→] para moverte • [ENTER] para diagnosticar
        </p>
      </div>
      <div className="flex items-center gap-3 self-start sm:self-auto">
        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
          Progreso
        </span>
        <span className="border border-red-500/60 bg-red-950/50 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-red-300">
          {diagnosedCount} / {totalCount} diagnosticados
        </span>
      </div>
    </header>
  );
}