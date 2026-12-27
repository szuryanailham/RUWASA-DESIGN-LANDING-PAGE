import Image from "next/image";
import arunika from "@/public/image/arunika.png";

const specifications = [
  ["Luas tanah", "240 m²"],
  ["Luas bangunan", "180 m²"],
  ["Kamar tidur", "4"],
  ["Kamar mandi", "3"],
];

export default function FeaturedProjects() {
  return (
    <section id="project-list" className="border-b border-ink/15 py-16 lg:py-24">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
        Featured Projects
      </p>
      <article>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
            The Arunika Residence
          </h2>
          <p className="text-[#645f58]">Solo, Jawa Tengah</p>
        </div>
        <figure>
          <Image
            src={arunika}
            alt="Fasad rumah dua lantai dengan kisi jati, jendela sudut, dan taman kamboja di samping carport"
            sizes="(min-width: 1120px) 1024px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 44px)"
            placeholder="blur"
            className="h-auto w-full rounded-[7px]"
          />
          <figcaption className="mt-3 text-sm text-[#645f58]">
            Visualisasi konsep · Rumah tropis modern dua lantai
          </figcaption>
        </figure>
        <dl className="my-8 grid grid-cols-2 gap-6 border-y border-ink/15 py-7 md:grid-cols-4">
          {specifications.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-[#645f58]">{label}</dt>
              <dd className="mt-1 text-2xl font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div id="case-study" className="grid scroll-mt-12 gap-5 md:grid-cols-5 md:gap-12">
          <div className="md:col-span-2">
            <p className="mb-3 text-xs font-semibold tracking-[0.15em] uppercase">
              Studi kasus
            </p>
            <h3 className="text-3xl font-medium tracking-tight text-balance">
              Cahaya alami tanpa mengorbankan privasi
            </h3>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[#645f58] md:col-span-3">
            <p>
              Jendela besar menghubungkan ruang keluarga dengan taman depan.
              Karena taman berbatasan langsung dengan jalan, kami menempatkan
              pohon kamboja dan tanaman berlapis di depan kaca untuk menyaring
              pandangan dari luar.
            </p>
            <p>
              Di lantai atas, kisi kayu jati membatasi pandangan dari jalan
              sementara sudut kaca tetap terbuka ke arah pepohonan. Teritisan
              lebar menaungi jendela dari terik matahari dan tampias hujan.
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
