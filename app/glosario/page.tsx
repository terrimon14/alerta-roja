import type { Metadata } from "next";
import Link from "next/link";
import { anclaTermino, glosarioOrdenado, GLOSARIO_DESCRIPCION } from "@/content/glosario";
import { partesReportaje, rutaSeccion } from "@/content/estructura";
import { Revelar } from "@/components/motion/Revelar";

export const metadata: Metadata = {
  title: "Glosario",
  description: "Términos señalados por el equipo de Alerta Roja en el reportaje «El peso de la mochila».",
};

/** Partes del reportaje (introducción, secciones, conclusión) en las que aparece marcado cada término. */
function apariciones() {
  const mapa = new Map<string, { id: string; etiqueta: string; numero: number | null }[]>();
  for (const parte of partesReportaje()) {
    const texto = parte.parrafos.join(" ");
    for (const m of texto.matchAll(/\[\[[^|\]]+\|([^\]]+)\]\]/g)) {
      const lista = mapa.get(m[1]) ?? [];
      if (!lista.some((x) => x.id === parte.id)) lista.push({ id: parte.id, etiqueta: parte.etiqueta, numero: parte.numero });
      mapa.set(m[1], lista);
    }
  }
  return mapa;
}

function inicial(t: string) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "")[0].toUpperCase();
}

export default function GlosarioPage() {
  const terminos = glosarioOrdenado();
  const donde = apariciones();
  const grupos = new Map<string, typeof terminos>();
  for (const t of terminos) {
    const l = inicial(t.termino);
    grupos.set(l, [...(grupos.get(l) ?? []), t]);
  }
  const pendientes = terminos.filter((t) => !t.definicion).length;

  return (
    <div className="bg-blanco text-carbon">
      <header className="gutter mx-auto max-w-[96rem] pt-[clamp(4rem,10vw,8rem)] pb-12">
        <p className="etiqueta text-rojo-oscuro">El peso de la mochila · Glosario</p>
        <h1 className="titular entrada-titular mt-4 text-[clamp(4rem,13vw,11rem)]">
          <span className="block">Glosario</span>
        </h1>
        <p className="mt-8 max-w-[60ch] text-[1.1875rem] leading-relaxed">
          Glosario contextual: {GLOSARIO_DESCRIPCION.charAt(0).toLowerCase() + GLOSARIO_DESCRIPCION.slice(1)} Reúne los{" "}
          {terminos.length} términos que el equipo señaló en el reportaje escrito; en el texto aparecen subrayados en rojo y
          al tocarlos se muestra su definición.
        </p>
        {pendientes > 0 && (
          <p className="mt-4 max-w-[60ch] border-l-2 border-rojo-oscuro pl-4 font-mono text-[0.875rem] leading-relaxed text-carbon/80">
            {pendientes} de {terminos.length} términos no tienen definición en el archivo del glosario.
          </p>
        )}
        <nav aria-label="Índice alfabético" className="mt-10 flex flex-wrap gap-1">
          {[...grupos.keys()].map((l) => (
            <a
              key={l}
              href={`#letra-${l}`}
              className="titular flex size-11 items-center justify-center border border-carbon/25 text-[1.4rem] transition-colors hover:border-rojo-oscuro hover:bg-rojo-oscuro hover:text-blanco"
            >
              {l}
            </a>
          ))}
        </nav>
      </header>

      <div className="gutter mx-auto max-w-[96rem] pb-[clamp(4rem,10vw,8rem)]">
        {[...grupos.entries()].map(([letra, lista]) => (
          <section key={letra} id={`letra-${letra}`} aria-labelledby={`t-letra-${letra}`} className="grid gap-6 border-t border-carbon/20 py-10 md:grid-cols-[8rem_minmax(0,1fr)]">
            <h2 id={`t-letra-${letra}`} className="titular text-[4.5rem] leading-none text-rojo-oscuro">
              {letra}
            </h2>
            <dl className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
              {lista.map((t) => (
                <Revelar efecto="emerger"
                  key={t.id}
                  className="scroll-mt-28 target:outline-2 target:outline-offset-8 target:outline-rojo"
                  id={anclaTermino(t.id)}
                >
                    <dt className="titular text-[2.25rem]">{t.termino}</dt>
                    <dd className="mt-3 flex flex-col gap-3">
                      {t.definicion ? (
                        <p className="max-w-[60ch] text-[1.125rem] leading-relaxed">{t.definicion}</p>
                      ) : (
                        <p className="max-w-[60ch] text-[1.0625rem] leading-relaxed text-carbon/80">
                          <span className="font-mono text-[0.8125rem] uppercase tracking-[0.1em] text-rojo-oscuro">
                            Definición pendiente.
                          </span>{" "}
                          {t.fuente ? "El glosario remite a la fuente original:" : "La definición aún no fue entregada por el equipo."}
                        </p>
                      )}
                      {t.fuente && (
                        <a
                          href={t.fuente}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="max-w-[60ch] break-all font-mono text-[0.875rem] leading-relaxed underline decoration-rojo-oscuro underline-offset-4 hover:text-rojo-oscuro"
                        >
                          {t.fuente.replace(/^https?:\/\/(www\.)?/, "")}
                          <span className="sr-only"> (se abre en una pestaña nueva)</span>
                        </a>
                      )}
                      {t.revision && (
                        <p className="max-w-[60ch] border-l-2 border-rojo-oscuro bg-carbon/5 px-3 py-2 font-mono text-[0.8125rem] leading-relaxed text-carbon/85">
                          <span className="text-rojo-oscuro">Para revisión del equipo:</span> {t.revision}
                        </p>
                      )}
                      {donde.get(t.id) && (
                        <p className="font-mono text-[0.8125rem] text-carbon/80">
                          Aparece en:{" "}
                          {donde.get(t.id)!.map((c, i) => (
                            <span key={c.id}>
                              {i > 0 && " · "}
                              <Link href={rutaSeccion(c.id)} className="underline decoration-rojo-oscuro underline-offset-4 hover:text-rojo-oscuro">
                                {c.numero !== null ? `${String(c.numero).padStart(2, "0")} ` : ""}
                                {c.etiqueta}
                              </Link>
                            </span>
                          ))}
                        </p>
                      )}
                    </dd>
                </Revelar>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
