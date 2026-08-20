import { SectionHeading } from "@/components/section-heading";
import { WorkList } from "@/components/work-list";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";

export function WorkSection() {
  return (
    <section id="trabajo" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <SectionHeading
          eyebrow="Trabajo seleccionado"
          title="Proyectos"
          index={`0${projects.length} — Selección`}
        />
        <Reveal delay={0.1} className="mt-2">
          <WorkList projects={projects} />
        </Reveal>
      </div>
    </section>
  );
}
