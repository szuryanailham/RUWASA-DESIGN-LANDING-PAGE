"use client";

import { useEffect, useId, useRef, useState } from "react";

const architectureMinimum = "Minimal jasa desain arsitektur Rp6.000.000/proyek.";
const interiorMinimum = "Minimal jasa desain interior Rp3.000.000/proyek.";

const categories = [
  {
    label: "Architecture Design",
    title: "Harga jasa arsitek Solo",
    description: "Untuk memperkirakan biaya desain rumah, kalikan tarif per m² dengan luas bangunan, lalu periksa biaya minimum proyek.",
    prices: [
      ["Denah & konsep 2D", "Rp40.000/m²"],
      ["3D eksterior", "Rp60.000/m²"],
      ["Desain arsitektur + 3D", "Rp85.000/m²"],
      ["Gambar kerja / DED", "Rp55.000/m²"],
      ["Paket lengkap arsitektur", "Rp140.000/m²"],
    ],
    minimum: architectureMinimum,
  },
  {
    label: "Interior Design",
    title: "Harga desain interior Solo",
    prices: [
      ["Layout & konsep interior", "Rp50.000/m²"],
      ["3D visualisasi interior", "Rp75.000/m²"],
      ["Gambar kerja interior", "Rp60.000/m²"],
      ["Paket lengkap interior", "Rp150.000/m²"],
    ],
    minimum: interiorMinimum,
  },
  {
    label: "RAB & Konsultasi",
    title: "Jasa penyusunan RAB rumah dan konsultasi",
    prices: [
      ["Penyusunan RAB", "Rp20.000/m²"],
      ["Konsultasi desain", "Rp200.000/sesi"],
      ["Survei lokasi", "Mulai Rp300.000"],
      ["Pengawasan lapangan", "Mulai Rp500.000/kunjungan"],
    ],
  },
  {
    label: "Design & Build",
    title: "Jasa konstruksi rumah Solo",
    description: "RAB menjadi acuan untuk menghitung biaya pembangunan rumah Anda.",
    services: [
      "Pembangunan rumah baru.",
      "Renovasi dan pengembangan bangunan.",
      "Pekerjaan interior dan custom furniture.",
      "Pelaksanaan konstruksi berdasarkan RAB dan spesifikasi material.",
    ],
  },
];

const message = `Halo Ruwasa Design, saya ingin berkonsultasi mengenai biaya layanan.

Jenis layanan:
Lokasi proyek:
Estimasi luas bangunan:
Estimasi anggaran:

Mohon informasi dan rekomendasinya. Terima kasih.`;

const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "620000000000";
const contact = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const button = "mt-6 inline-block w-full rounded-[7px] border border-[#D4AF37] bg-black px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:text-[#D4AF37] sm:w-auto";

export default function BudgetPricing() {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      if (motion.matches) setPaused(true);
    };
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (paused || hovered) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) slide(1);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, hovered]);

  function slide(direction: number) {
    const row = track.current;
    if (!row) return;
    const step = row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left;
    const end = row.scrollWidth - row.clientWidth;
    const next = (Math.round(row.scrollLeft / step) + direction) * step;
    row.scrollTo({ left: next < 0 ? end : next > end + 1 ? 0 : next });
  }

  return (
    <section aria-labelledby={id} className="-mx-0.5 max-w-[1280px] border-b border-ink/15 py-16 md:mx-auto lg:py-28">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
        Budget &amp; Pricing
      </p>
      <h2 id={id} className="max-w-3xl text-4xl font-medium tracking-tight text-balance lg:text-5xl">
        Anggaran Transparan, Bangun Rumah Lebih Tenang
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-[#645f58]">
        Setiap rumah impian memiliki kebutuhan dan anggaran yang berbeda.
        Ruwasa Design menghadirkan informasi biaya jasa desain arsitektur,
        interior, perencanaan RAB, hingga konstruksi rumah secara transparan,
        sehingga Anda dapat merencanakan rumah impian dengan lebih yakin sejak awal.
      </p>

      <div
        role="region"
        aria-roledescription="karusel"
        aria-label="Harga layanan"
        className="mt-9"
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onFocus={(event) => {
          if (event.target.matches(":focus-visible") && !event.target.closest("button")) setPaused(true);
        }}
      >
        <div className="mb-5 flex items-center gap-2 [&>button]:size-11 [&>button]:cursor-pointer [&>button]:rounded-full [&>button]:border [&>button]:border-ink/20 [&>button]:transition-colors [&>button:hover]:bg-ink [&>button:hover]:text-white">
          <button type="button" aria-label={paused ? "Putar otomatis" : "Jeda putaran otomatis"} onClick={() => setPaused(!paused)}>
            <svg aria-hidden="true" viewBox="0 0 16 16" className="mx-auto size-4 fill-current">
              <path d={paused ? "M4 2L14 8L4 14Z" : "M3 2H6V14H3Z M10 2H13V14H10Z"} />
            </svg>
          </button>
          <span className="mx-2 h-px flex-1 bg-ink/15" />
          <button type="button" aria-label="Layanan sebelumnya" className="text-xl" onClick={() => { setPaused(true); slide(-1); }}>←</button>
          <button type="button" aria-label="Layanan berikutnya" className="text-xl" onClick={() => { setPaused(true); slide(1); }}>→</button>
        </div>
        <div
          ref={track}
          tabIndex={0}
          role="group"
          aria-label="Daftar harga layanan"
          onPointerDown={() => setPaused(true)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            slide(event.key === "ArrowLeft" ? -1 : 1);
          }}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth [scrollbar-width:none]"
        >
          {categories.map(({ label, title, description, prices, services, minimum }, index) => (
            <article key={label} className="flex w-full shrink-0 snap-start flex-col rounded-[7px] border border-ink/15 bg-white px-4 py-6 sm:p-7 md:w-[calc(50%-10px)] lg:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-medium tracking-tight lg:text-3xl">{label}</h3>
                <span aria-hidden="true" className="font-serif text-2xl italic text-[#927022]">0{index + 1}</span>
              </div>
              <p className="mt-1 mb-6 text-sm text-[#645f58]">{title}</p>
              {prices && (
                <dl className="divide-y divide-ink/10 border-y border-ink/15 text-sm lg:text-base">
                  {prices.map(([service, price]) => (
                    <div key={service} className="flex items-baseline justify-between gap-3 py-3">
                      <dt>{service}</dt>
                      <dd className="max-w-[56%] shrink-0 text-right font-medium wrap-anywhere tabular-nums">{price}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {services && (
                <ul className="divide-y divide-ink/10 border-y border-ink/15 text-sm lg:text-base">
                  {services.map((service) => <li key={service} className="py-3">{service}</li>)}
                </ul>
              )}
              {description && <p className="mt-5 text-sm text-[#645f58]">{description}</p>}
              {services && (
                <p className="mt-2 text-sm text-[#645f58]">
                  Harga pembangunan menyesuaikan kebutuhan, luas bangunan, spesifikasi material, dan kondisi lokasi proyek.
                </p>
              )}
              <div className="mt-auto">
                {minimum && <p className="mt-6 border-l-2 border-[#b18d32] pl-3 text-sm font-medium">{minimum}</p>}
                <a href={contact} className={button}>
                  {services ? "Diskusikan Biaya Pembangunan" : "Konsultasikan Anggaran Anda"}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dl className="my-10 grid gap-6 md:grid-cols-2 md:gap-16">
        <div>
          <dt className="mb-2 text-lg font-medium">Solo Raya</dt>
          <dd className="text-[#645f58]">Harga dasar berlaku untuk proyek di wilayah Solo, Solo Baru, Karanganyar, Sukoharjo, Boyolali, Klaten, Sragen, dan Wonogiri.</dd>
        </div>
        <div>
          <dt className="mb-2 text-lg font-medium">Luar Solo Raya</dt>
          <dd className="text-[#645f58]">Harga desain dan biaya operasional menyesuaikan lokasi serta kebutuhan proyek.</dd>
        </div>
      </dl>

      <div className="border-y border-ink/15">
        <h3 className="py-5 text-base font-medium">Informasi dan Ketentuan Harga</h3>
        <ul className="list-disc space-y-2 pb-6 pl-5 text-[#645f58] marker:text-[#b18d32]">
          <li>{architectureMinimum}</li>
          <li>{interiorMinimum}</li>
          <li>Harga dapat menyesuaikan kompleksitas dan kebutuhan proyek.</li>
          <li>Biaya transportasi, akomodasi, cetak, dan perizinan belum termasuk.</li>
          <li>Ketentuan revisi dan pembayaran disepakati sebelum pekerjaan dimulai.</li>
        </ul>
      </div>

      <div className="mx-auto mt-14 max-w-xl text-center">
        <h3 className="text-3xl font-medium tracking-tight text-balance lg:text-4xl">
          Mari Rencanakan Rumah Impian Sesuai Anggaran Anda
        </h3>
        <p className="mt-4 text-base text-pretty text-[#645f58]">
          Tidak perlu menentukan semuanya sendiri. Diskusikan kebutuhan, luas bangunan, dan anggaran Anda bersama Ruwasa Design untuk mendapatkan perencanaan yang sesuai.
        </p>
        <a href={contact} className={button}>Konsultasikan Anggaran Anda <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
