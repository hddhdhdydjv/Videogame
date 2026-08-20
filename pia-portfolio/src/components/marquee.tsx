type MarqueeProps = {
  items: string[];
  className?: string;
};

export function Marquee({ items, className = "" }: MarqueeProps) {
  const line = items.join("  —  ") + "  —  ";

  return (
    <div className={`group relative overflow-hidden border-y border-black/10 py-6 ${className}`}>
      <div className="marquee-track flex w-max gap-0 group-hover:[animation-play-state:paused]">
        <span className="whitespace-nowrap pr-0 font-display text-[clamp(1.4rem,4vw,3rem)] uppercase leading-none tracking-tight text-black">
          {line}
        </span>
        <span className="whitespace-nowrap pr-0 font-display text-[clamp(1.4rem,4vw,3rem)] uppercase leading-none tracking-tight text-black" aria-hidden>
          {line}
        </span>
      </div>
    </div>
  );
}
