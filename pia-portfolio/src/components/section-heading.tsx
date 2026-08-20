import { Reveal } from "@/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  index,
}: {
  eyebrow: string;
  title: string;
  index?: string;
}) {
  return (
    <Reveal className="flex items-end justify-between gap-6 border-b border-black/10 pb-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-black/50">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold uppercase leading-none tracking-tight text-black">
          {title}
        </h2>
      </div>
      {index && (
        <span className="hidden font-mono text-sm text-black/40 sm:block">
          {index}
        </span>
      )}
    </Reveal>
  );
}
