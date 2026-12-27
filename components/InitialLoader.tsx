"use client";

import { useEffect, useState } from "react";
import logo from "@/public/assets/CTA RUWASA LOGO.png";

export default function InitialLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const finish = () => setReady(true);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => window.removeEventListener("load", finish);
  }, []);

  return (
    <div
      role="status"
      aria-label="Memuat Ruwasa Studio"
      className="initial-loader fixed inset-0 z-[9999] grid place-items-center bg-white"
      data-ready={ready}
    >
      <span
        className="initial-logo"
        style={{ backgroundImage: `url("${logo.src}")` }}
      />
    </div>
  );
}
