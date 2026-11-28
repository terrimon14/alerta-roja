import type { Metadata } from "next";
import Link from "next/link";
import { verificarRadiografia } from "@/content/radiografia";
import { conclusion } from "@/content/reportaje";
import { textoPlano } from "@/content/estructura";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { BandaApartado, SiguienteApartado } from "@/components/apartados/NavegacionApartados";
import { InfografiaCobro, AclaracionGanancia } from "@/components/radiografia/InfografiaCobro";
import { Difuminado } from "@/components/motion/Difuminado";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { Revelar } from "@/components/motion/Revelar";
import { Filete } from "@/components/motion/Filete";

export const metadata: Metadata = {
  title: "Radiografía del cobro",
  description:
    "Diagrama de cuatro pedidos: precio original, precio cobrado, incremento y tarifa de delivery en el servicio de delivery de Cochabamba.",
};

// Cita literal de la conclusión del reportaje (se comprueba al compilar).
const CITA =
  "cuando el consumidor conoce cuánto cuesta la compra y cuánto debe pagar por el traslado, puede identificar el valor de cada concepto; cuando esa información no se explica, el sobreprecio puede quedar oculto en el total.";

const CONCEPTOS = [
  {
    titulo: "Precio original",
    texto: "Lo que cuesta el producto en el establecimiento. Sin conocerlo, el cliente no puede saber si el precio cambió.",
    muestra: "bg-blanco",
  },
  {
    titulo: "Incremento aplicado",
    texto: "La diferencia entre el precio original y el precio cobrado. Es la parte que puede quedar oculta en el total.",
    muestra: "bg-rojo",
  },
  {
    titulo: "Tarifa de delivery",
    texto: "El pago por el servicio de entrega. Informada por separado, el cliente sabe cuánto paga por el traslado.",
    muestra: "bg-[repeating-linear-gradient(135deg,var(--color-carbon)_0_2px,var(--color-gris)_2px_7px)]",
  },
];

export default function RadiografiaPage() {
  // Si una operación de los cuatro casos no cuadra, o la cita no es literal, la compilación falla.
  verificarRadiografia();
  if (!conclusion.some((p) => textoPlano(p).includes(CITA))) throw new Error("La cita de la conclusión no es literal.");

  return (
    <>
      <BandaApartado href="/radiografia-del-cobro" />
      <CabeceraPagina
        etiqueta="Radiografía del cobro · Diagrama"
        animado={{ lineas: [{ texto: "Radiografía" }, { texto: "del cobro", className: "text-rojo" }], efecto: "deslizar" }}
        foto="filaMotos"
        entradilla={
          <p>
            Cuatro pedidos, desglosados: el precio original del producto, el precio cobrado, la diferencia por incremento y la
            tarifa de delivery.
          </p>
        }
      />

      {/* La infografía */}
      <section aria-labelledby="t-casos" className="bg-blanco text-carbon">
        <div className="gutter mx-auto flex max-w-[96rem] flex-col gap-10 py-[clamp(4rem,9vw,7rem)]">
          <header className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <h2 id="t-casos" className="titular text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9]">
              <TituloAnimado lineas={[{ texto: "Cómo se forma" }, { texto: "lo que paga el cliente", className: "text-rojo-oscuro" }]} efecto="linea" />
            </h2>
            <Difuminado retardo={0.15}>
              <AclaracionGanancia />
            </Difuminado>
          </header>
          <InfografiaCobro />
        </div>
      </section>

      {/* Conclusión visual */}
      <section aria-labelledby="t-conclusion-cobro" className="relative isolate overflow-hidden bg-noche text-blanco">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_85%_0%,rgb(111_35_34/0.45),transparent_70%)]"
        />
        <div className="gutter mx-auto flex max-w-[96rem] flex-col gap-12 py-[clamp(5rem,11vw,9rem)]">
          <div className="flex flex-col gap-5">
            <Difuminado as="p" className="etiqueta flex items-center gap-3 text-rojo">
              <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
              Conclusión
            </Difuminado>
            <h2 id="t-conclusion-cobro" className="titular max-w-[18ch] text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9]">
              <TituloAnimado lineas={[{ texto: "Tres conceptos," }, { texto: "un solo total" }]} efecto="linea" />
            </h2>
          </div>

          <ol className="grid gap-px bg-gris/15 md:grid-cols-3">
            {CONCEPTOS.map((c, i) => (
              <Revelar efecto="emerger" retardo={i * 0.1} as="li" key={c.titulo} className="flex flex-col gap-4 bg-noche p-6 md:p-8">
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className={`inline-block size-4 rounded-[2px] ${c.muestra}`} />
                  <span className="font-mono text-[0.8125rem] text-gris">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="titular text-[clamp(1.75rem,2.8vw,2.5rem)]">{c.titulo}</h3>
                <p className="text-[1.0625rem] leading-relaxed text-blanco/85">{c.texto}</p>
              </Revelar>
            ))}
          </ol>

          <div className="relative grid gap-10 pt-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
            <Filete className="absolute inset-x-0 top-0 bg-gris/30" />
            <Difuminado as="p" className="max-w-[30ch] font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05] font-bold uppercase">
              Separar estos tres conceptos permite al consumidor identificar cuánto corresponde al producto y cuánto al servicio de
              entrega.
            </Difuminado>
            <Revelar efecto="emerger" retardo={0.1} as="figure" className="flex flex-col gap-4 border-l-4 border-rojo pl-6">
              <blockquote className="font-serif text-[clamp(1.25rem,1.6vw,1.5rem)] leading-[1.5] italic text-blanco/90">
                «…{CITA}»
              </blockquote>
              <figcaption className="font-mono text-[0.8125rem] text-gris">
                Del reportaje escrito,{" "}
                <Link href="/reportaje#conclusion" className="underline decoration-rojo underline-offset-4 hover:text-blanco">
                  Conclusión
                </Link>
              </figcaption>
            </Revelar>
          </div>
        </div>
      </section>

      <SiguienteApartado href="/radiografia-del-cobro" />
    </>
  );
}
