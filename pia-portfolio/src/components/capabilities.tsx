import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { capabilities } from "@/lib/projects";

export function Capabilities() {
  return (
    <section id="capacidades" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="Capacidades"
          title="Qué hago"
          index="03 — Servicios"
        />

        <ul className="mt-2">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.index} delay={i * 0.05}>
              <li className="group grid grid-cols-1 gap-3 border-b border-black/10 py-8 transition-colors sm:grid-cols-[3.5rem_1fr_2fr] sm:items-start sm:gap-8 sm:py-10">
                <span className="font-mono text-sm text-black/40">
                  {cap.index}
                </span>
                <h3 className="font-display text-[clamp(1.5rem,3.5vw,2.5rem)] font-semibold uppercase leading-none tracking-tight text-black transition-transform duration-500 group-hover:translate-x-2">
                  {cap.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-black/55 sm:text-base">
                  {cap.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
