"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ExCharacter } from "@/types/ex";

const CANVAS_WIDTH = 720;
const CANVAS_HEIGHT = 420;
const WIN_SCORE = 12;

type GameStatus = "ready" | "playing" | "won" | "lost";

interface Virus {
  x: number;
  y: number;
  radius: number;
  speed: number;
  wobble: number;
}

interface Spray {
  x: number;
  y: number;
}

interface GameState {
  playerX: number;
  viruses: Virus[];
  sprays: Spray[];
  spawnTimer: number;
  shotTimer: number;
  score: number;
  lives: number;
}

interface VirusDefenseGameProps {
  character: ExCharacter;
}

function createGameState(): GameState {
  return {
    playerX: CANVAS_WIDTH / 2,
    viruses: [],
    sprays: [],
    spawnTimer: 0.5,
    shotTimer: 0,
    score: 0,
    lives: 3,
  };
}

export function VirusDefenseGame({ character }: VirusDefenseGameProps) {
  const [status, setStatus] = useState<GameStatus>("ready");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameError, setGameError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<GameState>(createGameState());
  const keysRef = useRef<Set<string>>(new Set());
  const shootRef = useRef(false);

  useEffect(() => {
    if (status !== "playing") {
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      setGameError("No se pudo iniciar el juego 2D en este navegador.");
      return;
    }

    const game = gameRef.current;
    let lastFrameTime = performance.now();
    let animationFrame = 0;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "ArrowLeft" || event.code === "ArrowRight") {
        event.preventDefault();
        keysRef.current.add(event.code);
      } else if (event.code === "Space") {
        event.preventDefault();
        keysRef.current.add(event.code);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      keysRef.current.delete(event.code);
    };

    const drawVirus = (virus: Virus) => {
      const points = 12;
      context.save();
      context.translate(virus.x + Math.sin(virus.wobble) * 5, virus.y);
      context.fillStyle = "#fb7185";
      context.strokeStyle = "#fecdd3";
      context.lineWidth = 2;
      context.beginPath();

      for (let point = 0; point < points * 2; point += 1) {
        const angle = (point * Math.PI) / points;
        const radius = point % 2 === 0 ? virus.radius + 5 : virus.radius - 1;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (point === 0) {
          context.moveTo(x, y);
        } else {
          context.lineTo(x, y);
        }
      }

      context.closePath();
      context.fill();
      context.stroke();
      context.fillStyle = "#7f1d1d";
      context.beginPath();
      context.arc(-5, -2, 2, 0, Math.PI * 2);
      context.arc(5, -2, 2, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawPlayer = () => {
      const playerY = CANVAS_HEIGHT - 32;
      context.fillStyle = "#34d399";
      context.fillRect(game.playerX - 20, playerY - 12, 40, 20);
      context.fillRect(game.playerX - 10, playerY - 22, 20, 10);
      context.fillStyle = "#a7f3d0";
      context.fillRect(game.playerX - 4, playerY - 32, 8, 12);
      context.fillStyle = "#064e3b";
      context.fillRect(game.playerX - 12, playerY - 5, 6, 5);
      context.fillRect(game.playerX + 6, playerY - 5, 6, 5);
    };

    const drawScene = () => {
      const gradient = context.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
      gradient.addColorStop(0, "#18181b");
      gradient.addColorStop(1, "#09090b");
      context.fillStyle = gradient;
      context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      context.strokeStyle = "rgba(161, 161, 170, 0.12)";
      context.lineWidth = 1;
      for (let y = 30; y < CANVAS_HEIGHT; y += 42) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(CANVAS_WIDTH, y);
        context.stroke();
      }

      context.fillStyle = "rgba(16, 185, 129, 0.12)";
      context.fillRect(0, CANVAS_HEIGHT - 58, CANVAS_WIDTH, 2);

      for (const virus of game.viruses) {
        drawVirus(virus);
      }

      context.strokeStyle = "#a7f3d0";
      context.lineWidth = 4;
      context.lineCap = "round";
      for (const spray of game.sprays) {
        context.beginPath();
        context.moveTo(spray.x, spray.y + 13);
        context.lineTo(spray.x, spray.y - 7);
        context.stroke();
      }

      drawPlayer();
    };

    const updateGame = (time: number) => {
      const delta = Math.min((time - lastFrameTime) / 1000, 0.05);
      lastFrameTime = time;

      if (keysRef.current.has("ArrowLeft")) {
        game.playerX -= 260 * delta;
      }
      if (keysRef.current.has("ArrowRight")) {
        game.playerX += 260 * delta;
      }
      game.playerX = Math.max(24, Math.min(CANVAS_WIDTH - 24, game.playerX));

      game.shotTimer = Math.max(0, game.shotTimer - delta);
      if (
        (shootRef.current || keysRef.current.has("Space")) &&
        game.shotTimer === 0
      ) {
        game.sprays.push({ x: game.playerX, y: CANVAS_HEIGHT - 70 });
        game.shotTimer = 0.2;
      }
      shootRef.current = false;

      game.spawnTimer -= delta;
      if (game.spawnTimer <= 0) {
        game.viruses.push({
          x: 28 + Math.random() * (CANVAS_WIDTH - 56),
          y: -20,
          radius: 11 + Math.random() * 7,
          speed: 58 + Math.random() * 48,
          wobble: Math.random() * Math.PI * 2,
        });
        game.spawnTimer = Math.max(0.38, 0.95 - game.score * 0.025);
      }

      let scoredHits = 0;
      let lostLives = 0;
      game.sprays = game.sprays.filter((spray) => {
        spray.y -= 420 * delta;
        return spray.y > 0;
      });

      game.viruses = game.viruses.filter((virus) => {
        virus.y += virus.speed * delta;
        virus.wobble += delta * 4;

        const hitIndex = game.sprays.findIndex(
          (spray) =>
            Math.hypot(spray.x - virus.x, spray.y - virus.y) <
            virus.radius + 9
        );
        if (hitIndex !== -1) {
          game.sprays.splice(hitIndex, 1);
          scoredHits += 1;
          return false;
        }

        if (virus.y > CANVAS_HEIGHT - 56) {
          lostLives += 1;
          return false;
        }

        return true;
      });

      if (scoredHits > 0) {
        game.score += scoredHits;
        setScore(game.score);
      }
      if (lostLives > 0) {
        game.lives = Math.max(0, game.lives - lostLives);
        setLives(game.lives);
      }

      drawScene();

      if (game.score >= WIN_SCORE) {
        setStatus("won");
        return;
      }
      if (game.lives <= 0) {
        setStatus("lost");
        return;
      }

      animationFrame = requestAnimationFrame(updateGame);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    animationFrame = requestAnimationFrame(updateGame);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      keysRef.current.clear();
    };
  }, [status]);

  const startGame = () => {
    gameRef.current = createGameState();
    keysRef.current.clear();
    shootRef.current = false;
    setScore(0);
    setLives(3);
    setGameError(null);
    setStatus("playing");
  };

  const nudgePlayer = (direction: -1 | 1) => {
    gameRef.current.playerX = Math.max(
      24,
      Math.min(
        CANVAS_WIDTH - 24,
        gameRef.current.playerX + direction * 45
      )
    );
  };

  const gameOver = status === "won" || status === "lost";

  return (
    <main className="scanlines min-h-screen bg-zinc-950 px-4 py-6 font-mono text-zinc-100 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-zinc-800 pb-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-emerald-300">
              Nivel 02 • Defensa arcade
            </p>
            <h1 className="mt-1 text-2xl font-black uppercase tracking-wider text-white sm:text-3xl">
              Protege la enfermería
            </h1>
          </div>
          <Link
            href="/jugar"
            className="border-2 border-zinc-700 px-4 py-2 text-xs font-black uppercase tracking-wider text-zinc-300 transition hover:border-amber-300 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            ← Cambiar paciente
          </Link>
        </header>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-zinc-700 bg-zinc-900 px-4 py-3">
              <span className="text-xs font-black uppercase tracking-widest text-zinc-300">
                Desinfectante: {score} / {WIN_SCORE}
              </span>
              <span
                aria-label={`${lives} vidas restantes`}
                className="text-sm font-black tracking-widest text-emerald-300"
              >
                {"♥ ".repeat(lives)}
              </span>
            </div>

            <div className="relative overflow-hidden border-4 border-emerald-500 bg-zinc-950">
              <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                aria-label="Juego 2D: mueve el desinfectador y elimina los virus antes de que lleguen al personal médico."
                className="block h-auto w-full touch-none"
                onPointerDown={() => {
                  if (status === "playing") {
                    shootRef.current = true;
                  }
                }}
              />

              {status !== "playing" && (
                <div
                  aria-live="polite"
                  className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/90 p-5 text-center"
                >
                  {status === "ready" && (
                    <>
                      <p className="text-2xl font-black uppercase tracking-widest text-emerald-300">
                        ¡Defiende el hospital!
                      </p>
                      <p className="mt-3 max-w-md text-xs leading-relaxed text-zinc-300">
                        Desinfecta los virus antes de que lleguen al personal
                        médico. La enfermera es tu aliada.
                      </p>
                      <button
                        type="button"
                        onClick={startGame}
                        className="mt-5 border-2 border-emerald-300 bg-emerald-400 px-5 py-3 text-xs font-black uppercase tracking-widest text-zinc-950 transition hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        Iniciar defensa
                      </button>
                    </>
                  )}
                  {gameOver && (
                    <>
                      <p
                        className={`text-2xl font-black uppercase tracking-widest ${
                          status === "won"
                            ? "text-emerald-300"
                            : "text-amber-300"
                        }`}
                      >
                        {status === "won"
                          ? "¡Zona protegida!"
                          : "¡Fin de la partida!"}
                      </p>
                      <p className="mt-3 text-sm text-zinc-200">
                        {score} virus desinfectados • {lives} vidas restantes
                      </p>
                      <button
                        type="button"
                        onClick={startGame}
                        className="mt-5 border-2 border-amber-300 bg-amber-300 px-5 py-3 text-xs font-black uppercase tracking-widest text-zinc-950 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        Jugar otra vez
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {gameError && (
              <p role="alert" className="border border-red-500 bg-red-950 p-3 text-xs text-red-200">
                {gameError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 border-2 border-zinc-800 bg-zinc-900 p-3">
              <button
                type="button"
                aria-label="Mover a la izquierda"
                onClick={() => nudgePlayer(-1)}
                disabled={status !== "playing"}
                className="min-h-12 min-w-14 border-2 border-zinc-600 bg-zinc-800 text-lg font-black text-white enabled:hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ←
              </button>
              <span className="px-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                ← → mover • espacio / disparar para desinfectar
              </span>
              <button
                type="button"
                onClick={() => {
                  if (status === "playing") {
                    shootRef.current = true;
                  }
                }}
                disabled={status !== "playing"}
                className="min-h-12 border-2 border-emerald-300 bg-emerald-400 px-4 text-xs font-black uppercase tracking-widest text-zinc-950 enabled:hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Desinfectar
              </button>
              <button
                type="button"
                aria-label="Mover a la derecha"
                onClick={() => nudgePlayer(1)}
                disabled={status !== "playing"}
                className="min-h-12 min-w-14 border-2 border-zinc-600 bg-zinc-800 text-lg font-black text-white enabled:hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                →
              </button>
            </div>
          </div>

          <aside
            className="flex gap-4 border-2 bg-zinc-900 p-4 lg:flex-col"
            style={{ borderColor: character.accentColor }}
          >
            <div className="relative h-28 w-24 shrink-0 overflow-hidden border-2 bg-zinc-800 lg:h-52 lg:w-full">
              <Image
                src={character.image}
                alt={character.name}
                fill
                sizes="(max-width: 1024px) 96px, 260px"
                className="object-cover"
              />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                Paciente seleccionado
              </p>
              <h2
                className="text-lg font-black uppercase"
                style={{ color: character.accentColor }}
              >
                {character.name}
              </h2>
              <p className="text-xs leading-relaxed text-zinc-300">
                Tu paciente necesita que detengas la infección. Desinfecta{" "}
                {WIN_SCORE} virus para proteger a todo el equipo.
              </p>
            </div>
          </aside>
        </section>

        <footer className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">
          Machupeek Arcade • Los virus son el objetivo; el personal médico es tu aliado
        </footer>
      </div>
    </main>
  );
}
