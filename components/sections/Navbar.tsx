import NavigationMenu from "./NavigationMenu";
import Image from "next/image";
import { navigation } from "@/content/site";

export default function Navbar() {
  const { brand, consultation } = navigation;

  return (
    <nav
      aria-label="Navigasi utama"
      className="relative z-20 flex items-center justify-between gap-2 bg-black px-[22px] py-[18px] text-[13px] text-white max-[360px]:px-2"
    >
      <a
        href="#beranda"
        className="relative h-14 w-16 shrink-0 overflow-hidden"
      >
        {/* Offset the transparent margins around the artwork in the source PNG. */}
        <Image
          src={brand.src}
          alt={brand.alt}
          width={180}
          height={320}
          loading="eager"
          className="absolute -top-[45px] -left-[60px] h-auto max-w-none brightness-0 invert"
        />
      </a>
      <NavigationMenu />
      <a
        href={consultation.href}
        className="rounded-[7px] border border-white bg-black px-[18px] py-[9px] text-center text-white hover:text-[#D4AF37] max-[801px]:hidden"
      >
        {consultation.label}
      </a>
    </nav>
  );
}
