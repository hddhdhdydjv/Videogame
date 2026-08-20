import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { stats } from "@/lib/projects";

export function About() {
  return (
    <section id="sobre-mi" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionHeading eyebrow="Sobre mí" title="Perfil" index="02 — Bio" />

        <div className="mt-14 grid gap-12 sm:mt-20 sm:grid-cols-12 sm:gap-8">
          <Reveal className="sm:col-span-5 sm:col-start-1">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/5">
              <Image
                src="https://picsum.photos/seed/pia-portrait/900/1100?grayscale"
                alt="Retrato de Pía en estudio"
                fill
                sizes="(min-width: 640px) 40vw, 90vw"
                className="object-cover grayscale"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="sm:col-span-6 sm:col-start-7">
            <p className="font-display text-[clamp(1.5rem,3.2vw,2.5rem)] font-medium leading-[1.15] tracking-tight text-black">
              Pía es una diseñadora enfocada en construir sistemas de marca
              claros e interfaces con carácter editorial. Cree en la
              tipografía como estructura, en el blanco como material y en el
              detalle como argumento.
            </p>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-black/60">
              Trabaja con estudios, marcas y equipos de producto para llevar
              ideas desde el concepto hasta un sistema visual consistente —
              cuidando cada punto de contacto, del logotipo a la interfaz.
            </p>

            <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-black/10 pt-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-3xl font-semibold text-black sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-xs uppercase tracking-[0.1em] text-black/50">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
