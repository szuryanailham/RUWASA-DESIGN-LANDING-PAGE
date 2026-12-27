import Image from "next/image";
import panels from "@/public/image/why-ruwasa.png";

const values = [
  {
    name: "Ruang",
    title: "Merancang Rumah yang Memahami Anda",
    description: "Setiap keluarga memiliki karakter, kebutuhan, dan cara hidup yang berbeda. Melalui layanan desain arsitektur dan desain interior, kami membantu merancang setiap ruang agar tidak hanya indah secara visual, tetapi juga fungsional, nyaman, dan sesuai dengan kehidupan keluarga Anda.",
    alt: "Ayah dan dua anak membaca bersama di ruang keluarga yang menyatu dengan dapur.",
    position: "object-left",
  },
  {
    name: "Waktu",
    title: "Mendampingi Setiap Proses Pembangunan",
    description: "Kami memahami bahwa membangun rumah membutuhkan waktu, tenaga, dan biaya yang tidak sedikit. Melalui perencanaan pembangunan, Rencana Anggaran Biaya (RAB) yang transparan, serta pengawasan konstruksi yang terencana, kami mendampingi setiap tahapan agar Anda dapat menjalani proses pembangunan dengan lebih aman dan tenang.",
    alt: "Arsitek meninjau gambar rancangan di meja dengan sampel material.",
    position: "object-center",
  },
  {
    name: "Asa",
    title: "Mewujudkan Rumah Impian Anda",
    description: "Setiap rumah berawal dari sebuah harapan. Melalui perancangan arsitektur, visualisasi desain rumah 3D, pemilihan material, hingga pelaksanaan konstruksi rumah, kami membantu menerjemahkan harapan Anda menjadi hunian nyata yang sesuai dengan kebutuhan, keinginan, dan anggaran Anda.",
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
        Membangun Rumah Impian Seharusnya Menjadi Perjalanan yang Menenangkan
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-[#645f58]">
        Melalui filosofi Ruang, Waktu, dan Asa, Ruwasa Design hadir sebagai
        teman perjalanan Anda dalam mewujudkan rumah impian melalui layanan
        desain arsitektur dan konstruksi rumah di Solo dan sekitarnya.
        Didukung oleh perencanaan yang matang, anggaran yang transparan, serta
        pengawasan pembangunan yang terencana, kami berkomitmen memberikan
        rasa aman dan ketenangan di setiap langkah perjalanan Anda.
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
