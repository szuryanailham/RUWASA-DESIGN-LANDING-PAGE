export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid gap-8 border-b border-ink/15 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-28"
    >
      <div>
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
          Tentang Ruwasa Design
        </p>
        <h2
          id="about-title"
          className="max-w-[16ch] text-4xl leading-[1.12] font-medium tracking-tight text-balance lg:text-5xl"
        >
          Teman perjalanan Anda dalam membangun rumah impian.
        </h2>
      </div>
      <div className="max-w-[65ch] space-y-5 text-base leading-relaxed text-pretty text-[#645f58]">
       <p className="text-xl leading-relaxed text-ink">
            Membangun rumah adalah impian setiap keluarga. Bukan sekadar
            tempat untuk pulang, rumah menjadi tempat paling nyaman untuk
            beristirahat dan berkumpul bersama keluarga. Oleh karena itu, merancang
            dan membangun rumah adalah salah satu keputusan terpenting dalam hidup.
          </p>

          <p>
            Namun, membangun rumah impian bukanlah hal yang sederhana. Di baliknya,
            terdapat berbagai kekhawatiran, seperti biaya tambahan yang tidak
            terduga, keterbatasan waktu untuk memantau proses pembangunan, serta
            hal yang paling ditakutkan: hasil pembangunan yang tidak sesuai dengan
            harapan.
          </p>

          <p>
            Oleh karena itu, Ruwasa Design hadir sebagai penyedia jasa arsitek
            dan kontraktor di Solo, dengan tim dan solusi yang tepat untuk menjadi
            teman perjalanan Anda dalam membangun rumah impian. Melalui
            pendekatan personal yang berfokus pada kebutuhan Anda dan proses
            pembangunan yang terencana, Ruwasa Design membantu Anda mewujudkan
            rumah impian dengan lebih tenang dan penuh keyakinan.
          </p>
      </div>
    </section>
  );
}
