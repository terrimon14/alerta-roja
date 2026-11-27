"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { LetrasQueSeJuntan } from "./LetrasQueSeJuntan";
import { NombreAnimado } from "./NombreAnimado";

/**
 * Efectos de titular del sitio. Comparten lenguaje con ENTREVISTA, pero cada página
 * usa el suyo:
 * - "juntar"      letras que se juntan con rebote (Equipo)             → LetrasQueSeJuntan
 * - "caida"       letras que caen y rebotan (la «mochila» de la portada) → NombreAnimado
 * - "deslizar"    letras que llegan desplazadas y se asientan            → NombreAnimado
 * - "linea"       cada línea sube desde detrás de una máscara (Portada, Información)
 * - "barrido"     barrido horizontal de izquierda a derecha, como película (Audiovisual)
 * - "maquina"     letras que se escriben una a una con cursor rojo (Reportaje escrito)
 * - "ecualizador" letras que crecen desde la base como niveles de audio (Podcast)
 *
 * Todo anima solo transform, opacity y clip-path (sin saltos de diseño). El estado
 * inicial es idéntico en servidor y cliente. Con movimiento reducido no hay
 * desplazamientos: el texto aparece con un fundido. Los lectores de pantalla leen
 * el texto completo; las piezas animadas van ocultas para ellos.
 */
export type EfectoTitulo = "juntar" | "caida" | "deslizar" | "linea" | "barrido" | "maquina" | "ecualizador";

export type LineaTitulo = { texto: string; className?: string; efecto?: EfectoTitulo };

type Props = {
  /** una línea (texto) o varias, cada una con su clase y, si se quiere, su propio efecto */
  lineas: string | LineaTitulo[];
  efecto: EfectoTitulo;
  /** true: al montar (aperturas de página); false: al entrar en pantalla, una sola vez */
  alCargar?: boolean;
  retardo?: number;
  /** segundos entre una línea y la siguiente */
  escalon?: number;
  className?: string;
};

const EASE_SALIDA = [0.23, 1, 0.32, 1] as const;

export function TituloAnimado({ lineas, efecto, alCargar = false, retardo = 0, escalon = 0.14, className = "" }: Props) {
  const lista: LineaTitulo[] = typeof lineas === "string" ? [{ texto: lineas }] : lineas;
  return (
    // flex en columna: las líneas compensan la holgura de sus máscaras con márgenes
    // negativos, y en flex esos márgenes no colapsan (el interlineado queda intacto).
    <span className={`flex flex-col ${className}`}>
      {lista.map((l, i) => (
        <Linea key={i} linea={l} efecto={l.efecto ?? efecto} alCargar={alCargar} retardo={retardo + i * escalon} />
      ))}
    </span>
  );
}

function Linea({ linea, efecto, alCargar, retardo }: { linea: LineaTitulo; efecto: EfectoTitulo; alCargar: boolean; retardo: number }) {
  const reducir = useReducedMotion();
  const clase = `block ${linea.className ?? ""}`;
  const texto = linea.texto.normalize("NFC");

  if (efecto === "juntar") return <LetrasQueSeJuntan texto={texto} alCargar={alCargar} retardo={retardo} className={clase} />;
  if (efecto === "caida" || efecto === "deslizar")
    return (
      // En "caida" las letras bajan por detrás de una máscara (con holgura para tildes y
      // para el rebote), así no cruzan por encima de lo que hay sobre el titular.
      <span className={`${clase} ${efecto === "caida" ? "-mt-[0.28em] overflow-hidden pt-[0.28em] pb-[0.08em] -mb-[0.08em]" : ""}`}>
        <NombreAnimado texto={texto} estilo={efecto} alCargar={alCargar} retardo={retardo} />
      </span>
    );

  // El disparo va en un contenedor sin recorte: un elemento con clip-path cerrado
  // puede no notificarse nunca como visible.
  const disparo = alCargar ? { animate: "visible" } : { whileInView: "visible", viewport: { once: true, amount: 0.4 } };
  const fundido = (d = 0) => ({ duration: 0.5, ease: "easeOut" as const, delay: retardo + d });

  if (efecto === "linea" || efecto === "barrido") {
    const v: Variants =
      efecto === "linea"
        ? {
            oculto: { y: "105%", opacity: 0 },
            visible: reducir
              ? { y: "0%", opacity: 1, transition: { y: { duration: 0 }, opacity: fundido() } }
              : { y: "0%", opacity: 1, transition: { duration: 1, ease: EASE_SALIDA, delay: retardo } },
          }
        : {
            oculto: { clipPath: "inset(-20% 100% -20% 0%)", x: "-0.12em", opacity: 0 },
            visible: reducir
              ? { clipPath: "inset(-20% 0% -20% 0%)", x: 0, opacity: 1, transition: { clipPath: { duration: 0 }, x: { duration: 0 }, opacity: fundido() } }
              : {
                  clipPath: "inset(-20% 0% -20% 0%)",
                  x: 0,
                  opacity: 1,
                  transition: {
                    clipPath: { duration: 1.15, ease: [0.77, 0, 0.175, 1], delay: retardo },
                    x: { duration: 1.15, ease: [0.77, 0, 0.175, 1], delay: retardo },
                    opacity: { duration: 0.01, delay: retardo },
                  },
                },
          };
    return (
      <motion.span className={clase} initial="oculto" {...disparo}>
        <span className="sr-only">{texto}</span>
        {/* margen interno para que la máscara no corte tildes ni descendentes */}
        <span aria-hidden="true" className={`block ${efecto === "linea" ? "-my-[0.2em] overflow-hidden py-[0.2em]" : ""}`}>
          <motion.span variants={v} className="block will-change-transform">
            {texto}
          </motion.span>
        </span>
      </motion.span>
    );
  }

  // Efectos letra a letra propios: "maquina" y "ecualizador"
  const letras = [...texto];
  const palabras: { ch: string; i: number }[][] = [[]];
  letras.forEach((ch, i) => (ch === " " ? palabras.push([]) : palabras[palabras.length - 1].push({ ch, i })));

  const v: Variants =
    efecto === "maquina"
      ? {
          oculto: { opacity: 0 },
          visible: (i: number) => ({
            opacity: 1,
            transition: reducir ? fundido(i * 0.015) : { duration: 0.01, delay: retardo + i * 0.055 },
          }),
        }
      : {
          oculto: { scaleY: 0.08, y: "0.18em", opacity: 0 },
          visible: (i: number) => {
            const d = retardo + i * 0.035 + (Math.sin(i * 1.3) + 1) * 0.11;
            return reducir
              ? { scaleY: 1, y: 0, opacity: 1, transition: { scaleY: { duration: 0 }, y: { duration: 0 }, opacity: fundido(i * 0.02) } }
              : {
                  scaleY: 1,
                  y: 0,
                  opacity: 1,
                  transition: {
                    scaleY: { type: "spring", stiffness: 320, damping: 13, delay: d },
                    y: { type: "spring", stiffness: 320, damping: 16, delay: d },
                    opacity: { duration: 0.15, delay: d },
                  },
                };
          },
        };

  // Cursor de máquina de escribir: acompaña a la última letra escrita; al terminar
  // parpadea tres veces junto a la última letra y se apaga.
  const PASO = 0.055;
  const ultima = letras.length - 1;
  const cursor: Variants = {
    oculto: { opacity: 0 },
    visible: (i: number) => {
      if (reducir) return { opacity: 0 };
      // Sin `delay`: Framer aplica el primer fotograma clave durante la espera, así que
      // la espera se expresa como un tramo inicial en 0 dentro de la propia animación.
      const t = retardo + i * PASO;
      if (i < ultima) {
        // visible solo mientras esta es la última letra escrita (tras un espacio, la
        // siguiente letra llega un paso más tarde)
        const fin = t + PASO * (letras[i + 1] === " " ? 2 : 1);
        return { opacity: [0, 0, 1, 1, 0], transition: { duration: fin, times: [0, t / fin, t / fin, 0.999, 1], ease: "linear" } };
      }
      const D = t + 1.3;
      const k = (x: number) => (t + x * 1.3) / D;
      return {
        opacity: [0, 0, 1, 1, 0, 1, 0, 1, 0],
        transition: { duration: D, times: [0, t / D, t / D, k(0.25), k(0.37), k(0.5), k(0.62), k(0.75), 1], ease: "linear" },
      };
    },
  };

  return (
    <motion.span className={clase} initial="oculto" {...disparo}>
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {palabras.map((p, k) => (
          <span key={k}>
            {k > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {p.map(({ ch, i }) =>
                efecto === "maquina" ? (
                  <span key={i} className="relative inline-block">
                    <motion.span custom={i} variants={v} className="inline-block">
                      {ch}
                    </motion.span>
                    <motion.span
                      custom={i}
                      variants={cursor}
                      className="absolute top-[0.06em] left-full ml-[0.04em] h-[0.74em] w-[0.09em] bg-rojo"
                    />
                  </span>
                ) : (
                  <motion.span key={i} custom={i} variants={v} className="inline-block origin-bottom will-change-transform">
                    {ch}
                  </motion.span>
                ),
              )}
            </span>
          </span>
        ))}
      </span>
    </motion.span>
  );
}
