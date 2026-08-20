"use client";

import { useEffect, useState } from "react";

function formatTime(timeZone: string) {
  return new Intl.DateTimeFormat("es-AR", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

function useLocalTime(timeZone: string) {
  // Lazy initial value computed during render (not in an effect) so the
  // first client render already has a time; SSR/client text can briefly
  // differ by a few seconds, hence suppressHydrationWarning on the span.
  const [time, setTime] = useState<string>(() =>
    typeof window === "undefined" ? "" : formatTime(timeZone)
  );

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(timeZone)), 1000 * 30);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
];

export function Footer() {
  const time = useLocalTime("America/Argentina/Buenos_Aires");

  return (
    <footer id="contacto" className="border-t border-black/10 bg-white">
      <div className="mx-auto max-w-[1600px] px-6 pb-10 pt-24 sm:px-10">
        <p className="font-display text-[clamp(2.5rem,9vw,7.5rem)] font-semibold uppercase leading-[0.9] tracking-tight text-black">
          Hablemos
        </p>

        <div className="mt-10 flex flex-col gap-8 border-t border-black/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
          <a
            href="mailto:hola@piadesign.com"
            data-cursor="hover"
            className="text-xl font-medium text-black underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black sm:text-2xl"
          >
            hola@piadesign.com
          </a>

          <ul className="flex gap-6 text-xs font-medium uppercase tracking-[0.12em] text-black/70">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="transition-colors hover:text-black"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col gap-3 text-xs uppercase tracking-[0.12em] text-black/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Pía — Diseño de marca &amp; producto</span>
          <span suppressHydrationWarning>
            Buenos Aires, AR {time ? `— ${time}` : ""}
          </span>
          <a href="#top" data-cursor="hover" className="hover:text-black">
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
