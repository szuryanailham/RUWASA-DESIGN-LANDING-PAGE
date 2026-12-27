"use client";

import { useState } from "react";
import Image from "next/image";
import { navigation } from "@/content/site";

const steps = [
  {
    title: "Konsultasi & Memahami Kebutuhan",
    alt: "Arsitek berdiskusi dengan pasangan sambil meninjau denah dan maket rumah.",
    description:
      "Perjalanan dimulai dengan mendengarkan cerita, kebutuhan, preferensi desain, serta anggaran yang Anda persiapkan untuk membangun rumah impian.",
  },
  {
    title: "Survei & Perencanaan Awal",
    alt: "Petugas mencatat kondisi lahan di lokasi pembangunan.",
    description:
      "Kami mempelajari kondisi lokasi, karakteristik lahan, dan kebutuhan ruang sebagai dasar dalam merencanakan rumah yang sesuai dengan kebutuhan Anda.",
  },
  {
    title: "Perancangan & Visualisasi Desain",
    alt: "Perancang menjelaskan visualisasi 3D rumah di layar komputer.",
    description:
      "Kami menerjemahkan kebutuhan dan harapan Anda melalui denah, konsep arsitektur, serta visualisasi 3D agar Anda memiliki gambaran rumah impian sebelum dibangun.",
  },
  {
    title: "Perencanaan Anggaran & Persiapan Pembangunan",
    alt: "Denah rumah, sampel material, dan kalkulator untuk menghitung biaya pembangunan.",
    description:
      "Setelah rancangan disepakati, kami mempersiapkan gambar kerja, pemilihan material, dan Rencana Anggaran Biaya (RAB) agar proses pembangunan lebih terarah.",
  },
  {
    title: "Pelaksanaan & Pengawasan Pembangunan",
    alt: "Dua pengawas memeriksa gambar kerja di lokasi konstruksi.",
    description:
      "Proses pembangunan dilaksanakan berdasarkan gambar kerja, RAB, dan spesifikasi material yang telah disepakati, disertai pengawasan untuk membantu menjaga kesesuaian pekerjaan dengan perencanaan.",
  },
  {
    title: "Evaluasi & Serah Terima",
    alt: "Pemilik rumah meninjau dokumen serah terima di depan pintu rumah.",
    description:
      "Pada tahap akhir, kami melakukan pemeriksaan hasil pekerjaan sebelum rumah diserahterimakan kepada Anda.",
  },
];

export default function OurProcess() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="border-b border-ink/15 py-16 lg:py-24">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
        Our Process
      </p>
      <h2 className="max-w-3xl text-4xl font-medium tracking-tight text-balance lg:text-5xl">
        Setiap Rumah Impian Dimulai dari Sebuah Perjalanan
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-[#645f58]">
        Kami memahami bahwa membangun rumah merupakan keputusan besar dalam hidup
        Anda. Oleh karena itu, Ruwasa mendampingi setiap tahapan perjalanan Anda
        melalui proses perancangan dan pembangunan yang terencana, mulai dari
        memahami kebutuhan hingga mewujudkan rumah impian.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-8 lg:gap-12">
        <div className="self-start pb-3 md:pb-0">
          <div className="relative aspect-3/2 w-full max-h-[30svh] rounded-[7px] bg-ink/5 md:max-h-none">
            {steps.map(({ alt }, index) => (
              <Image
                key={alt}
                src={`/image/process/step-${index + 1}.webp`}
                alt={alt}
                aria-hidden={index !== active}
                fill
                sizes="(min-width: 1120px) 488px, (min-width: 768px) calc(50vw - 64px), calc(100vw - 44px)"
                className={`object-contain motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-in-out ${index === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <div aria-hidden="true" className="mt-3 flex gap-1.5">
            {steps.map(({ title }, index) => (
              <span
                key={title}
                className={`h-1 flex-1 rounded-full transition-colors ${index <= active ? "bg-[#b18d32]" : "bg-ink/15"}`}
              />
            ))}
          </div>
        </div>
        <ol className="divide-y divide-ink/15 border-y border-ink/15">
          {steps.map(({ title, description }, index) => {
            const selected = index === active;
            const panelId = `process-step-${index + 1}`;
            return (
              <li key={title}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={selected}
                    aria-disabled={selected}
                    aria-controls={panelId}
                    onClick={() => setActive(index)}
                    className="group flex w-full scroll-mt-8 cursor-pointer items-center gap-3 py-4 text-left text-base leading-snug font-medium hover:text-[#85661b] aria-expanded:text-[#85661b] lg:text-lg"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 text-sm tabular-nums group-aria-expanded:border-[#85661b] group-aria-expanded:bg-[#85661b] group-aria-expanded:text-white">
                      0{index + 1}
                    </span>
                    {title}
                    <span aria-hidden="true" className="ml-auto text-xl font-normal">
                      {selected ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <p id={panelId} hidden={!selected} className="pb-5 pl-12 leading-relaxed text-pretty text-[#645f58]">
                  {description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mx-auto mt-12 max-w-3xl text-center font-serif text-2xl leading-snug text-balance italic before:mx-auto before:mb-6 before:block before:h-px before:w-12 before:bg-[#b18d32] lg:text-3xl">
        Dari sebuah percakapan hingga menjadi tempat Anda pulang, Ruwasa hadir
        mendampingi perjalanan Anda.
      </p>
      <a
        href={navigation.consultation.href}
        className="mx-auto mt-8 block w-fit rounded-[7px] border border-[#D4AF37] bg-black px-5 py-3 text-center text-white hover:text-[#D4AF37]"
      >
        Mulai Perjalanan Anda <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
