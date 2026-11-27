import Link from "next/link";
import { seccionDeFragmento, textoFragmento, type Entrevistado } from "@/content/entrevista";
import { rutaSeccion } from "@/content/estructura";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { NombreAnimado } from "@/components/motion/NombreAnimado";
import { Difuminado } from "@/components/motion/Difuminado";
import { TarjetaAnimada } from "./TarjetaAnimada";
import { RetratoEntrevistado } from "./RetratoEntrevistado";

type Props = {
  persona: Entrevistado;
  numero: number;
  /** animación del nombre: cada testimonio tiene la suya */
  estiloNombre: "caida" | "deslizar";
  tono: "noche" | "carbon";
  /** coloca la foto a la izquierda (alterna la composición entre testimonios) */
  invertido?: boolean;
};

const n2 = (n: number) => String(n).padStart(2, "0");

/**
 * Testimonio escrito de un entrevistado identificado en el reportaje.
 * Nombre como encabezado secundario animado (el título «Detrás del casco» manda),
 * placa con tipo y lugar, retrato (foto real o composición gráfica),
 * cifras destacadas y bloques temáticos con los párrafos LITERALES del reportaje.
 */
export function TestimonioIdentificado({ persona, numero, estiloNombre, tono, invertido = false }: Props) {
  const slug = persona.nombre.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-");
  const idTitulo = `t-${slug}`;
  const fondo = tono === "noche" ? "bg-noche" : "bg-carbon";
  const fondoTarjeta = tono === "noche" ? "bg-carbon" : "bg-noche";

  return (
    <section id={slug} aria-labelledby={idTitulo} className={`relative isolate overflow-clip ${fondo}`}>
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 ${
          invertido
            ? "bg-[radial-gradient(60%_50%_at_85%_10%,rgb(111_35_34/0.42),transparent_70%)]"
            : "bg-[radial-gradient(60%_50%_at_10%_10%,rgb(111_35_34/0.42),transparent_70%)]"
        }`}
      />
      <div className="gutter mx-auto flex max-w-[96rem] flex-col gap-[clamp(3.5rem,7vw,6rem)] py-[clamp(5rem,11vw,9rem)]">
        {/* Apertura: nombre + placa + presentación, y la foto (o su espacio reservado) */}
        <div
          className={`grid items-end gap-12 lg:gap-16 ${
            invertido ? "lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]" : "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]"
          }`}
        >
          <div className={`flex min-w-0 flex-col gap-7 ${invertido ? "lg:order-2" : ""}`}>
            <div className="flex flex-col gap-4">
              <Difuminado as="p" className="etiqueta flex items-center gap-3 text-rojo">
                <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
                Testimonio {n2(numero)} · Escrito
              </Difuminado>
              {/* Encabezado secundario: más pequeño que «Detrás del casco» (clamp 4,5–12 rem) */}
              <h2 id={idTitulo} className="titular text-[clamp(3.25rem,9vw,6.25rem)] leading-[0.86] text-blanco">
                <NombreAnimado texto={persona.nombre} estilo={estiloNombre} retardo={0.15} />
              </h2>
            </div>
            <Difuminado retardo={0.25} className="flex items-stretch gap-5 border-y border-gris/25 py-5">
              <span aria-hidden="true" className="w-3 shrink-0 bg-rojo" />
              <dl className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {persona.tipo && (
                  <div className="flex flex-col gap-1">
                    <dt className="etiqueta text-gris">Participación</dt>
                    <dd className="titular text-[clamp(1.5rem,2.4vw,2rem)] text-blanco">{persona.tipo}</dd>
                  </div>
                )}
                {persona.lugar && (
                  <div className="flex flex-col gap-1">
                    <dt className="etiqueta text-gris">Lugar de la entrevista</dt>
                    <dd className="titular text-[clamp(1.5rem,2.4vw,2rem)] text-blanco">{persona.lugar}</dd>
                  </div>
                )}
              </dl>
            </Difuminado>
            <Difuminado
              as="p"
              retardo={0.35}
              className="max-w-[40ch] font-serif text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.4] font-light text-blanco/90 [font-variation-settings:'opsz'_36]"
            >
              {persona.presentacion}
            </Difuminado>
          </div>
          <RetratoEntrevistado
            nombre={persona.nombre}
            foto={persona.foto}
            numero={numero}
            className={`w-full max-w-[24rem] justify-self-start ${invertido ? "lg:order-1" : "lg:justify-self-end"}`}
          />
        </div>

        {/* Cifras destacadas */}
        {persona.cifras.length > 0 && (
          <div className="flex flex-col gap-6">
            <Difuminado as="p" className="etiqueta text-gris">
              Las cifras de su testimonio
            </Difuminado>
            <dl
              className={`grid border-t-2 border-blanco sm:grid-cols-2 ${
                persona.cifras.length > 2 ? "lg:grid-cols-3" : ""
              }`}
            >
              {persona.cifras.map((c, i) => (
                <Difuminado
                  key={c.valor}
                  retardo={(i % 3) * 0.08}
                  className="flex flex-col gap-3 border-b border-gris/20 py-7 sm:pr-8"
                >
                  <dt className="order-2 max-w-[34ch] text-[1.0625rem] leading-relaxed text-blanco/85">{c.detalle}</dt>
                  <dd className="order-1 font-display text-[clamp(2.75rem,5vw,4.25rem)] leading-[0.9] font-extrabold text-rojo">
                    {c.valor}
                  </dd>
                </Difuminado>
              ))}
            </dl>
          </div>
        )}

        {/* Bloques temáticos: el texto del reportaje, sin reescribir */}
        <div className="flex flex-col gap-6">
          <Difuminado as="p" className="etiqueta text-gris">
            Lo que relata el reportaje
          </Difuminado>
          <div className={`grid gap-5 ${persona.bloques.length > 1 ? "lg:grid-cols-3" : "lg:max-w-[52rem]"}`}>
            {persona.bloques.map((b, i) => {
              const sec = seccionDeFragmento(b.fragmento);
              return (
                <TarjetaAnimada
                  key={b.titulo}
                  retardo={i * 0.1}
                  className={`group flex flex-col gap-5 border-t-4 border-rojo p-6 md:p-8 ${fondoTarjeta}`}
                >
                  <h3 className="titular text-[clamp(1.75rem,2.6vw,2.25rem)] text-blanco">{b.titulo}</h3>
                  <p className="flex-1 font-serif text-[1.125rem] leading-[1.7] text-blanco/90">
                    <TextoConGlosario texto={textoFragmento(b.fragmento)} />
                  </p>
                  {sec && (
                    <Link
                      href={rutaSeccion(sec.id)}
                      className="etiqueta inline-flex min-h-11 items-center gap-2 self-start text-gris transition-colors duration-200 hover:text-blanco"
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
        </div>
      </div>
    </section>
  );
}
