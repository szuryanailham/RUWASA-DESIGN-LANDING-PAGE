import OurProcess from "@/components/sections/OurProcess";
import WhyRuwasa from "@/components/sections/WhyRuwasa";
import ServiceScope from "@/components/sections/ServiceScope";
import RoomTour from "@/components/sections/RoomTour";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Image from "next/image";
import About from "@/components/sections/About";
import Navbar from "@/components/sections/Navbar";
import { navigation } from "@/content/site";

export default function Home() {
  const { groups, consultation } = navigation;
  return (
    <>
      <header
        id="beranda"
        className="relative isolate flex min-h-svh flex-col bg-[#2b2a29]"
      >
        <video
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          poster="/image/arunika.png"
          className="pointer-events-none absolute inset-0 -z-20 size-full object-cover"
        >
          <source
            src="/assets/hero-video-background.mp4"
            type="video/mp4"
            media="(prefers-reduced-motion: no-preference)"
          />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-black/60 md:bg-linear-to-r md:from-black/80 md:via-black/55 md:to-black/20 md:bg-transparent"
        />
        <Navbar />
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-[22px] py-16 text-white md:px-12 lg:px-20">
          <p className="mb-5 text-xs font-semibold tracking-[0.15em] sm:text-sm">
            JASA ARSITEK DAN KONTRAKTOR SOLO
          </p>
          <h1 className="hero-title max-w-[23ch] text-[clamp(2rem,5vw,4.5rem)] leading-[1.1] font-medium tracking-tight text-balance">
            Rumah yang Mencerminkan Diri Anda, Perjalanan yang Membuat Anda Tenang.
          </h1>
          <p className="hero-subtitle mt-6 max-w-xl text-base leading-relaxed text-pretty md:text-lg">
            Ruwasa Design hadir sebagai teman perjalanan Anda dalam merancang dan
            membangun rumah melalui pendekatan personal dan proses yang terencana.
          </p>
          <div className="hero-actions mt-8 flex flex-col gap-3 text-center text-sm font-semibold sm:flex-row">
            <a
              href={consultation.href}
              className="rounded-[7px] border border-white bg-white px-6 py-3 text-black transition-colors hover:bg-background"
            >
              Konsultasi Proyek <span aria-hidden="true">→</span>
            </a>
            <a
              href="#project-list"
              className="rounded-[7px] border border-white bg-black/30 px-6 py-3 transition-colors hover:bg-white hover:text-black"
            >
              Lihat Portofolio
            </a>
            <a
              href="#room-tour"
              className="rounded-[7px] border border-white bg-black/30 px-6 py-3 transition-colors hover:bg-white hover:text-black"
            >
              Tur Rumah 3D
            </a>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1120px] px-[22px] md:px-12">
        <About />
        {groups.map(({ label, links }) => {
          if (label === "Projects") return (
            <div key={label}>
              <FeaturedProjects />
              <RoomTour />
              <ServiceScope />
              <WhyRuwasa />
              <OurProcess />
            </div>
          );

          if (label === "Services") {
            return (
              <section key={label} id="services" className="border-b border-ink/15 py-16 lg:py-24">
                <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase before:h-px before:w-10 before:bg-[#b18d32]">
                  Our Solution
                </p>
                <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
                  Penawaran Design &amp; Build
                </h2>
                <div className="mt-10 grid gap-12 lg:grid-cols-3 lg:gap-7">
                  {links.map(({ href, label, image, alt, text }) => (
                    <article key={href} id={href.slice(1)} className="scroll-mt-12">
                      <div className="relative aspect-3/2">
                        <Image
                          src={image}
                          alt={alt}
                          fill
                          sizes="(min-width: 1024px) 324px, 100vw"
                          className="rounded-[7px] object-cover"
                        />
                      </div>
                      <h3 className="mt-6 mb-3 text-2xl font-medium tracking-tight">
                        {label}
                      </h3>
                      {text.split("\n\n").map((paragraph) => (
                        <p key={paragraph} className="mt-3 leading-relaxed text-pretty text-[#645f58]">
                          {paragraph}
                        </p>
                      ))}
                    </article>
                  ))}
                </div>
                <a
                  href={consultation.href}
                  className="mx-auto mt-8 block w-fit rounded-[7px] border border-[#D4AF37] bg-black px-5 py-3 text-white hover:text-[#D4AF37]"
                >
                  {consultation.label}
                </a>
              </section>
            );
          }

          return (
            <section key={label} className="border-b border-ink/15 py-12">
              <h2 className="mb-7 text-4xl font-semibold tracking-tight">
                {label}
              </h2>
              <div className="grid gap-8 md:grid-cols-3">
                {links.filter(({ href }) => href !== "#about" && href !== "#process").map(({ href, label, text }) => (
                  <article
                    key={href}
                    id={href.slice(1)}
                    className="scroll-mt-12 target:underline-offset-4 target:[&>h3]:underline"
                  >
                    <h3 className="mb-2 text-xl font-medium">{label}</h3>
                    <p className="text-[#645f58]">{text}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
        <section id="booking" className="py-14">
          <h2 className="mb-3 text-3xl font-semibold">
            {consultation.label.replace(" →", "")}
          </h2>
          <p className="max-w-lg">{consultation.text}</p>
        </section>
      </main>
      <footer className="bg-ink text-background">
        <nav aria-label="Peta situs" className="mx-auto grid max-w-[1120px] grid-cols-2 gap-8 px-[22px] py-12 text-sm md:grid-cols-4 md:px-12">
          {groups.map(({ label, links }) => (
            <div key={label}>
              <h2 className="mb-4 font-semibold">{label}</h2>
              <ul className="space-y-2 text-white/80">
                {links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:underline">
                      {"menuLabel" in link ? link.menuLabel : link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </footer>
    </>
  );
}
