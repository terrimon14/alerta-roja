"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { infiltrado } from "@/content/desde-adentro";
import { Contador } from "@/components/radiografia/Contador";
import { RAYADO } from "@/components/radiografia/InfografiaCobro";
import { Difuminado } from "@/components/motion/Difuminado";

/*
 * Infografía del caso de «El infiltrado»: el recorrido del precio de la botella de vino.
 * Codificación (la misma de «Radiografía del cobro»): carbón = precio de compra,
 * rojo = diferencia en el producto, rayado = cobro por delivery.
 * Al señalar una etapa (puntero, foco o toque) se resaltan los tramos que la componen.
 */

type Tramo = "compra" | "diferencia" | "delivery";
type Etapa = "compra" | "producto" | "delivery" | "total";

const c = infiltrado.cifras;
const ESCALA = c.total; // la barra más larga (60 Bs) ocupa el 100 %

const tramosDeEtapa: Record<Etapa, Tramo[]> = {
  compra: ["compra"],
  producto: ["compra", "diferencia"],
  delivery: ["delivery"],
  total: ["compra", "diferencia", "delivery"],
};

const estiloTramo: Record<Tramo, string> = {
  compra: "bg-carbon text-blanco",
  diferencia: "bg-rojo text-noche",
  delivery: `${RAYADO} text-carbon`,
};

const etapas: { id: Etapa; paso: string; titulo: string; valor: number; detalle: ReactNode; muestra: Tramo[] }[] = [
  { id: "compra", paso: "01", titulo: "Precio de compra", valor: c.compra, detalle: "Lo que costó la botella en la tienda.", muestra: ["compra"] },
  {
    id: "producto",
    paso: "02",
    titulo: "Precio cobrado por el producto",
    valor: c.producto,
    detalle: (
      <>
        <span className="font-semibold text-rojo-oscuro">+{c.diferencia} Bs</span> sobre el precio de compra.
      </>
    ),
    muestra: ["compra", "diferencia"],
  },
  { id: "delivery", paso: "03", titulo: "Cobro por delivery", valor: c.delivery, detalle: "Tarifa por el servicio de entrega.", muestra: ["delivery"] },
  {
    id: "total",
    paso: "04",
    titulo: "Total pagado por el cliente",
    valor: c.total,
    detalle: `${c.producto} Bs del producto + ${c.delivery} Bs de delivery.`,
    muestra: ["compra", "diferencia", "delivery"],
  },
];

/** Signo entre etapas: → + → (el recorrido 35 → 50 + 10 → 60). */
const conectores = ["→", "+", "→"];

export function RutaDelPrecio() {
  const [foco, setFoco] = useState<Etapa | null>(null);
  const [fijada, setFijada] = useState<Etapa | null>(null);
  const activa = foco ?? fijada;
  const resaltados = activa ? tramosDeEtapa[activa] : null;
  const atenuado = (t: Tramo) => !!resaltados && !resaltados.includes(t);

  return (
    <div className="flex flex-col gap-[clamp(2.5rem,5vw,3.5rem)]">
      {/* Recorrido: 35 → 50 + 10 → 60 */}
      <ol
        aria-label={`Recorrido del precio: ${c.compra} Bs, ${c.producto} Bs más ${c.delivery} Bs, ${c.total} Bs`}
        className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch lg:gap-3"
        onMouseLeave={() => setFoco(null)}
      >
        {etapas.map((e, i) => {
          const esTotal = e.id === "total";
          const marcada = activa === e.id;
          return (
            <li key={e.id} className="contents">
              <Difuminado retardo={i * 0.1} className="flex">
                <button
                  type="button"
                  aria-pressed={fijada === e.id}
                  onMouseEnter={() => setFoco(e.id)}
                  onFocus={() => setFoco(e.id)}
                  onBlur={() => setFoco(null)}
                  onClick={() => setFijada((f) => (f === e.id ? null : e.id))}
                  className={`flex w-full flex-col gap-3 border-2 p-4 text-left transition-[border-color,background-color,transform] duration-300 ease-[var(--ease-out)] motion-safe:hover:-translate-y-0.5 md:p-5 ${
                    esTotal ? "bg-carbon text-blanco" : "bg-blanco text-carbon"
                  } ${marcada ? "border-rojo" : esTotal ? "border-carbon" : "border-carbon/15 hover:border-carbon/45"}`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className={`font-mono text-[0.75rem] tracking-[0.12em] uppercase ${esTotal ? "text-gris" : "text-carbon/70"}`}>
                      {e.paso} · {e.titulo}
                    </span>
                    <span aria-hidden="true" className="flex h-2.5 w-10 shrink-0 gap-[2px]">
                      {e.muestra.map((t) => (
                        <span key={t} className={`flex-1 rounded-[1px] ${estiloTramo[t].split(" ")[0]}`} />
                      ))}
                    </span>
                  </span>
                  <span
                    className={`font-display text-[clamp(2.75rem,5vw,4rem)] leading-[0.85] font-extrabold ${
                      esTotal ? "text-rojo" : "text-carbon"
                    }`}
                  >
                    <Contador valor={e.valor} retardo={0.15 + i * 0.12} />
                    <span className="ml-1.5 text-[0.45em] font-bold">Bs</span>
                  </span>
                  <span className={`text-[0.9375rem] leading-snug ${esTotal ? "text-blanco/85" : "text-carbon/80"}`}>{e.detalle}</span>
                </button>
              </Difuminado>
              {i < conectores.length && (
                <span
                  aria-hidden="true"
                  className="flex items-center justify-center font-mono text-[1.75rem] leading-none font-medium text-rojo-oscuro max-lg:h-8 max-lg:rotate-90"
                >
                  {conectores[i]}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {/* Barras comparativas, en la misma escala */}
      <figure className="flex flex-col gap-6">
        <figcaption className="flex flex-wrap items-end justify-between gap-4">
          <span className="etiqueta text-rojo-oscuro">Lo que costó frente a lo que se pagó</span>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.8125rem] text-carbon/85" aria-label="Leyenda">
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="inline-block size-3.5 rounded-[2px] bg-carbon" /> Precio de compra
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="inline-block size-3.5 rounded-[2px] bg-rojo" /> Diferencia en el producto
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className={`inline-block size-3.5 rounded-[2px] ${RAYADO}`} /> Cobro por delivery
            </li>
          </ul>
        </figcaption>

        <Barra
          etiqueta="En la tienda"
          total={c.compra}
          tramos={[{ id: "compra", valor: c.compra }]}
          atenuado={atenuado}
        />
        <Barra
          etiqueta="Pagado por el cliente"
          total={c.total}
          tramos={[
            { id: "compra", valor: c.compra },
            { id: "diferencia", valor: c.diferencia },
            { id: "delivery", valor: c.delivery },
          ]}
          atenuado={atenuado}
          retardo={0.2}
        />
        <p className="sr-only">
          En la tienda la botella costó {c.compra} Bs. El cliente pagó {c.total} Bs: {c.compra} Bs del precio de compra, {c.diferencia} Bs de
          diferencia en el producto y {c.delivery} Bs por delivery.
        </p>
      </figure>

      {/* Lectura correcta de la diferencia */}
      <Difuminado className="grid gap-6 border-t-2 border-carbon pt-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
        <p className="flex items-baseline gap-3 font-display font-extrabold text-carbon">
          <span className="text-[clamp(2.5rem,4vw,3.25rem)] leading-none">
            {c.diferencia} <span className="text-[0.5em]">Bs</span>
          </span>
          <span className="font-mono text-[1.25rem] font-medium text-rojo-oscuro">+</span>
          <span className="text-[clamp(2.5rem,4vw,3.25rem)] leading-none">
            {c.delivery} <span className="text-[0.5em]">Bs</span>
          </span>
        </p>
        <p className="max-w-[62ch] font-mono text-[0.875rem] leading-relaxed text-carbon/85">
          El cliente pagó {c.total - c.compra} Bs más de lo que costó la botella en la tienda: {c.diferencia} Bs de diferencia en el precio
          del producto y {c.delivery} Bs por el servicio de delivery.{" "}
          <span className="text-rojo-oscuro">No es una ganancia neta del repartidor:</span> no se conocen sus otros gastos.
        </p>
      </Difuminado>
    </div>
  );
}

function Barra({
  etiqueta,
  total,
  tramos,
  atenuado,
  retardo = 0,
}: {
  etiqueta: string;
  total: number;
  tramos: { id: Tramo; valor: number }[];
  atenuado: (t: Tramo) => boolean;
  retardo?: number;
}) {
  const reducir = useReducedMotion();
  return (
    <div className="grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center sm:gap-5">
      <p className="flex items-baseline justify-between gap-3 sm:flex-col sm:items-start sm:gap-0.5">
        <span className="font-mono text-[0.75rem] tracking-[0.1em] text-carbon/75 uppercase">{etiqueta}</span>
        <span className="font-display text-[1.75rem] leading-none font-extrabold text-carbon">{total} Bs</span>
      </p>
      <motion.div
        aria-hidden="true"
        className="flex h-12 origin-left gap-[2px] md:h-14"
        style={{ width: `${(total / ESCALA) * 100}%` }}
        initial={{ scaleX: 0 }}
        whileInView={{
          scaleX: 1,
          transition: reducir ? { duration: 0 } : { duration: 1, ease: [0.23, 1, 0.32, 1], delay: retardo },
        }}
        viewport={{ once: true, amount: 0.8 }}
      >
        {tramos.map((t) => (
          <div
            key={t.id}
            className={`flex min-w-0 items-center justify-center font-mono text-[0.8125rem] font-medium transition-opacity duration-300 first:rounded-l-[3px] last:rounded-r-[3px] ${
              estiloTramo[t.id]
            } ${atenuado(t.id) ? "opacity-25" : "opacity-100"}`}
            style={{ width: `${(t.valor / total) * 100}%` }}
          >
            {t.id === "delivery" ? (
              <span className="bg-blanco px-1 text-carbon">{t.valor}</span>
            ) : (
              t.valor
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
