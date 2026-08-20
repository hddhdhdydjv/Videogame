"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const items = [
  {
    src: "https://picsum.photos/seed/pia-mockup-01/900/1200?grayscale",
    alt: "Mockup de identidad de marca — papelería",
    offset: 0,
  },
  {
    src: "https://picsum.photos/seed/pia-mockup-02/900/1200?grayscale",
    alt: "Mockup de interfaz UI en dispositivo móvil",
    offset: -80,
  },
  {
    src: "https://picsum.photos/seed/pia-mockup-03/900/1200?grayscale",
    alt: "Mockup de diseño editorial impreso",
    offset: 40,
  },
];

function ParallaxImage({
  src,
  alt,
  offset,
}: {
  src: string;
  alt: string;
  offset: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset + 60, offset - 60]);

  return (
    <div ref={ref} className="relative aspect-[3/4] overflow-hidden bg-black/5">
      <motion.div style={{ y }} className="absolute inset-[-8%]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 640px) 30vw, 90vw"
          className="object-cover grayscale"
        />
      </motion.div>
    </div>
  );
}

export function ParallaxShowcase() {
  return (
    <section aria-hidden={false} className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-6 sm:grid-cols-3 sm:gap-8 sm:px-10">
        {items.map((item) => (
          <ParallaxImage key={item.src} {...item} />
        ))}
      </div>
    </section>
  );
}
