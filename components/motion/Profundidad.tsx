"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Efecto de profundidad discreto: la capa de fondo se desplaza un poco más lento
 * que el scroll (máx. ±8 %). Solo en pantallas grandes y sin movimiento reducido.
 * Nunca se aplica a texto.
 */
export function Profundidad({ children, className = "", intensidad = 8 }: { children: ReactNode; className?: string; intensidad?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      gsap.fromTo(
        el,
        { yPercent: -intensidad / 2 },
        {
          yPercent: intensidad / 2,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [intensidad]);

  return (
    <div ref={ref} className={`absolute -inset-y-[6%] inset-x-0 will-change-transform ${className}`}>
      {children}
    </div>
  );
}
