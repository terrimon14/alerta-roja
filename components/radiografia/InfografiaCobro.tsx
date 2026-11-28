"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { casos, type CasoCobro } from "@/content/radiografia";
import { Difuminado } from "@/components/motion/Difuminado";
import { Contador } from "./Contador";
import { IlustracionProducto } from "./IlustracionProducto";

/* Codificación de los tramos (paleta de Alerta Roja + textura para no depender del color):
   carbón = precio original · rojo = incremento · rayado = tarifa de delivery */
export const RAYADO = "bg-[repeating-linear-gradient(135deg,var(--color-carbon)_0_2px,var(--color-gris)_2px_7px)]";
const n2 = (n: number) => String(n).padStart(2, "0");

/** Barra que crece desde la izquierda al entrar en pantalla (solo transform). */
function Tramo({ className, ancho, titulo, retardo = 0, children }: { className: string; ancho: number; titulo: string; retardo?: number; children?: ReactNode }) {
  const reducir = useReducedMotion();
  return (
    <motion.div
      title={titulo}
      className={`relative flex h-full min-w-0 origin-left items-center overflow-hidden first:rounded-l-[4px] last:rounded-r-[4px] ${className}`}
      style={{ width: `${ancho}%` }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1, transition: reducir ? { duration: 0 } : { duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: retardo } }}
      viewport={{ once: true, amount: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

export function Leyenda({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.8125rem] text-carbon/85 ${className}`} aria-label="Leyenda">
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="inline-block size-3.5 rounded-[2px] bg-carbon" /> Precio original
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="inline-block size-3.5 rounded-[2px] bg-rojo" /> Incremento aplicado
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className={`inline-block size-3.5 rounded-[2px] ${RAYADO}`} /> Tarifa de delivery
      </li>
    </ul>
  );
}

/** Aclaración obligatoria junto a «TOTAL DE GANANCIA». */
export function AclaracionGanancia({ className = "" }: { className?: string }) {
  return (
    <p className={`max-w-[60ch] font-mono text-[0.8125rem] leading-relaxed text-carbon/80 ${className}`}>
      <span className="text-rojo-oscuro">«Total de ganancia»</span> es el ingreso adicional calculado: el incremento aplicado al
      producto más la tarifa de delivery. No es una ganancia neta comprobada: no descuenta los gastos de cada entrega, como el
      combustible o el mantenimiento de la motocicleta (ver{" "}
      <Link href="/reportaje#trabajar-sobre-dos-ruedas" className="underline decoration-rojo-oscuro underline-offset-4 hover:text-carbon">
        «Trabajar sobre dos ruedas»
      </Link>
      ).
    </p>
  );
}

export function InfografiaCobro() {
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const reducir = useReducedMotion();
  const caso = casos[sel];

  const elegir = (i: number, enfocar = false) => {
    setSel(i);
    if (enfocar) tabs.current[i]?.focus();
  };
  const teclado = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const ult = casos.length - 1;
    const destino =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? (i === ult ? 0 : i + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i === 0 ? ult : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? ult
      : null;
    if (destino === null) return;
    e.preventDefault();
    elegir(destino, true);
  };

  return (
    <div className="flex flex-col gap-[clamp(3rem,6vw,5rem)]">
      {/* Selector de casos */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Difuminado as="p" className="etiqueta text-rojo-oscuro">
            Elige un caso
          </Difuminado>
          <Leyenda />
        </div>
        <div role="tablist" aria-label="Casos de la radiografía del cobro" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {casos.map((c, i) => {
            const activo = i === sel;
            return (
              <Difuminado key={c.id} retardo={i * 0.08}>
                <button
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={activo}
                  aria-controls="panel-caso"
                  tabIndex={activo ? 0 : -1}
                  onClick={() => elegir(i)}
                  onKeyDown={(e) => teclado(e, i)}
                  className={`group flex h-full w-full flex-col gap-3 border-2 p-2.5 text-left transition-[transform,border-color,background-color] duration-300 ease-[var(--ease-out)] motion-safe:hover:-translate-y-1 md:p-3 ${
                    activo ? "border-rojo bg-carbon text-blanco" : "border-carbon/15 bg-blanco text-carbon hover:border-carbon/50"
                  }`}
                >
                  <IlustracionProducto caso={c} compacta className="aspect-[4/3] w-full" />
                  <span className={`font-mono text-[0.75rem] tracking-[0.12em] uppercase ${activo ? "text-gris" : "text-carbon/70"}`}>
                    Caso {n2(c.numero)}
                  </span>
                  <span className="titular text-[clamp(1.25rem,2vw,1.75rem)] leading-[0.95]">{c.titulo}</span>
                  <span className="mt-auto flex flex-col gap-2">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className={`font-mono text-[0.6875rem] tracking-[0.08em] uppercase ${activo ? "text-gris" : "text-carbon/70"}`}>
                        Total de ganancia
                      </span>
                      <span className={`font-display text-[1.75rem] leading-none font-extrabold whitespace-nowrap ${activo ? "text-rojo" : "text-rojo-oscuro"}`}>
                        {c.total} Bs
                      </span>
                    </span>
                    <span aria-hidden="true" className="flex h-2 gap-[2px]">
                      <span className="rounded-l-[2px] bg-rojo" style={{ width: `${(c.incremento / c.total) * 100}%` }} />
                      <span className={`rounded-r-[2px] ${RAYADO}`} style={{ width: `${(c.delivery / c.total) * 100}%` }} />
                    </span>
                  </span>
                </button>
              </Difuminado>
            );
          })}
        </div>
      </div>

      {/* Desglose del caso elegido */}
      <div ref={panel} className="scroll-mt-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={caso.id}
            role="tabpanel"
            id="panel-caso"
            aria-labelledby={`tab-${caso.id}`}
            initial={reducir ? { opacity: 0 } : { opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reducir ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.18 } }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          >
            <PanelCaso caso={caso} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Los cuatro casos, lado a lado */}
      <Comparativa
        alElegir={(i) => {
          setSel(i);
          panel.current?.scrollIntoView({ behavior: reducir ? "auto" : "smooth", block: "start" });
          tabs.current[i]?.focus({ preventScroll: true });
        }}
        seleccionado={sel}
      />
    </div>
  );
}

function PanelCaso({ caso: c }: { caso: CasoCobro }) {
  const u = c.unidades;
  const destacarComparacion = c.id === "cervezas";
  const pctOriginal = (c.original / c.cobrado) * 100;
  const pctIncremento = (c.incremento / c.cobrado) * 100;

  return (
    <article className="grid gap-10 border-t-2 border-carbon pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:pt-10">
      {/* Identificación del caso */}
      <div className="flex flex-col gap-5 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
        <p className="font-mono text-[0.8125rem] tracking-[0.12em] text-carbon/70 uppercase">
          Caso {n2(c.numero)} de {n2(casos.length)}
        </p>
        <h3 className="titular text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.9] text-carbon">{c.titulo}</h3>
        <IlustracionProducto caso={c} className="group aspect-[16/9] w-full lg:aspect-[4/3]" />
        <p className="max-w-[46ch] font-serif text-[1.1875rem] leading-[1.6] text-carbon/90">{c.contexto}</p>
      </div>

      <div className="flex min-w-0 flex-col gap-10">
        {/* 1 · Precio del producto */}
        <section aria-labelledby={`h-precio-${c.id}`} className="flex flex-col gap-5">
          <h4 id={`h-precio-${c.id}`} className="etiqueta text-rojo-oscuro">
            1 · Precio del producto
          </h4>

          {destacarComparacion && (
            <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 font-display font-extrabold leading-none text-carbon">
              <span className="text-[clamp(3.5rem,8vw,6.5rem)]">
                <Contador valor={c.original} /> <span className="text-[0.45em]">Bs</span>
              </span>
              <span aria-hidden="true" className="text-[clamp(2rem,4vw,3rem)] text-rojo">
                →
              </span>
              <span className="sr-only">pasó a</span>
              <span className="text-[clamp(3.5rem,8vw,6.5rem)] text-rojo">
                <Contador valor={c.cobrado} retardo={0.2} /> <span className="text-[0.45em]">Bs</span>
              </span>
            </p>
          )}

          {/* Barras: original y cobrado, en la misma escala */}
          <div className="flex flex-col gap-4">
            <FilaBarra etiqueta={c.etiquetas.original} formula={u ? `${u.cantidad} × ${u.precioOriginal} Bs` : undefined} valor={c.original}>
              <Tramo className="bg-carbon" ancho={pctOriginal} titulo={`${c.etiquetas.original}: ${c.original} Bs`} />
            </FilaBarra>
            <FilaBarra etiqueta={c.etiquetas.cobrado} formula={u ? `${u.cantidad} × ${u.precioCobrado} Bs` : undefined} valor={c.cobrado} rojo>
              <Tramo className="bg-carbon" ancho={pctOriginal - 0.4} titulo={`Parte del precio original: ${c.original} Bs`} retardo={0.1} />
              <Tramo className="bg-rojo" ancho={pctIncremento} titulo={`${c.etiquetas.incremento}: ${c.incremento} Bs`} retardo={0.35}>
                <span className="ml-auto pr-2 font-mono text-[0.75rem] font-medium text-blanco">+{c.incremento}</span>
              </Tramo>
            </FilaBarra>
          </div>

          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-4 border-rojo pl-4">
            <span className="etiqueta text-carbon/75">{c.etiquetas.incremento}</span>
            <span className="font-mono text-[1rem] text-carbon">
              {c.cobrado} Bs − {c.original} Bs ={" "}
              <strong className="font-display text-[1.75rem] font-extrabold text-rojo-oscuro">
                <Contador valor={c.incremento} retardo={0.3} /> Bs
              </strong>
            </span>
          </p>
        </section>

        {/* 2 · Cómo se obtiene el total adicional */}
        <section aria-labelledby={`h-total-${c.id}`} className="flex flex-col gap-5">
          <h4 id={`h-total-${c.id}`} className="etiqueta text-rojo-oscuro">
            2 · Cómo se obtiene el total adicional
          </h4>
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.25fr)] sm:gap-3">
            <Operando etiqueta={c.etiquetas.incremento} valor={c.incremento} muestra="bg-rojo" />
            <Signo>+</Signo>
            <Operando etiqueta="Tarifa de delivery" valor={c.delivery} muestra={RAYADO} />
            <Signo className="col-span-3 justify-self-center sm:col-span-1">=</Signo>
            <div className="col-span-3 flex flex-col justify-between gap-2 bg-carbon p-4 text-blanco sm:col-span-1">
              <span className="font-mono text-[0.75rem] tracking-[0.1em] text-gris uppercase">Total de ganancia</span>
              <span className="font-display text-[clamp(2.75rem,5vw,4rem)] leading-none font-extrabold text-rojo">
                <Contador valor={c.total} retardo={0.4} /> <span className="text-[0.5em]">Bs</span>
              </span>
              <span className="font-mono text-[0.6875rem] leading-snug text-gris">Ingreso adicional calculado, no beneficio neto</span>
            </div>
          </div>

          {/* Composición del total: qué parte es incremento y qué parte es delivery */}
          <div className="flex flex-col gap-2">
            <div className="flex h-10 gap-[2px]" role="img" aria-label={`De los ${c.total} Bs, ${c.incremento} Bs son incremento del producto y ${c.delivery} Bs son tarifa de delivery.`}>
              <Tramo className="bg-rojo" ancho={(c.incremento / c.total) * 100} titulo={`Incremento: ${c.incremento} Bs`} retardo={0.2}>
                <span className="pl-3 font-mono text-[0.8125rem] font-medium whitespace-nowrap text-blanco">{c.incremento} Bs</span>
              </Tramo>
              <Tramo className={RAYADO} ancho={(c.delivery / c.total) * 100} titulo={`Tarifa de delivery: ${c.delivery} Bs`} retardo={0.45}>
                <span className="ml-2 bg-blanco/90 px-1.5 font-mono text-[0.8125rem] font-medium whitespace-nowrap text-carbon">{c.delivery} Bs</span>
              </Tramo>
            </div>
            <p className="flex justify-between font-mono text-[0.75rem] text-carbon/70">
              <span>Producto (incremento)</span>
              <span>Servicio de entrega</span>
            </p>
          </div>
        </section>

        {/* 3 · Explicación (texto del material) */}
        <section aria-labelledby={`h-expl-${c.id}`} className="flex flex-col gap-3">
          <h4 id={`h-expl-${c.id}`} className="etiqueta text-rojo-oscuro">
            3 · En resumen
          </h4>
          <p className="max-w-[62ch] font-serif text-[1.1875rem] leading-[1.65] text-carbon">{c.explicacion}</p>
          <AclaracionGanancia className="mt-2" />
        </section>
      </div>
    </article>
  );
}

function FilaBarra({ etiqueta, formula, valor, rojo, children }: { etiqueta: string; formula?: string; valor: number; rojo?: boolean; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-2 sm:grid-cols-[11rem_minmax(0,1fr)_6.5rem] sm:items-center">
      <span className="flex flex-col">
        <span className="font-mono text-[0.8125rem] text-carbon">{etiqueta}</span>
        {formula && <span className="font-mono text-[0.75rem] text-carbon/65">{formula}</span>}
      </span>
      <div className="col-span-2 flex h-9 gap-[2px] sm:order-none sm:col-span-1 max-sm:order-last" aria-hidden="true">
        {children}
      </div>
      <span
        className={`text-right font-display text-[1.75rem] leading-none font-extrabold whitespace-nowrap ${rojo ? "text-rojo-oscuro" : "text-carbon"}`}
      >
        <Contador valor={valor} /> Bs
      </span>
    </div>
  );
}

function Operando({ etiqueta, valor, muestra }: { etiqueta: string; valor: number; muestra: string }) {
  return (
    <div className="flex flex-col justify-between gap-2 border border-carbon/20 bg-blanco p-3 sm:p-4">
      <span className="flex items-center gap-2 font-mono text-[0.75rem] leading-tight text-carbon/80">
        <span aria-hidden="true" className={`inline-block size-3 shrink-0 rounded-[2px] ${muestra}`} />
        {etiqueta}
      </span>
      <span className="font-display text-[clamp(2rem,3.5vw,2.75rem)] leading-none font-extrabold text-carbon">
        <Contador valor={valor} retardo={0.2} /> <span className="text-[0.5em]">Bs</span>
      </span>
    </div>
  );
}

function Signo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center justify-center font-display text-[2rem] font-light text-carbon/60 ${className}`}>
      {children}
    </span>
  );
}

/**
 * Los cuatro casos en una misma escala: cada barra es el total adicional, dividido
 * en incremento del producto (rojo) y tarifa de delivery (rayado). Con `alElegir`,
 * cada fila abre el desglose del caso; con `enlace`, lleva a la página del diagrama.
 */
export function Comparativa({ alElegir, seleccionado, enlace, tono = "papel" }: { alElegir?: (i: number) => void; seleccionado?: number; enlace?: string; tono?: "papel" | "noche" }) {
  const max = Math.max(...casos.map((c) => c.total));
  const papel = tono === "papel";
  return (
    <figure className="flex flex-col gap-5">
      <figcaption className="flex flex-col gap-2">
        <span className={`etiqueta ${papel ? "text-rojo-oscuro" : "text-rojo"}`}>Los cuatro casos, en la misma escala</span>
        <span className={`max-w-[60ch] text-[1.0625rem] leading-relaxed ${papel ? "text-carbon/85" : "text-blanco/85"}`}>
          Cada barra es el total adicional de un pedido: qué parte viene del incremento del producto y qué parte de la tarifa de delivery.
        </span>
      </figcaption>
      <ol className="flex flex-col gap-3">
        {casos.map((c, i) => {
          const contenido = (
            <>
              <span className="flex min-w-0 flex-col">
                <span className={`font-mono text-[0.75rem] ${papel ? "text-carbon/65" : "text-gris"}`}>Caso {n2(c.numero)}</span>
                <span className={`font-display text-[1.125rem] leading-tight font-bold uppercase ${papel ? "text-carbon" : "text-blanco"}`}>{c.producto}</span>
              </span>
              <span className="col-span-2 flex h-8 min-w-0 gap-[2px] max-sm:order-last sm:col-span-1" aria-hidden="true">
                <span className="flex h-full" style={{ width: `${(c.total / max) * 100}%` }}>
                  <Tramo className="bg-rojo" ancho={(c.incremento / c.total) * 100} titulo={`Incremento: ${c.incremento} Bs`} retardo={i * 0.08}>
                    <span className="pl-2 font-mono text-[0.75rem] font-medium whitespace-nowrap text-blanco">{c.incremento}</span>
                  </Tramo>
                  <span className="w-[2px] shrink-0" />
                  <Tramo className={RAYADO} ancho={(c.delivery / c.total) * 100} titulo={`Tarifa de delivery: ${c.delivery} Bs`} retardo={0.15 + i * 0.08}>
                    <span className="ml-1.5 bg-blanco/90 px-1 font-mono text-[0.75rem] font-medium whitespace-nowrap text-carbon">{c.delivery}</span>
                  </Tramo>
                </span>
              </span>
              <span className={`text-right font-display text-[1.5rem] leading-none font-extrabold whitespace-nowrap ${papel ? "text-carbon" : "text-blanco"}`}>{c.total} Bs</span>
            </>
          );
          const clase = `grid w-full grid-cols-[minmax(0,1fr)_auto] items-end gap-x-3 gap-y-2 py-3 text-left sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_5rem] sm:items-center sm:gap-5 sm:py-2`;
          const texto = `Caso ${n2(c.numero)}, ${c.producto}: ${c.incremento} Bs de incremento más ${c.delivery} Bs de delivery, total ${c.total} Bs.`;
          return (
            <li key={c.id} className={`border-b ${papel ? "border-carbon/15" : "border-gris/20"}`}>
              {alElegir ? (
                <button
                  type="button"
                  onClick={() => alElegir(i)}
                  aria-label={`${texto} Ver el desglose.`}
                  className={`${clase} group transition-colors duration-200 ${seleccionado === i ? "bg-carbon/5" : "hover:bg-carbon/5"}`}
                >
                  {contenido}
                </button>
              ) : enlace ? (
                <Link href={enlace} aria-label={texto} className={`${clase} transition-opacity duration-200 hover:opacity-80`}>
                  {contenido}
                </Link>
              ) : (
                <div className={clase} aria-label={texto} role="group">
                  {contenido}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
