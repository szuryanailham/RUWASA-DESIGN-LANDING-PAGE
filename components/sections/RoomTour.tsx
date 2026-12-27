"use client";

import Image from "next/image";
import preview from "@/public/image/tasikmadu.png";
import { useEffect, useRef, useState } from "react";
import type { createViewer } from "./tourViewer";

const views = ["Fasad", "Ruang tamu", "Kamar tidur", "Dapur"];

export default function RoomTour() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<Awaited<ReturnType<typeof createViewer>> | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [percent, setPercent] = useState<number | null>(null);
  const [active, setActive] = useState(0);

  const [moving, setMoving] = useState(false);

  useEffect(() => () => viewer.current?.dispose(), []);

  async function visit(index: number) {
    const element = canvas.current;
    const tour = viewer.current;
    if (!element || !tour || moving) return;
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

  async function start() {
    setPercent(null);
    setState("loading");
    try {
      const { createViewer } = await import("./tourViewer");
      const element = canvas.current;
      if (!element) return;
      const tour = await createViewer(element, setPercent);
      if (!element.isConnected) return tour.dispose();
      viewer.current = tour;
      setState("ready");
    } catch {
      setState("error");
    }
  }

  return (
    <section id="room-tour" className="border-b border-ink/15 py-16 lg:py-24">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
        Interactive 3D Room Tour
      </p>
      <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
        Rumah Pak Benny, Tasikmadu
      </h2>
      <p className="mt-4 mb-8 max-w-xl text-base text-[#645f58]">
        Jelajahi rumah dari fasad hingga ruang belakang. Pilih sudut pandang
        untuk melihat tata letak, perabot, dan material dari dekat.
      </p>
      <div className="relative aspect-square overflow-hidden rounded-[7px] bg-ink md:aspect-video">
        {state !== "ready" && (
          <Image src={preview} alt="" fill sizes="(min-width: 1120px) 1024px, 100vw" className="object-cover" />
        )}
        <canvas ref={canvas} className="size-full cursor-grab active:cursor-grabbing" aria-label="Model 3D Rumah Pak Benny" />
        {state === "ready" && active === 0 && !moving && (
          <button
            onClick={() => visit(1)}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 cursor-pointer rounded-[7px] bg-white px-6 py-3 font-semibold whitespace-nowrap text-ink shadow-lg hover:bg-background"
          >
            Masuk rumah <span aria-hidden="true">→</span>
          </button>
        )}
        {state !== "ready" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/45 px-6 text-center text-white">
            {state === "loading" ? (
              <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-xl bg-black/65 p-5">
                <span aria-hidden="true" className="size-8 rounded-full border-2 border-white/30 border-t-[#e6c777] motion-safe:animate-spin" />
                <p role="status" className="font-semibold">
                  {percent === 100 ? "Menyiapkan tampilan 3D…" : "Memuat tur 3D…"}
                </p>
                {percent !== null && percent < 100 && (
                  <div className="flex w-full items-center gap-3">
                    <div role="progressbar" aria-label="Unduhan model 3D" aria-valuenow={percent}
                      className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
                      <div className="h-full rounded-full bg-[#e6c777] motion-safe:transition-[width]" style={{ width: percent + "%" }} />
                    </div>
                    <span className="text-sm tabular-nums">{percent}%</span>
                  </div>
                )}
                <p className="text-sm text-white/85">
                  {percent === 100 ? "Tur akan terbuka otomatis." : "Model 34 MB · Mohon tunggu sebentar."}
                </p>
              </div>
            ) : (
              <>
                <p role="status">
                  {state === "error" ? "Model gagal dimuat. Periksa koneksi dan dukungan WebGL di peramban Anda." : "Model 3D · 34 MB"}
                </p>
                <button onClick={start} className="cursor-pointer rounded-[7px] bg-white px-6 py-3 font-semibold text-ink hover:bg-background">
                  {state === "error" ? "Coba lagi" : "Mulai tur 3D"} →
                </button>
              </>
            )}
          </div>
        )}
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
          <p className="text-sm text-[#645f58]">
            {active ? "Geser untuk melihat sekeliling." : "Geser untuk memutar. Cubit atau gulir untuk zoom."}
          </p>
        </div>
      )}
    </section>
  );
}
