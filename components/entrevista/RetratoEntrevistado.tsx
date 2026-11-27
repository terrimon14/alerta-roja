"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type Props = {
  nombre: string;
  /** ruta de la fotografía real; si es null se muestra la composición gráfica */
  foto: string | null;
  /** object-position de la foto (p. ej. "50% 30%") */
  foco?: string;
  numero: number;
  className?: string;
};

// Textura de grano muy sutil (SVG feTurbulence en data URI, sin archivos externos).
const GRANO =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .92 0 0 0 0 .92 0 0 0 0 .89 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * Retrato de un entrevistado.
 *
 * - Con `foto`: fotografía real con next/image, en el mismo marco 4:5.
 * - Sin `foto`: composición gráfica editorial (inicial del nombre, casco dibujado
 *   en línea y un trayecto de entrega). Es abstracta a propósito: no hay rostros ni
 *   figuras humanas, para que no pueda confundirse con la persona real.
 *
 * Para añadir la foto basta con escribir su ruta en content/entrevista.ts → `foto`;
 * el marco, la revelación y el hover se mantienen.
 */
export function RetratoEntrevistado({ nombre, foto, foco = "50% 30%", numero, className = "" }: Props) {
  const reducir = useReducedMotion();
  const inicial = [...nombre.normalize("NFC")][0];

  // El disparo «visible» va en el contenedor SIN recorte: un elemento con clip-path
  // inset(100%) puede no notificarse nunca como visible.
  const marco: Variants = {
    oculto: { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 },
    visible: {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      transition: reducir
        ? { clipPath: { duration: 0 }, opacity: { duration: 0.6, ease: "easeOut" } }
        : { clipPath: { duration: 1.1, ease: [0.77, 0, 0.175, 1] }, opacity: { duration: 0.2 } },
    },
  };
  const asentar: Variants = {
    oculto: { scale: 1.12 },
    visible: { scale: 1, transition: reducir ? { duration: 0 } : { duration: 1.6, ease: [0.23, 1, 0.32, 1] } },
  };
  const trazo: Variants = {
    oculto: { pathLength: 0, opacity: 0 },
    visible: (d: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: reducir
        ? { pathLength: { duration: 0 }, opacity: { duration: 0.6, delay: 0.2 } }
        : { pathLength: { duration: 1.4, ease: "easeInOut", delay: 0.5 + d }, opacity: { duration: 0.2, delay: 0.5 + d } },
    }),
  };
  const destino: Variants = {
    oculto: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: reducir
        ? { scale: { duration: 0 }, opacity: { duration: 0.6, delay: 0.2 } }
        : { type: "spring", stiffness: 380, damping: 14, delay: 2.1 },
    },
  };

  return (
    <motion.div
      className={`group relative ${className}`}
      initial="oculto"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div variants={marco} className="relative aspect-[4/5] overflow-hidden bg-noche">
        {foto ? (
          <motion.div variants={asentar} className="absolute inset-0">
            <Image
              src={foto}
              alt={`Retrato de ${nombre}`}
              fill
              sizes="(min-width: 1024px) 24rem, 100vw"
              className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
              style={{ objectPosition: foco }}
            />
          </motion.div>
        ) : (
          <>
            {/* Fondo: carbón a negro azulado, luz rojo oscuro y grano */}
            <motion.div variants={asentar} aria-hidden="true" className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_75%_10%,rgb(111_35_34/0.75),transparent_65%),linear-gradient(170deg,var(--color-carbon)_0%,var(--color-noche)_75%)]" />
              <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay" style={{ backgroundImage: GRANO }} />
              {/* Inicial calada, recortada por el marco */}
              <span
                className="absolute -bottom-[0.18em] -left-[0.06em] font-display text-[clamp(15rem,34vw,24rem)] leading-none font-black text-transparent uppercase transition-transform duration-700 ease-[var(--ease-out)] [-webkit-text-stroke:1.5px_rgb(183_186_179/0.28)] group-hover:-translate-y-2"
              >
                {inicial}
              </span>
            </motion.div>

            {/* Casco y trayecto, dibujados en línea */}
            <svg
              viewBox="0 0 300 375"
              role="img"
              aria-label={`Composición gráfica en lugar de fotografía: no hay retrato de ${nombre}`}
              className="absolute inset-0 size-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-1.5 group-hover:rotate-[-1.5deg]"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g transform="translate(18 18)">
                {/* casco: calota, visor y mentonera */}
                <motion.path
                  custom={0}
                  variants={trazo}
                  d="M72 168c0-58 42-96 100-96 52 0 86 40 86 92v26c0 10-7 18-17 18H128c-32 0-56-14-56-40z"
                  stroke="#EAEAE2"
                  strokeOpacity="0.85"
                  strokeWidth="2"
                />
                <motion.path
                  custom={0.25}
                  variants={trazo}
                  d="M160 118h88c6 0 10 5 10 11v29h-92c-12 0-20-8-20-20 0-11 6-20 14-20z"
                  stroke="#EAEAE2"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                <motion.path
                  custom={0.4}
                  variants={trazo}
                  d="M128 208l-4 18h114l3-18"
                  stroke="#EAEAE2"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                <motion.path
                  custom={0.15}
                  variants={trazo}
                  d="M88 140c10-30 36-50 68-54"
                  stroke="#ED2E29"
                  strokeWidth="3"
                />
              </g>
              {/* trayecto de la entrega, que termina en el destino (cuadrado rojo) */}
              <motion.path
                custom={0.6}
                variants={trazo}
                d="M200 262C196 290 142 284 134 306S170 334 206 322 252 298 262 304"
                stroke="#B7BAB3"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeDasharray="2 7"
              />
              <motion.rect variants={destino} x="258" y="296" width="12" height="12" fill="#ED2E29" style={{ originX: "264px", originY: "302px" }} />
            </svg>

            <span className="absolute top-4 left-4 font-mono text-[0.75rem] tracking-[0.14em] text-gris/80">
              T—{String(numero).padStart(2, "0")}
            </span>
            <span className="etiqueta absolute inset-x-0 bottom-0 border-t border-gris/15 bg-noche/70 px-4 py-3 text-[0.6875rem] text-gris">
              Testimonio escrito · sin registro fotográfico
            </span>
          </>
        )}
        {/* Marco rojo al pasar el cursor */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border border-rojo/0 transition-colors duration-300 group-hover:border-rojo/70"
        />
      </motion.div>
    </motion.div>
  );
}
