import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { desdeAdentro, registrosSeguimiento, verificarInfiltrado } from "@/content/desde-adentro";
import { seccionDeFragmento, textoFragmento } from "@/content/entrevista";
import { rutaSeccion } from "@/content/estructura";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { BandaApartado, SiguienteApartado } from "@/components/apartados/NavegacionApartados";
import { TarjetaAnimada } from "@/components/entrevista/TarjetaAnimada";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { Difuminado } from "@/components/motion/Difuminado";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { Revelar } from "@/components/motion/Revelar";
import { ElInfiltrado } from "@/components/desde-adentro/ElInfiltrado";

export const metadata: Metadata = {
  title: "Desde dentro del trabajo del delivery",
  description:
    "El infiltrado: un repartidor acompaña una entrega para ver cómo se gestionan los cobros adicionales y cómo reacciona el cliente. Con el desglose del caso y los seguimientos del reportaje.",
};

const n2 = (n: number) => String(n).padStart(2, "0");

/**
 * DESDE DENTRO DEL TRABAJO DEL DELIVERY — el apartado del infiltrado: el episodio en video con su desglose
 * económico y lo que el reportaje escrito registró en sus seguimientos.
 * La entrevista con José Serpa vive en «Detrás del casco» (/entrevista).
 */
export default function DesdeAdentroPage() {
  verificarInfiltrado();
  return (
    <>
      <BandaApartado href="/desde-adentro" />
      <CabeceraPagina
        etiqueta="Desde dentro del trabajo del delivery · El trabajo de delivery por dentro"
        animado={{ lineas: [{ texto: "Desde dentro del trabajo" }, { texto: "del delivery", className: "text-rojo" }], efecto: "juntar" }}
        foto="nocturna"
      />

      <ElInfiltrado />
      {/* Testimonio escrito del infiltrado: se muestra solo cuando el equipo lo entregue (content/desde-adentro.ts) */}
      {desdeAdentro.testimonio && (
        <section aria-label="Testimonio del infiltrado" className="bg-noche">
          <div className="gutter mx-auto max-w-[96rem] pb-[clamp(4rem,8vw,6rem)]">
            <Revelar efecto="emerger" className="prosa flex max-w-[64ch] flex-col text-blanco/90">
              {desdeAdentro.testimonio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Revelar>
          </div>
        </section>
      )}
      <Seguimientos />

      <SiguienteApartado href="/desde-adentro" />
    </>
  );
}

/** Lo que el reportaje escrito registró en sus seguimientos (texto literal, sin cambios). */
function Seguimientos() {
  return (
    <section aria-labelledby="t-seguimientos" className="bg-blanco text-carbon">
      <div className="gutter mx-auto max-w-[96rem] py-[clamp(4rem,9vw,7rem)]">
        <header className="mb-[clamp(2.5rem,5vw,4rem)] grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-5">
            <Difuminado as="p" className="etiqueta flex items-center gap-3 text-rojo-oscuro">
              <span aria-hidden="true" className="inline-block size-3 bg-rojo-oscuro" />
              Del reportaje escrito
            </Difuminado>
            <h2 id="t-seguimientos" className="titular text-[clamp(2.75rem,6vw,5rem)] leading-[0.9]">
              <TituloAnimado lineas={[{ texto: "Lo que se registró" }, { texto: "en los seguimientos", className: "text-rojo-oscuro" }]} efecto="linea" />
            </h2>
          </div>
          <Difuminado as="p" retardo={0.15} className="max-w-[48ch] text-[1.125rem] leading-relaxed text-carbon/85">
            Párrafos del reportaje que describen lo observado al acompañar a los repartidores durante sus jornadas. Se citan tal como
            aparecen en el texto.
          </Difuminado>
        </header>
        <div className="grid gap-5 md:grid-cols-2">
          {registrosSeguimiento.map((r, i) => {
            const sec = seccionDeFragmento(r.fragmento);
            return (
              <TarjetaAnimada
                key={`${r.fragmento.seccion}-${r.fragmento.parrafo}`}
                retardo={(i % 2) * 0.1}
                className="group flex flex-col gap-4 border border-carbon/15 bg-[color-mix(in_srgb,var(--color-blanco)_92%,var(--color-gris))] p-6 md:p-7"
              >
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.8125rem] text-rojo-oscuro">{n2(i + 1)}</span>
                  <span className="titular text-[clamp(1.5rem,2.2vw,2rem)]">{r.etiqueta}</span>
                </p>
                <p className="flex-1 font-serif text-[1.0625rem] leading-[1.7] text-carbon/90">
                  <TextoConGlosario texto={textoFragmento(r.fragmento)} />
                </p>
                {sec && (
                  <Link
                    href={rutaSeccion(sec.id)}
                    className="etiqueta inline-flex min-h-11 items-center gap-2 self-start text-carbon/70 transition-colors duration-200 hover:text-carbon"
                  >
                    Del reportaje · {n2(sec.numero)} {sec.tituloCorto}
                    <span aria-hidden="true" className="text-rojo transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                )}
              </TarjetaAnimada>
            );
          })}
        </div>
        {desdeAdentro.imagenes.length > 0 && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {desdeAdentro.imagenes.map((img) => (
              <Revelar efecto="revelado" as="figure" key={img.src} className="flex flex-col gap-2">
                <div className="relative overflow-hidden bg-carbon" style={{ aspectRatio: `${img.width} / ${img.height}` }}>
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover" />
                </div>
                {img.pie && <figcaption className="font-mono text-[0.8125rem] text-carbon/75">{img.pie}</figcaption>}
              </Revelar>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
