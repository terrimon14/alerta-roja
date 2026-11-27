"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Descubre su contenido de izquierda a derecha (recorte, sin deformarlo) al entrar
 * en pantalla, una sola vez. Útil para barras de datos: se «llenan» hasta su valor.
 * El disparo va en el contenedor exterior, sin recorte. Movimiento reducido: fundido.
 */
export function RevelarHorizontal({ children, className = "", retardo = 0 }: { children: ReactNode; className?: string; retardo?: number }) {
  const reducir = useReducedMotion();
  return (
    <motion.div className={className} initial="oculto" whileInView="visible" viewport={{ once: true, amount: 0.6 }}>
      <motion.div
        className="flex size-full"
        variants={{
          oculto: { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 },
          visible: reducir
            ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, transition: { clipPath: { duration: 0 }, opacity: { duration: 0.5, delay: retardo } } }
            : {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                transition: { clipPath: { duration: 1.1, ease: [0.77, 0, 0.175, 1], delay: retardo }, opacity: { duration: 0.15, delay: retardo } },
              },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
