"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

type Props = {
  texto: string;
  className?: string;
  /** true: se anima al montar (titulares en la parte alta de la página); false: al entrar en pantalla */
  alCargar?: boolean;
  retardo?: number;
};

/**
 * Titular cuyas letras empiezan separadas (alejadas del centro de la frase) y se
 * juntan hasta formar el texto, con un rebote elástico corto al llegar.
 *
 * - Solo se animan transform y opacity: el texto ocupa su lugar final desde el
 *   principio, así que no hay saltos de diseño.
 * - Las letras se mueven hacia el centro y nunca se cruzan; el rebote (≈0,14 em en
 *   los extremos) mueve a las vecinas casi a la par: se acercan como mucho 0,02 em.
 * - Movimiento reducido (p. ej. Windows con «Efectos de animación» desactivados):
 *   las letras no se desplazan; aparecen con un fundido escalonado desde el centro.
 * - El estado inicial es el mismo en servidor y cliente (sin errores de hidratación).
 * - Los lectores de pantalla leen el texto completo (las letras sueltas van ocultas).
 * - Se divide por puntos de código ([...texto]): las letras acentuadas (Á) no se rompen.
 */
export function LetrasQueSeJuntan({ texto, className = "", alCargar = false, retardo = 0 }: Props) {
  const reducir = useReducedMotion();
  const letras = [...texto.normalize("NFC")];
  const centro = (letras.length - 1) / 2;

  const variantes: Variants = {
    oculto: (d: number) => ({ x: `${d * 0.32}em`, opacity: 0 }),
    visible: (d: number) =>
      reducir
        ? {
            x: 0,
            opacity: 1,
            transition: { x: { duration: 0 }, opacity: { duration: 0.5, ease: "easeOut", delay: retardo + Math.abs(d) * 0.035 } },
          }
        : {
            x: 0,
            opacity: 1,
            transition: {
              x: { type: "spring", stiffness: 150, damping: 15.5, mass: 0.9, delay: retardo + Math.abs(d) * 0.01 },
              opacity: { duration: 0.35, ease: "easeOut", delay: retardo + Math.abs(d) * 0.01 },
            },
          },
  };

  // Agrupa por palabras para que el salto de línea nunca parta una palabra.
  const palabras: { ch: string; i: number }[][] = [[]];
  letras.forEach((ch, i) => {
    if (ch === " ") palabras.push([]);
    else palabras[palabras.length - 1].push({ ch, i });
  });

  const disparo = alCargar ? { animate: "visible" } : { whileInView: "visible", viewport: { once: true, amount: 0.5 } };

  return (
    <span className={className}>
      <span className="sr-only">{texto}</span>
      <motion.span aria-hidden="true" className="block" initial="oculto" {...disparo}>
        {palabras.map((p, k) => (
          <span key={k}>
            {k > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {p.map(({ ch, i }) => (
                <motion.span key={i} custom={i - centro} variants={variantes} className="inline-block will-change-transform">
                  {ch}
                </motion.span>
              ))}
            </span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}
