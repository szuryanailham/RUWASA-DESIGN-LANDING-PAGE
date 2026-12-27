"use client";

import Image from "next/image";
import preview from "@/public/image/tasikmadu.png";
import { useEffect, useRef, useState } from "react";
import type { createViewer } from "./tourViewer";

const views = ["Fasad", "Ruang tamu", "Kamar tidur", "Dapur"];

export default function RoomTour() {
  const panel = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [walking, setWalking] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<Awaited<ReturnType<typeof createViewer>> | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [active, setActive] = useState(0);

  const [moving, setMoving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function start() {
      try {
        const { createViewer } = await import("./tourViewer");
        if (cancelled || !canvas.current) return;
        const element = canvas.current;
        const tour = await createViewer(element, () => setPlaying(false), (percent) => {
          if (!cancelled) element.dataset.progress = String(percent);
        });
        if (cancelled) return tour.dispose();
        viewer.current = tour;
        setState("ready");
      } catch {
        if (!cancelled) setState("error");
      }
    }
    void start();
    return () => {
      cancelled = true;
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, [attempt]);

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === panel.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  async function toggleFullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (fullscreen) setFullscreen(false);
    else {
      try {
        await panel.current?.requestFullscreen();
      } catch {
        setFullscreen(true);
      }
    }
  }

  useEffect(() => {
    if (!walking || moving) return;
    const timer = window.setTimeout(() => visit(active + 1, true), 4200);
    return () => window.clearTimeout(timer);
  });

  async function visit(index: number, automatic = false) {
    const element = canvas.current;
    const tour = viewer.current;
    if (!element || !tour || moving) return;
    tour.stop();
    setWalking(automatic && index < views.length - 1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tour.show(index);
      setActive(index);
      return;
    }

    setMoving(true);
    // Fade at the closed gate so the camera never shows the inside of a wall.
    const entering = active === 0 && index === 1;
    const from = { transform: "scale(1)", opacity: 1 };
    const threshold = { transform: entering ? "scale(1.65)" : "scale(1.08)", opacity: 0 };
    const exit = element.animate([from, threshold], {
      duration: entering ? 850 : 250,
      easing: "ease-in",
      fill: "forwards",
    });
    await exit.finished;
    if (!element.isConnected) return;
    tour.show(index);
    setActive(index);
    exit.cancel();
    await element.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 450,
      easing: "ease-out",
    }).finished;
    setMoving(false);
  }

  return (
    <section id="room-tour" className="border-b border-ink/15 py-16 lg:py-24">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
        Interactive 3D Room Tour
      </p>
      <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
        Jelajahi Desain Rumah Kami
      </h2>
      <div className="mt-8 grid items-center gap-7 lg:grid-cols-[2.4fr_1fr]">
        <div ref={panel} className={fullscreen ? "fixed inset-0 z-[100] size-full bg-ink" : "relative h-[360px] overflow-hidden rounded-[7px] bg-ink sm:h-[460px]"}>
          {state !== "ready" && (
            <Image src={preview} alt="Fasad Rumah Pak Benny di Tasikmadu" loading="eager" placeholder="blur" fill sizes="(min-width: 1120px) 1024px, 100vw" className="object-cover" />
          )}
          <canvas data-tour-state={state} ref={canvas} onPointerDown={() => setWalking(false)}
            className="size-full cursor-grab active:cursor-grabbing" aria-label="Model 3D Rumah Pak Benny" />
          {state === "ready" && (
            <>
              <span aria-live="polite" className="absolute top-3 left-3 rounded-[7px] bg-ink/80 px-4 py-1.5 font-semibold text-white">
                {views[active]}
              </span>
              <fieldset disabled={moving} className="absolute inset-x-3 bottom-3 flex min-w-0 flex-wrap gap-2 text-sm font-medium [&_button]:cursor-pointer [&_button]:rounded-[7px] [&_button]:bg-white [&_button]:px-3 [&_button]:py-2 [&_button]:text-ink [&_button]:shadow-md [&_button:hover]:bg-background">
                {active === 0 ? (
                  <>
                    <button onClick={() => visit(1, !window.matchMedia("(prefers-reduced-motion: reduce)").matches)}>Tur Interior</button>
                    <button onClick={() => {
                      if (playing) viewer.current?.stop();
                      else {
                        viewer.current?.play();
                        setPlaying(true);
                      }
                    }}>{playing ? "■ Berhenti" : "▶ Room Tour"}</button>
                    <button aria-label="Perbesar" onClick={() => viewer.current?.zoom(0.8)}>＋</button>
                    <button aria-label="Perkecil" onClick={() => viewer.current?.zoom(1.25)}>−</button>
                  </>
                ) : (
                  <>
                    <button aria-label="Ruang sebelumnya" onClick={() => visit(active === 1 ? views.length - 1 : active - 1)}>‹ Ruang</button>
                    <button aria-label="Ruang berikutnya" onClick={() => visit(active === views.length - 1 ? 1 : active + 1)}>Ruang ›</button>
                    {walking && <button onClick={() => setWalking(false)}>Jeda</button>}
                    <button onClick={() => visit(0)}>Keluar tur</button>
                  </>
                )}
                <button onClick={toggleFullscreen}>{fullscreen ? "Tutup layar penuh" : "⛶ Layar penuh"}</button>
              </fieldset>
            </>
          )}
          {state === "error" && (
            <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-ink/80 p-3 text-white">
              <p role="alert">Tur 3D gagal dimuat. Periksa koneksi dan dukungan WebGL.</p>
              <button onClick={() => {
                setState("loading");
                setAttempt((value) => value + 1);
              }} className="cursor-pointer rounded-lg bg-white px-4 py-2 text-ink">
                Coba lagi
              </button>
            </div>
          )}
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Rumah Pak Benny</h3>
          <p className="mt-2 font-medium">Tasikmadu</p>
          <p className="mt-4 text-[#645f58]">
            {active ? "Geser untuk melihat sekeliling dan menghentikan perpindahan otomatis. Gunakan panah untuk berpindah ruang."
              : "Geser untuk memutar rumah atau cubit untuk mengatur zoom. Pilih Room Tour untuk melihat eksterior dari berbagai sisi, atau Tur Interior untuk menjelajahi ruangan."}
          </p>
        </div>
      </div>
      {state === "ready" && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {views.map((name, index) => (
              <button key={name} aria-pressed={active === index}
                disabled={moving}
                onClick={() => visit(index)}
                className="cursor-pointer rounded-[7px] border border-ink/20 px-4 py-2 text-sm hover:border-ink aria-pressed:bg-ink aria-pressed:text-white">
                {name}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
