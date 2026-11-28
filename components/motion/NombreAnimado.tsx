"use client";

import { motion, useReducedMotion, type Easing, type Variants } from "framer-motion";

/**
 * - "caida" (Iván): cada letra cae desde una altura distinta, una tras otra, con un
 *   leve giro, y rebota dos veces al aterrizar.
 * - "deslizar" (Pablo): las letras llegan desplazadas hacia la derecha y a alturas
 *   alternas, se juntan de izquierda a derecha y asientan con un pequeño rebote vertical.
 */
type Estilo = "caida" | "deslizar";

type Props = {
  texto: string;
  estilo: Estilo;
  className?: string;
  retardo?: number;
  /** true: se anima al montar (titulares de apertura); por defecto, al entrar en pantalla */
  alCargar?: boolean;
};

// Alturas de caída (em) y giros distintos por letra: deterministas, para que no parezca mecánico.
const ALTURAS = [1.15, 1.6, 0.9, 1.4, 1.25, 1.0, 1.5];
const GIROS = [-12, 9, -6, 11, -9, 7, -10];

/**
 * Nombre de un entrevistado que se construye letra por letra. Se dispara una sola vez
 * al entrar en pantalla. Solo anima transform y opacity (no mueve el diseño).
 *
 * Movimiento reducido: sin caídas ni desplazamientos; las letras aparecen con un
 * fundido escalonado. El estado inicial es idéntico en servidor y cliente.
 *
 * Al pasar el cursor (solo con puntero), las letras hacen una ola corta: ese movimiento
 * vive en un envoltorio CSS para no pelear con el transform de Framer Motion.
 */
export function NombreAnimado({ texto, estilo, className = "", retardo = 0, alCargar = false }: Props) {
  const reducir = useReducedMotion();
  const letras = [...texto.normalize("NFC")];

  const fundido = (i: number) => ({
    duration: 0.45,
    ease: "easeOut" as const,
    delay: retardo + i * 0.08,
  });

  const caida: Variants = {
    oculto: (i: number) => ({ y: `${-ALTURAS[i % ALTURAS.length]}em`, rotate: GIROS[i % GIROS.length], opacity: 0 }),
    visible: (i: number) => {
      if (reducir)
        return {
          y: 0,
          rotate: 0,
          opacity: 1,
          transition: { y: { duration: 0 }, rotate: { duration: 0 }, opacity: fundido(i) },
        };
      const h = ALTURAS[i % ALTURAS.length];
      const g = GIROS[i % GIROS.length];
      const transicion = {
        duration: 1.05 + (i % 3) * 0.06,
        delay: retardo + i * 0.11 + (i % 2) * 0.04,
        times: [0, 0.42, 0.62, 0.78, 0.89, 1],
        ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn"] as Easing[],
      };
      return {
        y: [`${-h}em`, "0em", `${-h * 0.16}em`, "0em", `${-h * 0.05}em`, "0em"],
        rotate: [g, 0, g * -0.25, 0, 0, 0],
        // la letra se materializa mientras cae: no tapa la etiqueta que hay encima
        opacity: [0, 1, 1, 1, 1, 1],
        transition: { y: transicion, rotate: transicion, opacity: transicion },
      };
    },
  };

  const deslizar: Variants = {
    oculto: (i: number) => ({ x: `${0.45 + i * 0.1}em`, y: `${i % 2 ? 0.22 : -0.22}em`, skewX: -10, opacity: 0 }),
    visible: (i: number) => {
      if (reducir)
        return {
          x: 0,
          y: 0,
          skewX: 0,
          opacity: 1,
          transition: { x: { duration: 0 }, y: { duration: 0 }, skewX: { duration: 0 }, opacity: fundido(i) },
        };
      const delay = retardo + i * 0.085;
      return {
        x: 0,
        y: 0,
        skewX: 0,
        opacity: 1,
        transition: {
          // x amortiguado (rebote < 0,03 em: las letras no se pisan); el rebote visible es vertical
          x: { type: "spring", stiffness: 170, damping: 19, mass: 1, delay },
          y: { type: "spring", stiffness: 260, damping: 11, mass: 0.8, delay: delay + 0.05 },
          skewX: { type: "spring", stiffness: 200, damping: 16, delay },
          opacity: { duration: 0.3, ease: "easeOut", delay },
        },
      };
    },
  };

  return (
    <span className={`group/nombre inline-block ${className}`}>
      <span className="sr-only">{texto}</span>
      <motion.span
        aria-hidden="true"
        className="inline-block whitespace-nowrap"
        initial="oculto"
        {...(alCargar ? { animate: "visible" } : { whileInView: "visible", viewport: { once: true, amount: 0.6 } })}
      >
        {letras.map((ch, i) =>
          // Un espacio dentro de un inline-block se colapsa a ancho cero y pega las palabras:
          // se deja como texto normal entre las letras.
          ch === " " ? (
            <span key={i}> </span>
          ) : (
            <span
              key={i}
              className="inline-block transition-transform duration-300 ease-[var(--ease-out)] motion-safe:group-hover/nombre:-translate-y-[0.08em]"
              style={{ transitionDelay: `${i * 45}ms` }}
            >
              <motion.span
                custom={i}
                variants={estilo === "caida" ? caida : deslizar}
                className="inline-block origin-bottom will-change-transform"
              >
                {ch}
              </motion.span>
            </span>
          ),
        )}
      </motion.span>
    </span>
  );
}
