"use client";

import { useEffect, useState } from "react";
import logo from "@/public/assets/CTA RUWASA LOGO.png";

export default function InitialLoader() {
  const [percent, setPercent] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const tour = document.querySelector<HTMLCanvasElement>("[data-tour-state]");
    const video = document.querySelector("header video");
    const assets: Promise<unknown>[] = [document.fonts.ready];
    const mark = new Image();
    mark.src = logo.src;
    assets.push(mark.decode());
    for (const image of document.images) {
      if (image.loading === "lazy" && !image.complete) continue;
      assets.push(image.decode());
    }
    // The poster also covers reduced motion and blocked video autoplay.
    if (video instanceof HTMLVideoElement && video.poster) {
      const poster = new Image();
      poster.src = video.poster;
      assets.push(poster.decode());
    }

    const events = new AbortController();
    if (video instanceof HTMLVideoElement && video.readyState < 2 && !video.error &&
        video.networkState !== video.NETWORK_NO_SOURCE &&
        window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      assets.push(new Promise<void>((resolve) => {
        const fallback = window.setTimeout(resolve, 4000);
        const settle = () => {
          window.clearTimeout(fallback);
          resolve();
        };
        video.addEventListener("loadeddata", settle, { signal: events.signal });
        video.addEventListener("error", settle, { signal: events.signal });
        events.signal.addEventListener("abort", settle, { once: true });
      }));
    }

    let completed = 0;
    let closed = false;
    const observer = new MutationObserver(update);
    function finish() {
      closed = true;
      events.abort();
      observer.disconnect();
      window.clearTimeout(timeout);
      setReady(true);
    }

    function update() {
      if (closed) return;
      const waiting = tour?.dataset.tourState === "loading";
      const model = waiting ? Number(tour.dataset.progress ?? 0) : 100;
      // Weight the large GLB separately from the page's smaller assets.
      const weight = tour ? 0.65 : 0;
      const done = !waiting && completed === assets.length;
      const progress = model * weight + (completed / assets.length) * 100 * (1 - weight);
      setPercent(done ? 100 : Math.min(99, Math.floor(progress)));
      if (done) finish();
    }

    const timeout = window.setTimeout(finish, 15000);
    if (tour) observer.observe(tour, { attributes: true, attributeFilter: ["data-progress", "data-tour-state"] });
    function settled() {
      completed++;
      update();
    }
    for (const asset of assets) asset.then(settled, settled);
    return () => {
      closed = true;
      events.abort();
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      className="initial-loader pointer-events-none fixed right-4 bottom-4 z-10 rounded-xl bg-background px-4 py-2 shadow-md"
      data-ready={ready}
    >
      <div className="flex items-center gap-2">
        <span className="initial-logo" style={{ backgroundImage: `url("${logo.src}")` }} />
        <div role="progressbar" aria-label="Memuat Ruwasa Studio" aria-valuenow={percent}
          className="h-0.5 w-20 overflow-hidden rounded-full bg-ink/10">
          <div className="h-full origin-left bg-[#b18d32] motion-safe:transition-transform"
            style={{ transform: `scaleX(${percent / 100})` }} />
        </div>
        <span className="text-sm font-medium tracking-widest tabular-nums">{percent}%</span>
      </div>
    </div>
  );
}
