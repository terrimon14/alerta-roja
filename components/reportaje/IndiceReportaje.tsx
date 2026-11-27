"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { EntradaIndice } from "@/content/estructura";

/**
 * Detecta qué parte del reportaje se está leyendo: la que cruza una línea
 * imaginaria a ~38 % de la altura de la pantalla.
 */
function useParteActiva(ids: string[]) {
  const [activa, setActiva] = useState<string | null>(null);
  useEffect(() => {
    const elementos = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActiva(e.target.id);
      },
      { rootMargin: "-38% 0px -61% 0px" },
    );
    elementos.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [ids]);
  return activa;
}

const num = (n: number | null) => (n === null ? "—" : String(n).padStart(2, "0"));

type Props = { entradas: EntradaIndice[] };

/** Índice lateral (escritorio): fijo junto al texto, marca la sección en lectura. */
export function IndiceLateral({ entradas }: Props) {
  const ids = useIdsEstables(entradas);
  const activa = useParteActiva(ids);
  const iActiva = ids.indexOf(activa ?? "");
  const reducir = useReducedMotion();

  return (
    <nav aria-label="Contenido del reportaje" className="flex flex-col gap-5">
      <p className="etiqueta text-carbon/70">Contenido del reportaje</p>
      <ol className="flex flex-col border-l border-carbon/15">
        {entradas.map((e, i) => {
          const actual = e.id === activa;
          const leida = iActiva > i;
          return (
            <li key={e.id} className="relative">
              {actual && (
                <motion.span
                  layoutId="indice-activo"
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 -left-px w-[3px] bg-rojo"
                  transition={reducir ? { duration: 0 } : { type: "spring", duration: 0.4, bounce: 0.1 }}
                />
              )}
              <a
                href={`#${e.id}`}
                aria-current={actual ? "location" : undefined}
                className={`grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 py-2 pl-4 font-display text-[1rem] leading-[1.15] font-semibold uppercase tracking-[0.02em] transition-colors duration-200 ${
                  actual ? "text-carbon" : leida ? "text-carbon/55 hover:text-carbon" : "text-carbon/75 hover:text-carbon"
                }`}
              >
                <span className={`font-mono text-[0.75rem] leading-[1.5] font-normal ${actual ? "text-rojo" : "text-carbon/50"}`}>
                  {num(e.numero)}
                </span>
                <span>{e.corta}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Índice móvil: barra fija bajo el menú principal que se despliega. */
export function IndiceMovil({ entradas }: Props) {
  const ids = useIdsEstables(entradas);
  const activa = useParteActiva(ids);
  const actual = entradas.find((e) => e.id === activa);
  const [abierto, setAbierto] = useState(false);
  const reducir = useReducedMotion();
  const idPanel = useId();
  const contRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (!contRef.current?.contains(e.target as Node)) setAbierto(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, [abierto]);

  return (
    <div ref={contRef} className="sticky top-[var(--nav-h)] z-30 lg:hidden">
      <div className="border-b border-carbon/15 bg-blanco/95 backdrop-blur-sm">
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls={idPanel}
          onClick={() => setAbierto((v) => !v)}
          className="gutter flex min-h-13 w-full items-center justify-between gap-4 py-2 text-left text-carbon"
        >
          <span className="flex min-w-0 flex-col">
            <span className="etiqueta text-[0.6875rem] text-carbon/70">Contenido del reportaje</span>
            <span className="truncate font-display text-[1.0625rem] leading-tight font-bold uppercase">
              {actual ? (
                <>
                  {actual.numero !== null && <span className="mr-2 font-mono text-[0.8125rem] font-normal text-rojo">{num(actual.numero)}</span>}
                  {actual.corta}
                </>
              ) : (
                "Índice"
              )}
            </span>
          </span>
          <span aria-hidden="true" className={`text-sm text-rojo transition-transform duration-200 ${abierto ? "rotate-180" : ""}`}>
            ▾
          </span>
        </button>
      </div>
      <AnimatePresence>
        {abierto && (
          <motion.nav
            id={idPanel}
            aria-label="Contenido del reportaje"
            data-lenis-prevent
            className="absolute inset-x-0 top-full max-h-[70svh] overflow-y-auto overscroll-contain border-b border-carbon/15 bg-blanco shadow-[0_24px_40px_-16px_rgb(0_3_7/0.45)]"
            initial={reducir ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <ol className="gutter py-2">
              {entradas.map((e) => {
                const esActual = e.id === activa;
                return (
                  <li key={e.id} className="border-b border-carbon/10 last:border-0">
                    <a
                      href={`#${e.id}`}
                      aria-current={esActual ? "location" : undefined}
                      onClick={() => setAbierto(false)}
                      className={`grid min-h-12 grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-2 py-3 text-[1rem] leading-snug ${
                        esActual ? "text-carbon" : "text-carbon/80"
                      }`}
                    >
                      <span className={`font-mono text-[0.8125rem] ${esActual ? "text-rojo" : "text-carbon/50"}`}>{num(e.numero)}</span>
                      <span className={esActual ? "font-semibold" : undefined}>{e.etiqueta}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de ids con identidad estable entre renders (las entradas llegan del servidor). */
function useIdsEstables(entradas: EntradaIndice[]) {
  const [ids] = useState(() => entradas.map((e) => e.id));
  return ids;
}
