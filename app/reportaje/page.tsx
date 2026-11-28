import type { Metadata } from "next";
import { BandaApartado, SiguienteApartado } from "@/components/apartados/NavegacionApartados";
import Link from "next/link";
import { TITULO_REPORTAJE, introduccion } from "@/content/reportaje";
import {
  FOTO_PORTADA,
  INTRO_ID,
  indiceReportaje,
  minutosDeLectura,
  seccionesLectura,
  textoPlano,
  verificarContenido,
} from "@/content/estructura";
import { glosario } from "@/content/glosario";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { CuerpoReportaje } from "@/components/reportaje/CuerpoReportaje";
import { ConclusionReportaje } from "@/components/reportaje/ConclusionReportaje";
import { IndiceLateral, IndiceMovil } from "@/components/reportaje/IndiceReportaje";

export const metadata: Metadata = {
  title: "Reportaje escrito",
  description: textoPlano(introduccion[0]).split(". ")[0] + ".",
};

export default function ReportajePage() {
  // Si el contenido no coincide con el informe (estructura, destacados, marcas del glosario), la compilación falla.
  verificarContenido(new Set(glosario.map((t) => t.id)));

  return (
    <>
      <BandaApartado href="/reportaje" />
      <article>
        <CabeceraPagina
          etiqueta="La verdad oculta de un delivery · Reportaje escrito"
          animado={{ lineas: TITULO_REPORTAJE, efecto: "maquina" }}
          foto={FOTO_PORTADA}
          entradilla={
            <p className="font-mono text-[0.875rem] leading-relaxed tracking-[0.06em] text-gris uppercase">
              Introducción · {seccionesLectura.length} secciones · Conclusión
              <span aria-hidden="true" className="mx-2 text-rojo">
                /
              </span>
              {minutosDeLectura()} min de lectura
            </p>
          }
        >
          <Link
            href={`#${INTRO_ID}`}
            className="etiqueta mt-2 inline-flex min-h-11 w-fit items-center gap-3 text-blanco underline decoration-rojo decoration-2 underline-offset-8 hover:text-rojo"
          >
            Comenzar a leer <span aria-hidden="true">↓</span>
          </Link>
        </CabeceraPagina>

        <div className="bg-blanco">
          <IndiceMovil entradas={indiceReportaje} />
          <div className="gutter mx-auto max-w-[96rem] py-[clamp(4rem,9vw,7rem)] lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[17rem_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-[calc(var(--nav-h)+2.5rem)]">
                <IndiceLateral entradas={indiceReportaje} />
                <p className="mt-8 max-w-[15rem] border-t border-carbon/15 pt-4 font-mono text-[0.75rem] leading-relaxed text-carbon/70">
                  Las palabras{" "}
                  <span className="text-carbon underline decoration-rojo decoration-2 underline-offset-4">
                    subrayadas en rojo
                  </span>{" "}
                  abren su definición.{" "}
                  <Link href="/glosario" className="text-carbon underline underline-offset-4 hover:text-rojo-oscuro">
                    Glosario completo
                  </Link>
                </p>
              </div>
            </aside>
            <div className="min-w-0">
              <p className="mx-auto mb-12 max-w-[42rem] border-l-2 border-rojo pl-4 font-mono text-[0.8125rem] leading-relaxed text-carbon/75 lg:hidden">
                Las palabras subrayadas en rojo abren su definición.{" "}
                <Link href="/glosario" className="text-carbon underline underline-offset-4">
                  Glosario completo
                </Link>
              </p>
              <CuerpoReportaje />
            </div>
          </div>
          <ConclusionReportaje />
        </div>
      </article>
      <SiguienteApartado href="/reportaje" />
    </>
  );
}
