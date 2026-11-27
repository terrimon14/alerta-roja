import type Lenis from "lenis";

/** Instancia compartida de Lenis (null si está desactivado, p. ej. con movimiento reducido). */
let instancia: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instancia = l;
}

export function getLenis() {
  return instancia;
}

/** Bloquea el scroll de la página (menú móvil abierto). */
export function bloquearScroll(bloquear: boolean) {
  const html = document.documentElement;
  html.style.overflow = bloquear ? "hidden" : "";
  if (bloquear) instancia?.stop();
  else instancia?.start();
}

export function prefiereMovimientoReducido() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
