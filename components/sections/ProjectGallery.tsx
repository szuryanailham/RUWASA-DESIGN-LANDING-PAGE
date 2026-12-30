"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  { src: "/documentasi/IMG_0767.webp", alt: "Gambar rancangan fasad rumah" },
  { src: "/documentasi/IMG_5848.webp", alt: "Peninjauan dokumen proyek" },
  { src: "/documentasi/IMG_7171.webp", alt: "Pertemuan tim bersama klien" },
  { src: "/documentasi/IMG_7174.webp", alt: "Jabat tangan usai kesepakatan proyek" },
  { src: "/documentasi/IMG_7206.JPEG", alt: "Kunjungan ke lokasi pembangunan" },
  { src: "/documentasi/IMG_8630.webp", alt: "Tim proyek di area konstruksi" },
  { src: "/documentasi/IMG_7392.webp", alt: "Pemasangan dinding dan tulangan kolom" },
  { src: "/documentasi/IMG_9567.webp", alt: "Pengerjaan fasad rumah saat senja" },
  { src: "/documentasi/IMG_9732.webp", alt: "Tangga interior dengan pagar kaca" },
  { src: "/documentasi/IMG_9878.webp", alt: "Pencahayaan fasad rumah pada malam hari" },
];

export default function ProjectGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  function move(step: number) {
    setIndex((current) =>
      current === null ? null : (current + step + photos.length) % photos.length,
    );
  }

  return (
    <section id="gallery" className="border-b border-ink/15 py-16 lg:py-24">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
        Project Gallery
      </p>
      <h2 className="mb-8 text-4xl font-medium tracking-tight lg:text-5xl">
        Dokumentasi Proyek
      </h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-5">
        {photos.map(({ src, alt }, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Perbesar foto ${alt}`}
            className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-[7px] shadow-sm transition-shadow hover:shadow-lg"
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 1120px) 189px, (min-width: 768px) 20vw, 50vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-black/55 text-xl text-white">
              +
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Dokumentasi proyek"
        className="fixed inset-0 m-auto w-[92vw] max-w-6xl bg-transparent text-white backdrop:bg-black/90"
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <button
          type="button"
          aria-label="Tutup foto"
          className="ml-auto block size-11 cursor-pointer text-3xl"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        {index !== null && (
          <figure>
            <div className="relative h-[70dvh]">
              <Image
                key={photos[index].src}
                src={photos[index].src}
                alt={photos[index].alt}
                fill
                sizes="(min-width: 1252px) 1152px, 92vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3 text-center text-sm">
              <button type="button" aria-label="Foto sebelumnya" className="size-11 shrink-0 cursor-pointer text-2xl" onClick={() => move(-1)}>←</button>
              <span aria-live="polite">
                {index + 1} / {photos.length} · {photos[index].alt}
              </span>
              <button type="button" aria-label="Foto berikutnya" className="size-11 shrink-0 cursor-pointer text-2xl" onClick={() => move(1)}>→</button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
