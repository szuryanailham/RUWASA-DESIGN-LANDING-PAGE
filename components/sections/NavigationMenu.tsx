"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";

export default function NavigationMenu() {
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  function close() {
    setActive(null);
    setMobile(false);
  }

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !root.current?.contains(event.target)
      ) {
        close();
      }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  return (
    <div
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (active) {
          root.current
            ?.querySelector<HTMLButtonElement>(
              "[data-group][aria-expanded=true]",
            )
            ?.focus();
          setActive(null);
        } else if (mobile) {
          toggle.current?.focus();
          close();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-label={mobile ? "Tutup menu" : "Buka menu"}
        aria-expanded={mobile}
        aria-controls="navigation-links"
        onClick={() => (mobile ? close() : setMobile(true))}
        className="grid size-11 place-items-center min-[801px]:hidden"
      >
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path
            d={mobile ? "M4 4L20 20M4 20L20 4" : "M2 6H22M2 12H22M2 18H22"}
          />
        </svg>
      </button>
      <ul
        id="navigation-links"
        data-open={mobile}
        className="navigation-links absolute inset-x-0 top-full max-h-[75dvh] overflow-auto bg-background p-4 text-ink shadow-lg min-[801px]:static min-[801px]:flex min-[801px]:gap-6 min-[801px]:overflow-visible min-[801px]:bg-transparent min-[801px]:p-0 min-[801px]:text-white min-[801px]:shadow-none lg:gap-10"
      >
        <li>
          <a
            href="#beranda"
            onClick={close}
            className="block py-3 hover:underline"
          >
            {navigation.home}
          </a>
        </li>
        {navigation.groups.map(({ label, links }) => {
          const open = active === label;
          return (
            <li key={label} className="relative">
              <button
                type="button"
                data-group
                aria-expanded={open}
                aria-controls={`links-${label}`}
                onClick={() => setActive(open ? null : label)}
                className="relative flex w-full cursor-pointer items-center justify-between gap-2 py-3 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:scale-x-0 after:bg-[#D4AF37] motion-safe:after:transition-transform aria-expanded:after:scale-x-100"
              >
                {label}
                <svg
                  aria-hidden="true"
                  width="10"
                  height="6"
                  className={`motion-safe:transition-transform ${open ? "rotate-180" : ""}`}
                >
                  <path d="M1 1L5 5L9 1" fill="none" stroke="currentColor" />
                </svg>
              </button>
              <ul
                hidden={!open}
                id={`links-${label}`}
                className="navigation-panel mt-2 gap-1 rounded-xl border border-black/5 bg-white p-2 text-ink shadow-[0_10px_32px_rgba(0,0,0,0.16)] min-[801px]:absolute min-[801px]:top-full min-[801px]:-left-4 min-[801px]:w-56"
              >
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={close}
                      className="block rounded px-3 py-2.5 hover:bg-background"
                    >
                      {"menuLabel" in link ? link.menuLabel : link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
        <li className="mt-3 min-[801px]:hidden">
          <a
            href={navigation.consultation.href}
            onClick={close}
            className="block rounded-[7px] border border-white bg-black px-4 py-3 text-center text-white hover:text-[#D4AF37]"
          >
            {navigation.consultation.label}
          </a>
        </li>
      </ul>
    </div>
  );
}
