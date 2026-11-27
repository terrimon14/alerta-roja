"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  retardo?: number;
  as?: "div" | "p" | "li" | "span" | "dd" | "dt";
  /** true: se anima al montar; false: al entrar en pantalla (una sola vez) */
  alCargar?: boolean;
};

/**
 * Aparición progresiva para subtítulos y textos: desenfoque que se disuelve,
 * opacidad y un desplazamiento vertical corto. Pensado para bloques, no para
 * animar letra por letra (los párrafos largos deben leerse de inmediato).
 *
 * Movimiento reducido: solo un fundido de opacidad, sin desplazamiento ni desenfoque.
 * El estado inicial es el mismo en servidor y cliente.
 */
export function Difuminado({ children, className, retardo = 0, as = "div", alCargar = false }: Props) {
  const reducir = useReducedMotion();
  const Tag = motion[as];
  const visible = {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: reducir
      ? { y: { duration: 0 }, filter: { duration: 0 }, opacity: { duration: 0.5, ease: "easeOut" as const, delay: retardo } }
      : { duration: 0.75, ease: [0.23, 1, 0.32, 1] as const, delay: retardo },
  };
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
      {...(alCargar ? { animate: visible } : { whileInView: visible, viewport: { once: true, amount: 0.4 } })}
    >
      {children}
    </Tag>
  );
}
