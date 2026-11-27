"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis, prefiereMovimientoReducido } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll suave con Lenis, sincronizado con el reloj de GSAP para que
 * ScrollTrigger lea la misma posición. Con movimiento reducido no se activa.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefiereMovimientoReducido()) return;

    const lenis = new Lenis({ lerp: 0.1, anchors: true }) // el margen del menú lo dan scroll-padding-top / scroll-margin-top;
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
