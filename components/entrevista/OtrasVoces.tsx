import Link from "next/link";
import { otrasVoces, seccionDeFragmento, textoFragmento } from "@/content/entrevista";
import { rutaSeccion } from "@/content/estructura";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { Difuminado } from "@/components/motion/Difuminado";
import { TarjetaAnimada } from "./TarjetaAnimada";

const n2 = (n: number) => String(n).padStart(2, "0");

/**
 * Experiencias de repartidores y consumidores que el reportaje no identifica por
 * su nombre. Se presentan como testimonios recogidos durante la investigación,
 * con el párrafo literal del reportaje: no son entrevistas ni se atribuyen a nadie.
 */
export function OtrasVoces() {
  return (
    <section id="otras-voces" aria-labelledby="t-otras-voces" className="bg-blanco text-carbon">
      <div className="gutter mx-auto max-w-[96rem] py-[clamp(5rem,11vw,9rem)]">
        <header className="mb-[clamp(3rem,7vw,6rem)] grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-6">
            <Difuminado as="p" className="etiqueta flex items-center gap-3 text-rojo-oscuro">
              <span aria-hidden="true" className="inline-block size-3 bg-rojo-oscuro" />
              Sin nombre en el reportaje
            </Difuminado>
            <h2 id="t-otras-voces" className="titular text-[clamp(3.25rem,8vw,7rem)]">
              <Difuminado as="span" className="block">
                Otras voces
              </Difuminado>
              <Difuminado as="span" retardo={0.12} className="block text-rojo-oscuro">
                de la investigación
              </Difuminado>
            </h2>
          </div>
          <Difuminado as="p" retardo={0.2} className="max-w-[48ch] text-[1.1875rem] leading-relaxed text-carbon/85">
            Experiencias de repartidores y consumidores recogidas durante la investigación. El reportaje no identifica a
            estas personas por su nombre; sus relatos se presentan tal como aparecen en el texto.
          </Difuminado>
        </header>

        <div className="flex flex-col">
          {otrasVoces.map((g, gi) => (
            <div
              key={g.titulo}
              className="grid gap-8 border-t-2 border-carbon py-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:py-16"
            >
              <Difuminado className="flex flex-col gap-3 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
                <span aria-hidden="true" className="font-display text-[clamp(3rem,5vw,4.5rem)] leading-[0.8] font-extralight text-rojo">
                  {n2(gi + 1)}
                </span>
                <h3 className="titular text-[clamp(2rem,3.4vw,3rem)]">{g.titulo}</h3>
              </Difuminado>
              <div className={`grid gap-5 ${g.voces.length > 1 ? "md:grid-cols-2" : ""}`}>
                {g.voces.map((v, vi) => {
                  const sec = seccionDeFragmento(v.fragmento);
                  return (
                    <TarjetaAnimada
                      key={`${v.fragmento.seccion}-${v.fragmento.parrafo}`}
                      retardo={vi * 0.1}
                      className={`group flex flex-col gap-4 border border-carbon/15 bg-[color-mix(in_srgb,var(--color-blanco)_92%,var(--color-gris))] p-6 shadow-[0_1px_0_rgb(34_34_34/0.08)] transition-shadow duration-300 hover:shadow-[0_24px_40px_-24px_rgb(0_3_7/0.45)] md:p-7 ${
                        g.voces.length === 3 && vi === 2 ? "md:col-span-2" : ""
                      }`}
                    >
                      <p className="etiqueta flex items-center gap-2 text-rojo-oscuro">
                        <span aria-hidden="true" className="inline-block size-2 bg-rojo" />
                        {v.quien}
                      </p>
                      {v.cifra && (
                        <p className="font-display text-[clamp(2.25rem,3.6vw,3rem)] leading-[0.9] font-extrabold text-carbon">
                          {v.cifra.valor}
                        </p>
                      )}
                      <p className="flex-1 font-serif text-[1.0625rem] leading-[1.7] text-carbon/90">
                        <TextoConGlosario texto={textoFragmento(v.fragmento)} />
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
