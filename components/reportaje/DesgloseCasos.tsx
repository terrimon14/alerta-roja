import { Revelar } from "@/components/motion/Revelar";
import { RevelarHorizontal } from "@/components/motion/RevelarHorizontal";

/**
 * Casos registrados durante el seguimiento (sección «El precio que cambia en el camino»).
 * Todas las cifras son las del informe; no se agrega ni se estima ningún dato.
 */
type Caso = {
  producto: string;
  lugar: string | null;
  precioReal: number;
  aproximado?: boolean;
  incremento: number;
  traslado: number | null;
};

const casos: Caso[] = [
  { producto: "Mandil o delantal", lugar: "Mercado 25 de Mayo", precioReal: 30, incremento: 15, traslado: 15 },
  { producto: "Hamburguesa", lugar: "Cerca de la plazuela Bush", precioReal: 12, incremento: 3, traslado: 10 },
  { producto: "Botella de vino", lugar: null, precioReal: 35, aproximado: true, incremento: 15, traslado: null },
  { producto: "Pedido de comida", lugar: "King Dom", precioReal: 117, incremento: 0, traslado: 15 },
];

const MAX = 132; // mayor total registrado (Bs 117 + Bs 15)

export function DesgloseCasos() {
  return (
    <figure className="my-16 border-y-2 border-carbon py-10 xl:-mx-16 2xl:-mx-28">
      <figcaption className="mb-8 flex flex-col gap-2">
        <span className="etiqueta text-rojo-oscuro">Radiografía de cuatro pedidos</span>
        <span className="titular text-[clamp(2rem,4vw,3rem)] text-carbon">Lo que costó y lo que se cobró</span>
      </figcaption>

      <ul className="flex flex-col gap-8">
        {casos.map((c, i) => {
          const pct = (v: number) => `${(v / MAX) * 100}%`;
          return (
            <li key={c.producto}>
              <Revelar efecto="emerger" retardo={i * 0.08} className="grid gap-3 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6">
                <div>
                  <p className="titular text-[1.75rem] text-carbon">{c.producto}</p>
                  {c.lugar && <p className="font-mono text-[0.8125rem] text-carbon/75">{c.lugar}</p>}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-9 w-full bg-carbon/10" role="img" aria-label={descripcion(c)}>
                    {/* la barra se llena de izquierda a derecha hasta su valor */}
                    <RevelarHorizontal className="size-full" retardo={0.15 + i * 0.08}>
                    <span className="h-full bg-carbon" style={{ width: pct(c.precioReal) }} />
                    {c.incremento > 0 && <span className="h-full bg-rojo" style={{ width: pct(c.incremento) }} />}
                    {c.traslado !== null && (
                      <span
                        className="h-full bg-[repeating-linear-gradient(135deg,var(--color-gris)_0_6px,transparent_6px_10px)]"
                        style={{ width: pct(c.traslado) }}
                      />
                    )}
                    </RevelarHorizontal>
                  </div>
                  <p className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[0.875rem] tabular-nums text-carbon">
                    <span>
                      Precio real: {c.aproximado ? "aprox. " : ""}Bs {c.precioReal}
                    </span>
                    <span className={c.incremento ? "font-medium text-rojo-oscuro" : "text-carbon/75"}>
                      {c.incremento ? `Incremento: ${c.aproximado ? "alrededor de " : ""}Bs ${c.incremento}` : "Sin incremento"}
                    </span>
                    <span className="text-carbon/75">
                      {c.traslado !== null ? `Traslado: Bs ${c.traslado}` : "Tarifa de entrega aparte (monto no indicado)"}
                    </span>
                  </p>
                </div>
              </Revelar>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.8125rem] text-carbon/80">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block size-3 bg-carbon" /> Precio en el establecimiento
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block size-3 bg-rojo" /> Incremento comunicado al cliente
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block size-3 bg-[repeating-linear-gradient(135deg,var(--color-gris)_0_3px,transparent_3px_5px)]" />{" "}
          Traslado
        </span>
        <span>Fuente: seguimientos de la investigación «El peso de la mochila».</span>
      </div>
    </figure>
  );
}

function descripcion(c: Caso) {
  const partes = [`${c.producto}: precio real ${c.aproximado ? "aproximado " : ""}Bs ${c.precioReal}`];
  partes.push(c.incremento ? `incremento de Bs ${c.incremento}` : "sin incremento");
  partes.push(c.traslado !== null ? `traslado Bs ${c.traslado}` : "tarifa de entrega aparte");
  return partes.join(", ");
}
