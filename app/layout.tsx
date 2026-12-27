import InitialLoader from "@/components/InitialLoader";
import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({ subsets: ["latin"] });

export const metadata: Metadata = { title: "Ruwasa Studio" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body className={instrumentSans.className}>
        <InitialLoader />
        {children}
      </body>
    </html>
  );
}
