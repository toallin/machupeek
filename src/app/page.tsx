import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="scanlines min-h-screen bg-zinc-950 px-4 py-6 font-mono text-zinc-100 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl space-y-5">
        <section
          aria-labelledby="hero-title"
          className="relative isolate flex min-h-[calc(100svh-3rem)] overflow-hidden border-4 border-amber-300 bg-zinc-900 shadow-[0_0_32px_rgba(251,191,36,0.18)] sm:min-h-[min(760px,calc(100svh-5rem))]"
        >
          <Image
            src="/imagenes/machupeek-banner.png"
            alt="Arte de Machupeek"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1280px"
            className="hero-art object-cover object-center opacity-70"
          />
          <div className="hero-shade absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/75 to-zinc-950/15" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
            <span className="arcade-pixel absolute left-[12%] top-[24%] h-2 w-2 bg-amber-300 text-amber-300" />
            <span className="arcade-pixel arcade-pixel-delay absolute left-[43%] top-[19%] h-1.5 w-1.5 bg-emerald-300 text-emerald-300" />
            <span className="arcade-pixel arcade-pixel-slow absolute left-[79%] top-[33%] h-2 w-2 bg-red-400 text-red-400" />
            <span className="arcade-pixel arcade-pixel-delay absolute left-[70%] top-[74%] h-1.5 w-1.5 bg-amber-200 text-amber-200" />
          </div>
          <div aria-hidden="true" className="hero-scan pointer-events-none absolute inset-x-0 top-0 z-[2] h-12" />
          <div className="relative z-10 flex min-h-[calc(100svh-3rem)] w-full flex-col justify-between p-5 sm:min-h-[min(760px,calc(100svh-5rem))] sm:p-9">
            <div className="flex items-center justify-between gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-amber-200 sm:text-xs">
              <span className="flex items-center gap-2 border border-amber-300/60 bg-black/60 px-3 py-2">
                <span className="arcade-led h-2 w-2 bg-red-500" />
                MACHUPEEK ARCADE
              </span>
              <span className="arcade-blink text-right">
                ● INSERTA UNA MONEDA
              </span>
            </div>

            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-emerald-300 sm:text-sm">
                Una aventura de 8 bits
              </p>
              <h1
                id="hero-title"
                className="arcade-title text-5xl font-black uppercase leading-[0.9] tracking-tight text-white drop-shadow-[0_4px_0_#991b1b] sm:text-7xl lg:text-8xl"
              >
                MACHU
                <span className="block text-red-500">PEEK</span>
              </h1>
              <p className="max-w-lg text-sm font-bold leading-relaxed text-zinc-200 sm:text-base">
                Una aventura arcade te espera. Elige a tu paciente y defiende
                la enfermería de una invasión de virus.
              </p>
              <Link
                href="/jugar"
                className="arcade-start inline-flex min-h-14 items-center justify-center gap-3 border-2 border-amber-200 bg-amber-300 px-6 py-3 text-sm font-black uppercase tracking-widest text-zinc-950 shadow-[4px_4px_0_#713f12] transition hover:-translate-y-1 hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Iniciar partida <span className="animate-pulse text-xl">▶</span>
              </Link>
            </div>

            <div className="grid gap-2 border-t border-white/20 pt-4 text-[10px] font-bold uppercase tracking-widest text-zinc-300 sm:grid-cols-3 sm:text-xs">
              <span className="border border-white/10 bg-black/30 px-3 py-2">
                <span className="mr-2 text-amber-300">01 /</span> Elige tu paciente
              </span>
              <span className="border border-white/10 bg-black/30 px-3 py-2">
                <span className="mr-2 text-amber-300">02 /</span> Desinfecta los virus
              </span>
              <span className="border border-white/10 bg-black/30 px-3 py-2">
                <span className="mr-2 text-amber-300">03 /</span> Protege al equipo
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
