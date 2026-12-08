"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ExSelectBoard } from "@/components/ExSelectBoard";
import { EX_CHARACTERS } from "@/data/exes";
import { useArcadeAudio } from "@/hooks/useArcadeAudio";

export default function GamePage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { playMove, playConfirm } = useArcadeAudio();
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        playMove();
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % EX_CHARACTERS.length
        );
      } else if (e.key === "ArrowLeft") {
        playMove();
        setActiveIndex((prev) =>
          prev === null
            ? EX_CHARACTERS.length - 1
            : (prev - 1 + EX_CHARACTERS.length) % EX_CHARACTERS.length
        );
      } else if (e.key === "Enter") {
        if (
          e.target instanceof HTMLElement &&
          e.target.closest("a, button, input, textarea, select")
        ) {
          return;
        }
        e.preventDefault();
        if (activeIndex === null) {
          setActiveIndex(0);
        } else {
          playConfirm();
          router.push(`/partida/${EX_CHARACTERS[activeIndex].id}`);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, playConfirm, playMove, router]);

  return (
    <main className="scanlines min-h-screen bg-zinc-950 px-4 py-6 font-mono text-zinc-100 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-zinc-800 pb-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-red-400">
              MACHUPEEK ARCADE
            </p>
            <h1 className="mt-1 text-2xl font-black uppercase tracking-wider text-white sm:text-3xl">
              Selecciona tu paciente
            </h1>
          </div>
          <Link
            href="/"
            className="border-2 border-zinc-700 px-4 py-2 text-xs font-black uppercase tracking-wider text-zinc-300 transition hover:border-amber-300 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            ← Volver a portada
          </Link>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3 border-y-2 border-zinc-800 bg-zinc-900/80 px-4 py-3">
          <p className="text-xs font-bold text-zinc-300">
            Usa [←] [→] para elegir • [ENTER] para entrar
          </p>
          <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
            Nivel 01 • Elige tu personaje
          </span>
        </div>

        <section aria-labelledby="selection-title" className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-emerald-300">
                Nivel 01 • Selección de personaje
              </p>
              <h2
                id="selection-title"
                className="mt-1 text-xl font-black uppercase tracking-wider text-white sm:text-2xl"
              >
                Elige a tu paciente
              </h2>
            </div>
            <span className="border border-zinc-700 bg-zinc-900 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              {EX_CHARACTERS.length} personajes disponibles
            </span>
          </div>

          <ExSelectBoard
            characters={EX_CHARACTERS}
            activeIndex={activeIndex}
            onFocusIndex={(idx) => {
              if (idx !== activeIndex) {
                playMove();
                setActiveIndex(idx);
              }
            }}
            onSelectIndex={(idx) => {
              setActiveIndex(idx);
              playConfirm();
              router.push(`/partida/${EX_CHARACTERS[idx].id}`);
            }}
          />
        </section>

        <p className="border-2 border-zinc-800 bg-zinc-900 p-4 text-center text-xs font-bold uppercase tracking-widest text-zinc-500">
          Selecciona un paciente para comenzar el reto
        </p>

        <footer className="pb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">
          Machupeek Arcade • Guarda tu partida y juega con cuidado
        </footer>
      </div>

    </main>
  );
}
