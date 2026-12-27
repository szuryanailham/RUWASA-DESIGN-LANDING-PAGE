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
        Jasa Desain dan Konstruksi Rumah di Solo, Teman Perjalanan Mewujudkan Rumah Impian Anda
      </h2>
      <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-pretty text-[#645f58]">
        <p>
          Membangun rumah impian bukanlah perjalanan yang mudah. Mulai dari
          kesulitan menentukan desain, kekhawatiran terhadap biaya tak terduga,
          hingga keterbatasan waktu mengawasi pembangunan.
        </p>
        <p>
          Ruwasa Design hadir mendampingi setiap langkah Anda melalui layanan
          desain arsitektur, desain interior, perencanaan anggaran yang transparan,
          hingga jasa konstruksi rumah di Solo, Solo Baru, Karanganyar, Sukoharjo,
          Boyolali, Klaten, Sragen, dan Wonogiri.
        </p>
        <p>
          Melalui layanan tersebut, kami tidak hanya ingin membantu Anda membangun
          rumah impian, tetapi juga menjadi teman perjalanan yang memberikan rasa
          aman dan ketenangan dalam setiap tahap pembangunannya.
        </p>
      </div>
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
