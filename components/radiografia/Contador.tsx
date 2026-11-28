"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * Número que cuenta hasta su valor al entrar en pantalla (una vez por montaje).
 * El HTML del servidor ya trae el valor final: sin JavaScript, o con movimiento
 * reducido, se lee la cifra correcta de inmediato. Solo cambia el texto del nodo
 * (sin re-render de React) y usa cifras tabulares para que el ancho no salte.
 */
export function Contador({ valor, className = "", duracion = 1.1, retardo = 0 }: { valor: number; className?: string; duracion?: number; retardo?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.6 });
  const reducir = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !visto || reducir) return;
    const control = animate(0, valor, {
      duration: duracion,
      delay: retardo,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
      onComplete: () => {
        el.textContent = String(valor);
      },
    });
    return () => {
      control.stop();
      el.textContent = String(valor);
    };
  }, [visto, reducir, valor, duracion, retardo]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {valor}
    </span>
  );
}
