"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Soft, blurred grayscale "orb" shapes that drift slowly and react to
 * scroll with a subtle parallax offset. Purely decorative, monochrome only.
 */
export function Orbs() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yA = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yB = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const yC = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 25]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{ y: yA, rotate }}
        className="orb-float absolute -left-[12vw] top-[8vh] h-[46vw] w-[46vw] max-h-[560px] max-w-[560px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(0,0,0,0.16),rgba(0,0,0,0)_65%)] blur-[70px]"
      />
      <motion.div
        style={{ y: yB }}
        className="orb-float-slow absolute right-[-10vw] top-[2vh] h-[38vw] w-[38vw] max-h-[460px] max-w-[460px] rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(0,0,0,0.10),rgba(0,0,0,0)_65%)] blur-[60px]"
      />
      <motion.div
        style={{ y: yC }}
        className="orb-float absolute left-[22vw] bottom-[-14vh] h-[30vw] w-[30vw] max-h-[380px] max-w-[380px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.09),rgba(0,0,0,0)_65%)] blur-[50px]"
      />
    </div>
  );
}
