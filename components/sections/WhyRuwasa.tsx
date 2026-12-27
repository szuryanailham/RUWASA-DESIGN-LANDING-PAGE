import Image from "next/image";
import panels from "@/public/image/why-ruwasa.png";

const values = [
  {
    name: "Ruang",
    title: "Memahami Kebutuhan Anda",
    description: "Kami percaya bahwa rumah yang baik bukan hanya tentang keindahan desain, tetapi juga tentang bagaimana setiap ruang mencerminkan karakter, kebutuhan, dan kehidupan keluarga Anda.",
    alt: "Ayah dan dua anak membaca bersama di ruang keluarga yang menyatu dengan dapur.",
    position: "object-left",
  },
  {
    name: "Waktu",
    title: "Menghargai Setiap Proses",
    description: "Kami memahami bahwa membangun rumah membutuhkan waktu, tenaga, dan biaya yang tidak sedikit. Oleh karena itu, kami mengutamakan perencanaan dan koordinasi sejak awal agar setiap tahapan pembangunan lebih terarah.",
    alt: "Arsitek meninjau gambar rancangan di meja dengan sampel material.",
    position: "object-center",
  },
  {
    name: "Asa",
    title: "Mewujudkan Harapan Anda",
    description: "Kami membantu menerjemahkan harapan Anda melalui rancangan arsitektur, visualisasi 3D, pemilihan material, hingga proses pembangunan yang disesuaikan dengan kebutuhan dan anggaran Anda.",
    alt: "Rumah tropis dua lantai dengan fasad kayu, taman, dan kolam renang.",
    position: "object-right",
  },
];

export default function WhyRuwasa() {
  return (
    <section id="why-ruwasa" className="border-b border-ink/15 py-16 lg:py-24">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
        Why Ruwasa
      </p>
      <h2 className="max-w-4xl text-4xl font-medium tracking-tight text-balance lg:text-5xl">
        Lebih dari Sekadar Membangun Rumah, Kami Mendampingi Perjalanan Anda.
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-[#645f58]">
        Bagi kami, setiap rumah memiliki cerita, setiap proses memiliki makna,
        dan setiap keluarga memiliki harapan yang ingin diwujudkan. Melalui
        filosofi Ruang, Waktu, dan Asa, Ruwasa hadir sebagai teman perjalanan
        Anda dalam merancang dan membangun rumah impian.
      </p>
      <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-7">
        {values.map(({ name, title, description, alt, position }, index) => (
          <article key={name} className="grid gap-6 sm:grid-cols-2 sm:items-center lg:block">
            <div className="relative aspect-square overflow-hidden rounded-[7px]">
              <Image
                src={panels}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 972px, (min-width: 640px) 135vw, 300vw"
                className={`object-cover ${position}`}
              />
            </div>
            <div className="lg:mt-6">
              <h3 className="font-medium tracking-tight">
                <span className="mr-3 text-lg text-[#85661b]">0{index + 1}.</span>
                <span className="text-3xl">{name}</span>
                <span className="mt-2 block text-lg">{title}</span>
              </h3>
              <p className="mt-3 leading-relaxed text-pretty text-[#645f58]">{description}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-3xl text-center font-serif text-2xl leading-snug text-balance italic before:mx-auto before:mb-6 before:block before:h-px before:w-12 before:bg-[#b18d32] lg:text-3xl">
        Ruang yang bermakna, proses yang terencana, dan harapan yang diwujudkan bersama.
      </p>
    </section>
  );
}
