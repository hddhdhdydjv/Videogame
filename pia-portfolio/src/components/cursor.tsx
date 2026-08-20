"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/** True on devices with a real mouse (fine pointer + hover support). */
function useHoverCapable() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Minimal editorial cursor: a small dot that grows into a ring over
 * interactive elements. mix-blend-difference keeps it monochrome and
 * legible over both white and dark orb/image areas. Desktop only.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLDivElement>(null);
  const enabled = useHoverCapable();

  useEffect(() => {
    if (!enabled) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rafId: number;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement;
      const isHover = Boolean(target.closest("a, button, [data-cursor='hover']"));
      activeRef.current?.classList.toggle("h-12", isHover);
      activeRef.current?.classList.toggle("w-12", isHover);
      activeRef.current?.classList.toggle("h-2.5", !isHover);
      activeRef.current?.classList.toggle("w-2.5", !isHover);
    };

    const tick = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move);
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
    >
      <div
        ref={activeRef}
        className="h-2.5 w-2.5 rounded-full bg-white mix-blend-difference transition-[width,height] duration-200 ease-out"
      />
    </div>
  );
}
