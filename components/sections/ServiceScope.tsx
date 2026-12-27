import { navigation } from "@/content/site";

const services = [
  {
    title: "Architecture Design",
    description: "Merancang rumah yang mencerminkan karakter, kebutuhan, dan gaya hidup keluarga Anda.",
    items: [
      "Denah dan konsep desain 2D",
      "Visualisasi eksterior 3D",
      "Perancangan arsitektur",
      "Gambar kerja (DED)",
      "Paket lengkap desain arsitektur",
    ],
  },
  {
    title: "Interior Design",
    description: "Merancang ruang interior yang tidak hanya memiliki nilai estetika, tetapi juga memberikan kenyamanan dan mendukung aktivitas sehari-hari Anda.",
    items: [
      "Layout dan konsep interior",
      "Visualisasi interior 3D",
      "Gambar kerja interior",
      "Paket lengkap desain interior",
    ],
  },
  {
    title: "Planning & Consultation",
    description: "Membantu Anda mempersiapkan pembangunan melalui perencanaan biaya dan konsultasi yang sesuai dengan kebutuhan proyek.",
    items: [
      "Konsultasi desain",
      "Survei lokasi",
      "Penyusunan Rencana Anggaran Biaya (RAB)",
      "Pengawasan lapangan",
    ],
  },
  {
    title: "Design & Build",
    description: "Mengintegrasikan proses perancangan dan pembangunan untuk membantu Anda mewujudkan rumah impian melalui tahapan yang lebih terencana.",
    items: [
      "Pembangunan rumah baru",
      "Renovasi dan pengembangan bangunan",
      "Pekerjaan interior dan custom furniture",
      "Pelaksanaan konstruksi berdasarkan RAB dan spesifikasi material",
    ],
  },
];

export default function ServiceScope() {
  return (
    <section id="service-scope" className="border-b border-ink/15 py-16 lg:py-24">
      <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
        Our Services
      </p>
      <h2 className="max-w-3xl text-4xl font-medium tracking-tight text-balance lg:text-5xl">
        Dari Sebuah Rancangan hingga Ruang yang Bermakna
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-[#645f58]">
        Setiap perjalanan membangun rumah memiliki kebutuhan yang berbeda.
        Ruwasa Design menghadirkan layanan perancangan arsitektur, interior,
        perencanaan anggaran, hingga pembangunan yang dapat disesuaikan dengan
        kebutuhan Anda.
      </p>
      <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
        {services.map(({ title, description, items }, index) => (
          <article key={title} className="grid gap-5 py-8 md:grid-cols-2 md:gap-12 lg:py-10">
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-balance lg:text-3xl">
                <span className="mr-3 text-[#85661b]">0{index + 1}.</span>
                {title}
              </h3>
              <p className="mt-3 leading-relaxed text-pretty text-[#645f58]">{description}</p>
            </div>
            <ul className="list-disc space-y-2 pl-5 marker:text-[#b18d32]">
              {items.map((item) => <li key={item} className="pl-1">{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <a
        href={navigation.consultation.href}
        className="mx-auto mt-10 block w-fit rounded-[7px] border border-[#D4AF37] bg-black px-5 py-3 text-center text-white hover:text-[#D4AF37]"
      >
        Konsultasikan Kebutuhan Anda <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
