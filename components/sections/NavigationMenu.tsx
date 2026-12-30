"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";

export default function NavigationMenu() {
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobile, setMobile] = useState(false);

  function close() {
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
        if (mobile) {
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
        className="navigation-links absolute inset-x-0 top-full max-h-[75dvh] overflow-auto bg-background p-4 text-ink shadow-lg min-[801px]:static min-[801px]:flex min-[801px]:gap-3 min-[801px]:overflow-visible min-[801px]:bg-transparent min-[801px]:p-0 min-[801px]:text-white min-[801px]:shadow-none lg:gap-6 xl:gap-10"
      >
        {navigation.sections.map(({ href, label }) => (
          <li key={href}>
            <a href={href} onClick={close} className="block py-3 hover:underline">
              {label}
            </a>
          </li>
        ))}
        <li className="min-[801px]:hidden">
          <a href={navigation.consultation.href} onClick={close} className="block py-3 font-semibold">
            Konsultasi →
          </a>
        </li>
      </ul>
    </div>
  );
}
