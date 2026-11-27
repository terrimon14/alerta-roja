"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Filete (línea divisoria) que se traza de izquierda a derecha al entrar en pantalla.
 * Marca la transición entre bloques. Solo anima scaleX (sin saltos de diseño).
 * Con movimiento reducido aparece con un fundido.
 */
export function Filete({ className = "", retardo = 0 }: { className?: string; retardo?: number }) {
  const reducir = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-px origin-left ${className}`}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{
        scaleX: 1,
        opacity: 1,
        transition: reducir
          ? { scaleX: { duration: 0 }, opacity: { duration: 0.5, delay: retardo } }
          : { scaleX: { duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: retardo }, opacity: { duration: 0.2, delay: retardo } },
      }}
      viewport={{ once: true, amount: 1 }}
    />
  );
}
