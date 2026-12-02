import Link from "next/link";
import { conclusion } from "@/content/reportaje";
import { CONCLUSION_ID } from "@/content/estructura";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { Revelar } from "@/components/motion/Revelar";

/**
 * Cierre del reportaje: los últimos párrafos del documento, sobre negro azulado
 * para separarlos visualmente del cuerpo. Texto literal, sin agregados.
 */
export function ConclusionReportaje() {
  return (
    <section
      id={CONCLUSION_ID}
      aria-labelledby="t-conclusion"
      className="relative isolate scroll-mt-16 overflow-hidden bg-noche text-blanco lg:scroll-mt-0"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_15%_0%,rgb(111_35_34/0.45),transparent_70%)]"
      />
      <div className="gutter mx-auto max-w-[96rem] py-[clamp(5rem,11vw,9rem)]">
        <div className="mx-auto flex max-w-[46rem] flex-col gap-10">
          <Revelar efecto="emerger" className="flex items-center gap-4">
            <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
            <h2 id="t-conclusion" className="etiqueta text-rojo">
              Conclusión
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-gris/25" />
          </Revelar>
          <Revelar efecto="emerger" className="flex flex-col gap-8 font-serif text-[clamp(1.25rem,1.1vw+0.95rem,1.5rem)] leading-[1.62] [font-variation-settings:'opsz'_24]">
            {conclusion.map((p, i) => (
              <p key={i} className={i === conclusion.length - 1 ? "text-blanco" : "text-blanco/85"}>
                <TextoConGlosario texto={p} />
              </p>
            ))}
          </Revelar>
          <div aria-hidden="true" className="flex justify-center pt-4">
            <span className="inline-block size-3 bg-rojo" />
          </div>
        </div>

        <nav aria-label="Después del reportaje" className="mx-auto mt-[clamp(4rem,8vw,6rem)] grid max-w-[64rem] border-t border-gris/20 sm:grid-cols-3">
          {[
            { href: "/glosario", antes: "Términos del reportaje", texto: "Glosario" },
            { href: "/entrevista", antes: "Ver", texto: "Entrevista" },
            { href: "/podcast", antes: "Escuchar", texto: "Testimonio del Cliente" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex flex-col gap-2 border-b border-gris/20 py-6 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <span className="etiqueta text-gris">{l.antes}</span>
              <span className="titular flex items-center gap-3 text-[clamp(1.75rem,3vw,2.5rem)] transition-colors duration-200 group-hover:text-rojo">
                {l.texto}
                <span aria-hidden="true" className="text-[0.6em] text-rojo transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
