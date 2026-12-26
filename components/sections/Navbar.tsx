import { navigation } from "@/content/site";

export default function Navbar() {
  const { brand, links, consultation } = navigation;

  return (
    <nav
      aria-label="Navigasi utama"
      className="flex items-center justify-between gap-[14px] px-[22px] py-[18px] text-[13px] text-white max-[360px]:px-3"
    >
      <b className="tracking-[0.1em]">
        {brand[0]}
        <br />
        {brand[1]}
      </b>
      {links.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          className="hover:underline underline-offset-4 [@media(max-width:800px)]:hidden"
        >
          {label}
        </a>
      ))}
      <a
        href={consultation.href}
        className="rounded-[7px] border border-white bg-white px-[18px] py-[9px] text-center text-ink hover:bg-background max-[360px]:px-2"
      >
        {consultation.label}
      </a>
    </nav>
  );
}
