"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Project } from "@/lib/projects";

export function WorkList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <div
      className="relative"
      onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
    >
      <ul className="border-t border-black/10">
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-black/10">
            <div
              role="button"
              tabIndex={0}
              data-cursor="hover"
              onMouseEnter={() => setActive(project)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(project)}
              onBlur={() => setActive(null)}
              className="group grid cursor-pointer grid-cols-[auto_1fr] items-center gap-4 py-8 transition-colors sm:grid-cols-[3.5rem_1fr_auto_auto] sm:gap-8 sm:py-10"
            >
              <span className="font-mono text-sm text-black/40">
                {project.index}
              </span>

              <span className="font-display text-[clamp(1.75rem,5vw,3.75rem)] font-semibold uppercase leading-none tracking-tight text-black transition-transform duration-500 group-hover:-translate-x-1">
                {project.title}
              </span>

              <span className="col-span-2 mt-2 text-sm uppercase tracking-[0.08em] text-black/50 sm:col-span-1 sm:mt-0 sm:text-right">
                {project.category}
              </span>

              <span className="hidden font-mono text-sm text-black/40 sm:block">
                {project.year}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active && (
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: pos.x, top: pos.y }}
            className="pointer-events-none fixed z-40 hidden h-[220px] w-[300px] -translate-x-1/2 -translate-y-1/2 overflow-hidden sm:block"
          >
            <Image
              src={active.image}
              alt={active.title}
              fill
              sizes="300px"
              className="object-cover grayscale"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
