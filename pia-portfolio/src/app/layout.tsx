import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "@/styles/globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Cursor } from "@/components/cursor";
import { ScrollProgress } from "@/components/scroll-progress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pía — Diseño de marca & producto digital",
  description:
    "Portfolio editorial de Pía, diseñadora de marca y producto digital. Identidad, UI/UX, dirección de arte y diseño editorial.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${bebasNeue.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white text-black">
        <ScrollProgress />
        <Cursor />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
