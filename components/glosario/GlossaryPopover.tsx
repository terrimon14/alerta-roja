"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

const sinSuscripcion = () => () => {};
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { anclaTermino, getTermino } from "@/content/glosario";
import type { GlosarioAbierto } from "./GlossaryProvider";

const MARGEN = 12; // distancia mínima a los bordes de la pantalla
const SEPARACION = 10; // distancia entre la palabra y la ventana

type Posicion = { top: number; left: number; flecha: number; lado: "abajo" | "arriba" };

function calcular(ancla: HTMLElement, ventana: HTMLElement): Posicion | null {
  const r = ancla.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) * 16 || 64;
  // La palabra salió de la pantalla → cerrar
  if (r.bottom < navH || r.top > vh) return null;
  const w = ventana.offsetWidth;
  const h = ventana.offsetHeight;
  const espacioAbajo = vh - r.bottom - SEPARACION - MARGEN;
  const espacioArriba = r.top - navH - SEPARACION - MARGEN;
  const lado = espacioAbajo >= h || espacioAbajo >= espacioArriba ? "abajo" : "arriba";
  const top = lado === "abajo" ? r.bottom + SEPARACION : r.top - SEPARACION - h;
  const centro = r.left + r.width / 2;
  const left = Math.min(Math.max(centro - w / 2, MARGEN), vw - w - MARGEN);
  const flecha = Math.min(Math.max(centro - left, 16), w - 16);
  return { top, left, flecha, lado };
}

export function GlossaryPopover({
  abierto,
  cerrar,
}: {
  abierto: GlosarioAbierto;
  cerrar: (devolverFoco?: boolean) => void;
}) {
  // true solo en el navegador (el portal necesita document.body)
  const montado = useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );
  if (!montado) return null;
  return createPortal(
    <AnimatePresence>
      {abierto && <Ventana key={abierto.instancia} abierto={abierto} cerrar={cerrar} />}
    </AnimatePresence>,
    document.body,
  );
}

function Ventana({ abierto, cerrar }: { abierto: NonNullable<GlosarioAbierto>; cerrar: (f?: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState<Posicion | null>(null);
  const reducir = useReducedMotion();
  const termino = getTermino(abierto.id);

  const reposicionar = useCallback(() => {
    if (!ref.current) return;
    const p = calcular(abierto.ancla, ref.current);
    if (!p) cerrar(false);
    else setPos(p);
  }, [abierto.ancla, cerrar]);

  useLayoutEffect(() => {
    reposicionar();
  }, [reposicionar]);

  // Seguir la palabra mientras se hace scroll o cambia el tamaño de la ventana
  useEffect(() => {
    let raf = 0;
    const programar = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(reposicionar);
    };
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", programar);
      window.removeEventListener("resize", programar);
    };
  }, [reposicionar]);

  // Clic o toque fuera, y tecla Escape
  useEffect(() => {
    const fuera = (e: PointerEvent) => {
      const t = e.target as Node;
      if (ref.current?.contains(t) || abierto.ancla.contains(t)) return;
      cerrar(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar(true);
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, [abierto.ancla, cerrar]);

  // Si se abrió con teclado, el foco pasa a la ventana
  useEffect(() => {
    if (abierto.porTeclado) cerrarRef.current?.focus({ preventScroll: true });
  }, [abierto.porTeclado]);

  const desdeY = pos?.lado === "arriba" ? 6 : -6;

  return (
    <motion.div
      ref={ref}
      id="ventana-glosario"
      role="dialog"
      aria-modal="false"
      aria-labelledby="ventana-glosario-titulo"
      className="fixed z-[70] w-[min(22rem,calc(100vw-24px))] border border-gris/25 bg-carbon text-blanco shadow-[0_18px_50px_-10px_rgb(0_3_7/0.85)]"
      style={{
        top: pos?.top ?? -9999,
        left: pos?.left ?? -9999,
        transformOrigin: pos ? `${pos.flecha}px ${pos.lado === "abajo" ? "0%" : "100%"}` : undefined,
        visibility: pos ? "visible" : "hidden",
      }}
      initial={reducir ? { opacity: 0 } : { opacity: 0, y: desdeY, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducir ? { opacity: 0 } : { opacity: 0, y: desdeY / 2, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      onKeyDown={(e) => {
        // El foco no sale de la ventana con Tab mientras esté abierta por teclado
        if (e.key !== "Tab" || !ref.current) return;
        const focos = ref.current.querySelectorAll<HTMLElement>("a,button");
        const primero = focos[0];
        const ultimo = focos[focos.length - 1];
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primero.focus();
        }
      }}
    >
      {pos && (
        <span
          aria-hidden="true"
          className={`absolute size-3 rotate-45 border-gris/25 bg-carbon ${
            pos.lado === "abajo" ? "-top-[7px] border-t border-l" : "-bottom-[7px] border-b border-r"
          }`}
          style={{ left: pos.flecha - 6 }}
        />
      )}
      <div className="relative flex flex-col gap-3 p-5 pr-14">
        <span className="etiqueta text-[0.75rem] text-rojo">Glosario</span>
        <h2 id="ventana-glosario-titulo" className="titular text-[2rem] text-blanco">
          {termino?.termino ?? abierto.id}
        </h2>
        {termino?.definicion ? (
          <p className="text-[1.0625rem] leading-relaxed text-blanco/90">{termino.definicion}</p>
        ) : (
          <p className="text-[1.0625rem] leading-relaxed text-gris">
            <span className="font-mono text-[0.8125rem] uppercase tracking-[0.1em] text-rojo">Definición pendiente.</span>{" "}
            {termino?.fuente ? "El glosario remite a la fuente original:" : "El equipo aún no entregó la definición de este término."}
          </p>
        )}
        {termino?.fuente && (
          <a
            href={termino.fuente}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all font-mono text-[0.8125rem] leading-relaxed text-blanco underline decoration-rojo underline-offset-4 hover:text-rojo"
          >
            {termino.fuente.replace(/^https?:\/\/(www\.)?/, "")}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        )}
        <Link
          href={`/glosario#${anclaTermino(abierto.id)}`}
          className="etiqueta mt-1 inline-flex min-h-10 items-center gap-2 self-start text-[0.75rem] text-gris underline decoration-rojo underline-offset-4 transition-colors hover:text-blanco"
        >
          Ver glosario completo <span aria-hidden="true">→</span>
        </Link>
        <button
          ref={cerrarRef}
          type="button"
          onClick={() => cerrar(true)}
          aria-label="Cerrar definición"
          className="absolute top-3 right-3 flex size-10 items-center justify-center text-gris transition-colors hover:bg-noche hover:text-blanco"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}
