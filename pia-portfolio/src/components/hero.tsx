import { Orbs } from "@/components/orbs";
import { Marquee } from "@/components/marquee";

const keywords = [
  "IDENTIDAD DE MARCA",
  "UI / UX",
  "DIRECCIÓN DE ARTE",
  "DISEÑO EDITORIAL",
  "DESIGN SYSTEMS",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-32 sm:pt-40">
      <Orbs />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-black/50">
          Portfolio — 2026 / 01
        </p>

        <h1 className="mt-6 font-display text-[clamp(3.2rem,13vw,11.5rem)] font-semibold uppercase leading-[0.86] tracking-tight text-black">
          Pía
          <br />
          <span className="text-black/25">Diseño&nbsp;con</span>
          <br />
          criterio.
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-6 pb-20 sm:flex-row sm:items-end">
          <p className="max-w-md text-base leading-relaxed text-black/60 sm:text-lg">
            Diseñadora de marca y producto digital. Construyo sistemas visuales
            claros, editoriales y con carácter propio.
          </p>

          <a
            href="#trabajo"
            data-cursor="hover"
            className="group inline-flex w-fit items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-black"
          >
            Ver trabajo
            <span className="inline-block h-px w-10 bg-black transition-[width] duration-300 group-hover:w-16" />
          </a>
        </div>
      </div>

      <Marquee items={keywords} />
    </section>
  );
}
