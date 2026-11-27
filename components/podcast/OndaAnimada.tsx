"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Onda de audio decorativa: las barras crecen desde el centro en una ola escalonada
 * al entrar en pantalla (una sola vez) y quedan quietas; no hay animación continua.
 * Solo anima scaleY. Movimiento reducido: fundido.
 */
export function OndaAnimada({ alturas }: { alturas: number[] }) {
  const reducir = useReducedMotion();
  const centro = (alturas.length - 1) / 2;
  return (
    <motion.div
      aria-hidden="true"
      className="flex h-14 max-w-[44rem] items-center gap-[3px]"
      initial="oculto"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {alturas.map((h, i) => (
        <motion.span
          key={i}
          custom={i}
          className="flex-1 rounded-full bg-blanco/70"
          style={{ height: `${h}%` }}
          variants={{
            oculto: { scaleY: 0.06, opacity: 0 },
            visible: (i: number) => {
              const d = 0.3 + Math.abs(i - centro) * 0.018;
              return reducir
                ? { scaleY: 1, opacity: 1, transition: { scaleY: { duration: 0 }, opacity: { duration: 0.5, delay: 0.2 } } }
                : {
                    scaleY: 1,
                    opacity: 1,
                    transition: { scaleY: { type: "spring", stiffness: 260, damping: 12, delay: d }, opacity: { duration: 0.2, delay: d } },
                  };
            },
          }}
        />
      ))}
    </motion.div>
  );
}
