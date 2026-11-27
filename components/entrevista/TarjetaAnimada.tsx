"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  retardo?: number;
};

/**
 * Tarjeta que entra desde abajo, con una leve inclinación en profundidad y un
 * pequeño cambio de escala, al llegar a la pantalla (una sola vez). Al pasar el
 * cursor se eleva un poco. Framer Motion ignora el hover en pantallas táctiles,
 * así que no se oculta nada detrás de él.
 *
 * Movimiento reducido: solo un fundido de opacidad, sin desplazamiento ni hover animado.
 */
export function TarjetaAnimada({ children, className, retardo = 0 }: Props) {
  const reducir = useReducedMotion();
  return (
    <motion.article
      className={className}
      style={{ transformPerspective: 1100 }}
      initial={{ opacity: 0, y: 56, rotateX: 7, scale: 0.97 }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        transition: reducir
          ? {
              y: { duration: 0 },
              rotateX: { duration: 0 },
              scale: { duration: 0 },
              opacity: { duration: 0.5, ease: "easeOut", delay: retardo },
            }
          : { type: "spring", stiffness: 90, damping: 18, mass: 1, delay: retardo },
      }}
      whileHover={reducir ? undefined : { y: -6, scale: 1.01, transition: { type: "spring", stiffness: 300, damping: 22 } }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.article>
  );
}
